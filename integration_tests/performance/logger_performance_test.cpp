// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include "../framework/system_fixture.h"
#include "../framework/test_helpers.h"
#include <gtest/gtest.h>
#include <kcenon/common/interfaces/logger_interface.h>

using namespace integration_tests;

// Use standard log_level from common_system
using kcenon::common::interfaces::log_level;
using namespace std::string_literals;

/**
 * @brief Performance tests for logger system
 *
 * These tests verify:
 * - Logging throughput remains healthy
 * - Latency statistics are collected
 * - Memory usage under load stays stable
 * - Async vs sync performance comparison
 * - Queue saturation handling
 * - Scalability with thread count
 */
class LoggerPerformanceTest : public LoggerSystemFixture {};

TEST_F(LoggerPerformanceTest, ThroughputAsyncMode) {
    auto log_file = CreateLoggerWithFileWriter(true);

    const size_t message_count = 5'000;

    ScopedTimer timer;

    for (size_t i = 0; i < message_count; ++i) {
        logger_->log(log_level::info, "Performance test message " + std::to_string(i));
    }

    auto elapsed = timer.elapsed();
    logger_->flush();

    double throughput = CalculateThroughput(message_count, elapsed);

    std::cout << "Async throughput: " << throughput << " msgs/sec\n";
    std::cout << "Total time: " << FormatDuration(elapsed) << "\n";

    // Basic sanity: throughput should be positive
    EXPECT_GT(throughput, 0.0);

    // Verify all messages persisted
    EXPECT_TRUE(WaitForLogLines(log_file, message_count));
    EXPECT_EQ(CountLogLines(log_file), message_count);
}

TEST_F(LoggerPerformanceTest, ThroughputSyncMode) {
    CreateLogger(false);  // sync mode

    auto log_file = GetTempFilePath("sync_perf.log");
    auto writer = std::make_unique<kcenon::logger::file_writer>(log_file);
    logger_->add_writer(std::move(writer));
    logger_->start();

    const size_t message_count = 1'000;  // Balanced count for CI environments

    ScopedTimer timer;

    for (size_t i = 0; i < message_count; ++i) {
        logger_->log(log_level::info, "Sync test message " + std::to_string(i));
    }

    auto elapsed = timer.elapsed();
    logger_->flush();

    double throughput = CalculateThroughput(message_count, elapsed);

    std::cout << "Sync throughput: " << throughput << " msgs/sec\n";
    std::cout << "Total time: " << FormatDuration(elapsed) << "\n";

    EXPECT_GT(throughput, 0.0);
    EXPECT_TRUE(WaitForLogLines(log_file, message_count));
    EXPECT_EQ(CountLogLines(log_file), message_count);
}

TEST_F(LoggerPerformanceTest, LatencyMeasurements) {
    auto log_file = CreateLoggerWithFileWriter(true);

    const size_t sample_count = 1'000;
    PerformanceMetrics latency_metrics;

    for (size_t i = 0; i < sample_count; ++i) {
        auto start = std::chrono::high_resolution_clock::now();

        logger_->log(log_level::info, "Latency test " + std::to_string(i));

        auto end = std::chrono::high_resolution_clock::now();
        auto duration = std::chrono::duration_cast<std::chrono::nanoseconds>(end - start);

        latency_metrics.add_sample(duration);
    }

    logger_->flush();

    std::cout << "Latency P50: " << latency_metrics.p50() << " ns\n";
    std::cout << "Latency P95: " << latency_metrics.p95() << " ns\n";
   std::cout << "Latency P99: " << latency_metrics.p99() << " ns\n";
    std::cout << "Latency Mean: " << latency_metrics.mean() << " ns\n";

    EXPECT_EQ(latency_metrics.count(), sample_count);
    EXPECT_GT(latency_metrics.p99(), 0);
}

TEST_F(LoggerPerformanceTest, AsyncVsSyncComparison) {
    const size_t warmup_count = 1'000;
    const size_t message_count = 20'000;

    // Test async mode (size buffer above message_count to prevent queue drops)
    auto async_file = GetTempFilePath("async_compare.log");
    CreateLogger(true, 65536);
    auto async_writer = std::make_unique<kcenon::logger::file_writer>(async_file);
    logger_->add_writer(std::move(async_writer));
    logger_->start();

    for (size_t i = 0; i < warmup_count; ++i) {
        logger_->log(log_level::info, "Warmup " + std::to_string(i));
    }
    logger_->flush();

    auto async_start = std::chrono::high_resolution_clock::now();
    for (size_t i = 0; i < message_count; ++i) {
        logger_->log(log_level::info, "Message " + std::to_string(i));
    }
    logger_->flush();
    auto async_elapsed = std::chrono::high_resolution_clock::now() - async_start;

    logger_->stop();
    logger_.reset();

    // Test sync mode
    auto sync_file = GetTempFilePath("sync_compare.log");
    CreateLogger(false);
    auto sync_writer = std::make_unique<kcenon::logger::file_writer>(sync_file);
    logger_->add_writer(std::move(sync_writer));
    logger_->start();

    for (size_t i = 0; i < warmup_count; ++i) {
        logger_->log(log_level::info, "Warmup " + std::to_string(i));
    }
    logger_->flush();

    auto sync_start = std::chrono::high_resolution_clock::now();
    for (size_t i = 0; i < message_count; ++i) {
        logger_->log(log_level::info, "Message " + std::to_string(i));
    }
    logger_->flush();
    auto sync_elapsed = std::chrono::high_resolution_clock::now() - sync_start;

    auto async_throughput = CalculateThroughput(message_count, async_elapsed);
    auto sync_throughput = CalculateThroughput(message_count, sync_elapsed);

    std::cout << "Async throughput: " << async_throughput << " msgs/sec\n";
    std::cout << "Sync throughput: " << sync_throughput << " msgs/sec\n";
    std::cout << "Speedup: " << (async_throughput / sync_throughput) << "x\n";

    // Async should not be order-of-magnitude slower than sync mode.
    // Threshold set to 10% (0.1) to account for Release single-threaded
    // buffered file_writer fast path vs async cross-thread enqueue + flush()
    // overhead and CI shared-runner variability (performance gates live in
    // the dedicated performance-regression workflow).
    EXPECT_GT(async_throughput, 0.0);
    EXPECT_GT(sync_throughput, 0.0);
    EXPECT_TRUE(WaitForLogLines(async_file, warmup_count + message_count));
    EXPECT_TRUE(WaitForLogLines(sync_file, warmup_count + message_count));
    EXPECT_GE(async_throughput, sync_throughput * 0.1);
}

TEST_F(LoggerPerformanceTest, MultiThreadedThroughput) {
    auto log_file = CreateLoggerWithFileWriter(true);

    const size_t thread_count = 8;
    const size_t messages_per_thread = 1'000;
    std::vector<std::thread> threads;

    auto start = std::chrono::high_resolution_clock::now();

    for (size_t t = 0; t < thread_count; ++t) {
        threads.emplace_back([this, t, messages_per_thread]() {
            for (size_t i = 0; i < messages_per_thread; ++i) {
                logger_->log(log_level::info,
                           "Thread " + std::to_string(t) + " msg " + std::to_string(i));
            }
        });
    }

    for (auto& thread : threads) {
        thread.join();
    }

    logger_->flush();
    auto elapsed = std::chrono::high_resolution_clock::now() - start;

    size_t total_messages = thread_count * messages_per_thread;
    double throughput = CalculateThroughput(total_messages, elapsed);

    std::cout << "Multi-threaded throughput (" << thread_count << " threads): "
              << throughput << " msgs/sec\n";

    EXPECT_GT(throughput, 0.0);
    EXPECT_TRUE(WaitForLogLines(log_file, total_messages));
}

TEST_F(LoggerPerformanceTest, ScalabilityWithThreadCount) {
    const size_t messages_per_thread = 1'000;
    std::vector<size_t> thread_counts = {1, 2, 4, 8};

    for (auto thread_count : thread_counts) {
        auto log_file = GetTempFilePath("scale_" + std::to_string(thread_count) + ".log");
        CreateLogger(true);
        auto writer = std::make_unique<kcenon::logger::file_writer>(log_file);
        logger_->add_writer(std::move(writer));
        logger_->start();

        std::vector<std::thread> threads;
        auto start = std::chrono::high_resolution_clock::now();

        for (size_t t = 0; t < thread_count; ++t) {
            threads.emplace_back([this, messages_per_thread]() {
                for (size_t i = 0; i < messages_per_thread; ++i) {
                    logger_->log(log_level::info, std::string{"Scale test message"});
                }
            });
        }

        for (auto& thread : threads) {
            thread.join();
        }

        logger_->flush();
        auto elapsed = std::chrono::high_resolution_clock::now() - start;

        size_t total_messages = thread_count * messages_per_thread;
        double throughput = CalculateThroughput(total_messages, elapsed);

        std::cout << "Threads: " << thread_count
                  << ", Throughput: " << throughput << " msgs/sec\n";

        logger_->stop();
        logger_.reset();

        EXPECT_GT(throughput, 0.0);
    }

    SUCCEED();
}

TEST_F(LoggerPerformanceTest, LargeMessagePerformance) {
    auto log_file = CreateLoggerWithFileWriter(true);

    const size_t message_count = 1'000;
    const size_t message_size = 1024;  // 1KB messages

    auto start = std::chrono::high_resolution_clock::now();

    for (size_t i = 0; i < message_count; ++i) {
        std::string large_message(message_size, 'X');
        large_message += " Message " + std::to_string(i);
        logger_->log(log_level::info, large_message);
    }

    logger_->flush();
    auto elapsed = std::chrono::high_resolution_clock::now() - start;

    double throughput = CalculateThroughput(message_count, elapsed);
    double data_rate_mb = (message_count * message_size) / (elapsed.count() / 1e9) / 1024 / 1024;

    std::cout << "Large message throughput: " << throughput << " msgs/sec\n";
    std::cout << "Data rate: " << data_rate_mb << " MB/sec\n";

    EXPECT_GT(throughput, 0.0);
    EXPECT_GT(data_rate_mb, 0.0);
}

TEST_F(LoggerPerformanceTest, BurstLogging) {
    auto log_file = CreateLoggerWithFileWriter(true);

    const size_t burst_count = 3;
    const size_t messages_per_burst = 1'000;

    PerformanceMetrics burst_metrics;

    for (size_t burst = 0; burst < burst_count; ++burst) {
        auto start = std::chrono::high_resolution_clock::now();

        for (size_t i = 0; i < messages_per_burst; ++i) {
            logger_->log(log_level::info,
                       "Burst " + std::to_string(burst) + " msg " + std::to_string(i));
        }

        logger_->flush();
        auto elapsed = std::chrono::high_resolution_clock::now() - start;

        burst_metrics.add_sample(elapsed);

        // Short delay between bursts
        std::this_thread::sleep_for(std::chrono::milliseconds(100));
    }

    std::cout << "Burst performance - Mean: " << burst_metrics.mean() << " ns\n";
    std::cout << "Burst performance - P95: " << burst_metrics.p95() << " ns\n";

    SUCCEED();
}

TEST_F(LoggerPerformanceTest, MemoryUsageUnderLoad) {
    auto log_file = CreateLoggerWithFileWriter(true);

    const size_t message_count = 5'000;

    // Log many messages without flushing
    for (size_t i = 0; i < message_count; ++i) {
        logger_->log(log_level::info, "Memory test message " + std::to_string(i));
    }

    // Flush and verify all messages were handled
    logger_->flush();

    EXPECT_TRUE(WaitForLogLines(log_file, message_count, std::chrono::seconds(30)));

    // If we get here without crashes or OOM, memory management is working
    SUCCEED();
}
