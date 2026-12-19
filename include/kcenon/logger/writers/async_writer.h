// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#pragma once

/**
 * @file async_writer.h
 * @brief Asynchronous wrapper for log writers
 *
 * This file provides an asynchronous wrapper that can be used with any
 * base_writer implementation to make it asynchronous.
 */

#include "queued_writer_base.h"
#include <condition_variable>
#include <cstddef>
#include <iostream>
#include <queue>
#include <thread>
#include <vector>

namespace kcenon::logger {

/**
 * @class async_writer
 * @brief Asynchronous wrapper for log writers
 *
 * This class wraps any base_writer implementation and provides
 * asynchronous writing capabilities using a background thread.
 * It extends queued_writer_base to share common queue management logic
 * with batch_writer.
 *
 * Category: Asynchronous (non-blocking), Decorator (wraps another writer)
 *
 * @since 1.4.0 Added async_writer_tag and decorator_writer_tag for classification
 * @since 4.0.0 Refactored to use queued_writer_base
 */
class async_writer : public queued_writer_base<std::queue<log_entry>> {
    using base_type = queued_writer_base<std::queue<log_entry>>;

public:
    /**
     * @brief Constructor accepting log_writer_interface (Decorator pattern)
     * @param wrapped_writer The writer to wrap with async functionality
     * @param queue_size Maximum queue size for pending messages
     * @param flush_timeout Maximum time to wait for flush operation (in seconds)
     */
    explicit async_writer(std::unique_ptr<log_writer_interface> wrapped_writer,
                         std::size_t queue_size = 10000,
                         std::chrono::seconds flush_timeout = std::chrono::seconds(5))
        : base_type(std::move(wrapped_writer), queue_size, "async")
        , flush_timeout_(flush_timeout)
        , running_(false) {
    }

    /**
     * @brief Destructor
     */
    ~async_writer() override {
        stop();
    }

    /**
     * @brief Start the async writer thread
     */
    void start() {
        // Use compare_exchange to safely check and set running_ flag
        bool expected = false;
        if (!running_.compare_exchange_strong(expected, true)) {
            return; // Already running
        }

        // Try to create the worker thread with proper error handling
        try {
            worker_thread_ = std::thread([this]() {
                process_messages();
            });
        } catch (const std::exception&) {
            // Thread creation failed, rollback the running_ flag
            running_.store(false);
            throw; // Re-throw to notify caller
        }
    }

    /**
     * @brief Stop the async writer thread
     * @param force_flush If true, process all remaining messages before stopping
     */
    void stop(bool force_flush = true) {
        if (!running_.exchange(false)) {
            return; // Already stopped
        }

        // Process remaining messages if requested
        if (force_flush) {
            std::lock_guard<std::mutex> lock(queue_mutex_);
            size_t remaining_count = queue_.size();
            if (remaining_count > 0) {
                std::cerr << "[async_writer] Info: Processing " << remaining_count
                          << " remaining messages before shutdown.\n";
            }
        }

        // Signal the worker thread to stop; acquire mutex briefly to synchronize
        // with wait predicate before notifying outside the lock.
        {
            std::lock_guard<std::mutex> lock(queue_mutex_);
        }
        queue_cv_.notify_all();

        // Wait for the worker thread to finish (infinite wait - shutdown prioritizes safety)
        if (worker_thread_.joinable()) {
            worker_thread_.join();
        }

        // The worker may observe running_ == false before entering its loop.
        // Honor force_flush even when it never had a chance to drain the queue.
        if (force_flush) {
            flush_remaining();
        }

        // Verify all messages were processed
        if (!queue_.empty()) {
            std::cerr << "[async_writer] Warning: " << queue_.size()
                      << " messages were not processed during shutdown.\n";
        }
    }

    /**
     * @brief Write a log entry asynchronously
     * @param entry The log entry to write
     * @return common::VoidResult indicating success or error
     * @since 3.5.0 Changed to use log_entry directly
     */
    common::VoidResult write(const log_entry& entry) override {
        if (!running_) {
            // If not running, write directly
            return wrapped().write(entry);
        }

        return try_enqueue(entry);
    }

    /**
     * @brief Flush all pending messages
     * @return common::VoidResult indicating success or error
     */
    common::VoidResult flush() override {
        if (!running_) {
            return wrapped().flush();
        }

        // Wait for the queue and any in-flight batch to drain with a timeout
        std::unique_lock<std::mutex> lock(queue_mutex_);
        if (!queue_.empty() || processing_batch_) {
            ++flush_waiters_;
            bool flushed = flush_cv_.wait_for(lock, flush_timeout_, [this]() {
                return queue_.empty() && !processing_batch_;
            });
            --flush_waiters_;

            if (!flushed) {
                // Timeout occurred - worker thread may have exited or is blocked
                return make_logger_void_result(logger_error_code::flush_timeout,
                                               "Flush operation timed out after " +
                                               std::to_string(flush_timeout_.count()) + " seconds");
            }
        }
        lock.unlock();

        // Flush the wrapped writer outside queue_mutex_
        return wrapped().flush();
    }

    /**
     * @brief Check if the writer is healthy
     * @return true if healthy, false otherwise
     */
    bool is_healthy() const override {
        return wrapped().is_healthy() && running_;
    }

    /**
     * @brief Get the name of this writer
     * @return Writer name
     */
    std::string get_name() const override {
        return "async_" + wrapped().get_name();
    }

protected:
    /**
     * @brief Handle queue overflow
     * @return Error result indicating queue full
     */
    common::VoidResult handle_overflow(const log_entry& entry) override {
        (void)entry;
        return make_logger_void_result(logger_error_code::queue_full, "Async writer queue is full");
    }

    /**
     * @brief Called after entry is enqueued - notifies worker thread
     */
    void on_entry_enqueued() override {
        queue_cv_.notify_one();
    }

    /**
     * @brief Called outside queue_mutex_ - notifies worker only on empty->non-empty
     */
    void on_entry_enqueued_outside_lock(bool was_empty) override {
        if (was_empty) {
            queue_cv_.notify_one();
        }
    }

private:
    /**
     * @brief Process messages from the queue in batches
     */
    void process_messages() {
        static constexpr std::size_t kMaxBatchSize = 256;
        std::vector<log_entry> batch;
        batch.reserve(64);

        while (running_) {
            batch.clear();

            {
                std::unique_lock<std::mutex> lock(queue_mutex_);

                if (queue_.empty()) {
                    if (processing_batch_) {
                        processing_batch_ = false;
                        if (flush_waiters_ > 0) {
                            lock.unlock();
                            flush_cv_.notify_all();
                            lock.lock();
                        }
                    }

                    // Wait for messages or stop signal
                    queue_cv_.wait(lock, [this]() {
                        return !queue_.empty() || !running_;
                    });

                    if (!running_) {
                        break;
                    }
                }

                // Batch-drain under a single lock acquisition
                while (!queue_.empty() && batch.size() < kMaxBatchSize) {
                    batch.push_back(std::move(queue_.front()));
                    queue_.pop();
                }
                if (queue_.size() < max_queue_size_) {
                    queue_full_.store(false, std::memory_order_relaxed);
                }
                processing_batch_ = !batch.empty();
            }

            // Write the drained batch without holding queue_mutex_
            for (const auto& entry : batch) {
                wrapped().write(entry);
            }
        }

        {
            std::lock_guard<std::mutex> lock(queue_mutex_);
            processing_batch_ = false;
            if (flush_waiters_ > 0 && queue_.empty()) {
                flush_cv_.notify_all();
            }
        }
    }

    /**
     * @brief Flush any remaining messages after stopping
     */
    void flush_remaining() {
        std::vector<log_entry> remaining;
        {
            std::lock_guard<std::mutex> lock(queue_mutex_);
            remaining.reserve(queue_.size());
            while (!queue_.empty()) {
                remaining.push_back(std::move(queue_.front()));
                queue_.pop();
            }
            if (queue_.size() < max_queue_size_) {
                queue_full_.store(false, std::memory_order_relaxed);
            }
        }
        for (const auto& entry : remaining) {
            wrapped().write(entry);
        }
        wrapped().flush();

        bool notify_flush = false;
        {
            std::lock_guard<std::mutex> lock(queue_mutex_);
            notify_flush = (flush_waiters_ > 0);
        }
        if (notify_flush) {
            flush_cv_.notify_all();
        }
    }

    std::chrono::seconds flush_timeout_;  // Configurable flush timeout

    std::condition_variable queue_cv_;
    std::condition_variable flush_cv_;

    bool processing_batch_ = false;
    std::size_t flush_waiters_ = 0;

    std::atomic<bool> running_;
    std::thread worker_thread_;
};

} // namespace kcenon::logger
