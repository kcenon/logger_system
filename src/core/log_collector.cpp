// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file log_collector.cpp
 * @brief Asynchronous log collector implementation with jthread compatibility
 *
 * This implementation uses C++20 std::jthread with std::stop_token for
 * cooperative cancellation where available, with fallback to std::thread
 * for environments without jthread support (e.g., libc++).
 *
 * @since 1.3.0 - Refactored to use jthread compatibility layer
 */

#include <kcenon/logger/core/log_collector.h>
#include <kcenon/logger/writers/base_writer.h>
#include <kcenon/logger/interfaces/log_entry.h>
#include <kcenon/common/interfaces/logger_interface.h>

#include "../impl/async/jthread_compat.h"

#include <algorithm>
#include <array>
#include <atomic>
#include <condition_variable>
#include <cstdint>
#include <cstdio>
#include <functional>
#include <memory>
#include <mutex>
#include <optional>
#include <string_view>
#include <thread>
#include <utility>
#include <vector>

namespace kcenon::logger {

// Type alias for log_level
using log_level = common::interfaces::log_level;

namespace {

/**
 * @brief Contiguous chunked bounded FIFO queue for log_entry storage.
 *
 * Uses 64-entry chunks with a small recycled chunk cache to stay L2-cache-friendly,
 * avoid per-entry heap allocations performed by std::deque on libstdc++ when
 * sizeof(log_entry) > 512, and avoid preallocating max_capacity slots upfront.
 */
class bounded_log_ring {
public:
    explicit bounded_log_ring(std::size_t max_cap)
        : max_capacity_(max_cap) {}

    ~bounded_log_ring() {
        // Iteratively unwind chunk lists to avoid deep recursive destruction.
        while (head_) {
            auto next = std::move(head_->next);
            head_ = std::move(next);
        }
        while (free_list_) {
            auto next = std::move(free_list_->next);
            free_list_ = std::move(next);
        }
    }

    bounded_log_ring(const bounded_log_ring&) = delete;
    bounded_log_ring& operator=(const bounded_log_ring&) = delete;

    [[nodiscard]] bool empty() const noexcept { return count_ == 0; }
    [[nodiscard]] std::size_t size() const noexcept { return count_; }
    [[nodiscard]] bool full() const noexcept { return count_ >= max_capacity_; }

    void push(log_entry&& entry) {
        if (!tail_ || tail_->tail == kChunkCapacity) {
            auto next_chunk = acquire_chunk();
            if (!head_) {
                head_ = std::move(next_chunk);
                tail_ = head_.get();
            } else {
                tail_->next = std::move(next_chunk);
                tail_ = tail_->next.get();
            }
        }
        tail_->slots[tail_->tail++].emplace(std::move(entry));
        ++count_;
    }

    [[nodiscard]] log_entry& front() noexcept {
        return *head_->slots[head_->head];
    }

    void pop() noexcept {
        head_->slots[head_->head++].reset();
        --count_;
        if (head_->head == head_->tail) {
            if (head_.get() == tail_) {
                // Keep the single chunk in place and reset indices when empty.
                head_->head = 0;
                head_->tail = 0;
            } else {
                auto finished = std::move(head_);
                head_ = std::move(finished->next);
                release_chunk(std::move(finished));
            }
        }
    }

private:
    static constexpr std::size_t kChunkCapacity = 64;
    static constexpr std::size_t kMaxCachedChunks = 4;

    struct chunk {
        std::array<std::optional<log_entry>, kChunkCapacity> slots{};
        std::size_t head = 0;
        std::size_t tail = 0;
        std::unique_ptr<chunk> next;
    };

    std::unique_ptr<chunk> acquire_chunk() {
        if (free_list_) {
            auto c = std::move(free_list_);
            free_list_ = std::move(c->next);
            --free_count_;
            c->head = 0;
            c->tail = 0;
            c->next.reset();
            return c;
        }
        return std::make_unique<chunk>();
    }

    void release_chunk(std::unique_ptr<chunk> c) noexcept {
        if (free_count_ < kMaxCachedChunks) {
            c->head = 0;
            c->tail = 0;
            c->next = std::move(free_list_);
            free_list_ = std::move(c);
            ++free_count_;
        }
    }

    std::unique_ptr<chunk> head_;
    chunk* tail_ = nullptr;
    std::unique_ptr<chunk> free_list_;
    std::size_t free_count_ = 0;
    std::size_t count_ = 0;
    std::size_t max_capacity_ = 0;
};

} // namespace

/**
 * @brief Shared state for log processing - survives impl destruction
 *
 * This structure holds all the data that the worker needs to access.
 * By using shared_ptr, the worker can safely access this data even after
 * the impl object starts destruction, preventing use-after-free bugs.
 */
struct log_collector_shared_state {
    using writer_list = std::vector<std::weak_ptr<log_writer_interface>>;

    bounded_log_ring queue;
    mutable std::mutex queue_mutex;
    std::condition_variable drained_cv;
    std::condition_variable queue_cv;
    bool stopping = false;          // Protected by queue_mutex.
    bool processing_batch = false;  // Protected by queue_mutex, like queue.
    std::size_t flush_waiters = 0;  // Protected by queue_mutex.
    std::atomic<bool> queue_full{false};
    std::shared_ptr<const writer_list> writers_snapshot;
    std::mutex writers_mutex;
    std::atomic<std::uint64_t> writers_generation{1};
    const std::size_t batch_size;
    const std::size_t buffer_size;

    explicit log_collector_shared_state(std::size_t buffer_sz, std::size_t batch_sz)
        : queue(buffer_sz)
        , writers_snapshot(std::make_shared<writer_list>())
        , batch_size(batch_sz)
        , buffer_size(buffer_sz) {
        queue_full.store(buffer_sz == 0, std::memory_order_relaxed);
    }
};

/**
 * @brief Worker thread for log processing with jthread compatibility
 *
 * Uses std::jthread where available, falls back to std::thread with
 * manual stop mechanism otherwise.
 */
class log_collector_jthread_worker {
public:
    explicit log_collector_jthread_worker(std::shared_ptr<log_collector_shared_state> state)
        : state_(std::move(state))
        , running_(false)
    {}

    ~log_collector_jthread_worker() {
        stop();
    }

    void start() {
        if (running_.exchange(true, std::memory_order_acq_rel)) {
            return;  // Already started
        }

        if (state_) {
            std::lock_guard<std::mutex> lock(state_->queue_mutex);
            state_->stopping = false;
        }

#if LOGGER_HAS_JTHREAD
        // Capture state by shared_ptr - survives worker destruction
        auto state = state_;
        thread_ = async::compat_jthread([state](std::stop_token stop_token) {
            worker_loop(state, stop_token);
        });
#else
        // Create worker thread with manual stop source
        // Note: We use the stop_source created by compat_jthread to ensure
        // request_stop() correctly signals the worker loop
        auto state = state_;
        thread_ = async::compat_jthread([state](async::simple_stop_source& stop) {
            worker_loop(state, stop);
        });
#endif
    }

    void stop() {
        if (!running_.exchange(false, std::memory_order_acq_rel)) {
            return;  // Already stopped
        }

        if (state_) {
            std::lock_guard<std::mutex> lock(state_->queue_mutex);
            state_->stopping = true;
        }

        // Request stop
        thread_.request_stop();

        // Wake up the worker in case it's waiting
        if (state_) {
            state_->queue_cv.notify_all();
        }

        // Wait for thread to finish
        thread_.join();
    }

    void notify_work() {
        if (state_) {
            state_->queue_cv.notify_one();
        }
    }

    [[nodiscard]] bool is_running() const noexcept {
        return running_.load(std::memory_order_acquire);
    }

    static void resolve_writers(
        const std::shared_ptr<log_collector_shared_state>& state,
        std::vector<std::shared_ptr<log_writer_interface>>& resolved_writers) {
        resolved_writers.clear();
        if (!state) {
            return;
        }

        std::shared_ptr<const log_collector_shared_state::writer_list> weak_writers;
        {
            std::lock_guard<std::mutex> lock(state->writers_mutex);
            weak_writers = state->writers_snapshot;
        }

        if (!weak_writers || weak_writers->empty()) {
            return;
        }

        resolved_writers.reserve(weak_writers->size());
        for (const auto& weak_writer : *weak_writers) {
            if (auto writer = weak_writer.lock()) {
                resolved_writers.push_back(std::move(writer));
            }
        }
    }

private:
    static void extract_batch_locked(
        const std::shared_ptr<log_collector_shared_state>& state,
        std::vector<log_entry>& batch) {
        const std::size_t count = std::min(state->batch_size, state->queue.size());
        batch.reserve(count);
        while (!state->queue.empty() && batch.size() < state->batch_size) {
            batch.push_back(std::move(state->queue.front()));
            state->queue.pop();
        }
        state->queue_full.store(state->queue.full(), std::memory_order_relaxed);
        state->processing_batch = !batch.empty();
    }

    template <typename StopToken>
    static void worker_loop(std::shared_ptr<log_collector_shared_state> state,
                           StopToken& stop_token) {
        if (!state) {
            return;
        }

        std::vector<log_entry> batch;
        batch.reserve(state->batch_size);
        std::vector<std::shared_ptr<log_writer_interface>> resolved_writers;
        std::uint64_t cached_writers_gen = 0;
        bool have_resolved_writers = false;

        while (true) {
            batch.clear();

            bool queue_became_idle = false;
            {
                std::unique_lock<std::mutex> lock(state->queue_mutex);
                if (state->queue.empty() || state->stopping || stop_token.stop_requested()) {
                    if (state->processing_batch) {
                        state->processing_batch = false;
                        if (state->flush_waiters > 0 && state->queue.empty()) {
                            lock.unlock();
                            state->drained_cv.notify_all();
                        }
                    }
                    queue_became_idle = true;
                } else {
                    extract_batch_locked(state, batch);
                }
            }

            if (queue_became_idle) {
                // Release strong writer refs outside queue_mutex when idle.
                resolved_writers.clear();
                have_resolved_writers = false;

                std::unique_lock<std::mutex> lock(state->queue_mutex);
                state->queue_cv.wait(lock, [&state, &stop_token]() {
                    return state->stopping || stop_token.stop_requested() ||
                           !state->queue.empty();
                });

                if (state->stopping || stop_token.stop_requested()) {
                    break;
                }

                if (state->queue.empty()) {
                    continue;
                }

                extract_batch_locked(state, batch);
            }

            const std::uint64_t current_gen =
                state->writers_generation.load(std::memory_order_acquire);
            if (!have_resolved_writers || current_gen != cached_writers_gen) {
                resolve_writers(state, resolved_writers);
                cached_writers_gen = current_gen;
                have_resolved_writers = true;
            }

            for (const auto& entry : batch) {
                for (const auto& writer : resolved_writers) {
                    try {
                        writer->write(entry);
                    } catch (...) {
                        // Swallow exceptions to prevent thread termination
                    }
                }
            }
        }

        resolved_writers.clear();
        bool notify_drained = false;
        {
            std::lock_guard<std::mutex> lock(state->queue_mutex);
            state->processing_batch = false;
            notify_drained = (state->flush_waiters > 0 && state->queue.empty());
        }
        if (notify_drained) {
            state->drained_cv.notify_all();
        }
    }

private:
    std::shared_ptr<log_collector_shared_state> state_;
    async::compat_jthread thread_;
    std::atomic<bool> running_;
};

class log_collector::impl {
public:
    explicit impl(std::size_t buffer_size, std::size_t batch_size)
        : state_(std::make_shared<log_collector_shared_state>(buffer_size, batch_size))
        , worker_(std::make_unique<log_collector_jthread_worker>(state_)) {
    }

    ~impl() {
        stop();
    }

    bool enqueue(log_level level,
                 const std::string& message,
                 const std::string& file,
                 int line,
                 const std::string& function,
                 const std::chrono::system_clock::time_point& timestamp) {
        if (state_->queue_full.load(std::memory_order_relaxed)) {
            bool still_full = false;
            {
                std::lock_guard<std::mutex> lock(state_->queue_mutex);
                still_full = state_->queue.full();
                if (!still_full) {
                    state_->queue_full.store(false, std::memory_order_relaxed);
                }
            }
            if (still_full) {
                record_drop();
                return false;
            }
        }

        // Construct log_entry outside queue_mutex to minimize lock hold time.
        log_entry entry(level, std::string_view(message), timestamp);
        if (!file.empty() || line != 0 || !function.empty()) {
            entry.location.emplace(std::string_view(file), line, std::string_view(function));
        }
        return enqueue(std::move(entry));
    }

    bool enqueue(log_entry&& entry) {
        bool full = false;
        bool was_empty = false;
        {
            std::lock_guard<std::mutex> lock(state_->queue_mutex);

            if (state_->queue.full()) {
                full = true;
                state_->queue_full.store(true, std::memory_order_relaxed);
            } else {
                was_empty = state_->queue.empty();
                state_->queue.push(std::move(entry));
                state_->queue_full.store(state_->queue.full(), std::memory_order_relaxed);
            }
        }

        if (full) {
            record_drop();
            return false;
        }

        // Notify worker only on empty -> non-empty transitions outside the lock
        if (was_empty && worker_) {
            worker_->notify_work();
        }
        return true;
    }

    void add_writer(std::shared_ptr<log_writer_interface> writer) {
        if (!writer) {
            return;
        }
        std::lock_guard<std::mutex> lock(state_->writers_mutex);
        auto next = std::make_shared<log_collector_shared_state::writer_list>();
        next->reserve(state_->writers_snapshot->size() + 1);
        for (const auto& weak_existing : *state_->writers_snapshot) {
            if (auto locked = weak_existing.lock()) {
                if (locked.get() == writer.get()) {
                    return;
                }
                next->push_back(weak_existing);
            }
        }
        next->push_back(std::move(writer));
        state_->writers_snapshot = std::move(next);
        state_->writers_generation.fetch_add(1, std::memory_order_release);
    }

    void clear_writers() {
        std::lock_guard<std::mutex> lock(state_->writers_mutex);
        state_->writers_snapshot =
            std::make_shared<log_collector_shared_state::writer_list>();
        state_->writers_generation.fetch_add(1, std::memory_order_release);
    }

    void start() {
        if (worker_) {
            worker_->start();
        }
    }

    void stop() {
        // Stop the worker thread first
        if (worker_) {
            worker_->stop();
        }

        // Drain remaining entries
        drain_queue();

        // Flush all writers
        flush_writers();
    }

    void flush() {
        // A dequeued batch is still in flight until every writer has received it.
        // Flushing writers earlier can leave those writes buffered after return.
        {
            std::unique_lock<std::mutex> lock(state_->queue_mutex);
            if (!state_->queue.empty() || state_->processing_batch) {
                ++state_->flush_waiters;
                struct waiter_guard {
                    std::size_t& count;
                    ~waiter_guard() { --count; }
                } guard{state_->flush_waiters};

                state_->drained_cv.wait(lock, [this] {
                    return state_->queue.empty() && !state_->processing_batch;
                });
            }
        }

        // Flush all writers
        flush_writers();
    }

    [[nodiscard]] std::pair<std::size_t, std::size_t> get_queue_metrics() const {
        std::lock_guard<std::mutex> lock(state_->queue_mutex);
        return {state_->queue.size(), state_->buffer_size};
    }

private:
    void record_drop() {
        const std::uint64_t dropped =
            dropped_messages_.fetch_add(1, std::memory_order_relaxed) + 1;

        // Log warning periodically (every 100 dropped messages) to avoid spam
        if (dropped % 100 == 1) {
            std::fprintf(stderr, "[WARNING] Log queue full: %llu messages dropped total\n",
                       static_cast<unsigned long long>(dropped));
        }
    }

    void drain_queue() {
        std::vector<log_entry> remaining;
        {
            std::lock_guard<std::mutex> lock(state_->queue_mutex);
            remaining.reserve(state_->queue.size());
            while (!state_->queue.empty()) {
                remaining.push_back(std::move(state_->queue.front()));
                state_->queue.pop();
            }
            state_->queue_full.store(state_->queue.full(), std::memory_order_relaxed);
            state_->processing_batch = !remaining.empty();
        }

        if (!remaining.empty()) {
            std::vector<std::shared_ptr<log_writer_interface>> resolved_writers;
            log_collector_jthread_worker::resolve_writers(state_, resolved_writers);
            for (const auto& entry : remaining) {
                for (const auto& writer : resolved_writers) {
                    try {
                        writer->write(entry);
                    } catch (...) {
                        // Swallow exceptions to prevent issues
                    }
                }
            }
        }

        bool should_notify = false;
        {
            std::lock_guard<std::mutex> lock(state_->queue_mutex);
            state_->processing_batch = false;
            should_notify = (state_->flush_waiters > 0);
        }
        if (should_notify) {
            state_->drained_cv.notify_all();
        }
    }

    void flush_writers() {
        std::vector<std::shared_ptr<log_writer_interface>> resolved_writers;
        log_collector_jthread_worker::resolve_writers(state_, resolved_writers);

        for (auto& writer : resolved_writers) {
            try {
                writer->flush();
            } catch (...) {
                // Swallow exceptions during flush
            }
        }
    }

private:
    std::shared_ptr<log_collector_shared_state> state_;
    std::unique_ptr<log_collector_jthread_worker> worker_;
    std::atomic<std::uint64_t> dropped_messages_{0};
};

// log_collector public interface implementation

log_collector::log_collector(std::size_t buffer_size, std::size_t batch_size)
    : pimpl_(std::make_unique<impl>(buffer_size, batch_size)) {
}

log_collector::~log_collector() = default;

bool log_collector::enqueue(log_level level,
                           const std::string& message,
                           const std::string& file,
                           int line,
                           const std::string& function,
                           const std::chrono::system_clock::time_point& timestamp) {
    return pimpl_->enqueue(level, message, file, line, function, timestamp);
}

bool log_collector::enqueue(log_entry&& entry) {
    return pimpl_->enqueue(std::move(entry));
}

void log_collector::add_writer(std::shared_ptr<log_writer_interface> writer) {
    pimpl_->add_writer(writer);
}

void log_collector::clear_writers() {
    pimpl_->clear_writers();
}

void log_collector::start() {
    pimpl_->start();
}

void log_collector::stop() {
    pimpl_->stop();
}

void log_collector::flush() {
    pimpl_->flush();
}

std::pair<std::size_t, std::size_t> log_collector::get_queue_metrics() const {
    return pimpl_->get_queue_metrics();
}

} // namespace kcenon::logger
