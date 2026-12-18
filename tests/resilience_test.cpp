// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2026, kcenon
// See the LICENSE file in the project root for full license information.

/**
 * @file resilience_test.cpp
 * @brief Fault-injection and backpressure resilience tests for logger_system
 */

#include <gtest/gtest.h>
#include <kcenon/logger/core/log_collector.h>
#include <kcenon/logger/writers/base_writer.h>

#include <atomic>
#include <chrono>
#include <memory>
#include <string>
#include <thread>
#include <vector>

namespace {

using namespace std::chrono_literals;
using kcenon::common::VoidResult;
using kcenon::common::error_info;
using kcenon::common::ok;
using kcenon::common::interfaces::log_level;
using kcenon::logger::base_writer;
using kcenon::logger::log_collector;
using kcenon::logger::log_entry;

class SlowCountingWriter : public base_writer {
public:
    explicit SlowCountingWriter(std::chrono::microseconds delay) : delay_(delay) {}

    VoidResult write(const log_entry&) override {
        if (delay_.count() > 0) {
            std::this_thread::sleep_for(delay_);
        }
        writes_.fetch_add(1, std::memory_order_relaxed);
        return ok();
    }

    VoidResult flush() override {
        flushes_.fetch_add(1, std::memory_order_relaxed);
        return ok();
    }

    std::string get_name() const override { return "slow_counting_writer"; }

    size_t writes() const { return writes_.load(std::memory_order_relaxed); }
    size_t flushes() const { return flushes_.load(std::memory_order_relaxed); }

private:
    std::chrono::microseconds delay_;
    std::atomic<size_t> writes_{0};
    std::atomic<size_t> flushes_{0};
};

class FailingWriter : public base_writer {
public:
    explicit FailingWriter(bool intermittent = false) : intermittent_(intermittent) {}

    VoidResult write(const log_entry&) override {
        const size_t n = attempts_.fetch_add(1, std::memory_order_relaxed);
        if (!intermittent_ || (n % 2 == 0)) {
            failures_.fetch_add(1, std::memory_order_relaxed);
            return VoidResult::err(error_info{-1, "simulated sink I/O failure", "resilience_test"});
        }
        successes_.fetch_add(1, std::memory_order_relaxed);
        return ok();
    }

    VoidResult flush() override {
        if (!intermittent_) {
            return VoidResult::err(error_info{-2, "simulated flush failure", "resilience_test"});
        }
        return ok();
    }

    std::string get_name() const override { return "failing_writer"; }

    size_t attempts() const { return attempts_.load(std::memory_order_relaxed); }
    size_t failures() const { return failures_.load(std::memory_order_relaxed); }
    size_t successes() const { return successes_.load(std::memory_order_relaxed); }

private:
    bool intermittent_;
    std::atomic<size_t> attempts_{0};
    std::atomic<size_t> failures_{0};
    std::atomic<size_t> successes_{0};
};

TEST(LoggerResilienceTest, BoundedQueueBackpressureUnderSlowSink) {
    auto slow_writer = std::make_shared<SlowCountingWriter>(200us);
    log_collector collector(16);
    collector.add_writer(slow_writer);
    collector.start();

    std::vector<std::thread> producers;
    for (int t = 0; t < 4; ++t) {
        producers.emplace_back([&collector, t] {
            for (int i = 0; i < 80; ++i) {
                collector.enqueue(
                    log_level::info,
                    "burst-" + std::to_string(t) + "-" + std::to_string(i),
                    __FILE__, __LINE__, __func__,
                    std::chrono::system_clock::now());
            }
        });
    }
    for (auto& th : producers) {
        th.join();
    }

    collector.flush();
    collector.stop();

    EXPECT_GT(slow_writer->writes(), 0u);
    EXPECT_GE(slow_writer->flushes(), 1u);
}

TEST(LoggerResilienceTest, FailingSinkDoesNotDisruptHealthySibling) {
    auto failing = std::make_shared<FailingWriter>(false);
    auto healthy = std::make_shared<SlowCountingWriter>(0us);

    log_collector collector(512);
    collector.add_writer(failing);
    collector.add_writer(healthy);
    collector.start();

    constexpr size_t kMessages = 150;
    for (size_t i = 0; i < kMessages; ++i) {
        collector.enqueue(
            log_level::warning,
            "fault-isolation-" + std::to_string(i),
            __FILE__, __LINE__, __func__,
            std::chrono::system_clock::now());
    }

    collector.flush();
    collector.stop();

    EXPECT_EQ(failing->attempts(), kMessages);
    EXPECT_EQ(failing->failures(), kMessages);
    EXPECT_EQ(healthy->writes(), kMessages);
}

TEST(LoggerResilienceTest, IntermittentSinkFailureRecovery) {
    auto flaky = std::make_shared<FailingWriter>(true);

    log_collector collector(256);
    collector.add_writer(flaky);
    collector.start();

    constexpr size_t kMessages = 100;
    for (size_t i = 0; i < kMessages; ++i) {
        collector.enqueue(
            log_level::error,
            "flaky-" + std::to_string(i),
            __FILE__, __LINE__, __func__,
            std::chrono::system_clock::now());
    }

    collector.flush();
    collector.stop();

    EXPECT_EQ(flaky->attempts(), kMessages);
    EXPECT_EQ(flaky->failures(), kMessages / 2);
    EXPECT_EQ(flaky->successes(), kMessages / 2);
}

TEST(LoggerResilienceTest, ConcurrentEnqueueAndFlushStorm) {
    auto healthy = std::make_shared<SlowCountingWriter>(0us);
    log_collector collector(1024);
    collector.add_writer(healthy);
    collector.start();

    std::atomic<bool> stop_flush{false};
    std::thread flusher([&] {
        while (!stop_flush.load(std::memory_order_relaxed)) {
            collector.flush();
            std::this_thread::sleep_for(2ms);
        }
    });

    std::vector<std::thread> producers;
    for (int t = 0; t < 6; ++t) {
        producers.emplace_back([&collector, t] {
            for (int i = 0; i < 200; ++i) {
                collector.enqueue(
                    log_level::info,
                    "storm-" + std::to_string(t) + "-" + std::to_string(i),
                    __FILE__, __LINE__, __func__,
                    std::chrono::system_clock::now());
            }
        });
    }

    for (auto& th : producers) {
        th.join();
    }
    stop_flush.store(true, std::memory_order_relaxed);
    flusher.join();

    collector.flush();
    collector.stop();

    EXPECT_GT(healthy->writes(), 0u);
}

}  // namespace
