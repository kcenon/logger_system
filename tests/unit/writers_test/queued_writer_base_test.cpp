// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file queued_writer_base_test.cpp
 * @brief Unit tests for queued_writer_base (queue/vector container, overflow, copy)
 * @since 4.0.0
 */

#include <gtest/gtest.h>

#include <kcenon/logger/writers/async_writer.h>
#include <kcenon/logger/writers/queued_writer_base.h>
#include <kcenon/logger/interfaces/log_entry.h>
#include <kcenon/logger/core/error_codes.h>

#include <atomic>
#include <chrono>
#include <future>
#include <memory>
#include <queue>
#include <string>
#include <thread>
#include <vector>

using namespace kcenon::logger;
namespace common = kcenon::common;
using log_level = common::interfaces::log_level;

// =============================================================================
// Mock writer for wrapped writer
// =============================================================================

class queued_mock_writer : public log_writer_interface {
public:
    common::VoidResult write(const log_entry& /*entry*/) override {
        return common::ok();
    }

    common::VoidResult flush() override {
        return common::ok();
    }

    std::string get_name() const override { return "queued_mock"; }

    bool is_healthy() const override { return healthy_; }

    void set_healthy(bool healthy) { healthy_ = healthy; }

private:
    bool healthy_ = true;
};

// =============================================================================
// Concrete test writer exposing protected members for testing
// =============================================================================

template <typename Container>
class test_queued_writer : public queued_writer_base<Container> {
public:
    explicit test_queued_writer(std::unique_ptr<log_writer_interface> wrapped,
                                std::size_t max_queue_size)
        : queued_writer_base<Container>(std::move(wrapped), max_queue_size, "test_queued") {
    }

    // Expose write as a delegation to try_enqueue
    common::VoidResult write(const log_entry& entry) override {
        return this->try_enqueue(entry);
    }

    // Expose shutting_down for testing
    void set_shutting_down(bool value) {
        this->shutting_down_ = value;
    }
};

// Type aliases for test writers
using queue_writer = test_queued_writer<std::queue<log_entry>>;
using vector_writer = test_queued_writer<std::vector<log_entry>>;

// =============================================================================
// Helper
// =============================================================================

namespace {
log_entry make_entry(const std::string& msg) {
    return log_entry(log_level::info, msg);
}
} // namespace

// =============================================================================
// copy_log_entry helper function
// =============================================================================

TEST(CopyLogEntryTest, CopiesBasicFields) {
    log_entry original(log_level::error, "test message");

    auto copied = copy_log_entry(original);

    EXPECT_EQ(copied.level, log_level::error);
    EXPECT_EQ(copied.message.to_string(), "test message");
}

TEST(CopyLogEntryTest, CopiesTimestamp) {
    auto ts = std::chrono::system_clock::now();
    log_entry original(log_level::warn, "msg", ts);

    auto copied = copy_log_entry(original);

    EXPECT_EQ(copied.timestamp, ts);
}

TEST(CopyLogEntryTest, CopiesLocationFields) {
    log_entry original(log_level::info, "msg", "file.cpp", 42, "my_func");

    auto copied = copy_log_entry(original);

    EXPECT_EQ(copied.level, log_level::info);
    EXPECT_EQ(copied.message.to_string(), "msg");
    ASSERT_TRUE(copied.location.has_value());
    EXPECT_EQ(copied.location->file.to_string(), "file.cpp");
    EXPECT_EQ(copied.location->line, 42u);
    EXPECT_EQ(copied.location->function.to_string(), "my_func");
}

TEST(CopyLogEntryTest, CopiesEntryWithoutLocation) {
    log_entry original(log_level::debug, "no location");

    auto copied = copy_log_entry(original);

    EXPECT_EQ(copied.message.to_string(), "no location");
    EXPECT_FALSE(copied.location.has_value());
}

// Regression #699: copy_log_entry must preserve all optional metadata fields.
TEST(CopyLogEntryTest, PreservesOptionalMetadataFields) {
    auto ts = std::chrono::system_clock::now();
    log_entry original(log_level::info, "structured", "src.cpp", 99, "fn", ts);
    original.thread_id = small_string_64("tid-42");
    original.category = small_string_128("audit");
    original.otel_ctx = kcenon::logger::otlp::otel_context{
        "0af7651916cd43dd8448eb211c80319c", "b7ad6b7169203331", "01", ""};
    original.fields = log_fields{{"user", std::string("alice")}, {"count", int64_t{7}}};

    auto copied = copy_log_entry(original);

    EXPECT_EQ(copied.message.to_string(), "structured");
    EXPECT_EQ(copied.timestamp, ts);
    ASSERT_TRUE(copied.location.has_value());
    EXPECT_EQ(copied.location->file.to_string(), "src.cpp");
    EXPECT_EQ(copied.location->line, 99);
    EXPECT_EQ(copied.location->function.to_string(), "fn");
    ASSERT_TRUE(copied.thread_id.has_value());
    EXPECT_EQ(copied.thread_id->to_string(), "tid-42");
    ASSERT_TRUE(copied.category.has_value());
    EXPECT_EQ(copied.category->to_string(), "audit");
    ASSERT_TRUE(copied.otel_ctx.has_value());
    EXPECT_EQ(copied.otel_ctx->trace_id, "0af7651916cd43dd8448eb211c80319c");
    EXPECT_EQ(copied.otel_ctx->span_id, "b7ad6b7169203331");
    ASSERT_TRUE(copied.fields.has_value());
    EXPECT_EQ(std::get<std::string>(copied.fields->at("user")), "alice");
    EXPECT_EQ(std::get<int64_t>(copied.fields->at("count")), 7);
}

// =============================================================================
// Queue container path (std::queue<log_entry>)
// =============================================================================

class QueueWriterTest : public ::testing::Test {
protected:
    std::unique_ptr<queue_writer> writer_;
    queued_mock_writer* mock_ptr_ = nullptr;

    void SetUp() override {
        auto mock = std::make_unique<queued_mock_writer>();
        mock_ptr_ = mock.get();
        writer_ = std::make_unique<queue_writer>(std::move(mock), 5);
    }
};

TEST_F(QueueWriterTest, InitialQueueIsEmpty) {
    EXPECT_EQ(writer_->get_queue_size(), 0u);
}

TEST_F(QueueWriterTest, GetMaxQueueSize) {
    EXPECT_EQ(writer_->get_max_queue_size(), 5u);
}

TEST_F(QueueWriterTest, EnqueueIncreasesSize) {
    auto result = writer_->write(make_entry("msg1"));
    EXPECT_TRUE(result.is_ok());
    EXPECT_EQ(writer_->get_queue_size(), 1u);
}

TEST_F(QueueWriterTest, EnqueueMultipleEntries) {
    for (int i = 0; i < 3; ++i) {
        auto result = writer_->write(make_entry("msg " + std::to_string(i)));
        EXPECT_TRUE(result.is_ok());
    }
    EXPECT_EQ(writer_->get_queue_size(), 3u);
}

TEST_F(QueueWriterTest, OverflowReturnsQueueFullError) {
    // Fill the queue to max (5 entries)
    for (int i = 0; i < 5; ++i) {
        EXPECT_TRUE(writer_->write(make_entry("msg")).is_ok());
    }
    EXPECT_EQ(writer_->get_queue_size(), 5u);

    // 6th entry should fail with queue_full
    auto result = writer_->write(make_entry("overflow"));
    EXPECT_TRUE(result.is_err());
}

TEST_F(QueueWriterTest, GetNameIncludesDecoratorPrefix) {
    auto name = writer_->get_name();
    EXPECT_NE(name.find("test_queued"), std::string::npos);
}

TEST_F(QueueWriterTest, IsHealthyDelegatesToWrapped) {
    EXPECT_TRUE(writer_->is_healthy());

    mock_ptr_->set_healthy(false);
    EXPECT_FALSE(writer_->is_healthy());
}

TEST_F(QueueWriterTest, ShuttingDownMakesUnhealthy) {
    EXPECT_TRUE(writer_->is_healthy());

    writer_->set_shutting_down(true);
    EXPECT_FALSE(writer_->is_healthy());
}

TEST_F(QueueWriterTest, HasAsyncWriterTag) {
    auto* tag = dynamic_cast<async_writer_tag*>(writer_.get());
    EXPECT_NE(tag, nullptr);
}

// =============================================================================
// Vector container path (std::vector<log_entry>)
// =============================================================================

class VectorWriterTest : public ::testing::Test {
protected:
    std::unique_ptr<vector_writer> writer_;
    queued_mock_writer* mock_ptr_ = nullptr;

    void SetUp() override {
        auto mock = std::make_unique<queued_mock_writer>();
        mock_ptr_ = mock.get();
        writer_ = std::make_unique<vector_writer>(std::move(mock), 3);
    }
};

TEST_F(VectorWriterTest, InitialQueueIsEmpty) {
    EXPECT_EQ(writer_->get_queue_size(), 0u);
}

TEST_F(VectorWriterTest, GetMaxQueueSize) {
    EXPECT_EQ(writer_->get_max_queue_size(), 3u);
}

TEST_F(VectorWriterTest, EnqueueIncreasesSize) {
    auto result = writer_->write(make_entry("vector msg"));
    EXPECT_TRUE(result.is_ok());
    EXPECT_EQ(writer_->get_queue_size(), 1u);
}

TEST_F(VectorWriterTest, EnqueueMultipleEntries) {
    for (int i = 0; i < 3; ++i) {
        auto result = writer_->write(make_entry("msg " + std::to_string(i)));
        EXPECT_TRUE(result.is_ok());
    }
    EXPECT_EQ(writer_->get_queue_size(), 3u);
}

TEST_F(VectorWriterTest, OverflowReturnsQueueFullError) {
    // Fill to max (3 entries)
    for (int i = 0; i < 3; ++i) {
        EXPECT_TRUE(writer_->write(make_entry("msg")).is_ok());
    }

    // 4th entry should fail
    auto result = writer_->write(make_entry("overflow"));
    EXPECT_TRUE(result.is_err());
}

TEST_F(VectorWriterTest, IsHealthyDelegatesToWrapped) {
    EXPECT_TRUE(writer_->is_healthy());

    mock_ptr_->set_healthy(false);
    EXPECT_FALSE(writer_->is_healthy());
}

TEST_F(VectorWriterTest, ShuttingDownMakesUnhealthy) {
    writer_->set_shutting_down(true);
    EXPECT_FALSE(writer_->is_healthy());
}

TEST_F(VectorWriterTest, HasAsyncWriterTag) {
    auto* tag = dynamic_cast<async_writer_tag*>(writer_.get());
    EXPECT_NE(tag, nullptr);
}

// =============================================================================
// Constructor validation
// =============================================================================

TEST(QueuedWriterBaseConstructorTest, ThrowsOnNullWrappedWriter) {
    EXPECT_THROW(
        queue_writer(nullptr, 10),
        std::invalid_argument
    );
}

TEST(QueuedWriterBaseConstructorTest, ZeroMaxQueueSizeAllowed) {
    auto mock = std::make_unique<queued_mock_writer>();
    queue_writer writer(std::move(mock), 0);

    // With max_queue_size = 0, every enqueue should overflow
    auto result = writer.write(make_entry("msg"));
    EXPECT_TRUE(result.is_err());
}

namespace {

class gated_async_mock_writer : public log_writer_interface {
public:
    explicit gated_async_mock_writer(std::shared_future<void> release)
        : release_(std::move(release)) {}

    common::VoidResult write(const log_entry&) override {
        write_started.set_value();
        release_.wait();
        write_finished.store(true, std::memory_order_release);
        return common::ok();
    }

    common::VoidResult flush() override {
        flushed_after_write.store(write_finished.load(std::memory_order_acquire),
                                  std::memory_order_release);
        return common::ok();
    }

    std::string get_name() const override { return "gated_async_mock"; }
    bool is_healthy() const override { return true; }

    std::promise<void> write_started;
    std::atomic<bool> write_finished{false};
    std::atomic<bool> flushed_after_write{false};

private:
    std::shared_future<void> release_;
};

} // namespace

// Regression #699: async_writer::flush() must wait for in-flight batch writes
// before flushing the wrapped writer, and batch-drain multi-threaded writes cleanly.
TEST(AsyncWriterBatchDrainTest, FlushWaitsForInFlightBatchWrite) {
    using namespace std::chrono_literals;
    std::promise<void> release;
    auto mock = std::make_unique<gated_async_mock_writer>(release.get_future().share());
    auto write_started = mock->write_started.get_future();
    auto* mock_ptr = mock.get();

    async_writer writer(std::move(mock), 64, std::chrono::seconds(5));
    writer.start();
    ASSERT_TRUE(writer.write(make_entry("in-flight")).is_ok());

    if (write_started.wait_for(5s) != std::future_status::ready) {
        release.set_value();
        writer.stop();
        FAIL() << "async_writer did not begin writing";
    }

    auto flush_future = std::async(std::launch::async, [&] {
        return writer.flush();
    });
    EXPECT_EQ(flush_future.wait_for(80ms), std::future_status::timeout);

    release.set_value();
    ASSERT_EQ(flush_future.wait_for(5s), std::future_status::ready);
    EXPECT_TRUE(flush_future.get().is_ok());
    EXPECT_TRUE(mock_ptr->write_finished.load(std::memory_order_acquire));
    EXPECT_TRUE(mock_ptr->flushed_after_write.load(std::memory_order_acquire));
    writer.stop();
}

TEST(AsyncWriterBatchDrainTest, MultiThreadBatchDrainAndFlush) {
    struct counting_writer : public log_writer_interface {
        common::VoidResult write(const log_entry&) override {
            writes.fetch_add(1, std::memory_order_relaxed);
            return common::ok();
        }
        common::VoidResult flush() override {
            flushes.fetch_add(1, std::memory_order_relaxed);
            return common::ok();
        }
        std::string get_name() const override { return "counting"; }
        bool is_healthy() const override { return true; }
        std::atomic<std::size_t> writes{0};
        std::atomic<std::size_t> flushes{0};
    };

    auto mock = std::make_unique<counting_writer>();
    auto* mock_ptr = mock.get();
    async_writer writer(std::move(mock), 4096, std::chrono::seconds(5));
    writer.start();

    constexpr int kThreads = 4;
    constexpr int kPerThread = 250;
    std::vector<std::thread> threads;
    for (int t = 0; t < kThreads; ++t) {
        threads.emplace_back([&]() {
            for (int i = 0; i < kPerThread; ++i) {
                while (writer.write(make_entry("batch msg")).is_err()) {
                    std::this_thread::yield();
                }
            }
        });
    }
    for (auto& th : threads) {
        th.join();
    }

    EXPECT_TRUE(writer.flush().is_ok());
    writer.stop(true);
    EXPECT_EQ(mock_ptr->writes.load(std::memory_order_relaxed),
              static_cast<std::size_t>(kThreads * kPerThread));
    EXPECT_GE(mock_ptr->flushes.load(std::memory_order_relaxed), 1u);
}

TEST(AsyncWriterBatchDrainTest, RecoversFromQueueFullAfterDrain) {
    struct blocking_writer : public log_writer_interface {
        std::promise<void> first_started;
        std::shared_future<void> gate;
        std::atomic<std::size_t> writes{0};
        std::atomic<bool> notified{false};
        explicit blocking_writer(std::shared_future<void> g) : gate(std::move(g)) {}
        common::VoidResult write(const log_entry&) override {
            if (!notified.exchange(true)) {
                first_started.set_value();
                gate.wait();
            }
            writes.fetch_add(1, std::memory_order_relaxed);
            return common::ok();
        }
        common::VoidResult flush() override { return common::ok(); }
        std::string get_name() const override { return "blocking"; }
        bool is_healthy() const override { return true; }
    };

    std::promise<void> release;
    auto gated = std::make_unique<blocking_writer>(release.get_future().share());
    auto started = gated->first_started.get_future();
    auto* gated_ptr = gated.get();
    async_writer bounded(std::move(gated), 2, std::chrono::seconds(5));
    bounded.start();

    ASSERT_TRUE(bounded.write(make_entry("first")).is_ok());
    ASSERT_EQ(started.wait_for(std::chrono::seconds(5)), std::future_status::ready);

    // Fill capacity=2 while worker is blocked writing "first"
    ASSERT_TRUE(bounded.write(make_entry("q1")).is_ok());
    ASSERT_TRUE(bounded.write(make_entry("q2")).is_ok());
    auto overflow_res = bounded.write(make_entry("overflow"));
    EXPECT_TRUE(overflow_res.is_err());

    // Unblock worker and drain queue; queue_full_ must reset cleanly.
    release.set_value();
    ASSERT_TRUE(bounded.flush().is_ok());
    ASSERT_TRUE(bounded.write(make_entry("recovered")).is_ok());
    bounded.stop(true);

    EXPECT_EQ(gated_ptr->writes.load(std::memory_order_relaxed), 4u);
}
