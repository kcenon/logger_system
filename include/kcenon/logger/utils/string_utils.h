// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file string_utils.h
 * @brief String utility functions for log formatting and conversion.
 *
 */

#pragma once

#include <cstddef>
#include <string>
#include <string_view>

// Use common_system's standard interface
#include <kcenon/common/interfaces/logger_interface.h>

namespace kcenon::logger::utils {

// Type alias for log_level
using log_level = common::interfaces::log_level;

/**
 * @brief String utility functions for log formatting and conversion
 *
 * Provides common string manipulation functions used across formatters
 * and writers, including escaping, conversion, and extraction utilities.
 */
class string_utils {
public:
    /**
     * @brief Convert log level to human-readable string_view
     * @param level Log level to convert
     * @return Static string_view representation of log level
     *
     * @note Zero-allocation, constexpr, thread-safe, and stateless.
     */
    static constexpr std::string_view level_to_string_view(log_level level) noexcept {
        if (level == log_level::critical) return "CRITICAL";
        if (level == log_level::error)    return "ERROR";
        if (level == log_level::warning)  return "WARNING";
        if (level == log_level::info)     return "INFO";
        if (level == log_level::debug)    return "DEBUG";
        if (level == log_level::trace)    return "TRACE";
        if (level == log_level::off)      return "OFF";
        return "UNKNOWN";
    }

    /**
     * @brief Convert log level to human-readable string
     * @param level Log level to convert
     * @return String representation of log level
     *
     * Output format: "CRITICAL", "ERROR", "WARNING", "INFO", "DEBUG", "TRACE", "OFF"
     *
     * @note Thread-safe and stateless.
     */
    static std::string level_to_string(log_level level) {
        return std::string(level_to_string_view(level));
    }

    /**
     * @brief Convert log level to ANSI color code string_view
     * @param level Log level to convert
     * @param use_colors Whether to return colors (if false, returns empty view)
     * @return ANSI escape sequence view for the log level color
     *
     * @note Zero-allocation, constexpr, thread-safe, and stateless.
     */
    static constexpr std::string_view level_to_color_view(log_level level, bool use_colors = true) noexcept {
        if (!use_colors) {
            return {};
        }

        if (level == log_level::critical) return "\033[1;35m"; // Bright Magenta
        if (level == log_level::error)    return "\033[1;31m"; // Bright Red
        if (level == log_level::warning)  return "\033[1;33m"; // Bright Yellow
        if (level == log_level::info)     return "\033[1;32m"; // Bright Green
        if (level == log_level::debug)    return "\033[1;36m"; // Bright Cyan
        if (level == log_level::trace)    return "\033[37m";   // White
        if (level == log_level::off)      return "\033[90m";   // Dark Gray
        return {};
    }

    /**
     * @brief Convert log level to ANSI color code
     * @param level Log level to convert
     * @param use_colors Whether to return colors (if false, returns empty string)
     * @return ANSI escape sequence for the log level color
     *
     * Color mapping:
     * - CRITICAL/FATAL: Bright Magenta
     * - ERROR: Bright Red
     * - WARNING: Bright Yellow
     * - INFO: Bright Green
     * - DEBUG: Bright Cyan
     * - TRACE: White
     *
     * @note Use with "\033[0m" to reset color after output.
     * @note Thread-safe and stateless.
     */
    static std::string level_to_color(log_level level, bool use_colors = true) {
        return std::string(level_to_color_view(level, use_colors));
    }

    /**
     * @brief ANSI color reset sequence
     * @return ANSI escape sequence to reset colors
     *
     * @note Use after colored output to reset terminal colors.
     */
    static const char* color_reset() {
        return "\033[0m";
    }

    /**
     * @brief Append JSON-escaped text directly into destination string
     * @param out Destination buffer
     * @param str Source string_view to escape
     *
     * @note Uses a fast scan path that performs a single bulk append when no
     *       characters require escaping.
     */
    static void append_escaped_json(std::string& out, std::string_view str) {
        std::size_t first_special = 0;
        const std::size_t len = str.size();
        while (first_special < len && !needs_json_escape(str[first_special])) {
            ++first_special;
        }

        if (first_special == len) {
            out.append(str);
            return;
        }

        if (first_special > 0) {
            out.append(str.data(), first_special);
        }

        static constexpr char kHexDigits[] = "0123456789abcdef";
        std::size_t chunk_start = first_special;
        for (std::size_t i = first_special; i < len; ++i) {
            const char c = str[i];
            if (!needs_json_escape(c)) {
                continue;
            }
            if (i > chunk_start) {
                out.append(str.data() + chunk_start, i - chunk_start);
            }
            switch (c) {
                case '"':  out.append("\\\"", 2); break;
                case '\\': out.append("\\\\", 2); break;
                case '/':  out.append("\\/", 2); break;
                case '\b': out.append("\\b", 2); break;
                case '\f': out.append("\\f", 2); break;
                case '\n': out.append("\\n", 2); break;
                case '\r': out.append("\\r", 2); break;
                case '\t': out.append("\\t", 2); break;
                default: {
                    const auto uc = static_cast<unsigned char>(c);
                    const char esc[6] = {
                        '\\', 'u', '0', '0',
                        kHexDigits[(uc >> 4) & 0x0F],
                        kHexDigits[uc & 0x0F]
                    };
                    out.append(esc, 6);
                    break;
                }
            }
            chunk_start = i + 1;
        }
        if (chunk_start < len) {
            out.append(str.data() + chunk_start, len - chunk_start);
        }
    }

    /**
     * @brief Escape special characters for JSON
     * @param str String to escape
     * @return JSON-escaped string safe for inclusion in JSON documents
     *
     * Escaped characters:
     * - quote, backslash, forward slash
     * - backspace, form feed, newline, carriage return, tab
     * - Control characters (0x00-0x1F) as uXXXX hex escapes
     *
     * @note Thread-safe. Creates a new string with escaped content.
     * @note Compatible with JSON parsers and log aggregation systems.
     */
    static std::string escape_json(std::string_view str) {
        const std::size_t len = str.size();
        std::size_t first_special = 0;
        while (first_special < len && !needs_json_escape(str[first_special])) {
            ++first_special;
        }
        if (first_special == len) {
            return std::string(str);
        }

        std::string out;
        out.reserve(len + 8);
        append_escaped_json(out, str);
        return out;
    }

    /**
     * @brief Escape special characters for XML
     * @param str String to escape
     * @return XML-escaped string safe for inclusion in XML documents
     *
     * Escaped characters:
     * - & -> &amp;
     * - < -> &lt;
     * - > -> &gt;
     * - " -> &quot;
     * - ' -> &apos;
     *
     * @note Thread-safe. Creates a new string with escaped content.
     */
    static std::string escape_xml(std::string_view str) {
        std::size_t first_special = 0;
        const std::size_t len = str.size();
        while (first_special < len) {
            const char c = str[first_special];
            if (c == '&' || c == '<' || c == '>' || c == '"' || c == '\'') {
                break;
            }
            ++first_special;
        }
        if (first_special == len) {
            return std::string(str);
        }

        std::string out;
        out.reserve(len + 8);
        if (first_special > 0) {
            out.append(str.data(), first_special);
        }
        std::size_t chunk_start = first_special;
        for (std::size_t i = first_special; i < len; ++i) {
            std::string_view rep;
            switch (str[i]) {
                case '&':  rep = "&amp;"; break;
                case '<':  rep = "&lt;"; break;
                case '>':  rep = "&gt;"; break;
                case '"':  rep = "&quot;"; break;
                case '\'': rep = "&apos;"; break;
                default:   continue;
            }
            if (i > chunk_start) {
                out.append(str.data() + chunk_start, i - chunk_start);
            }
            out.append(rep);
            chunk_start = i + 1;
        }
        if (chunk_start < len) {
            out.append(str.data() + chunk_start, len - chunk_start);
        }
        return out;
    }

    /**
     * @brief Extract filename view from full file path without allocation
     * @param file_path Full path to file (may include directories)
     * @return Filename view without directory components
     */
    static constexpr std::string_view extract_filename_view(std::string_view file_path) noexcept {
        if (file_path.empty()) {
            return file_path;
        }

        const size_t pos = file_path.find_last_of("/\\");
        if (pos != std::string_view::npos) {
            return file_path.substr(pos + 1);
        }

        return file_path;
    }

    /**
     * @brief Extract filename from full file path
     * @param file_path Full path to file (may include directories)
     * @return Just the filename without directory components
     *
     * Examples:
     * - "/path/to/file.cpp" -> "file.cpp"
     * - "C:\\path\\to\\file.cpp" -> "file.cpp"
     * - "file.cpp" -> "file.cpp"
     *
     * @note Works with both Unix (/) and Windows (\) path separators.
     * @note Thread-safe.
     */
    static std::string extract_filename(std::string_view file_path) {
        return std::string(extract_filename_view(file_path));
    }

    /**
     * @brief Trim whitespace from both ends of string
     * @param str String to trim
     * @return Trimmed string
     *
     * @note Removes spaces, tabs, newlines, and other whitespace characters.
     * @note Thread-safe. Creates a new string.
     */
    static std::string trim(const std::string& str) {
        const char* whitespace = " \t\n\r\f\v";

        size_t start = str.find_first_not_of(whitespace);
        if (start == std::string::npos) {
            return "";  // String is all whitespace
        }

        size_t end = str.find_last_not_of(whitespace);
        return str.substr(start, end - start + 1);
    }

    /**
     * @brief Convert string to lowercase
     * @param str String to convert
     * @return Lowercase version of string
     *
     * @note Only converts ASCII characters (A-Z → a-z).
     * @note Thread-safe. Creates a new string.
     */
    static std::string to_lower(const std::string& str) {
        std::string result = str;
        for (char& c : result) {
            if (c >= 'A' && c <= 'Z') {
                c = c + ('a' - 'A');
            }
        }
        return result;
    }

    /**
     * @brief Convert string to uppercase
     * @param str String to convert
     * @return Uppercase version of string
     *
     * @note Only converts ASCII characters (a-z → A-Z).
     * @note Thread-safe. Creates a new string.
     */
    static std::string to_upper(const std::string& str) {
        std::string result = str;
        for (char& c : result) {
            if (c >= 'a' && c <= 'z') {
                c = c - ('a' - 'A');
            }
        }
        return result;
    }

    /**
     * @brief Replace all occurrences of a substring
     * @param str Source string
     * @param from Substring to replace
     * @param to Replacement substring
     * @return String with all replacements made
     *
     * @note If 'from' is empty, returns original string.
     * @note Thread-safe. Creates a new string.
     */
    static std::string replace_all(
        const std::string& str,
        const std::string& from,
        const std::string& to
    ) {
        if (from.empty()) {
            return str;
        }

        std::string result = str;
        size_t pos = 0;

        while ((pos = result.find(from, pos)) != std::string::npos) {
            result.replace(pos, from.length(), to);
            pos += to.length();
        }

        return result;
    }

private:
    static constexpr bool needs_json_escape(char c) noexcept {
        const auto uc = static_cast<unsigned char>(c);
        return uc < 0x20 || c == '"' || c == '\\' || c == '/';
    }
};

} // namespace kcenon::logger::utils
