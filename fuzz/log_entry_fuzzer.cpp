/*
 * libFuzzer harness exercising real logger_system production formatters
 * (json_formatter, logfmt_formatter, timestamp_formatter, template_formatter,
 * raw_formatter) over fuzz-generated log_entry payloads, categories, fields,
 * and source locations.
 */

#include <kcenon/logger/formatters/json_formatter.h>
#include <kcenon/logger/formatters/logfmt_formatter.h>
#include <kcenon/logger/formatters/raw_formatter.h>
#include <kcenon/logger/formatters/template_formatter.h>
#include <kcenon/logger/formatters/timestamp_formatter.h>
#include <kcenon/logger/interfaces/log_entry.h>

#include <chrono>
#include <cstddef>
#include <cstdint>
#include <cstdlib>
#include <limits>
#include <string>
#include <string_view>

namespace {

bool is_hex_digit(char c) noexcept {
    return (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F');
}

// Structural JSON object oracle: verifies outer braces, balanced quotes,
// valid JSON escape sequences, and absence of raw control chars (< 0x20)
// inside JSON string literals.
bool verify_json_object(std::string_view out) noexcept {
    if (out.size() < 2 || out.front() != '{' || out.back() != '}') {
        return false;
    }
    bool in_string = false;
    for (std::size_t i = 0; i < out.size(); ++i) {
        const unsigned char uc = static_cast<unsigned char>(out[i]);
        if (!in_string) {
            if (uc == '"') {
                in_string = true;
            } else if ((uc >= 'a' && uc <= 'z') || (uc >= 'A' && uc <= 'Z')) {
                // Only valid bare JSON keywords outside strings are true, false, null.
                if (out.substr(i, 4) == "true" || out.substr(i, 4) == "null") {
                    i += 3;
                } else if (out.substr(i, 5) == "false") {
                    i += 4;
                } else {
                    return false;
                }
            }
            continue;
        }
        if (uc < 0x20u) {
            return false;
        }
        if (uc == '"') {
            in_string = false;
            continue;
        }
        if (uc == '\\') {
            if (i + 1 >= out.size()) {
                return false;
            }
            const char esc = out[++i];
            if (esc == '"' || esc == '\\' || esc == '/' || esc == 'b' ||
                esc == 'f' || esc == 'n' || esc == 'r' || esc == 't') {
                continue;
            }
            if (esc == 'u') {
                if (i + 4 >= out.size()) {
                    return false;
                }
                for (std::size_t k = 1; k <= 4; ++k) {
                    if (!is_hex_digit(out[i + k])) {
                        return false;
                    }
                }
                i += 4;
                continue;
            }
            return false;
        }
    }
    return !in_string;
}

// Structural logfmt single-line oracle: verifies no unescaped CR/LF line breaks
// and balanced quoted values.
bool verify_logfmt_line(std::string_view out) noexcept {
    if (out.empty()) {
        return false;
    }
    bool in_quotes = false;
    for (std::size_t i = 0; i < out.size(); ++i) {
        const char c = out[i];
        if (c == '\n' || c == '\r') {
            return false;
        }
        if (in_quotes) {
            if (c == '\\') {
                if (i + 1 >= out.size()) {
                    return false;
                }
                ++i;
            } else if (c == '"') {
                in_quotes = false;
            }
        } else if (c == '"') {
            in_quotes = true;
        }
    }
    return !in_quotes;
}

using ::kcenon::logger::format_options;
using ::kcenon::logger::json_formatter;
using ::kcenon::logger::log_entry;
using ::kcenon::logger::log_level;
using ::kcenon::logger::logfmt_formatter;
using ::kcenon::logger::raw_formatter;
using ::kcenon::logger::template_formatter;
using ::kcenon::logger::timestamp_formatter;

class byte_cursor {
public:
    byte_cursor(const std::uint8_t* data, std::size_t size)
        : data_(data), size_(size) {}

    bool empty() const noexcept { return pos_ >= size_; }

    std::uint8_t next_u8() noexcept {
        if (pos_ >= size_) {
            return 0;
        }
        return data_[pos_++];
    }

    std::string next_string(std::size_t max_len) {
        if (pos_ >= size_) {
            return {};
        }
        std::size_t len = next_u8();
        if (len > max_len) {
            len = max_len;
        }
        const std::size_t avail = size_ - pos_;
        if (len > avail) {
            len = avail;
        }
        std::string out(reinterpret_cast<const char*>(data_ + pos_), len);
        pos_ += len;
        return out;
    }

    std::string rest_string(std::size_t max_len) {
        if (pos_ >= size_) {
            return {};
        }
        std::size_t len = size_ - pos_;
        if (len > max_len) {
            len = max_len;
        }
        std::string out(reinterpret_cast<const char*>(data_ + pos_), len);
        pos_ += len;
        return out;
    }

private:
    const std::uint8_t* data_;
    std::size_t size_;
    std::size_t pos_{0};
};

}  // namespace

extern "C" int LLVMFuzzerTestOneInput(const std::uint8_t* data, std::size_t size) {
    if (data == nullptr || size == 0) {
        return 0;
    }

    byte_cursor cur(data, size);
    const std::uint8_t flags = cur.next_u8();
    const auto level = static_cast<log_level>(flags % 6);
    const bool pretty = (flags & 0x08u) != 0;
    const bool include_loc = (flags & 0x10u) != 0;
    const bool include_tid = (flags & 0x20u) != 0;
    const bool include_ts = (flags & 0x40u) != 0;

    std::string file = cur.next_string(64);
    std::string func = cur.next_string(64);
    std::string category = cur.next_string(48);
    std::string tmpl = cur.next_string(96);
    std::string field_key = cur.next_string(32);
    std::string field_val = cur.next_string(64);
    std::string message = cur.rest_string(2048);

    const int line = static_cast<int>(cur.next_u8()) * 17;
    auto now = std::chrono::system_clock::now();

    log_entry entry(level, message, file, line, func, now);
    if (!category.empty()) {
        entry.category.emplace(category);
    }
    if (!field_key.empty()) {
        entry.fields.emplace();
        (*entry.fields)[field_key] = field_val;
        (*entry.fields)["int_field"] = static_cast<std::int64_t>(line) - 2048;
        (*entry.fields)["bool_field"] = pretty;
        const std::uint8_t num_mode = flags & 0x07u;
        double dval = static_cast<double>(line) * 0.125;
        if (num_mode == 5u) {
            dval = std::numeric_limits<double>::quiet_NaN();
        } else if (num_mode == 6u) {
            dval = std::numeric_limits<double>::infinity();
        } else if (num_mode == 7u) {
            dval = -std::numeric_limits<double>::infinity();
        }
        (*entry.fields)["double_field"] = dval;
    }

    format_options opts{};
    opts.pretty_print = pretty;
    opts.include_source_location = include_loc;
    opts.include_thread_id = include_tid;
    opts.include_timestamp = include_ts;
    opts.use_colors = false;

    json_formatter jf(opts);
    const std::string json_out = jf.format(entry);
    if (!verify_json_object(json_out)) {
        std::abort();
    }
    volatile std::size_t sink = json_out.size();

    logfmt_formatter lf(opts);
    const std::string logfmt_out = lf.format(entry);
    if (!verify_logfmt_line(logfmt_out)) {
        std::abort();
    }
    sink += logfmt_out.size();

    timestamp_formatter tsf(opts);
    sink += tsf.format(entry).size();

    raw_formatter rf;
    sink += rf.format(entry).size();

    if (!tmpl.empty()) {
        template_formatter tf(tmpl, opts);
        sink += tf.format(entry).size();
    }

    (void)sink;
    return 0;
}
