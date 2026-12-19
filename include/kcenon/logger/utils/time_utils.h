// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file time_utils.h
 * @brief Time utility functions for timestamp formatting.
 *
 */

#pragma once

#include <chrono>
#include <cstddef>
#include <ctime>
#include <string>
#include <string_view>

namespace kcenon::logger::utils {

/**
 * @brief Time utility functions for timestamp formatting
 *
 * Provides thread-safe timestamp formatting functions in various formats
 * commonly used in logging systems.
 */
class time_utils {
public:
    /**
     * @brief Append formatted local timestamp (YYYY-MM-DD HH:MM:SS.mmm) to string
     * @param out Destination string buffer
     * @param tp Time point to format
     *
     * @note Uses a thread-local per-second cache for calendar formatting.
     */
    static void append_timestamp(
        std::string& out,
        const std::chrono::system_clock::time_point& tp
    ) {
        const auto secs_tp = std::chrono::floor<std::chrono::seconds>(tp);
        const auto sec_val = static_cast<std::time_t>(
            std::chrono::system_clock::to_time_t(secs_tp));
        const int ms = static_cast<int>(
            std::chrono::duration_cast<std::chrono::milliseconds>(tp - secs_tp).count());

        thread_local sec_cache cache{};
        if (!cache.valid || cache.sec != sec_val) {
            std::tm tm_buf{};
#ifdef _WIN32
            localtime_s(&tm_buf, &sec_val);
#else
            localtime_r(&sec_val, &tm_buf);
#endif
            const int year = tm_buf.tm_year + 1900;
            if (year >= 0 && year <= 9999) {
                write_4_digits(cache.text, year);
                cache.text[4] = '-';
                write_2_digits(cache.text + 5, tm_buf.tm_mon + 1);
                cache.text[7] = '-';
                write_2_digits(cache.text + 8, tm_buf.tm_mday);
                cache.text[10] = ' ';
                write_2_digits(cache.text + 11, tm_buf.tm_hour);
                cache.text[13] = ':';
                write_2_digits(cache.text + 14, tm_buf.tm_min);
                cache.text[16] = ':';
                write_2_digits(cache.text + 17, tm_buf.tm_sec);
                cache.len = 19;
            } else {
                cache.len = std::strftime(cache.text, sizeof(cache.text),
                                          "%Y-%m-%d %H:%M:%S", &tm_buf);
            }
            cache.sec = sec_val;
            cache.valid = true;
        }

        out.append(cache.text, cache.len);
        char ms_buf[4];
        ms_buf[0] = '.';
        write_3_digits(ms_buf + 1, ms);
        out.append(ms_buf, 4);
    }

    /**
     * @brief Format timestamp to human-readable format (YYYY-MM-DD HH:MM:SS.mmm)
     * @param tp Time point to format
     * @return Formatted timestamp string with millisecond precision
     *
     * Output format: "2025-11-03 14:30:15.123"
     *
     * @note Thread-safe. Uses platform-specific thread-safe time conversion.
     */
    static std::string format_timestamp(
        const std::chrono::system_clock::time_point& tp
    ) {
        std::string out;
        out.reserve(23);
        append_timestamp(out, tp);
        return out;
    }

    /**
     * @brief Append ISO 8601 UTC timestamp (YYYY-MM-DDTHH:MM:SS.mmmZ) to string
     * @param out Destination string buffer
     * @param tp Time point to format
     *
     * @note Uses a thread-local per-second cache for UTC calendar formatting.
     */
    static void append_iso8601(
        std::string& out,
        const std::chrono::system_clock::time_point& tp
    ) {
        const auto secs_tp = std::chrono::floor<std::chrono::seconds>(tp);
        const auto sec_val = static_cast<std::time_t>(
            std::chrono::system_clock::to_time_t(secs_tp));
        const int ms = static_cast<int>(
            std::chrono::duration_cast<std::chrono::milliseconds>(tp - secs_tp).count());

        thread_local sec_cache cache{};
        if (!cache.valid || cache.sec != sec_val) {
            std::tm tm_buf{};
#ifdef _WIN32
            gmtime_s(&tm_buf, &sec_val);
#else
            gmtime_r(&sec_val, &tm_buf);
#endif
            const int year = tm_buf.tm_year + 1900;
            if (year >= 0 && year <= 9999) {
                write_4_digits(cache.text, year);
                cache.text[4] = '-';
                write_2_digits(cache.text + 5, tm_buf.tm_mon + 1);
                cache.text[7] = '-';
                write_2_digits(cache.text + 8, tm_buf.tm_mday);
                cache.text[10] = 'T';
                write_2_digits(cache.text + 11, tm_buf.tm_hour);
                cache.text[13] = ':';
                write_2_digits(cache.text + 14, tm_buf.tm_min);
                cache.text[16] = ':';
                write_2_digits(cache.text + 17, tm_buf.tm_sec);
                cache.len = 19;
            } else {
                cache.len = std::strftime(cache.text, sizeof(cache.text),
                                          "%Y-%m-%dT%H:%M:%S", &tm_buf);
            }
            cache.sec = sec_val;
            cache.valid = true;
        }

        out.append(cache.text, cache.len);
        char ms_buf[5];
        ms_buf[0] = '.';
        write_3_digits(ms_buf + 1, ms);
        ms_buf[4] = 'Z';
        out.append(ms_buf, 5);
    }

    /**
     * @brief Format timestamp to ISO 8601 / RFC 3339 format with UTC timezone
     * @param tp Time point to format
     * @return ISO 8601 formatted timestamp string
     *
     * Output format: "2025-11-03T14:30:15.123Z"
     *
     * @note Thread-safe. Always outputs in UTC (Z timezone indicator).
     * @note Compatible with JSON parsers and log aggregation systems (ELK, Splunk, etc.)
     */
    static std::string format_iso8601(
        const std::chrono::system_clock::time_point& tp
    ) {
        std::string out;
        out.reserve(24);
        append_iso8601(out, tp);
        return out;
    }

    /**
     * @brief Format timestamp to compact format (YYYYMMDDHHMMSSmmm)
     * @param tp Time point to format
     * @return Compact timestamp string without separators
     *
     * Output format: "20251103143015123"
     *
     * @note Useful for filename generation and sorting.
     * @note Thread-safe.
     */
    static std::string format_compact(
        const std::chrono::system_clock::time_point& tp
    ) {
        const auto secs_tp = std::chrono::floor<std::chrono::seconds>(tp);
        const auto sec_val = static_cast<std::time_t>(
            std::chrono::system_clock::to_time_t(secs_tp));
        const int ms = static_cast<int>(
            std::chrono::duration_cast<std::chrono::milliseconds>(tp - secs_tp).count());

        thread_local sec_cache cache{};
        if (!cache.valid || cache.sec != sec_val) {
            std::tm tm_buf{};
#ifdef _WIN32
            localtime_s(&tm_buf, &sec_val);
#else
            localtime_r(&sec_val, &tm_buf);
#endif
            const int year = tm_buf.tm_year + 1900;
            if (year >= 0 && year <= 9999) {
                write_4_digits(cache.text, year);
                write_2_digits(cache.text + 4, tm_buf.tm_mon + 1);
                write_2_digits(cache.text + 6, tm_buf.tm_mday);
                write_2_digits(cache.text + 8, tm_buf.tm_hour);
                write_2_digits(cache.text + 10, tm_buf.tm_min);
                write_2_digits(cache.text + 12, tm_buf.tm_sec);
                cache.len = 14;
            } else {
                cache.len = std::strftime(cache.text, sizeof(cache.text),
                                          "%Y%m%d%H%M%S", &tm_buf);
            }
            cache.sec = sec_val;
            cache.valid = true;
        }

        std::string out;
        out.reserve(cache.len + 3);
        out.append(cache.text, cache.len);
        char ms_buf[3];
        write_3_digits(ms_buf, ms);
        out.append(ms_buf, 3);
        return out;
    }

    /**
     * @brief Format timestamp for file rotation (YYYYMMDD or YYYYMMDD_HH)
     * @param tp Time point to format
     * @param include_hour Whether to include hour in the format
     * @return Formatted timestamp suitable for file naming
     *
     * Output formats:
     * - Without hour: "20251103"
     * - With hour: "20251103_14"
     *
     * @note Useful for rotating file writers.
     * @note Thread-safe.
     */
    static std::string format_for_rotation(
        const std::chrono::system_clock::time_point& tp,
        bool include_hour = false
    ) {
        auto time_t = std::chrono::system_clock::to_time_t(tp);
        std::tm tm_buf{};

#ifdef _WIN32
        localtime_s(&tm_buf, &time_t);
#else
        localtime_r(&time_t, &tm_buf);
#endif

        const int year = tm_buf.tm_year + 1900;
        if (year >= 0 && year <= 9999) {
            std::string out(include_hour ? 11U : 8U, '\0');
            write_4_digits(out.data(), year);
            write_2_digits(out.data() + 4, tm_buf.tm_mon + 1);
            write_2_digits(out.data() + 6, tm_buf.tm_mday);
            if (include_hour) {
                out[8] = '_';
                write_2_digits(out.data() + 9, tm_buf.tm_hour);
            }
            return out;
        }

        char buffer[32];
        if (include_hour) {
            std::strftime(buffer, sizeof(buffer), "%Y%m%d_%H", &tm_buf);
        } else {
            std::strftime(buffer, sizeof(buffer), "%Y%m%d", &tm_buf);
        }

        return std::string(buffer);
    }

    /**
     * @brief Get current system time as time_point
     * @return Current time_point
     *
     * @note Convenience function for getting current time.
     */
    static std::chrono::system_clock::time_point now() {
        return std::chrono::system_clock::now();
    }

private:
    struct sec_cache {
        std::time_t sec{0};
        bool valid{false};
        std::size_t len{0};
        char text[24]{};
    };

    static void write_2_digits(char* dst, int value) noexcept {
        dst[0] = static_cast<char>('0' + (value / 10) % 10);
        dst[1] = static_cast<char>('0' + (value % 10));
    }

    static void write_3_digits(char* dst, int value) noexcept {
        dst[0] = static_cast<char>('0' + (value / 100) % 10);
        dst[1] = static_cast<char>('0' + (value / 10) % 10);
        dst[2] = static_cast<char>('0' + (value % 10));
    }

    static void write_4_digits(char* dst, int value) noexcept {
        dst[0] = static_cast<char>('0' + (value / 1000) % 10);
        dst[1] = static_cast<char>('0' + (value / 100) % 10);
        dst[2] = static_cast<char>('0' + (value / 10) % 10);
        dst[3] = static_cast<char>('0' + (value % 10));
    }
};

} // namespace kcenon::logger::utils
