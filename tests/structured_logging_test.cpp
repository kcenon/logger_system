// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include <gtest/gtest.h>
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/core/structured_log_builder.h>
#include <kcenon/logger/core/log_context_scope.h>
#include <kcenon/logger/core/unified_log_context.h>
#include <kcenon/logger/core/scoped_context_guard.h>
#include <kcenon/logger/interfaces/log_entry.h>
#include <kcenon/logger/formatters/json_formatter.h>
#include <kcenon/logger/formatters/logfmt_formatter.h>
#include <kcenon/logger/formatters/template_formatter.h>
#include <kcenon/logger/writers/base_writer.h>
#include <kcenon/common/patterns/result.h>

#include <atomic>
#include <thread>
#include <chrono>
#include <vector>
#include <mutex>

using namespace kcenon::logger;
using namespace kcenon::common;
using namespace std::chrono_literals;
namespace ci = kcenon::common::interfaces;
// Use kcenon::common::interfaces::log_level for comparisons with captured entries (which store kcenon::common::interfaces::log_level)
// Note: capture_writer stores common::interfaces::log_level, so use ci:: for comparisons
namespace ls = kcenon::common::interfaces;

namespace {

// Test writer that captures log output
class capture_writer : public base_writer {
public:
    VoidResult write(const log_entry& log_ent) override {
        std::lock_guard<std::mutex> lock(mutex_);
        entries_.push_back({
            static_cast<kcenon::common::interfaces::log_level>(static_cast<int>(log_ent.level)),
            log_ent.message.to_string(),
            log_ent.location ? log_ent.location->file.to_string() : "",
            log_ent.location ? static_cast<int>(log_ent.location->line) : 0,
            log_ent.location ? log_ent.location->function.to_string() : "",
            log_ent.timestamp
        });
        return ok();
    }

    VoidResult flush() override { return ok(); }

    std::string get_name() const override { return "capture_writer"; }

    struct entry {
        kcenon::common::interfaces::log_level level;
        std::string message;
        std::string file;
        int line;
        std::string function;
        std::chrono::system_clock::time_point timestamp;
    };

    std::vector<entry> get_entries() const {
        std::lock_guard<std::mutex> lock(mutex_);
        return entries_;
    }

    void clear() {
        std::lock_guard<std::mutex> lock(mutex_);
        entries_.clear();
    }

private:
    mutable std::mutex mutex_;
    std::vector<entry> entries_;
};

} // namespace

class StructuredLoggingTest : public ::testing::Test {
protected:
    void SetUp() override {
        metrics::g_logger_stats.reset();
    }

    void TearDown() override {}
};

// Test 1: Basic structured log builder
TEST_F(StructuredLoggingTest, BasicStructuredLogBuilder) {
    bool callback_invoked = false;
    log_entry* captured_entry = nullptr;

    structured_log_builder builder(
        ls::log_level::info,
        [&callback_invoked, &captured_entry](log_entry&& entry) {
            callback_invoked = true;
            // Store a copy of entry data for validation
        },
        nullptr
    );

    builder.message("Test message")
           .field("user_id", 12345)
           .field("action", "login")
           .emit();

    EXPECT_TRUE(callback_invoked);
}

// Test 2: Structured log builder with various field types
TEST_F(StructuredLoggingTest, StructuredLogBuilderFieldTypes) {
    log_fields captured_fields;

    structured_log_builder builder(
        ls::log_level::info,
        [&captured_fields](log_entry&& entry) {
            if (entry.fields) {
                captured_fields = *entry.fields;
            }
        },
        nullptr
    );

    builder.message("Test")
           .field("string_field", "hello")
           .field("int_field", 42)
           .field("int64_field", static_cast<int64_t>(9876543210))
           .field("double_field", 3.14159)
           .field("bool_field", true)
           .emit();

    EXPECT_EQ(captured_fields.size(), 5);

    // Verify string field
    auto str_val = std::get<std::string>(captured_fields["string_field"]);
    EXPECT_EQ(str_val, "hello");

    // Verify int field (stored as int64_t)
    auto int_val = std::get<int64_t>(captured_fields["int_field"]);
    EXPECT_EQ(int_val, 42);

    // Verify int64 field
    auto int64_val = std::get<int64_t>(captured_fields["int64_field"]);
    EXPECT_EQ(int64_val, 9876543210);

    // Verify double field
    auto double_val = std::get<double>(captured_fields["double_field"]);
    EXPECT_NEAR(double_val, 3.14159, 0.00001);

    // Verify bool field
    auto bool_val = std::get<bool>(captured_fields["bool_field"]);
    EXPECT_TRUE(bool_val);
}

// Test 3: Context fields are included
TEST_F(StructuredLoggingTest, ContextFieldsIncluded) {
    log_fields context;
    context["service"] = std::string("api-gateway");
    context["version"] = std::string("1.0.0");

    log_fields captured_fields;

    structured_log_builder builder(
        ls::log_level::info,
        [&captured_fields](log_entry&& entry) {
            if (entry.fields) {
                captured_fields = *entry.fields;
            }
        },
        &context
    );

    builder.message("Request processed")
           .field("request_id", "req-123")
           .emit();

    EXPECT_EQ(captured_fields.size(), 3);
    EXPECT_EQ(std::get<std::string>(captured_fields["service"]), "api-gateway");
    EXPECT_EQ(std::get<std::string>(captured_fields["version"]), "1.0.0");
    EXPECT_EQ(std::get<std::string>(captured_fields["request_id"]), "req-123");
}

// Test 4: Logger structured logging methods (deprecated convenience method)
TEST_F(StructuredLoggingTest, LoggerStructuredMethods) {
    auto test_logger = std::make_shared<logger>(false);  // Synchronous mode
    test_logger->start();

    auto writer = std::make_unique<capture_writer>();
    auto* writer_ptr = writer.get();
    test_logger->add_writer("capture", std::move(writer));

    // Test log_structured with ls::log_level::info (canonical API)
    test_logger->log_structured(ls::log_level::info)
        .message("User logged in")
        .field("user_id", 12345)
        .emit();

    test_logger->flush();

    auto entries = writer_ptr->get_entries();
    ASSERT_GE(entries.size(), 1);
    EXPECT_EQ(entries[0].level, ls::log_level::info);
    EXPECT_EQ(entries[0].message, "User logged in");

    test_logger->stop();
}

// Test 5: Logger context field management
TEST_F(StructuredLoggingTest, LoggerContextManagement) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Initially no context
    EXPECT_TRUE(test_logger->context().empty());

    // Set context fields one by one and verify each
    test_logger->context().set("request_id", std::string("req-123"));
    EXPECT_FALSE(test_logger->context().empty());
    {
        auto ctx = test_logger->context().to_fields();
        ASSERT_EQ(ctx.size(), 1);
        ASSERT_TRUE(std::holds_alternative<std::string>(ctx.at("request_id")));
        EXPECT_EQ(std::get<std::string>(ctx.at("request_id")), "req-123");
    }

    test_logger->context().set("user_id", static_cast<int64_t>(456));
    {
        auto ctx = test_logger->context().to_fields();
        ASSERT_EQ(ctx.size(), 2);
        ASSERT_TRUE(std::holds_alternative<int64_t>(ctx.at("user_id")));
        EXPECT_EQ(std::get<int64_t>(ctx.at("user_id")), 456);
    }

    test_logger->context().set("is_admin", true);
    {
        auto ctx = test_logger->context().to_fields();
        ASSERT_EQ(ctx.size(), 3);
        ASSERT_TRUE(std::holds_alternative<bool>(ctx.at("is_admin")));
        EXPECT_TRUE(std::get<bool>(ctx.at("is_admin")));
    }

    test_logger->context().set("response_time", 1.5);
    {
        auto ctx = test_logger->context().to_fields();
        ASSERT_EQ(ctx.size(), 4);
        ASSERT_TRUE(std::holds_alternative<double>(ctx.at("response_time")));
        EXPECT_NEAR(std::get<double>(ctx.at("response_time")), 1.5, 0.001);
    }

    // Remove a context field
    test_logger->context().remove("is_admin");
    EXPECT_EQ(test_logger->context().to_fields().size(), 3);

    // Clear all context
    test_logger->context().clear();
    EXPECT_TRUE(test_logger->context().empty());
    EXPECT_EQ(test_logger->context().to_fields().size(), 0);

    test_logger->stop();
}

// Test 6: JSON formatter with structured fields
TEST_F(StructuredLoggingTest, JsonFormatterStructuredFields) {
    json_formatter formatter;

    log_entry entry(ls::log_level::info, "Test message");
    entry.fields = log_fields{
        {"user_id", static_cast<int64_t>(12345)},
        {"action", std::string("login")},
        {"success", true},
        {"latency_ms", 42.5}
    };

    std::string output = formatter.format(entry);

    // Verify JSON contains expected fields
    EXPECT_NE(output.find("\"message\":\"Test message\""), std::string::npos);
    EXPECT_NE(output.find("\"user_id\":12345"), std::string::npos);
    EXPECT_NE(output.find("\"action\":\"login\""), std::string::npos);
    EXPECT_NE(output.find("\"success\":true"), std::string::npos);
    EXPECT_NE(output.find("\"latency_ms\":"), std::string::npos);
}

// Test 7: JSON formatter with category
TEST_F(StructuredLoggingTest, JsonFormatterWithCategory) {
    json_formatter formatter;

    log_entry entry(ls::log_level::info, "Database query");
    entry.category = small_string_128("database");

    std::string output = formatter.format(entry);

    EXPECT_NE(output.find("\"category\":\"database\""), std::string::npos);
}

// Test 8: Structured logging with all level methods (deprecated convenience methods)
TEST_F(StructuredLoggingTest, AllStructuredLevelMethods) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->set_level(ci::log_level::trace);
    test_logger->start();

    auto writer = std::make_unique<capture_writer>();
    auto* writer_ptr = writer.get();
    test_logger->add_writer("capture", std::move(writer));

    test_logger->log_structured(ls::log_level::trace).message("Trace").emit();
    test_logger->log_structured(ls::log_level::debug).message("Debug").emit();
    test_logger->log_structured(ls::log_level::info).message("Info").emit();
    test_logger->log_structured(ls::log_level::warn).message("Warn").emit();
    test_logger->log_structured(ls::log_level::error).message("Error").emit();
    test_logger->log_structured(ls::log_level::fatal).message("Fatal").emit();

    test_logger->flush();

    auto entries = writer_ptr->get_entries();
    ASSERT_EQ(entries.size(), 6);

    EXPECT_EQ(entries[0].level, ls::log_level::trace);
    EXPECT_EQ(entries[1].level, ls::log_level::debug);
    EXPECT_EQ(entries[2].level, ls::log_level::info);
    EXPECT_EQ(entries[3].level, ls::log_level::warn);
    EXPECT_EQ(entries[4].level, ls::log_level::error);
    EXPECT_EQ(entries[5].level, ls::log_level::fatal);

    test_logger->stop();
}

// Test 8b: Structured logging with generic log_structured method (canonical API)
TEST_F(StructuredLoggingTest, GenericLogStructuredMethod) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->set_level(ci::log_level::trace);
    test_logger->start();

    auto writer = std::make_unique<capture_writer>();
    auto* writer_ptr = writer.get();
    test_logger->add_writer("capture", std::move(writer));

    // Use the canonical log_structured(level) API
    test_logger->log_structured(ls::log_level::trace).message("Trace").emit();
    test_logger->log_structured(ls::log_level::debug).message("Debug").emit();
    test_logger->log_structured(ls::log_level::info).message("Info").emit();
    test_logger->log_structured(ls::log_level::warn).message("Warn").emit();
    test_logger->log_structured(ls::log_level::error).message("Error").emit();
    test_logger->log_structured(ls::log_level::fatal).message("Fatal").emit();

    test_logger->flush();

    auto entries = writer_ptr->get_entries();
    ASSERT_EQ(entries.size(), 6);

    EXPECT_EQ(entries[0].level, ls::log_level::trace);
    EXPECT_EQ(entries[1].level, ls::log_level::debug);
    EXPECT_EQ(entries[2].level, ls::log_level::info);
    EXPECT_EQ(entries[3].level, ls::log_level::warn);
    EXPECT_EQ(entries[4].level, ls::log_level::error);
    EXPECT_EQ(entries[5].level, ls::log_level::fatal);

    test_logger->stop();
}

// Test 8c: Structured logging with fields using generic API
TEST_F(StructuredLoggingTest, GenericLogStructuredWithFields) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    auto writer = std::make_unique<capture_writer>();
    auto* writer_ptr = writer.get();
    test_logger->add_writer("capture", std::move(writer));

    // Use the canonical log_structured(level) API with fields
    test_logger->log_structured(ls::log_level::info)
        .message("User action completed")
        .field("user_id", 12345)
        .field("action", "purchase")
        .field("amount", 99.99)
        .field("success", true)
        .emit();

    test_logger->flush();

    auto entries = writer_ptr->get_entries();
    ASSERT_EQ(entries.size(), 1);
    EXPECT_EQ(entries[0].level, ls::log_level::info);
    EXPECT_EQ(entries[0].message, "User action completed");

    test_logger->stop();
}

// Test 9: log_entry with fields
TEST_F(StructuredLoggingTest, LogEntryWithFields) {
    log_entry entry(ls::log_level::info, "Test");

    EXPECT_FALSE(entry.fields.has_value());

    entry.fields = log_fields{};
    entry.fields->emplace("key", std::string("value"));

    EXPECT_TRUE(entry.fields.has_value());
    EXPECT_EQ(entry.fields->size(), 1);
}

// Test 10: Thread safety of context operations
TEST_F(StructuredLoggingTest, ContextThreadSafety) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    std::vector<std::thread> threads;
    const int num_threads = 10;
    const int operations_per_thread = 100;

    for (int t = 0; t < num_threads; ++t) {
        threads.emplace_back([&test_logger, t, operations_per_thread]() {
            for (int i = 0; i < operations_per_thread; ++i) {
                std::string key = "key_" + std::to_string(t) + "_" + std::to_string(i);
                test_logger->context().set(key, std::string("value"), context_category::custom);
                (void)test_logger->context().empty();
                test_logger->context().remove(key);
            }
        });
    }

    for (auto& thread : threads) {
        thread.join();
    }

    // Should complete without crashes
    EXPECT_TRUE(true);

    test_logger->stop();
}

// Test 11: Unified context API for trace IDs
TEST_F(StructuredLoggingTest, UnifiedContextTraceAPI) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Initially no context IDs
    EXPECT_FALSE(test_logger->context().has("correlation_id"));
    EXPECT_FALSE(test_logger->context().has("trace_id"));
    EXPECT_EQ(test_logger->context().get_string("correlation_id"), "");

    // Set context IDs using unified context API
    test_logger->context().set("correlation_id", std::string("abc-123"), context_category::trace);
    test_logger->context().set("trace_id", std::string("0af7651916cd43dd8448eb211c80319c"), context_category::trace);
    test_logger->context().set("span_id", std::string("b7ad6b7169203331"), context_category::trace);

    EXPECT_TRUE(test_logger->context().has("correlation_id"));
    EXPECT_TRUE(test_logger->context().has("trace_id"));
    EXPECT_TRUE(test_logger->context().has("span_id"));

    EXPECT_EQ(test_logger->context().get_string("correlation_id"), "abc-123");
    EXPECT_EQ(test_logger->context().get_string("trace_id"), "0af7651916cd43dd8448eb211c80319c");
    EXPECT_EQ(test_logger->context().get_string("span_id"), "b7ad6b7169203331");

    // Clear single context ID
    test_logger->context().remove("span_id");
    EXPECT_FALSE(test_logger->context().has("span_id"));
    EXPECT_TRUE(test_logger->context().has("correlation_id"));

    // Clear trace category
    test_logger->context().clear(context_category::trace);
    EXPECT_FALSE(test_logger->context().has("correlation_id"));
    EXPECT_FALSE(test_logger->context().has("trace_id"));

    test_logger->stop();
}

// Test 11b: Custom context keys via unified API
TEST_F(StructuredLoggingTest, CustomContextKeys) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Set custom context key
    test_logger->context().set("custom_key", std::string("custom_value"), context_category::trace);
    EXPECT_TRUE(test_logger->context().has("custom_key"));
    EXPECT_EQ(test_logger->context().get_string("custom_key"), "custom_value");

    // Clear custom key manually
    test_logger->context().remove("custom_key");
    EXPECT_FALSE(test_logger->context().has("custom_key"));

    test_logger->stop();
}

// Test 11c: Trace ID using unified context API
TEST_F(StructuredLoggingTest, TraceIdUnifiedAPI) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Initially no trace ID
    EXPECT_FALSE(test_logger->context().has("trace_id"));
    EXPECT_EQ(test_logger->context().get_string("trace_id"), "");

    // Set trace ID using unified context API
    test_logger->context().set("trace_id", std::string("0af7651916cd43dd8448eb211c80319c"), context_category::trace);
    EXPECT_TRUE(test_logger->context().has("trace_id"));
    EXPECT_EQ(test_logger->context().get_string("trace_id"), "0af7651916cd43dd8448eb211c80319c");

    // Clear trace ID
    test_logger->context().remove("trace_id");
    EXPECT_FALSE(test_logger->context().has("trace_id"));
    EXPECT_EQ(test_logger->context().get_string("trace_id"), "");

    test_logger->stop();
}

// Test 12: Span ID using unified context API
TEST_F(StructuredLoggingTest, SpanIdUnifiedAPI) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Initially no span ID
    EXPECT_FALSE(test_logger->context().has("span_id"));
    EXPECT_EQ(test_logger->context().get_string("span_id"), "");

    // Set span ID using unified context API
    test_logger->context().set("span_id", std::string("b7ad6b7169203331"), context_category::trace);
    EXPECT_TRUE(test_logger->context().has("span_id"));
    EXPECT_EQ(test_logger->context().get_string("span_id"), "b7ad6b7169203331");

    // Clear span ID
    test_logger->context().remove("span_id");
    EXPECT_FALSE(test_logger->context().has("span_id"));
    EXPECT_EQ(test_logger->context().get_string("span_id"), "");

    test_logger->stop();
}

// Test 13: Parent Span ID using unified context API
TEST_F(StructuredLoggingTest, ParentSpanIdUnifiedAPI) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Initially no parent span ID
    EXPECT_FALSE(test_logger->context().has("parent_span_id"));
    EXPECT_EQ(test_logger->context().get_string("parent_span_id"), "");

    // Set parent span ID using unified context API
    test_logger->context().set("parent_span_id", std::string("a1b2c3d4e5f67890"), context_category::trace);
    EXPECT_TRUE(test_logger->context().has("parent_span_id"));
    EXPECT_EQ(test_logger->context().get_string("parent_span_id"), "a1b2c3d4e5f67890");

    // Clear parent span ID
    test_logger->context().remove("parent_span_id");
    EXPECT_FALSE(test_logger->context().has("parent_span_id"));
    EXPECT_EQ(test_logger->context().get_string("parent_span_id"), "");

    test_logger->stop();
}

// Test 14: Thread-local context storage
TEST_F(StructuredLoggingTest, ThreadLocalContextStorage) {
    // Set thread-local context
    log_context_storage::set("thread_key", "thread_value");
    EXPECT_TRUE(log_context_storage::has_context());

    auto fields = log_context_storage::get();
    EXPECT_EQ(fields.size(), 1);
    EXPECT_EQ(std::get<std::string>(fields["thread_key"]), "thread_value");

    // Add more fields
    log_context_storage::set("int_key", static_cast<int64_t>(42));
    log_context_storage::set("bool_key", true);

    fields = log_context_storage::get();
    EXPECT_EQ(fields.size(), 3);

    // Get specific field
    auto value = log_context_storage::get_field("int_key");
    EXPECT_TRUE(value.has_value());
    EXPECT_EQ(std::get<int64_t>(*value), 42);

    // Remove a field
    log_context_storage::remove("thread_key");
    fields = log_context_storage::get();
    EXPECT_EQ(fields.size(), 2);

    // Clear all
    log_context_storage::clear();
    EXPECT_FALSE(log_context_storage::has_context());
}

// Test 15: Log context scope basic usage
TEST_F(StructuredLoggingTest, LogContextScopeBasic) {
    // Clear any existing context
    log_context_storage::clear();
    EXPECT_FALSE(log_context_storage::has_context());

    {
        log_context_scope scope({
            {"request_id", std::string("req-123")},
            {"user_id", static_cast<int64_t>(456)}
        });

        // Context should be set within scope
        EXPECT_TRUE(log_context_storage::has_context());
        auto fields = log_context_storage::get();
        EXPECT_EQ(fields.size(), 2);
        EXPECT_EQ(std::get<std::string>(fields["request_id"]), "req-123");
        EXPECT_EQ(std::get<int64_t>(fields["user_id"]), 456);
    }

    // Context should be cleared after scope exits
    EXPECT_FALSE(log_context_storage::has_context());
}

// Test 16: Nested log context scopes
TEST_F(StructuredLoggingTest, NestedLogContextScopes) {
    log_context_storage::clear();

    {
        log_context_scope outer({
            {"outer_key", std::string("outer_value")}
        });

        EXPECT_EQ(log_context_storage::get().size(), 1);

        {
            log_context_scope inner({
                {"inner_key", std::string("inner_value")}
            });

            // Both keys should be present
            auto fields = log_context_storage::get();
            EXPECT_EQ(fields.size(), 2);
            EXPECT_EQ(std::get<std::string>(fields["outer_key"]), "outer_value");
            EXPECT_EQ(std::get<std::string>(fields["inner_key"]), "inner_value");
        }

        // After inner scope exits, only outer key should remain
        auto fields = log_context_storage::get();
        EXPECT_EQ(fields.size(), 1);
        EXPECT_EQ(std::get<std::string>(fields["outer_key"]), "outer_value");
    }

    // After outer scope exits, context should be empty
    EXPECT_FALSE(log_context_storage::has_context());
}

// Test 17: Scoped context single field
TEST_F(StructuredLoggingTest, ScopedContextSingleField) {
    log_context_storage::clear();

    {
        scoped_context ctx("order_id", static_cast<int64_t>(12345));

        EXPECT_TRUE(log_context_storage::has_context());
        auto value = log_context_storage::get_field("order_id");
        EXPECT_TRUE(value.has_value());
        EXPECT_EQ(std::get<int64_t>(*value), 12345);
    }

    EXPECT_FALSE(log_context_storage::has_context());
}

// Test 18: Thread isolation of context
TEST_F(StructuredLoggingTest, ThreadIsolation) {
    log_context_storage::clear();

    std::atomic<bool> thread1_done{false};
    std::atomic<bool> thread2_done{false};
    std::atomic<bool> test_passed{true};

    std::thread thread1([&]() {
        log_context_storage::set("thread_id", std::string("thread1"));
        std::this_thread::sleep_for(10ms);

        // Verify our context is still intact
        auto value = log_context_storage::get_field("thread_id");
        if (!value.has_value() || std::get<std::string>(*value) != "thread1") {
            test_passed = false;
        }

        thread1_done = true;
        log_context_storage::clear();
    });

    std::thread thread2([&]() {
        log_context_storage::set("thread_id", std::string("thread2"));
        std::this_thread::sleep_for(10ms);

        // Verify our context is still intact
        auto value = log_context_storage::get_field("thread_id");
        if (!value.has_value() || std::get<std::string>(*value) != "thread2") {
            test_passed = false;
        }

        thread2_done = true;
        log_context_storage::clear();
    });

    thread1.join();
    thread2.join();

    EXPECT_TRUE(test_passed);
}

// Test 19: LogfmtFormatter basic formatting
TEST_F(StructuredLoggingTest, LogfmtFormatterBasic) {
    logfmt_formatter formatter;

    log_entry entry(ls::log_level::info, "Server started");

    std::string output = formatter.format(entry);

    // Verify logfmt output contains expected key=value pairs
    EXPECT_NE(output.find("level=info"), std::string::npos);
    EXPECT_NE(output.find("msg="), std::string::npos);
    EXPECT_NE(output.find("Server started"), std::string::npos);
}

// Test 20: LogfmtFormatter with structured fields
TEST_F(StructuredLoggingTest, LogfmtFormatterWithFields) {
    logfmt_formatter formatter;

    log_entry entry(ls::log_level::error, "Connection failed");
    entry.fields = log_fields{
        {"host", std::string("localhost")},
        {"port", static_cast<int64_t>(5432)},
        {"retry", true},
        {"timeout_ms", 30.5}
    };

    std::string output = formatter.format(entry);

    EXPECT_NE(output.find("host=localhost"), std::string::npos);
    EXPECT_NE(output.find("port=5432"), std::string::npos);
    EXPECT_NE(output.find("retry=true"), std::string::npos);
    EXPECT_NE(output.find("timeout_ms="), std::string::npos);
}

// Test 21: LogfmtFormatter escapes special characters
TEST_F(StructuredLoggingTest, LogfmtFormatterEscaping) {
    logfmt_formatter formatter;

    log_entry entry(ls::log_level::info, "Message with spaces and \"quotes\"");

    std::string output = formatter.format(entry);

    // Message with special chars should be quoted
    EXPECT_NE(output.find("msg=\""), std::string::npos);
}

// Test 22: TemplateFormatter basic formatting
TEST_F(StructuredLoggingTest, TemplateFormatterBasic) {
    template_formatter formatter("[{level}] {message}");

    log_entry entry(ls::log_level::info, "Test message");

    std::string output = formatter.format(entry);

    EXPECT_NE(output.find("[INFO]"), std::string::npos);
    EXPECT_NE(output.find("Test message"), std::string::npos);
}

// Test 23: TemplateFormatter with timestamp
TEST_F(StructuredLoggingTest, TemplateFormatterWithTimestamp) {
    template_formatter formatter("{timestamp} [{level}] {message}");

    log_entry entry(ls::log_level::debug, "Debug info");

    std::string output = formatter.format(entry);

    // Check ISO 8601 format exists (year-month-day pattern)
    EXPECT_NE(output.find("T"), std::string::npos);  // ISO 8601 separator
    EXPECT_NE(output.find("[DEBUG]"), std::string::npos);
    EXPECT_NE(output.find("Debug info"), std::string::npos);
}

// Test 24: TemplateFormatter with source location
TEST_F(StructuredLoggingTest, TemplateFormatterWithLocation) {
    template_formatter formatter("{message} ({filename}:{line})");

    log_entry entry(ls::log_level::error, "Error occurred",
                    "/path/to/file.cpp", 42, "test_function");

    std::string output = formatter.format(entry);

    EXPECT_NE(output.find("Error occurred"), std::string::npos);
    EXPECT_NE(output.find("file.cpp"), std::string::npos);
    EXPECT_NE(output.find(":42"), std::string::npos);
}

// Test 25: TemplateFormatter with structured fields
TEST_F(StructuredLoggingTest, TemplateFormatterWithFields) {
    template_formatter formatter("{message} user_id={user_id}");

    log_entry entry(ls::log_level::info, "User action");
    entry.fields = log_fields{
        {"user_id", static_cast<int64_t>(12345)}
    };

    std::string output = formatter.format(entry);

    EXPECT_NE(output.find("User action"), std::string::npos);
    EXPECT_NE(output.find("user_id=12345"), std::string::npos);
}

// Test 26: TemplateFormatter lowercase level
TEST_F(StructuredLoggingTest, TemplateFormatterLowercaseLevel) {
    template_formatter formatter("{level_lower}: {message}");

    log_entry entry(ls::log_level::warn, "Warning message");

    std::string output = formatter.format(entry);

    EXPECT_NE(output.find("warning:"), std::string::npos);
}

// Test 27: TemplateFormatter field width
TEST_F(StructuredLoggingTest, TemplateFormatterFieldWidth) {
    template_formatter formatter("[{level:10}] {message}");

    log_entry entry(ls::log_level::info, "Test");

    std::string output = formatter.format(entry);

    // Level "INFO" padded to 10 characters
    EXPECT_NE(output.find("[INFO      ]"), std::string::npos);
}

// Test 28: TemplateFormatter set_template
TEST_F(StructuredLoggingTest, TemplateFormatterSetTemplate) {
    template_formatter formatter("[{level}] {message}");

    log_entry entry(ls::log_level::info, "Test");

    std::string output1 = formatter.format(entry);
    EXPECT_NE(output1.find("[INFO]"), std::string::npos);

    formatter.set_template("{level}: {message}");

    std::string output2 = formatter.format(entry);
    EXPECT_NE(output2.find("INFO:"), std::string::npos);
}

// Test 29: TemplateFormatter get_name
TEST_F(StructuredLoggingTest, TemplateFormatterGetName) {
    template_formatter formatter;
    EXPECT_EQ(formatter.get_name(), "template_formatter");
}

// Test 30: LogfmtFormatter get_name
TEST_F(StructuredLoggingTest, LogfmtFormatterGetName) {
    logfmt_formatter formatter;
    EXPECT_EQ(formatter.get_name(), "logfmt_formatter");
}

// Test 31: Unified context integration with log_structured
TEST_F(StructuredLoggingTest, UnifiedContextIntegrationWithLogStructured) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    auto writer = std::make_unique<capture_writer>();
    auto* writer_ptr = writer.get();
    test_logger->add_writer("capture", std::move(writer));

    // Set unified context fields using the new unified API
    test_logger->context().set("service", "api-gateway");
    test_logger->context().set("version", "3.1.0");
    test_logger->context().set_trace("trace-abc123", "span-def456");
    test_logger->context().set_request("req-789");

    // Verify context is set using new unified API
    EXPECT_FALSE(test_logger->context().empty());
    auto ctx = test_logger->context().to_fields();
    EXPECT_GE(ctx.size(), 4);  // At least 4 fields (service, version, trace_id, span_id, request_id)

    // Log structured message - context fields should be automatically included
    test_logger->log_structured(ls::log_level::info)
        .message("Processing user request")
        .field("user_id", 12345)
        .field("endpoint", "/api/users")
        .emit();

    test_logger->flush();

    auto entries = writer_ptr->get_entries();
    ASSERT_GE(entries.size(), 1);
    EXPECT_EQ(entries[0].level, ls::log_level::info);
    EXPECT_EQ(entries[0].message, "Processing user request");

    // Verify that json_formatter includes all context fields
    json_formatter formatter;
    log_entry entry(ls::log_level::info, "Test");
    entry.fields = ctx;
    std::string json_output = formatter.format(entry);

    EXPECT_NE(json_output.find("\"service\":\"api-gateway\""), std::string::npos);
    EXPECT_NE(json_output.find("\"version\":\"3.1.0\""), std::string::npos);
    EXPECT_NE(json_output.find("\"trace_id\":\"trace-abc123\""), std::string::npos);
    EXPECT_NE(json_output.find("\"span_id\":\"span-def456\""), std::string::npos);
    EXPECT_NE(json_output.find("\"request_id\":\"req-789\""), std::string::npos);

    test_logger->stop();
}

// Test 32: Unified context categories integration
TEST_F(StructuredLoggingTest, UnifiedContextCategoriesIntegration) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Set different context categories
    test_logger->context().set("app_name", "logger_test", context_category::custom);
    test_logger->context().set("trace_id", "trace-xyz", context_category::trace);
    test_logger->context().set("request_id", "req-123", context_category::request);

    EXPECT_FALSE(test_logger->context().empty());
    auto ctx = test_logger->context().to_fields();
    EXPECT_EQ(ctx.size(), 3);

    EXPECT_EQ(std::get<std::string>(ctx["app_name"]), "logger_test");
    EXPECT_EQ(std::get<std::string>(ctx["trace_id"]), "trace-xyz");
    EXPECT_EQ(std::get<std::string>(ctx["request_id"]), "req-123");

    // Clear only trace category
    test_logger->context().clear(context_category::trace);
    ctx = test_logger->context().to_fields();
    EXPECT_EQ(ctx.size(), 2);
    EXPECT_EQ(ctx.count("trace_id"), 0);
    EXPECT_EQ(ctx.count("app_name"), 1);
    EXPECT_EQ(ctx.count("request_id"), 1);

    test_logger->stop();
}

// Test 33: Scoped context guard integration with unified context
TEST_F(StructuredLoggingTest, ScopedContextGuardIntegrationWithUnifiedContext) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Set base context
    test_logger->context().set("service", "auth-service");
    EXPECT_FALSE(test_logger->context().empty());
    EXPECT_EQ(test_logger->context().to_fields().size(), 1);

    {
        // Create scoped context guard
        scoped_context_guard guard(*test_logger);
        guard.set("request_id", "scoped-req-456")
             .set("user_id", static_cast<int64_t>(789));

        // Within scope, both base and scoped context should exist
        auto ctx = test_logger->context().to_fields();
        EXPECT_GE(ctx.size(), 3);  // service + request_id + user_id
        EXPECT_EQ(std::get<std::string>(ctx["service"]), "auth-service");
        EXPECT_EQ(std::get<std::string>(ctx["request_id"]), "scoped-req-456");
        EXPECT_EQ(std::get<int64_t>(ctx["user_id"]), 789);
    }

    // After scope exits, scoped context should be restored
    auto ctx = test_logger->context().to_fields();
    EXPECT_EQ(ctx.size(), 1);
    EXPECT_EQ(std::get<std::string>(ctx["service"]), "auth-service");
    EXPECT_EQ(ctx.count("request_id"), 0);
    EXPECT_EQ(ctx.count("user_id"), 0);

    test_logger->stop();
}

// Test 34: Unified context merge functionality
TEST_F(StructuredLoggingTest, UnifiedContextMergeFunctionality) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Create first context
    unified_log_context ctx1;
    ctx1.set("field1", "value1");
    ctx1.set("field2", static_cast<int64_t>(100));

    // Create second context
    unified_log_context ctx2;
    ctx2.set("field2", static_cast<int64_t>(200));  // Duplicate key
    ctx2.set("field3", true);

    // Merge without overwrite (default)
    ctx1.merge(ctx2, false);
    auto fields = ctx1.to_fields();
    EXPECT_EQ(fields.size(), 3);
    EXPECT_EQ(std::get<int64_t>(fields["field2"]), 100);  // Original value preserved

    // Reset and merge with overwrite
    unified_log_context ctx3;
    ctx3.set("field1", "value1");
    ctx3.set("field2", static_cast<int64_t>(100));

    unified_log_context ctx4;
    ctx4.set("field2", static_cast<int64_t>(200));
    ctx4.set("field3", true);

    ctx3.merge(ctx4, true);  // Overwrite duplicates
    fields = ctx3.to_fields();
    EXPECT_EQ(fields.size(), 3);
    EXPECT_EQ(std::get<int64_t>(fields["field2"]), 200);  // Overwritten

    test_logger->stop();
}

// Test 35: Unified context with all value types
TEST_F(StructuredLoggingTest, UnifiedContextWithAllValueTypes) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    // Set all supported value types
    test_logger->context().set("string_val", "hello");
    test_logger->context().set("int_val", static_cast<int64_t>(42));
    test_logger->context().set("double_val", 3.14159);
    test_logger->context().set("bool_val", true);

    auto ctx = test_logger->context().to_fields();
    EXPECT_EQ(ctx.size(), 4);

    // Verify each type
    EXPECT_EQ(std::get<std::string>(ctx["string_val"]), "hello");
    EXPECT_EQ(std::get<int64_t>(ctx["int_val"]), 42);
    EXPECT_NEAR(std::get<double>(ctx["double_val"]), 3.14159, 0.00001);
    EXPECT_EQ(std::get<bool>(ctx["bool_val"]), true);

    // Verify to_fields() conversion
    auto fields = test_logger->context().to_fields();
    EXPECT_EQ(fields.size(), 4);

    test_logger->stop();
}

// =============================================================================
// log_context_scope(logger&, fields) constructor coverage (issue #613)
// =============================================================================

// Test 36: log_context_scope with logger reference sets both thread-local and
//          logger context, then restores logger context on destruction.
TEST_F(StructuredLoggingTest, LogContextScopeWithLoggerSetsBothContexts) {
    log_context_storage::clear();

    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();
    ASSERT_TRUE(test_logger->context().empty());

    {
        log_context_scope scope(*test_logger, {
            {"request_id", std::string("req-789")},
            {"user_id", static_cast<int64_t>(42)}
        });

        // Thread-local storage is populated.
        EXPECT_TRUE(log_context_storage::has_context());
        auto fields = log_context_storage::get();
        EXPECT_EQ(fields.size(), 2u);
        EXPECT_EQ(std::get<std::string>(fields["request_id"]), "req-789");
        EXPECT_EQ(std::get<int64_t>(fields["user_id"]), 42);

        // Logger-level context is also populated for the same keys.
        EXPECT_TRUE(test_logger->context().has("request_id"));
        EXPECT_TRUE(test_logger->context().has("user_id"));
        EXPECT_EQ(test_logger->context().get_string("request_id"), "req-789");
    }

    // After the scope exits, both thread-local and logger context for the
    // keys added by the scope must be removed.
    EXPECT_FALSE(log_context_storage::has_context());
    EXPECT_FALSE(test_logger->context().has("request_id"));
    EXPECT_FALSE(test_logger->context().has("user_id"));

    test_logger->stop();
}

// Test 37: Nested scopes with logger reference properly remove inner keys
//          without touching outer-scope keys.
TEST_F(StructuredLoggingTest, LogContextScopeWithLoggerNestedRestoresOuter) {
    log_context_storage::clear();

    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    {
        log_context_scope outer(*test_logger, {
            {"outer", std::string("out")}
        });

        ASSERT_TRUE(test_logger->context().has("outer"));

        {
            log_context_scope inner(*test_logger, {
                {"inner", std::string("in")}
            });

            EXPECT_TRUE(test_logger->context().has("outer"));
            EXPECT_TRUE(test_logger->context().has("inner"));

            auto fields = log_context_storage::get();
            EXPECT_EQ(fields.size(), 2u);
        }

        // After inner scope, only outer key remains on both layers.
        EXPECT_TRUE(test_logger->context().has("outer"));
        EXPECT_FALSE(test_logger->context().has("inner"));

        auto fields = log_context_storage::get();
        EXPECT_EQ(fields.size(), 1u);
        EXPECT_EQ(std::get<std::string>(fields["outer"]), "out");
    }

    EXPECT_FALSE(log_context_storage::has_context());
    EXPECT_FALSE(test_logger->context().has("outer"));

    test_logger->stop();
}

// Test 38: Pre-existing thread-local context is restored after the logger
//          overload scope exits, even when a key is overridden.
TEST_F(StructuredLoggingTest, LogContextScopeWithLoggerRestoresOverriddenKey) {
    log_context_storage::clear();

    // Seed thread-local context BEFORE entering the scope.
    log_context_storage::set("request_id", std::string("original"));
    log_context_storage::set("session_id", std::string("sess-1"));

    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    {
        log_context_scope scope(*test_logger, {
            {"request_id", std::string("override")},
            {"trace_id", std::string("trace-xyz")}
        });

        // Inside the scope: new values take effect.
        auto inside = log_context_storage::get();
        EXPECT_EQ(std::get<std::string>(inside["request_id"]), "override");
        EXPECT_EQ(std::get<std::string>(inside["session_id"]), "sess-1");
        EXPECT_EQ(std::get<std::string>(inside["trace_id"]), "trace-xyz");
    }

    // After the scope exits, the overridden key must be restored to the
    // pre-existing value, and the newly-added key must be removed.
    auto after = log_context_storage::get();
    EXPECT_EQ(std::get<std::string>(after["request_id"]), "original");
    EXPECT_EQ(std::get<std::string>(after["session_id"]), "sess-1");
    EXPECT_EQ(after.find("trace_id"), after.end());

    log_context_storage::clear();
    test_logger->stop();
}

// Test 39: Empty fields list with logger overload leaves all contexts empty.
TEST_F(StructuredLoggingTest, LogContextScopeWithLoggerEmptyFields) {
    log_context_storage::clear();
    auto test_logger = std::make_shared<logger>(false);
    test_logger->start();

    {
        log_context_scope scope(*test_logger, {});
        EXPECT_FALSE(log_context_storage::has_context());
        EXPECT_TRUE(test_logger->context().empty());
    }

    EXPECT_FALSE(log_context_storage::has_context());
    EXPECT_TRUE(test_logger->context().empty());

    test_logger->stop();
}

namespace {

class metadata_capture_writer : public base_writer {
public:
    VoidResult write(const log_entry& log_ent) override {
        std::lock_guard<std::mutex> lock(mutex_);
        captured_record rec;
        rec.message = log_ent.message.to_string();
        if (log_ent.category) {
            rec.category = log_ent.category->to_string();
        }
        if (log_ent.thread_id) {
            rec.thread_id = log_ent.thread_id->to_string();
        }
        if (log_ent.fields) {
            rec.fields = *log_ent.fields;
        }
        if (log_ent.otel_ctx) {
            rec.otel_ctx = *log_ent.otel_ctx;
        }
        records_.push_back(std::move(rec));
        return ok();
    }

    VoidResult flush() override { return ok(); }
    std::string get_name() const override { return "metadata_capture_writer"; }

    struct captured_record {
        std::string message;
        std::string category;
        std::string thread_id;
        log_fields fields;
        std::optional<kcenon::logger::otlp::otel_context> otel_ctx;
    };

    std::vector<captured_record> get_records() const {
        std::lock_guard<std::mutex> lock(mutex_);
        return records_;
    }

private:
    mutable std::mutex mutex_;
    std::vector<captured_record> records_;
};

} // namespace

// Regression #698: dispatch_to_writers must preserve structured fields, category,
// and context metadata in both synchronous and asynchronous modes.
TEST_F(StructuredLoggingTest, DispatchPreservesMetadataSyncAndAsync) {
    for (bool async_mode : {false, true}) {
        auto test_logger = std::make_shared<logger>(async_mode);
        auto writer = std::make_unique<metadata_capture_writer>();
        auto* writer_ptr = writer.get();
        test_logger->add_writer("meta", std::move(writer));
        test_logger->context().set("env", std::string("prod"));
        test_logger->start();

        test_logger->log_structured(ls::log_level::info)
            .message("Structured metadata check")
            .category("payments")
            .field("order_id", static_cast<int64_t>(7788))
            .field("amount", 19.5)
            .emit();

        test_logger->flush();
        test_logger->stop();

        auto records = writer_ptr->get_records();
        ASSERT_EQ(records.size(), 1u);
        EXPECT_EQ(records[0].message, "Structured metadata check");
        EXPECT_EQ(records[0].category, "payments");
        ASSERT_EQ(records[0].fields.count("env"), 1u);
        EXPECT_EQ(std::get<std::string>(records[0].fields.at("env")), "prod");
        ASSERT_EQ(records[0].fields.count("order_id"), 1u);
        EXPECT_EQ(std::get<int64_t>(records[0].fields.at("order_id")), 7788);
        ASSERT_EQ(records[0].fields.count("amount"), 1u);
        EXPECT_DOUBLE_EQ(std::get<double>(records[0].fields.at("amount")), 19.5);
    }
}
