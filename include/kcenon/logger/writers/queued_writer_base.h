// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#pragma once

/**
 * @file queued_writer_base.h
 * @brief Base template for queue-based log writers
 *
 * This file provides a common base class for writers that use a queue
 * to accumulate log entries before processing (async_writer, batch_writer).
 */

#include "decorator_writer_base.h"
#include "../interfaces/log_entry.h"
#include "../interfaces/writer_category.h"
#include <atomic>
#include <memory>
#include <mutex>
#include <queue>
#include <string_view>
#include <utility>
#include <vector>

namespace kcenon::logger {

/**
 * @brief Creates a copy of a log_entry for queue storage
 * @details Since log_entry is move-only, this helper function creates
 * a new log_entry by copying the essential and optional fields from the source
 * without intermediate std::string heap allocations.
 * @param entry The source log entry to copy from
 * @return A new log_entry with copied data
 */
inline log_entry copy_log_entry(const log_entry& entry) {
    log_entry copied = entry.location
        ? log_entry(entry.level,
                    std::string_view(entry.message),
                    std::string_view(entry.location->file),
                    entry.location->line,
                    std::string_view(entry.location->function),
                    entry.timestamp)
        : log_entry(entry.level,
                    std::string_view(entry.message),
                    entry.timestamp);

    if (entry.thread_id) {
        copied.thread_id = *entry.thread_id;
    }
    if (entry.category) {
        copied.category = *entry.category;
    }
    if (entry.otel_ctx) {
        copied.otel_ctx = *entry.otel_ctx;
    }
    if (entry.fields) {
        copied.fields = *entry.fields;
    }
    return copied;
}

/**
 * @class queued_writer_base
 * @brief Abstract base class for queue-based log writers
 *
 * This template provides common functionality for writers that accumulate
 * log entries in a queue before processing. Derived classes must implement
 * the queue processing strategy (immediate async vs batched).
 *
 * Template Parameter:
 * - Container: The container type to use for storing entries (e.g., std::queue, std::vector)
 *
 * Category: Asynchronous (non-blocking), Decorator (wraps another writer)
 */
template <typename Container>
class queued_writer_base : public decorator_writer_base, public async_writer_tag {
public:
    /**
     * @brief Constructor for queued writer base
     * @param wrapped_writer The underlying writer to delegate writes to
     * @param max_queue_size Maximum number of entries in the queue
     * @param decorator_name Name of the decorator (e.g., "async", "batch")
     * @throw std::invalid_argument if wrapped_writer is null
     */
    explicit queued_writer_base(std::unique_ptr<log_writer_interface> wrapped_writer,
                                std::size_t max_queue_size,
                                std::string_view decorator_name)
        : decorator_writer_base(std::move(wrapped_writer), decorator_name)
        , max_queue_size_(max_queue_size)
        , shutting_down_(false) {
    }

    /**
     * @brief Virtual destructor
     */
    ~queued_writer_base() override = default;

    /**
     * @brief Check if the writer is healthy
     * @return true if healthy, false otherwise
     */
    bool is_healthy() const override {
        return !shutting_down_ && wrapped().is_healthy();
    }

    /**
     * @brief Get the current queue size
     * @return Number of entries currently in the queue
     */
    std::size_t get_queue_size() const {
        std::lock_guard<std::mutex> lock(queue_mutex_);
        return get_container_size(queue_);
    }

    /**
     * @brief Get maximum queue size
     * @return Maximum allowed queue size
     */
    std::size_t get_max_queue_size() const {
        return max_queue_size_;
    }

protected:
    /**
     * @brief Try to enqueue an entry with overflow protection
     * @param entry The log entry to enqueue
     * @return common::VoidResult indicating success or queue_full error
     */
    common::VoidResult try_enqueue(const log_entry& entry) {
        if (max_queue_size_ == 0) {
            std::lock_guard<std::mutex> lock(queue_mutex_);
            return handle_overflow(entry);
        }

        // Fast-path overflow check avoids copying payloads when queue is already full.
        if (queue_full_.load(std::memory_order_relaxed)) {
            bool was_empty = false;
            {
                std::lock_guard<std::mutex> lock(queue_mutex_);
                const std::size_t current_size = get_container_size(queue_);
                if (current_size >= max_queue_size_) {
                    return handle_overflow(entry);
                }
                was_empty = (current_size == 0);
                enqueue_moved_entry(queue_, copy_log_entry(entry));
                queue_full_.store(current_size + 1 >= max_queue_size_,
                                  std::memory_order_relaxed);
            }
            on_entry_enqueued_outside_lock(was_empty);
            return common::ok();
        }

        // Copy entry outside queue_mutex_ to minimize lock hold time.
        log_entry copied = copy_log_entry(entry);

        bool was_empty = false;
        {
            std::lock_guard<std::mutex> lock(queue_mutex_);
            const std::size_t current_size = get_container_size(queue_);
            if (current_size >= max_queue_size_) {
                queue_full_.store(true, std::memory_order_relaxed);
                return handle_overflow(entry);
            }

            was_empty = (current_size == 0);
            enqueue_moved_entry(queue_, std::move(copied));
            queue_full_.store(current_size + 1 >= max_queue_size_,
                              std::memory_order_relaxed);
        }

        on_entry_enqueued_outside_lock(was_empty);
        return common::ok();
    }

    /**
     * @brief Handle queue overflow condition
     * @param entry The entry that couldn't be enqueued
     * @return Error result indicating queue full
     * @note Derived classes can override to implement custom overflow policies
     */
    virtual common::VoidResult handle_overflow(const log_entry& entry) {
        (void)entry;
        return make_logger_void_result(logger_error_code::queue_full, "Queue is full");
    }

    /**
     * @brief Called after an entry is successfully enqueued
     * @note Derived classes can override to implement notifications (e.g., condition variable)
     */
    virtual void on_entry_enqueued() {}

    /**
     * @brief Called outside queue_mutex_ after an entry is enqueued
     * @param was_empty True if the queue transitioned from empty to non-empty
     */
    virtual void on_entry_enqueued_outside_lock(bool was_empty) {
        (void)was_empty;
        on_entry_enqueued();
    }

    /**
     * @brief Get container size (specialization for std::queue)
     */
    template <typename T>
    static std::size_t get_container_size(const std::queue<T>& container) {
        return container.size();
    }

    /**
     * @brief Get container size (specialization for std::vector)
     */
    template <typename T>
    static std::size_t get_container_size(const std::vector<T>& container) {
        return container.size();
    }

    /**
     * @brief Enqueue moved entry (specialization for std::queue)
     */
    template <typename T>
    static void enqueue_moved_entry(std::queue<T>& container, T&& entry) {
        container.push(std::move(entry));
    }

    /**
     * @brief Enqueue moved entry (specialization for std::vector)
     */
    template <typename T>
    static void enqueue_moved_entry(std::vector<T>& container, T&& entry) {
        container.push_back(std::move(entry));
    }

    /**
     * @brief Enqueue entry (specialization for std::queue)
     */
    template <typename T>
    static void enqueue_entry(std::queue<T>& container, const log_entry& entry) {
        container.push(copy_log_entry(entry));
    }

    /**
     * @brief Enqueue entry (specialization for std::vector)
     */
    template <typename T>
    static void enqueue_entry(std::vector<T>& container, const log_entry& entry) {
        container.push_back(copy_log_entry(entry));
    }

    std::size_t max_queue_size_;

    mutable std::mutex queue_mutex_;
    Container queue_;

    std::atomic<bool> queue_full_{false};
    std::atomic<bool> shutting_down_;
};

} // namespace kcenon::logger
