// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/core/log_collector.h>
#include <kcenon/logger/core/thread_integration_detector.h>
#include <kcenon/logger/core/unified_log_context.h>
#include <kcenon/logger/backends/standalone_backend.h>
#include <kcenon/logger/sampling/log_sampler.h>

#ifdef LOGGER_WITH_ANALYSIS
#include <kcenon/logger/analysis/realtime_log_analyzer.h>
#endif  // LOGGER_WITH_ANALYSIS

// Note: thread_system_backend was removed in Issue #225
// thread_system is now optional and standalone_backend is the default

#include <kcenon/logger/interfaces/log_writer_interface.h>
#include <kcenon/logger/interfaces/log_filter_interface.h>
#include <kcenon/logger/interfaces/log_entry.h>
#include <kcenon/common/patterns/result.h>

#include <algorithm>
#include <atomic>
#include <chrono>
#include <iostream>
#include <shared_mutex>
#include <type_traits>
#include <unordered_map>
#include <vector>

namespace kcenon::logger {

// Type alias for log_level
using log_level = common::interfaces::log_level;

namespace {
/**
 * @brief Check if a log level meets the minimum threshold
 *
 * log_level uses ascending severity:
 * trace(0) < debug(1) < info(2) < warning(3) < error(4) < critical(5)
 * → Use >= comparison (higher number = more severe)
 *
 * @param level The log level to check
 * @param minimum The minimum threshold level
 * @return true if the message should be logged
 *
 * @example if minimum=warning(3), log warning(3), error(4), critical(5)
 *          but skip trace(0), debug(1), info(2)
 */
bool meets_threshold(log_level level, log_level minimum) {
    return static_cast<int>(level) >= static_cast<int>(minimum);
}
} // namespace

// Simple implementation class for logger PIMPL
class logger::impl {
public:
    struct writer_snapshot {
        std::vector<std::shared_ptr<log_writer_interface>> writers;
        std::unordered_map<std::string, std::shared_ptr<log_writer_interface>> named_writers;
    };

    bool async_mode_;
    std::size_t buffer_size_;
    std::atomic<bool> running_{false};
    std::atomic<bool> metrics_enabled_{false};
    std::atomic<log_level> min_level_;
    std::atomic<bool> has_filter_{false};
    std::atomic<bool> has_sampler_{false};
    std::atomic<bool> router_possibly_active_{false};
#ifdef LOGGER_WITH_ANALYSIS
    std::atomic<bool> has_analyzer_{false};
#endif
    std::shared_ptr<const writer_snapshot> writers_snapshot_;
    mutable std::shared_mutex writers_mutex_;  // Protects writers_snapshot_ updates
    std::unique_ptr<backends::integration_backend> backend_;  // Integration backend
    std::unique_ptr<log_collector> collector_;  // Async log collector for async mode
    std::unique_ptr<log_filter_interface> filter_;  // Global filter for log entries
    mutable std::shared_mutex filter_mutex_;  // Protects filter_ from concurrent access
    std::unique_ptr<log_router> router_;  // Log router for message routing
    mutable std::shared_mutex router_mutex_;  // Protects router_ from concurrent access

#ifdef LOGGER_WITH_ANALYSIS
    // Real-time analysis
    std::unique_ptr<analysis::realtime_log_analyzer> realtime_analyzer_;  // Real-time log analyzer
    mutable std::shared_mutex analyzer_mutex_;  // Protects realtime_analyzer_
#endif  // LOGGER_WITH_ANALYSIS

    // Unified context for structured logging (consolidates all context types)
    unified_log_context context_;  // Unified context (thread-safe internally)

    // Log sampling
    std::unique_ptr<sampling::log_sampler> sampler_;  // Log sampler for volume reduction
    mutable std::shared_mutex sampler_mutex_;  // Protects sampler_

    // Emergency flush support (for signal handlers)
    static constexpr size_t emergency_buffer_size_ = 8192;
    mutable char emergency_buffer_[emergency_buffer_size_];  // Static buffer for emergency use
    std::atomic<size_t> emergency_buffer_used_{0};  // Track how much is used
    std::atomic<int> emergency_fd_{-1};  // File descriptor for emergency writes

    impl(bool async, std::size_t buffer_size, std::unique_ptr<backends::integration_backend> backend)
        : async_mode_(async), buffer_size_(buffer_size),
          min_level_(log_level::info),
          writers_snapshot_(std::make_shared<writer_snapshot>()),
          backend_(std::move(backend)),
          router_(std::make_unique<log_router>()) {
        // Auto-detect backend if not provided
        // Users can provide thread_system_backend or other backends via constructor
        if (!backend_) {
            backend_ = std::make_unique<backends::standalone_backend>();
        }

        // Initialize backend if required
        if (backend_->requires_initialization()) {
            backend_->initialize();
        }

        // Create log collector for async mode
        if (async_mode_) {
            collector_ = std::make_unique<log_collector>(buffer_size_);
        }
    }

    ~impl() {
        if (backend_) {
            backend_->shutdown();
        }
    }

    std::shared_ptr<const writer_snapshot> snapshot_writers() const {
        std::shared_lock<std::shared_mutex> lock(writers_mutex_);
        return writers_snapshot_;
    }

    bool passes_filter_and_sampler(const log_entry& entry) const {
        if (has_filter_.load(std::memory_order_relaxed)) {
            std::shared_lock<std::shared_mutex> filter_lock(filter_mutex_);
            if (filter_ && !filter_->should_log(entry)) {
                return false;
            }
        }

        if (has_sampler_.load(std::memory_order_relaxed)) {
            std::shared_lock<std::shared_mutex> sampler_lock(sampler_mutex_);
            if (sampler_ && sampler_->is_enabled() && !sampler_->should_sample(entry)) {
                return false;
            }
        }

        return true;
    }

#ifdef LOGGER_WITH_ANALYSIS
    void run_analyzer_if_enabled(const log_entry& entry) const {
        if (!has_analyzer_.load(std::memory_order_relaxed)) {
            return;
        }
        std::shared_lock<std::shared_mutex> lock(analyzer_mutex_);
        if (realtime_analyzer_) {
            analysis::analyzed_log_entry analyzed_entry;
            analyzed_entry.level = entry.level;
            analyzed_entry.message = entry.message.to_string();
            analyzed_entry.timestamp = entry.timestamp;
            if (entry.location) {
                analyzed_entry.source_file = entry.location->file.to_string();
                analyzed_entry.source_line = entry.location->line;
                analyzed_entry.function_name = entry.location->function.to_string();
            } else {
                analyzed_entry.source_line = 0;
            }
            realtime_analyzer_->analyze(analyzed_entry);
        }
    }
#endif  // LOGGER_WITH_ANALYSIS

    void dispatch_routed_writers(const log_entry& entry,
                                 const std::vector<std::string>& routed_writer_names) const {
        if (routed_writer_names.empty()) {
            return;
        }
        auto snap = snapshot_writers();
        if (!snap) {
            return;
        }
        for (const auto& writer_name : routed_writer_names) {
            auto it = snap->named_writers.find(writer_name);
            if (it != snap->named_writers.end() && it->second) {
                it->second->write(entry);
            }
        }
    }

    /**
     * @brief Dispatch log entry to writers with routing support while preserving metadata
     * @param entry Log entry containing message, level, timestamp, and optional metadata
     */
    void dispatch_to_writers(const log_entry& entry) const {
        std::vector<std::string> routed_writer_names;
        bool is_exclusive = false;
        if (router_possibly_active_.load(std::memory_order_relaxed)) {
            std::shared_lock<std::shared_mutex> lock(router_mutex_);
            if (router_) {
                is_exclusive = router_->is_exclusive_routing();
                if (is_exclusive) {
                    routed_writer_names = router_->get_writers_for_log(entry);
                }
            }
        }

        if (is_exclusive) {
            // Exclusive mode: only send to matched routes (drop if none match)
            dispatch_routed_writers(entry, routed_writer_names);
        } else {
            // Non-exclusive mode: send to all writers via immutable CoW snapshot
            auto snap = snapshot_writers();
            if (!snap) {
                return;
            }
            for (const auto& writer : snap->writers) {
                if (writer) {
                    writer->write(entry);
                }
            }
        }
    }

    void emit_entry(log_entry&& entry) const {
#ifdef LOGGER_WITH_ANALYSIS
        run_analyzer_if_enabled(entry);
#endif  // LOGGER_WITH_ANALYSIS

        if (async_mode_ && collector_) {
            if (router_possibly_active_.load(std::memory_order_relaxed)) {
                bool is_exclusive = false;
                std::vector<std::string> routed_writer_names;
                {
                    std::shared_lock<std::shared_mutex> lock(router_mutex_);
                    if (router_) {
                        is_exclusive = router_->is_exclusive_routing();
                        if (is_exclusive) {
                            routed_writer_names = router_->get_writers_for_log(entry);
                        }
                    }
                }
                if (is_exclusive) {
                    dispatch_routed_writers(entry, routed_writer_names);
                    return;
                }
            }
            collector_->enqueue(std::move(entry));
            return;
        }

        dispatch_to_writers(entry);
    }

    void log_entry_internal(log_entry&& entry) const {
        if (!passes_filter_and_sampler(entry)) {
            return;
        }

        const bool record_metrics = metrics_enabled_.load(std::memory_order_relaxed);
        std::chrono::high_resolution_clock::time_point start_time;
        if (record_metrics) {
            start_time = std::chrono::high_resolution_clock::now();
        }

        emit_entry(std::move(entry));

        if (record_metrics) {
            const auto end_time = std::chrono::high_resolution_clock::now();
            const auto duration = std::chrono::duration_cast<std::chrono::nanoseconds>(
                end_time - start_time);
            metrics::record_message_logged(
                static_cast<std::uint64_t>(std::max<std::int64_t>(0, duration.count())));
        }
    }
};

logger::logger(bool async, std::size_t buffer_size, std::unique_ptr<backends::integration_backend> backend)
    : pimpl_(std::make_unique<impl>(async, buffer_size, std::move(backend))) {
    // Initialize logger with configuration
}

logger::~logger() {
    if (pimpl_ && pimpl_->running_.load(std::memory_order_acquire)) {
        stop();
    }
}

common::VoidResult logger::start() {
    if (pimpl_) {
        bool expected = false;
        if (pimpl_->running_.compare_exchange_strong(expected, true, std::memory_order_acq_rel)) {
            // Start async collector if in async mode
            if (pimpl_->async_mode_ && pimpl_->collector_) {
                // Register all existing writers with the collector
                auto snap = pimpl_->snapshot_writers();
                if (snap) {
                    for (const auto& writer : snap->writers) {
                        if (writer) {
                            pimpl_->collector_->add_writer(writer);
                        }
                    }
                }

                // Start the background processing thread
                pimpl_->collector_->start();
            }
        }
    }
    return common::ok();
}

common::VoidResult logger::stop() {
    if (pimpl_ && pimpl_->running_.load(std::memory_order_acquire)) {
        // Stop async collector if in async mode
        // The collector's stop() drains the queue and flushes writers automatically
        if (pimpl_->async_mode_ && pimpl_->collector_) {
            pimpl_->collector_->stop();
            pimpl_->collector_->clear_writers();
        } else {
            // Synchronous mode: manually flush writers
            flush();
        }

        pimpl_->running_.store(false, std::memory_order_release);
    }
    return common::ok();
}

bool logger::is_running() const {
    return pimpl_ && pimpl_->running_.load(std::memory_order_acquire);
}

common::VoidResult logger::add_writer(log_writer_ptr writer) {
    if (pimpl_ && writer) {
        std::shared_ptr<log_writer_interface> shared_writer(std::move(writer));

        {
            std::lock_guard<std::shared_mutex> lock(pimpl_->writers_mutex_);
            auto next = std::make_shared<impl::writer_snapshot>(*pimpl_->writers_snapshot_);
            next->writers.push_back(shared_writer);
            pimpl_->writers_snapshot_ = std::move(next);
        }

        // Register with collector if in async mode and running
        if (pimpl_->async_mode_ && pimpl_->collector_ &&
            pimpl_->running_.load(std::memory_order_acquire)) {
            pimpl_->collector_->add_writer(shared_writer);
        }
    }
    return common::ok();
}

common::VoidResult logger::add_writer(const std::string& name, log_writer_ptr writer) {
    if (!pimpl_) {
        return common::make_error<std::monostate>(
            static_cast<int>(logger_error_code::invalid_configuration),
            "Logger not initialized",
            "logger_system");
    }
    if (!writer) {
        return common::make_error<std::monostate>(
            static_cast<int>(logger_error_code::invalid_argument),
            "Writer cannot be null",
            "logger_system");
    }

    std::shared_ptr<log_writer_interface> shared_writer(std::move(writer));

    {
        std::lock_guard<std::shared_mutex> lock(pimpl_->writers_mutex_);
        auto next = std::make_shared<impl::writer_snapshot>(*pimpl_->writers_snapshot_);
        next->writers.push_back(shared_writer);
        if (!name.empty()) {
            next->named_writers[name] = shared_writer;
        }
        pimpl_->writers_snapshot_ = std::move(next);
    }

    // Register with collector if in async mode and running
    if (pimpl_->async_mode_ && pimpl_->collector_ &&
        pimpl_->running_.load(std::memory_order_acquire)) {
        pimpl_->collector_->add_writer(shared_writer);
    }

    return common::ok();
}

common::VoidResult logger::clear_writers() {
    if (pimpl_) {
        {
            std::lock_guard<std::shared_mutex> lock(pimpl_->writers_mutex_);
            pimpl_->writers_snapshot_ = std::make_shared<impl::writer_snapshot>();
        }

        // Clear collectors writers if in async mode
        if (pimpl_->async_mode_ && pimpl_->collector_) {
            pimpl_->collector_->clear_writers();
        }
    }
    return common::ok();
}

bool logger::remove_writer(const std::string& name) {
    if (!pimpl_ || name.empty()) {
        return false;
    }

    std::lock_guard<std::shared_mutex> lock(pimpl_->writers_mutex_);

    auto it = pimpl_->writers_snapshot_->named_writers.find(name);
    if (it == pimpl_->writers_snapshot_->named_writers.end()) {
        return false;
    }

    auto writer_to_remove = it->second;
    auto next = std::make_shared<impl::writer_snapshot>(*pimpl_->writers_snapshot_);

    // Remove from named_writers map
    next->named_writers.erase(name);

    // Remove from writers vector
    auto vec_it = std::find(next->writers.begin(), next->writers.end(), writer_to_remove);
    if (vec_it != next->writers.end()) {
        next->writers.erase(vec_it);
    }

    pimpl_->writers_snapshot_ = std::move(next);

    // Note: Cannot remove from collector's writers list as it doesn't support removal
    // The writer will be skipped during iteration if it's no longer valid

    return true;
}

log_writer_interface* logger::get_writer(const std::string& name) {
    if (!pimpl_ || name.empty()) {
        return nullptr;
    }

    auto snap = pimpl_->snapshot_writers();
    if (!snap) {
        return nullptr;
    }

    auto it = snap->named_writers.find(name);
    if (it != snap->named_writers.end() && it->second) {
        return it->second.get();
    }

    return nullptr;
}

// =========================================================================
// ILogger interface implementation (common::interfaces::ILogger)
// =========================================================================

common::VoidResult logger::log(common::interfaces::log_level level,
                               const std::string& message) {
    if (!pimpl_ || !meets_threshold(level, pimpl_->min_level_.load(std::memory_order_relaxed))) {
        return common::ok();
    }

    pimpl_->log_entry_internal(log_entry(level, std::string_view(message)));
    return common::ok();
}

common::VoidResult logger::log(common::interfaces::log_level level,
                               std::string_view message,
                               const common::source_location& loc) {
    if (!pimpl_ || !meets_threshold(level, pimpl_->min_level_.load(std::memory_order_relaxed))) {
        return common::ok();
    }

    const char* file = loc.file_name() ? loc.file_name() : "";
    const char* func = loc.function_name() ? loc.function_name() : "";
    pimpl_->log_entry_internal(log_entry(
        level, message, std::string_view(file),
        static_cast<int>(loc.line()), std::string_view(func)));
    return common::ok();
}

common::VoidResult logger::log(const common::interfaces::log_entry& entry) {
    if (!pimpl_ || !meets_threshold(entry.level, pimpl_->min_level_.load(std::memory_order_relaxed))) {
        return common::ok();
    }

    const auto ts = (entry.timestamp.time_since_epoch().count() != 0)
                        ? entry.timestamp
                        : std::chrono::system_clock::now();
    if (!entry.file.empty() || entry.line != 0 || !entry.function.empty()) {
        pimpl_->log_entry_internal(log_entry(
            entry.level, std::string_view(entry.message),
            std::string_view(entry.file), entry.line,
            std::string_view(entry.function), ts));
    } else {
        pimpl_->log_entry_internal(log_entry(
            entry.level, std::string_view(entry.message), ts));
    }

    return common::ok();
}

bool logger::is_enabled(common::interfaces::log_level level) const {
    return pimpl_ && meets_threshold(level, pimpl_->min_level_.load());
}

common::VoidResult logger::set_level(common::interfaces::log_level level) {
    if (!pimpl_) {
        return common::make_error<std::monostate>(
            static_cast<int>(logger_error_code::invalid_configuration),
            "Logger not initialized",
            "logger_system");
    }

    pimpl_->min_level_.store(level);
    return common::ok();
}

common::interfaces::log_level logger::get_level() const {
    if (pimpl_) {
        return pimpl_->min_level_.load();
    }
    return common::interfaces::log_level::info;
}

common::VoidResult logger::flush() {
    if (!pimpl_) {
        return common::make_error<std::monostate>(
            static_cast<int>(logger_error_code::invalid_configuration),
            "Logger not initialized",
            "logger_system");
    }

    if (pimpl_->async_mode_ && pimpl_->collector_) {
        // Async mode: collector handles both queue draining and writer flushing
        pimpl_->collector_->flush();
    } else {
        // Synchronous mode: manually flush writers
        auto snap = pimpl_->snapshot_writers();
        if (snap) {
            for (const auto& writer : snap->writers) {
                if (writer) {
                    writer->flush();
                }
            }
        }
    }

    return common::ok();
}

common::VoidResult logger::enable_metrics_collection(bool enable) {
    if (!pimpl_) {
        return make_logger_void_result(logger_error_code::invalid_argument, "Logger not initialized");
    }

    pimpl_->metrics_enabled_.store(enable, std::memory_order_relaxed);
    if (!enable) {
        metrics::g_logger_stats.reset();
    }

    return common::ok();
}

bool logger::is_metrics_collection_enabled() const {
    return pimpl_ && pimpl_->metrics_enabled_.load(std::memory_order_relaxed);
}

result<logger_metrics> logger::get_current_metrics() const {
    if (!pimpl_) {
        return result<logger_metrics>{
            logger_error_code::invalid_argument,
            "Logger not initialized"};
    }

    if (!pimpl_->metrics_enabled_.load(std::memory_order_relaxed)) {
        return result<logger_metrics>{
            logger_error_code::invalid_argument,
            "Metrics collection is not enabled"};
    }

    // Return a copy of the current global metrics (thread-safe because of copy constructor)
    // Use static factory method to avoid constructor ambiguity
    return result<logger_metrics>::ok_value(metrics::g_logger_stats);
}

// Emergency flush support implementation (critical_logger_interface)

int logger::get_emergency_fd() const {
    if (!pimpl_) {
        return -1;
    }
    return pimpl_->emergency_fd_.load(std::memory_order_acquire);
}

const char* logger::get_emergency_buffer() const {
    if (!pimpl_) {
        return nullptr;
    }
    return pimpl_->emergency_buffer_;
}

size_t logger::get_emergency_buffer_size() const {
    if (!pimpl_) {
        return 0;
    }
    return pimpl_->emergency_buffer_used_.load(std::memory_order_acquire);
}

// Filter support implementation

void logger::set_filter(std::unique_ptr<log_filter_interface> filter) {
    if (pimpl_) {
        std::lock_guard<std::shared_mutex> lock(pimpl_->filter_mutex_);
        pimpl_->filter_ = std::move(filter);
        pimpl_->has_filter_.store(pimpl_->filter_ != nullptr, std::memory_order_relaxed);
    }
}

bool logger::has_filter() const {
    if (!pimpl_) {
        return false;
    }
    std::shared_lock<std::shared_mutex> lock(pimpl_->filter_mutex_);
    return pimpl_->filter_ != nullptr;
}

// Routing support implementation

log_router& logger::get_router() {
    if (!pimpl_) {
        throw std::runtime_error("Logger not initialized");
    }
    pimpl_->router_possibly_active_.store(true, std::memory_order_relaxed);
    std::shared_lock<std::shared_mutex> lock(pimpl_->router_mutex_);
    return *pimpl_->router_;
}

const log_router& logger::get_router() const {
    if (!pimpl_) {
        throw std::runtime_error("Logger not initialized");
    }
    std::shared_lock<std::shared_mutex> lock(pimpl_->router_mutex_);
    return *pimpl_->router_;
}

void logger::set_router(std::unique_ptr<log_router> router) {
    if (pimpl_ && router) {
        std::lock_guard<std::shared_mutex> lock(pimpl_->router_mutex_);
        pimpl_->router_ = std::move(router);
        pimpl_->router_possibly_active_.store(true, std::memory_order_relaxed);
    }
}

bool logger::has_routing() const {
    if (!pimpl_) {
        return false;
    }
    std::shared_lock<std::shared_mutex> lock(pimpl_->router_mutex_);
    // Check if router has any routes configured by checking if get_writers_for_log
    // returns anything for a test entry
    return pimpl_->router_ != nullptr;
}

// =========================================================================
// Structured logging API implementation
// =========================================================================

structured_log_builder logger::log_structured(log_level level) {
    // Get context fields from unified_log_context (thread-safe internally)
    log_fields ctx_fields;
    if (pimpl_ && !pimpl_->context_.empty()) {
        ctx_fields = pimpl_->context_.to_fields();
    }

    // Capture by value since we need the fields to outlive this scope
    return structured_log_builder(
        level,
        [this, level](log_entry&& entry) {
            if (!pimpl_ || !meets_threshold(level, pimpl_->min_level_.load(std::memory_order_relaxed))) {
                return;
            }

            // Apply filter if set
            if (pimpl_->has_filter_.load(std::memory_order_relaxed)) {
                std::shared_lock<std::shared_mutex> filter_lock(pimpl_->filter_mutex_);
                if (pimpl_->filter_ && !pimpl_->filter_->should_log(entry)) {
                    return;
                }
            }

            pimpl_->emit_entry(std::move(entry));
        },
        ctx_fields.empty() ? nullptr : &ctx_fields
    );
}

// =========================================================================
// Unified Context API implementation
// =========================================================================

unified_log_context& logger::context() {
    // unified_log_context is thread-safe internally, no external locking needed
    return pimpl_->context_;
}

const unified_log_context& logger::context() const {
    return pimpl_->context_;
}

// Legacy context API (set_context, remove_context) removed.
// Use context().set(key, value) and context().remove(key) instead.

// =========================================================================
// Real-time analysis implementation (optional, requires LOGGER_WITH_ANALYSIS)
// =========================================================================

#ifdef LOGGER_WITH_ANALYSIS
void logger::set_realtime_analyzer(std::unique_ptr<analysis::realtime_log_analyzer> analyzer) {
    if (pimpl_) {
        std::lock_guard<std::shared_mutex> lock(pimpl_->analyzer_mutex_);
        pimpl_->realtime_analyzer_ = std::move(analyzer);
        pimpl_->has_analyzer_.store(pimpl_->realtime_analyzer_ != nullptr, std::memory_order_relaxed);
    }
}

analysis::realtime_log_analyzer* logger::get_realtime_analyzer() {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->analyzer_mutex_);
        return pimpl_->realtime_analyzer_.get();
    }
    return nullptr;
}

const analysis::realtime_log_analyzer* logger::get_realtime_analyzer() const {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->analyzer_mutex_);
        return pimpl_->realtime_analyzer_.get();
    }
    return nullptr;
}

bool logger::has_realtime_analysis() const {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->analyzer_mutex_);
        return pimpl_->realtime_analyzer_ != nullptr;
    }
    return false;
}
#endif  // LOGGER_WITH_ANALYSIS

// =========================================================================
// Log sampling implementation
// =========================================================================

void logger::set_sampler(std::unique_ptr<sampling::log_sampler> sampler) {
    if (pimpl_) {
        std::lock_guard<std::shared_mutex> lock(pimpl_->sampler_mutex_);
        pimpl_->sampler_ = std::move(sampler);
        pimpl_->has_sampler_.store(pimpl_->sampler_ != nullptr, std::memory_order_relaxed);
    }
}

sampling::log_sampler* logger::get_sampler() {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->sampler_mutex_);
        return pimpl_->sampler_.get();
    }
    return nullptr;
}

const sampling::log_sampler* logger::get_sampler() const {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->sampler_mutex_);
        return pimpl_->sampler_.get();
    }
    return nullptr;
}

bool logger::has_sampling() const {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->sampler_mutex_);
        return pimpl_->sampler_ != nullptr && pimpl_->sampler_->is_enabled();
    }
    return false;
}

sampling::sampling_stats logger::get_sampling_stats() const {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->sampler_mutex_);
        if (pimpl_->sampler_) {
            return pimpl_->sampler_->get_stats();
        }
    }
    return sampling::sampling_stats{};
}

void logger::reset_sampling_stats() {
    if (pimpl_) {
        std::shared_lock<std::shared_mutex> lock(pimpl_->sampler_mutex_);
        if (pimpl_->sampler_) {
            pimpl_->sampler_->reset_stats();
        }
    }
}

} // namespace kcenon::logger
