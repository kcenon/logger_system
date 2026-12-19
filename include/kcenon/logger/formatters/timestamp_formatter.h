// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#pragma once

#include "../interfaces/log_formatter_interface.h"
#include "../utils/time_utils.h"
#include "../utils/string_utils.h"
#include <charconv>
#include <cstddef>
#include <string>
#include <string_view>

// Use common_system's standard interface
#include <kcenon/common/interfaces/logger_interface.h>

/**
 * @file timestamp_formatter.h
 * @brief Default human-readable formatter with timestamps
 *  kcenon
 * @since 1.2.0
 * @version Phase 3 - Code Quality Improvement
 *
 * @details Implements the default log formatting style used by the logger system.
 * Produces human-readable output with timestamp, level, message, and optional
 * source location information.
 *
 * Output format:
 * [YYYY-MM-DD HH:MM:SS.mmm] [LEVEL] [thread:TID] message [file:line in function()]
 *
 * @example Output:
 * [2025-11-03 14:30:15.123] [INFO] [thread:12345] Application started
 * [2025-11-03 14:30:16.456] [ERROR] [thread:12345] Connection failed [network.cpp:42 in connect()]
 */

namespace kcenon::logger {

/**
 * @class timestamp_formatter
 * @brief Default formatter with human-readable timestamp format
 *
 * @details Provides the traditional log format with timestamps, levels,
 * and optional source location. This is the default formatter used by
 * the logger system and is optimized for human readability.
 *
 * Features:
 * - Millisecond-precision timestamps
 * - Color-coded log levels (if enabled)
 * - Thread ID tracking
 * - Source location information (file, line, function)
 * - Automatic filename extraction from paths
 *
 * Thread-safety: This formatter is stateless and thread-safe.
 *
 * @since 1.2.0
 */
class timestamp_formatter : public log_formatter_interface {
public:
    /**
     * @brief Constructor with optional format options
     * @param opts Initial format options
     *
     * @since 1.2.0
     */
    explicit timestamp_formatter(const format_options& opts = format_options{}) {
        options_ = opts;
    }

    /**
     * @brief Format a log entry to human-readable string
     * @param entry The log entry to format
     * @return Formatted string with timestamp, level, message, and location
     *
     * @details Produces output in the format:
     * [YYYY-MM-DD HH:MM:SS.mmm] [LEVEL] [thread:TID] message [file:line in function()]
     *
     * @note Thread-safe. Can be called concurrently.
     *
     * @since 1.2.0
     */
    std::string format(const log_entry& entry) const override {
        std::string out;
        std::size_t estimated = entry.message.size() + 64;
        if (options_.include_source_location && entry.location) {
            estimated += entry.location->function.size() + 32;
        }
        out.reserve(estimated);

        // Timestamp
        if (options_.include_timestamp) {
            out.push_back('[');
            utils::time_utils::append_timestamp(out, entry.timestamp);
            out.append("] ", 2);
        }

        // Level (with color)
        if (options_.include_level) {
            if (options_.use_colors) {
                out.append(utils::string_utils::level_to_color_view(entry.level, true));
            }
            out.push_back('[');
            out.append(utils::string_utils::level_to_string_view(entry.level));
            out.append("] ", 2);
            if (options_.use_colors) {
                out.append(utils::string_utils::color_reset());
            }
        }

        // Thread ID
        if (options_.include_thread_id && entry.thread_id) {
            out.append("[thread:", 8);
            out.append(std::string_view(*entry.thread_id));
            out.append("] ", 2);
        }

        // Message
        out.append(std::string_view(entry.message));

        // Source location
        if (options_.include_source_location && entry.location) {
            out.append(" [", 2);

            const std::string_view file_path(entry.location->file);
            if (!file_path.empty()) {
                out.append(utils::string_utils::extract_filename_view(file_path));
                out.push_back(':');
                char line_buf[16];
                auto [ptr, ec] = std::to_chars(
                    line_buf, line_buf + sizeof(line_buf), entry.location->line);
                if (ec == std::errc{}) {
                    out.append(line_buf, static_cast<std::size_t>(ptr - line_buf));
                }
            }

            const std::string_view func(entry.location->function);
            if (!func.empty()) {
                out.append(" in ", 4);
                out.append(func);
                out.append("()", 2);
            }

            out.push_back(']');
        }

        return out;
    }

    /**
     * @brief Get formatter name
     * @return "timestamp_formatter"
     *
     * @since 1.2.0
     */
    std::string get_name() const override {
        return "timestamp_formatter";
    }

private:
    // Note: Formatting functions moved to utils::time_utils and utils::string_utils (Phase 3.4)
    // This reduces code duplication and improves maintainability.
};

} // namespace kcenon::logger
