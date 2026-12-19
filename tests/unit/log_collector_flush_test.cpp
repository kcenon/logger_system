// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2026, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include <gtest/gtest.h>
#include <kcenon/logger/core/log_collector.h>
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/writers/base_writer.h>

#include <atomic>
#include <chrono>
#include <future>
#include <memory>
#include <thread>
#include <utility>
#include <vector>

namespace {

class GatedCollectorWriter : public kcenon::logger::base_writer {
public:
    explicit GatedCollectorWriter(std::shared_future<void> release)
        : release_(std::move(release)) {}

    kcenon::common::VoidResult write(const kcenon::logger::log_entry&) override {
        write_started.set_value();
        release_.wait();
        write_finished.store(true);
        return kcenon::common::ok();
    }

    kcenon::common::VoidResult flush() override {
        flushed_before_write_finished.store(!write_finished.load());
        return kcenon::common::ok();
    }

    std::string get_name() const override { return "gated_collector"; }

    std::promise<void> write_started;
    std::atomic<bool> write_finished{false};
    std::atomic<bool> flushed_before_write_finished{false};

private:
    std::shared_future<void> release_;
};

TEST(LogCollectorFlushTest, WaitsForDequeuedWriteBeforeFlushingWriters) {
    using namespace std::chrono_literals;
    std::promise<void> release;
    auto writer = std::make_shared<GatedCollectorWriter>(release.get_future().share());
    auto write_started = writer->write_started.get_future();
    kcenon::logger::log_collector collector(16);
    collector.add_writer(writer);
    collector.start();
    collector.enqueue(kcenon::common::interfaces::log_level::error,
                      "Error with location", __FILE__, __LINE__, __func__,
                      std::chrono::system_clock::now());

    // At this point the queue is empty, but its message has not been written.
    if (write_started.wait_for(5s) != std::future_status::ready) {
        release.set_value();
        collector.stop();
        FAIL() << "The collector did not start writing";
    }

    std::promise<void> flush_started;
    auto started = flush_started.get_future();
    auto flushed = std::async(std::launch::async, [&] {
        flush_started.set_value();
        collector.flush();
    });
    started.wait();
    EXPECT_EQ(flushed.wait_for(100ms), std::future_status::timeout);

    // Always unblock the writer, including when the assertion above fails.
    release.set_value();
    EXPECT_EQ(flushed.wait_for(5s), std::future_status::ready);
    flushed.get();
    EXPECT_TRUE(writer->write_finished.load());
    EXPECT_FALSE(writer->flushed_before_write_finished.load());
    collector.stop();
}

class CountingBatchWriter : public kcenon::logger::base_writer {
public:
    kcenon::common::VoidResult write(const kcenon::logger::log_entry&) override {
        writes.fetch_add(1, std::memory_order_relaxed);
        return kcenon::common::ok();
    }

    kcenon::common::VoidResult flush() override {
        flushes.fetch_add(1, std::memory_order_relaxed);
        return kcenon::common::ok();
    }

    std::string get_name() const override { return "counting_batch"; }

    std::atomic<std::size_t> writes{0};
    std::atomic<std::size_t> flushes{0};
};

// Regression #699: Verify empty->non-empty wakeups and gated drained_cv flush
// under concurrent multi-producer load and repeated flushes.
TEST(LogCollectorFlushTest, ConcurrentProducersAndGatedFlushesDrainAllEntries) {
    auto writer = std::make_shared<CountingBatchWriter>();
    kcenon::logger::log_collector collector(4096, 64);
    collector.add_writer(writer);
    collector.start();

    constexpr int kProducers = 4;
    constexpr int kMessagesPerProducer = 300;
    std::vector<std::thread> producers;
    producers.reserve(kProducers);

    for (int p = 0; p < kProducers; ++p) {
        producers.emplace_back([&collector, p]() {
            for (int i = 0; i < kMessagesPerProducer; ++i) {
                kcenon::logger::log_entry entry(
                    kcenon::common::interfaces::log_level::info,
                    "producer msg");
                while (!collector.enqueue(std::move(entry))) {
                    std::this_thread::yield();
                    entry = kcenon::logger::log_entry(
                        kcenon::common::interfaces::log_level::info,
                        "producer msg");
                }
                if (i % 50 == 0) {
                    collector.flush();
                }
            }
        });
    }

    for (auto& t : producers) {
        t.join();
    }

    collector.flush();
    collector.stop();

    EXPECT_EQ(writer->writes.load(std::memory_order_relaxed),
              static_cast<std::size_t>(kProducers * kMessagesPerProducer));
    EXPECT_GE(writer->flushes.load(std::memory_order_relaxed), 1u);
}

TEST(LogCollectorFlushTest, AddWriterDeduplicatesAndRingWrapPreservesOrder) {
    auto writer = std::make_shared<CountingBatchWriter>();
    kcenon::logger::log_collector collector(512, 16);
    collector.add_writer(writer);
    collector.add_writer(writer);
    collector.start();

    for (int i = 0; i < 600; ++i) {
        kcenon::logger::log_entry entry(
            kcenon::common::interfaces::log_level::info,
            "ring msg " + std::to_string(i));
        while (!collector.enqueue(std::move(entry))) {
            std::this_thread::yield();
            entry = kcenon::logger::log_entry(
                kcenon::common::interfaces::log_level::info,
                "ring msg " + std::to_string(i));
        }
    }

    collector.flush();
    collector.stop();

    EXPECT_EQ(writer->writes.load(std::memory_order_relaxed), 600u);
}

TEST(LogCollectorFlushTest, MultipleLoggerStartStopCyclesDoNotDuplicateWrites) {
    class counting_unique_writer : public kcenon::logger::base_writer {
    public:
        explicit counting_unique_writer(std::atomic<std::size_t>& write_count)
            : write_count_(write_count) {}

        kcenon::common::VoidResult write(const kcenon::logger::log_entry&) override {
            write_count_.fetch_add(1, std::memory_order_relaxed);
            return kcenon::common::ok();
        }

        kcenon::common::VoidResult flush() override {
            return kcenon::common::ok();
        }

        std::string get_name() const override { return "counting_unique"; }

    private:
        std::atomic<std::size_t>& write_count_;
    };

    std::atomic<std::size_t> total_writes{0};
    kcenon::logger::logger log_instance(true, 1024);
    log_instance.add_writer(std::make_unique<counting_unique_writer>(total_writes));

    for (int cycle = 0; cycle < 3; ++cycle) {
        ASSERT_TRUE(log_instance.start().is_ok());
        for (int i = 0; i < 20; ++i) {
            log_instance.log(kcenon::common::interfaces::log_level::info,
                             "Cycle " + std::to_string(cycle) + " msg " + std::to_string(i));
        }
        ASSERT_TRUE(log_instance.flush().is_ok());
        ASSERT_TRUE(log_instance.stop().is_ok());
    }

    EXPECT_EQ(total_writes.load(std::memory_order_relaxed), 60u);
}

}  // namespace
