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
#include <string>
#include <string_view>

namespace {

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
    }

    format_options opts{};
    opts.pretty_print = pretty;
    opts.include_source_location = include_loc;
    opts.include_thread_id = include_tid;
    opts.include_timestamp = include_ts;
    opts.use_colors = false;

    json_formatter jf(opts);
    volatile std::size_t sink = jf.format(entry).size();

    logfmt_formatter lf(opts);
    sink += lf.format(entry).size();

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
