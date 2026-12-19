// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#pragma once

#include "../interfaces/log_entry.h"
#include "../interfaces/log_formatter_interface.h"
#include "../utils/time_utils.h"
#include "../utils/string_utils.h"
#include <charconv>
#include <cmath>
#include <cstddef>
#include <cstdio>
#include <string>
#include <string_view>
#include <type_traits>
#include <variant>
#include <version>

// Use common_system's standard interface
#include <kcenon/common/interfaces/logger_interface.h>

/**
 * @file json_formatter.h
 * @brief JSON formatter for structured logging
 *  kcenon
 * @since 1.2.0
 * @version Phase 3 - Code Quality Improvement
 *
 * @details Formats log messages as JSON objects for machine parsing and
 * integration with log aggregation systems (ELK, Splunk, CloudWatch, etc.).
 *
 * Output format:
 * {"timestamp":"2025-11-03T14:30:15.123Z","level":"INFO","thread_id":12345,"message":"App started"}
 *
 * With source location:
 * {"timestamp":"2025-11-03T14:30:15.123Z","level":"ERROR","thread_id":12345,"message":"Failed",
 *  "file":"network.cpp","line":42,"function":"connect"}
 *
 * @example Usage:
 * @code
 * auto formatter = std::make_unique<json_formatter>();
 * formatter->set_options({.pretty_print = true, .include_source_location = true});
 * auto writer = std::make_unique<file_writer>("app.json", std::move(formatter));
 * @endcode
 */

namespace kcenon::logger {

/**
 * @class json_formatter
 * @brief Formatter that outputs JSON-structured log messages
 *
 * @details Produces machine-readable JSON output suitable for log aggregation,
 * analysis tools, and automated processing. Supports both compact and
 * pretty-printed output formats.
 *
 * Features:
 * - ISO 8601 timestamp format (RFC 3339)
 * - Proper JSON escaping of special characters
 * - Optional pretty-printing for readability
 * - Structured source location information
 * - Compatible with JSON parsers and log aggregation systems
 *
 * Thread-safety: This formatter is stateless and thread-safe.
 *
 * @note This implementation provides basic JSON formatting without external
 * dependencies. For more complex JSON structures, consider integrating
 * nlohmann/json or similar libraries.
 *
 * @since 1.2.0
 */
class json_formatter : public log_formatter_interface {
public:
    /**
     * @brief Constructor with optional format options
     * @param opts Initial format options
     *
     * @note For JSON output, use_colors option is ignored
     *
     * @since 1.2.0
     */
    explicit json_formatter(const format_options& opts = format_options{}) {
        options_ = opts;
        // JSON doesn't support colors
        options_.use_colors = false;
    }

    /**
     * @brief Format a log entry to JSON string
     * @param entry The log entry to format
     * @return JSON-formatted string
     *
     * @details Produces a JSON object with fields:
     * - timestamp: ISO 8601 format (UTC)
     * - level: Log level as string
     * - thread_id: Thread ID as number
     * - message: Log message (escaped)
     * - file, line, function: Source location (if enabled)
     *
     * @note Thread-safe. Can be called concurrently.
     *
     * @since 1.2.0
     */
    std::string format(const log_entry& entry) const override {
        const std::string_view indent = options_.pretty_print ? "  " : "";
        const std::string_view newline = options_.pretty_print ? "\n" : "";

        std::string out;
        std::size_t estimated = entry.message.size() + 128;
        if (entry.fields) {
            estimated += entry.fields->size() * 32;
        }
        out.reserve(estimated);

        out.push_back('{');
        out.append(newline);

        bool first = true;
        auto begin_field = [&](std::string_view key) {
            if (!first) {
                out.push_back(',');
                out.append(newline);
            }
            out.append(indent);
            out.push_back('"');
            out.append(key);
            out.append("\":", 2);
            first = false;
        };

        // Timestamp (ISO 8601)
        if (options_.include_timestamp) {
            begin_field("timestamp");
            out.push_back('"');
            utils::time_utils::append_iso8601(out, entry.timestamp);
            out.push_back('"');
        }

        // Level
        if (options_.include_level) {
            begin_field("level");
            out.push_back('"');
            out.append(utils::string_utils::level_to_string_view(entry.level));
            out.push_back('"');
        }

        // Thread ID
        if (options_.include_thread_id && entry.thread_id) {
            begin_field("thread_id");
            out.push_back('"');
            utils::string_utils::append_escaped_json(out, std::string_view(*entry.thread_id));
            out.push_back('"');
        }

        // Message (always include)
        begin_field("message");
        out.push_back('"');
        utils::string_utils::append_escaped_json(out, std::string_view(entry.message));
        out.push_back('"');

        // Source location
        if (options_.include_source_location && entry.location) {
            const std::string_view file_path(entry.location->file);
            if (!file_path.empty()) {
                begin_field("file");
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, file_path);
                out.push_back('"');
            }

            if (entry.location->line > 0) {
                begin_field("line");
                append_integer(out, entry.location->line);
            }

            const std::string_view func(entry.location->function);
            if (!func.empty()) {
                begin_field("function");
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, func);
                out.push_back('"');
            }
        }

        // Category (if present)
        if (entry.category) {
            const std::string_view cat(*entry.category);
            if (!cat.empty()) {
                begin_field("category");
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, cat);
                out.push_back('"');
            }
        }

        // OpenTelemetry context (if present)
        if (entry.otel_ctx && entry.otel_ctx->is_valid()) {
            if (!entry.otel_ctx->trace_id.empty()) {
                begin_field("trace_id");
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, entry.otel_ctx->trace_id);
                out.push_back('"');
            }
            if (!entry.otel_ctx->span_id.empty()) {
                begin_field("span_id");
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, entry.otel_ctx->span_id);
                out.push_back('"');
            }
            if (!entry.otel_ctx->trace_flags.empty()) {
                begin_field("trace_flags");
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, entry.otel_ctx->trace_flags);
                out.push_back('"');
            }
        }

        // Structured fields (if present)
        if (entry.fields && !entry.fields->empty()) {
            for (const auto& [key, value] : *entry.fields) {
                if (!first) {
                    out.push_back(',');
                    out.append(newline);
                }
                out.append(indent);
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, key);
                out.append("\":", 2);
                format_value(out, value);
                first = false;
            }
        }

        out.append(newline);
        out.push_back('}');

        return out;
    }

    /**
     * @brief Get formatter name
     * @return "json_formatter"
     *
     * @since 1.2.0
     */
    std::string get_name() const override {
        return "json_formatter";
    }

private:
#if defined(__cpp_lib_to_chars) && __cpp_lib_to_chars >= 201611L
    template <typename T>
    static constexpr bool has_float_to_chars_v = requires(char* first, char* last, T value) {
        std::to_chars(first, last, value, std::chars_format::fixed, 6);
    };
#else
    template <typename T>
    static constexpr bool has_float_to_chars_v = false;
#endif

    template <typename IntT>
    static void append_integer(std::string& out, IntT value) {
        char buf[32];
        auto [ptr, ec] = std::to_chars(buf, buf + sizeof(buf), value);
        if (ec == std::errc{}) {
            out.append(buf, static_cast<std::size_t>(ptr - buf));
        }
    }

    static void append_double(std::string& out, double value) {
        if (!std::isfinite(value)) {
            out.append("null", 4);
            return;
        }
        if constexpr (has_float_to_chars_v<double>) {
            char buf[64];
            auto [ptr, ec] = std::to_chars(
                buf, buf + sizeof(buf), value, std::chars_format::fixed, 6);
            if (ec == std::errc{}) {
                out.append(buf, static_cast<std::size_t>(ptr - buf));
                return;
            }
            if (ec == std::errc::value_too_large) {
                std::string large(512, '\0');
                auto [lptr, lec] = std::to_chars(
                    large.data(), large.data() + large.size(), value,
                    std::chars_format::fixed, 6);
                if (lec == std::errc{}) {
                    out.append(large.data(), static_cast<std::size_t>(lptr - large.data()));
                    return;
                }
            }
        }
        char buf[64];
        const int n = std::snprintf(buf, sizeof(buf), "%.6f", value);
        if (n > 0) {
            const auto needed = static_cast<std::size_t>(n);
            if (needed < sizeof(buf)) {
                out.append(buf, needed);
            } else {
                std::string large(needed + 1, '\0');
                const int n2 = std::snprintf(large.data(), large.size(), "%.6f", value);
                if (n2 > 0) {
                    out.append(large.data(), static_cast<std::size_t>(n2));
                }
            }
        }
    }

    /**
     * @brief Format a log_value to JSON
     * @param out Output string
     * @param value Value to format
     */
    static void format_value(std::string& out, const log_value& value) {
        std::visit([&out](const auto& v) {
            using T = std::decay_t<decltype(v)>;
            if constexpr (std::is_same_v<T, std::string>) {
                out.push_back('"');
                utils::string_utils::append_escaped_json(out, v);
                out.push_back('"');
            } else if constexpr (std::is_same_v<T, bool>) {
                out.append(v ? "true" : "false");
            } else if constexpr (std::is_same_v<T, int64_t>) {
                append_integer(out, v);
            } else if constexpr (std::is_same_v<T, double>) {
                append_double(out, v);
            } else {
                append_integer(out, v);
            }
        }, value);
    }

    // Note: Formatting functions moved to utils::time_utils and utils::string_utils (Phase 3.4)
    // This reduces code duplication and improves maintainability.
};

} // namespace kcenon::logger
