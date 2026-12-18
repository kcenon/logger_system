// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file multi_writer_integration_test.cpp
 * @brief Cross-system integration scenarios: multi-writer, rotation,
 *        metrics, concurrency, and start/stop lifecycle.
 *
 * @note Relocated from tests/integration_test.cpp under audit DEV-08
 *       (test placement convention). gtest_main provides main() so the
 *       int main() in the previous location was removed.
 */

#include <gtest/gtest.h>
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/writers/console_writer.h>
#include <kcenon/logger/writers/file_writer.h>
#include <kcenon/logger/writers/rotating_file_writer.h>
#include <kcenon/common/interfaces/logger_interface.h>

#include <thread>
#include <chrono>
#include <filesystem>
#include <fstream>

using namespace kcenon::logger;
using namespace std::chrono_literals;
namespace ci = kcenon::common::interfaces;

class MultiWriterIntegrationTest : public ::testing::Test {
protected:
    void SetUp() override {
        cleanup_test_files();
        // Reset global metrics before each test
        metrics::g_logger_stats.reset();
    }

    void TearDown() override {
        cleanup_test_files();
    }

    void cleanup_test_files() {
        std::vector<std::string> test_files = {
            "test_integration.log",
            "test_rotating.log",
            "test_encrypted.log",
            "test.key"
        };

        for (const auto& file : test_files) {
            std::filesystem::remove(file);
        }

        // Remove rotating file backups
        for (int i = 1; i <= 5; ++i) {
            std::filesystem::remove("test_rotating.log." + std::to_string(i));
        }
    }
};

// Test 1: Multi-writer integration
TEST_F(MultiWriterIntegrationTest,MultiWriterLogging) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();

    // Add multiple writers
    test_logger->add_writer(std::make_unique<console_writer>());
    test_logger->add_writer(std::make_unique<file_writer>("test_integration.log"));
    test_logger->add_writer(std::make_unique<rotating_file_writer>(
        "test_rotating.log", 1024, 3));

    // Log messages at various levels
    for (int i = 0; i < 50; ++i) {
        if (i % 10 == 0) {
            std::string msg = "Error message " + std::to_string(i);
            test_logger->log(ci::log_level::error, std::string_view(msg));
        } else if (i % 5 == 0) {
            std::string msg = "Warning message " + std::to_string(i);
            test_logger->log(ci::log_level::warning, std::string_view(msg));
        } else {
            std::string msg = "Info message " + std::to_string(i);
            test_logger->log(ci::log_level::info, std::string_view(msg));
        }
    }

    test_logger->flush();
    test_logger->stop();

    // Verify files created
    EXPECT_TRUE(std::filesystem::exists("test_integration.log"));
    EXPECT_TRUE(std::filesystem::exists("test_rotating.log"));

    // Verify file has content
    std::ifstream file("test_integration.log");
    std::string content((std::istreambuf_iterator<char>(file)),
                       std::istreambuf_iterator<char>());
    EXPECT_FALSE(content.empty());
    EXPECT_NE(content.find("Error message"), std::string::npos);
    EXPECT_NE(content.find("Warning message"), std::string::npos);
    EXPECT_NE(content.find("Info message"), std::string::npos);
}

// Test 2: Metrics collection
TEST_F(MultiWriterIntegrationTest,MetricsCollection) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_integration.log"));
    test_logger->enable_metrics_collection(true);

    const int message_count = 100;
    for (int i = 0; i < message_count; ++i) {
        std::string msg = "Test message " + std::to_string(i);
        test_logger->log(ci::log_level::info, std::string_view(msg));
    }

    test_logger->flush();

    // Check metrics
    auto metrics_result = test_logger->get_current_metrics();
    ASSERT_TRUE(metrics_result.has_value());
    const auto& metrics = metrics_result.value();

    EXPECT_EQ(metrics.messages_enqueued.load(), message_count);
    EXPECT_GT(metrics.get_messages_per_second(), 0);

    test_logger->stop();
}

// Test 3: Rotating file writer (encrypted_writer removed due to security concerns)
TEST_F(MultiWriterIntegrationTest,FileRotation) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();

    // Small file size to trigger rotation
    test_logger->add_writer(std::make_unique<rotating_file_writer>(
        "test_rotating.log", 512, 3));  // 512 bytes, 3 backups

    // Write enough messages to trigger rotation
    for (int i = 0; i < 100; ++i) {
        std::string msg = "Long message to trigger file rotation - message number " + std::to_string(i) +
            " with additional padding to increase file size quickly";
        test_logger->log(ci::log_level::info, std::string_view(msg));
    }

    test_logger->flush();
    test_logger->stop();

    // Main file should exist
    EXPECT_TRUE(std::filesystem::exists("test_rotating.log"));

    // At least one backup should exist due to rotation
    bool backup_exists = false;
    for (int i = 1; i <= 3; ++i) {
        if (std::filesystem::exists("test_rotating.log." + std::to_string(i))) {
            backup_exists = true;
            break;
        }
    }
    EXPECT_TRUE(backup_exists);
}

// Test 5: Concurrent multi-threaded logging
TEST_F(MultiWriterIntegrationTest,ConcurrentLogging) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_integration.log"));
    test_logger->enable_metrics_collection(true);

    const int num_threads = 4;
    const int messages_per_thread = 100;
    std::vector<std::thread> threads;

    auto start_time = std::chrono::high_resolution_clock::now();

    for (int t = 0; t < num_threads; ++t) {
        threads.emplace_back([&test_logger, t, messages_per_thread]() {
            for (int i = 0; i < messages_per_thread; ++i) {
                std::string msg = "Thread " + std::to_string(t) +
                                 " message " + std::to_string(i);
                test_logger->log(ci::log_level::info, std::string_view(msg));
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    auto end_time = std::chrono::high_resolution_clock::now();
    auto duration = std::chrono::duration_cast<std::chrono::milliseconds>(
        end_time - start_time);

    test_logger->flush();

    // Check performance
    auto metrics_result = test_logger->get_current_metrics();
    ASSERT_TRUE(metrics_result.has_value());
    const auto& metrics = metrics_result.value();

    EXPECT_EQ(metrics.messages_enqueued.load(), num_threads * messages_per_thread);
    EXPECT_GT(metrics.get_messages_per_second(), 0);

    test_logger->stop();

    // Verify all messages logged
    std::ifstream file("test_integration.log");
    std::string content((std::istreambuf_iterator<char>(file)),
                       std::istreambuf_iterator<char>());

    // Should contain messages from all threads
    for (int t = 0; t < num_threads; ++t) {
        std::string thread_marker = "Thread " + std::to_string(t);
        EXPECT_NE(content.find(thread_marker), std::string::npos);
    }
}

// Test 6: Start/stop lifecycle
TEST_F(MultiWriterIntegrationTest,StartStopLifecycle) {
    auto test_logger = std::make_shared<logger>();
    test_logger->add_writer(std::make_unique<file_writer>("test_integration.log"));

    // Multiple start/stop cycles
    for (int cycle = 0; cycle < 5; ++cycle) {
        test_logger->start();

        std::string msg = "Cycle " + std::to_string(cycle) + " message";
        test_logger->log(ci::log_level::info, std::string_view(msg));

        test_logger->flush();
        test_logger->stop();
    }

    // Verify file has content from all cycles
    std::ifstream file("test_integration.log");
    std::string content((std::istreambuf_iterator<char>(file)),
                       std::istreambuf_iterator<char>());

    EXPECT_FALSE(content.empty());
    for (int cycle = 0; cycle < 5; ++cycle) {
        std::string cycle_marker = "Cycle " + std::to_string(cycle);
        EXPECT_NE(content.find(cycle_marker), std::string::npos);
    }
}

