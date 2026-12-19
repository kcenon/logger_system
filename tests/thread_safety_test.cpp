// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include <gtest/gtest.h>
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/writers/async_writer.h>
#include <kcenon/logger/writers/console_writer.h>
#include <kcenon/logger/writers/file_writer.h>
#include <kcenon/logger/writers/rotating_file_writer.h>
#include <kcenon/common/interfaces/logger_interface.h>

#include <atomic>
#include <barrier>
#include <chrono>
#include <filesystem>
#include <fstream>
#include <random>
#include <sstream>
#include <thread>
#include <vector>

using namespace kcenon::logger;
using namespace std::chrono_literals;
namespace ci = kcenon::common::interfaces;

class ThreadSafetyTest : public ::testing::Test {
protected:
    void SetUp() override {
        cleanup_test_files();
    }

    void TearDown() override {
        cleanup_test_files();
    }

    void cleanup_test_files() {
        std::vector<std::string> test_files = {
            "test_concurrent.log", "test_rotation.log",  "test_async.log", "test_shutdown.log",
            "test_multiple.log",   "test_multiple2.log", "test_format.log"};

        for (const auto& file : test_files) {
            std::filesystem::remove(file);
        }

        // Remove rotating file backups
        for (int i = 1; i <= 5; ++i) {
            std::filesystem::remove("test_rotation.log." + std::to_string(i));
        }
    }
};

// Test 1: Concurrent logging from multiple threads
TEST_F(ThreadSafetyTest, ConcurrentLogging) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_concurrent.log"));

    const int num_threads = 10;
    const int messages_per_thread = 500;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};

    for (int i = 0; i < num_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            for (int j = 0; j < messages_per_thread; ++j) {
                try {
                    std::string msg =
                        "Thread " + std::to_string(thread_id) + " message " + std::to_string(j);
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }

                if (j % 100 == 0) {
                    std::this_thread::yield();
                }
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
    EXPECT_TRUE(std::filesystem::exists("test_concurrent.log"));
}

// Test 2: High throughput stress test
TEST_F(ThreadSafetyTest, HighThroughputStress) {
    auto test_logger = std::make_shared<logger>(true, 16384);  // Larger buffer
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_async.log"));

    const int num_threads = 20;
    const int messages_per_thread = 1000;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};

    // C++17 compatible barrier using condition_variable
    std::mutex barrier_mutex;
    std::condition_variable barrier_cv;
    int barrier_count = 0;
    const int barrier_threshold = num_threads;

    auto start_time = std::chrono::high_resolution_clock::now();

    for (int i = 0; i < num_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            // C++17 compatible barrier synchronization
            {
                std::unique_lock<std::mutex> lock(barrier_mutex);
                ++barrier_count;
                if (barrier_count >= barrier_threshold) {
                    // All threads have arrived, notify everyone
                    barrier_cv.notify_all();
                }
                // Wait until all threads have arrived
                barrier_cv.wait(lock, [&]() { return barrier_count >= barrier_threshold; });
            }

            for (int j = 0; j < messages_per_thread; ++j) {
                try {
                    std::string msg = "High throughput test: thread " +
                                      std::to_string(thread_id) + " msg " +
                                      std::to_string(j);
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    auto end_time = std::chrono::high_resolution_clock::now();
    auto duration = std::chrono::duration_cast<std::chrono::milliseconds>(end_time - start_time);

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);

    // Calculate throughput
    double total_messages = num_threads * messages_per_thread;
    double messages_per_second = (total_messages / duration.count()) * 1000.0;

    std::cout << "Throughput: " << messages_per_second << " messages/second" << std::endl;
}

// Test 3: Rotating file writer concurrency
TEST_F(ThreadSafetyTest, RotatingFileWriterConcurrency) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<rotating_file_writer>("test_rotation.log", 1024 * 10,
                                                                   3));  // 10KB max, 3 backups

    const int num_threads = 8;
    const int messages_per_thread = 500;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};

    for (int i = 0; i < num_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            for (int j = 0; j < messages_per_thread; ++j) {
                try {
                    // Create longer messages to trigger rotation
                    std::string msg = "Rotation test thread " + std::to_string(thread_id) +
                                      " message " + std::to_string(j) +
                                      " - padding data to increase file size quickly";
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
    EXPECT_TRUE(std::filesystem::exists("test_rotation.log"));
}

// Test 4: Start/stop stress test
TEST_F(ThreadSafetyTest, StartStopStress) {
    auto test_logger = std::make_shared<logger>();
    test_logger->add_writer(std::make_unique<file_writer>("test_shutdown.log"));

    const int num_cycles = 20;
    const int messages_per_cycle = 50;

    std::atomic<int> errors{0};

    for (int cycle = 0; cycle < num_cycles; ++cycle) {
        test_logger->start();

        std::vector<std::thread> threads;
        for (int i = 0; i < 5; ++i) {
            threads.emplace_back([&, thread_id = i, cycle]() {
                for (int j = 0; j < messages_per_cycle; ++j) {
                    try {
                        std::string msg = "Cycle " + std::to_string(cycle) +
                                          " thread " +
                                          std::to_string(thread_id) + " msg " +
                                          std::to_string(j);
                        test_logger->log(ci::log_level::info, std::string_view(msg));
                    } catch (...) {
                        ++errors;
                    }
                }
            });
        }

        for (auto& t : threads) {
            t.join();
        }

        test_logger->flush();
        test_logger->stop();
    }

    EXPECT_EQ(errors.load(), 0);
}

// Test 5: Multiple writers concurrent access
TEST_F(ThreadSafetyTest, MultipleWritersConcurrent) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();

    // Add all writers in single-threaded setup phase
    test_logger->add_writer(std::make_unique<file_writer>("test_multiple.log"));
    test_logger->add_writer(std::make_unique<file_writer>("test_multiple2.log"));
    test_logger->add_writer(std::make_unique<console_writer>());

    const int num_threads = 12;
    const int messages_per_thread = 300;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};

    // Now perform concurrent logging with pre-configured writers
    for (int i = 0; i < num_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            for (int j = 0; j < messages_per_thread; ++j) {
                try {
                    // Cycle through different log levels
                    ci::log_level level;
                    switch (j % 4) {
                        case 0:
                            level = ci::log_level::debug;
                            break;
                        case 1:
                            level = ci::log_level::info;
                            break;
                        case 2:
                            level = ci::log_level::warning;
                            break;
                        case 3:
                            level = ci::log_level::error;
                            break;
                        default:
                            level = ci::log_level::info;
                    }

                    std::string msg = "Multiple writers test: " + std::to_string(thread_id) +
                                      ":" + std::to_string(j);
                    test_logger->log(level, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }

                if (j % 50 == 0) {
                    std::this_thread::yield();
                }
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
    EXPECT_TRUE(std::filesystem::exists("test_multiple.log"));
    EXPECT_TRUE(std::filesystem::exists("test_multiple2.log"));
}

// Test 6: Flush during concurrent logging
TEST_F(ThreadSafetyTest, FlushDuringLogging) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_concurrent.log"));

    const int num_logger_threads = 10;
    const int num_flush_threads = 3;
    const int messages_per_thread = 400;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};
    std::atomic<bool> running{true};

    // Logger threads
    for (int i = 0; i < num_logger_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            for (int j = 0; j < messages_per_thread && running.load(); ++j) {
                try {
                    std::string msg = "Concurrent flush test " +
                                      std::to_string(thread_id) + ":" +
                                      std::to_string(j);
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }
            }
        });
    }

    // Flush threads
    for (int i = 0; i < num_flush_threads; ++i) {
        threads.emplace_back([&]() {
            while (running.load()) {
                try {
                    test_logger->flush();
                    std::this_thread::sleep_for(50ms);
                } catch (...) {
                    ++errors;
                }
            }
        });
    }

    std::this_thread::sleep_for(500ms);
    running.store(false);

    for (auto& t : threads) {
        t.join();
    }

    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
}

// Test 7: Source location logging concurrency
TEST_F(ThreadSafetyTest, SourceLocationConcurrency) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_concurrent.log"));

    const int num_threads = 8;
    const int messages_per_thread = 500;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};

    for (int i = 0; i < num_threads; ++i) {
        threads.emplace_back([&]() {
            for (int j = 0; j < messages_per_thread; ++j) {
                try {
                    std::string msg = "Source location test " + std::to_string(j);
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }

                if (j % 100 == 0) {
                    std::this_thread::yield();
                }
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
}

// Test 8: Mixed log levels stress
TEST_F(ThreadSafetyTest, MixedLogLevelsStress) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_concurrent.log"));

    const int num_threads = 15;
    const int operations_per_thread = 400;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};

    for (int i = 0; i < num_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            std::mt19937 rng(thread_id);
            std::uniform_int_distribution<int> level_dist(0, 5);

            for (int j = 0; j < operations_per_thread; ++j) {
                try {
                    ci::log_level level;
                    switch (level_dist(rng)) {
                        case 0:
                            level = ci::log_level::trace;
                            break;
                        case 1:
                            level = ci::log_level::debug;
                            break;
                        case 2:
                            level = ci::log_level::info;
                            break;
                        case 3:
                            level = ci::log_level::warning;
                            break;
                        case 4:
                            level = ci::log_level::error;
                            break;
                        default:
                            level = ci::log_level::critical;
                            break;
                    }

                    std::string msg = "Mixed level test " + std::to_string(thread_id) + ":" +
                                      std::to_string(j);
                    test_logger->log(level, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }

                if (j % 50 == 0) {
                    std::this_thread::yield();
                }
            }
        });
    }

    for (auto& t : threads) {
        t.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
}

// Test 9: Add writer during logging
TEST_F(ThreadSafetyTest, DynamicWriterAddition) {
    auto test_logger = std::make_shared<logger>();
    test_logger->start();
    test_logger->add_writer(std::make_unique<file_writer>("test_concurrent.log"));

    const int num_logger_threads = 8;
    const int messages_per_thread = 500;

    std::vector<std::thread> threads;
    std::atomic<int> errors{0};
    std::atomic<bool> running{true};

    // Logger threads
    for (int i = 0; i < num_logger_threads; ++i) {
        threads.emplace_back([&, thread_id = i]() {
            for (int j = 0; j < messages_per_thread && running.load(); ++j) {
                try {
                    std::string msg = "Dynamic writer test " +
                                      std::to_string(thread_id) + ":" +
                                      std::to_string(j);
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    ++errors;
                }
            }
        });
    }

    // Writer addition thread
    threads.emplace_back([&]() {
        std::this_thread::sleep_for(100ms);
        try {
            test_logger->add_writer(std::make_unique<file_writer>("test_multiple.log"));
        } catch (...) {
            ++errors;
        }
    });

    std::this_thread::sleep_for(600ms);
    running.store(false);

    for (auto& t : threads) {
        t.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
}

// Test 10: Memory safety - no leaks during concurrent logging
TEST_F(ThreadSafetyTest, MemorySafetyTest) {
    const int num_iterations = 30;
    const int threads_per_iteration = 8;
    const int messages_per_thread = 100;

    std::atomic<int> total_errors{0};

    for (int iteration = 0; iteration < num_iterations; ++iteration) {
        auto test_logger = std::make_shared<logger>();
        test_logger->start();
        test_logger->add_writer(std::make_unique<file_writer>("test_concurrent.log"));

        std::vector<std::thread> threads;

        for (int i = 0; i < threads_per_iteration; ++i) {
            threads.emplace_back([&, thread_id = i, iteration]() {
                for (int j = 0; j < messages_per_thread; ++j) {
                    try {
                        std::string msg = "Memory safety iter " + std::to_string(iteration) +
                                          " thread " + std::to_string(thread_id) + " msg " +
                                          std::to_string(j);
                        test_logger->log(ci::log_level::info, std::string_view(msg));
                    } catch (...) {
                        ++total_errors;
                    }
                }
            });
        }

        for (auto& t : threads) {
            t.join();
        }

        test_logger->flush();
        test_logger->stop();

        // Logger destructor called here
    }

    EXPECT_EQ(total_errors.load(), 0);
}

// Regression #698: Concurrent CoW writer snapshot updates and mixed log() overloads.
TEST_F(ThreadSafetyTest, ConcurrentCowSnapshotsAndStringOverloads) {
    auto test_logger = std::make_shared<logger>(false);
    test_logger->add_writer("primary", std::make_unique<file_writer>("test_concurrent.log"));
    test_logger->start();

    std::atomic<bool> stop_flag{false};
    std::atomic<int> errors{0};

    std::vector<std::thread> workers;
    for (int t = 0; t < 4; ++t) {
        workers.emplace_back([&, t]() {
            int i = 0;
            while (!stop_flag.load(std::memory_order_relaxed) && i < 250) {
                try {
                    const std::string msg = "CoW thread " + std::to_string(t) + " msg " + std::to_string(i);
                    test_logger->log(ci::log_level::info, msg);
                    test_logger->log(ci::log_level::info, std::string_view(msg));
                } catch (...) {
                    errors.fetch_add(1, std::memory_order_relaxed);
                }
                ++i;
            }
        });
    }

    std::thread mutator([&]() {
        for (int i = 0; i < 20; ++i) {
            const std::string name = "dyn_" + std::to_string(i);
            test_logger->add_writer(name, std::make_unique<file_writer>("test_multiple.log"));
            std::this_thread::yield();
            test_logger->remove_writer(name);
        }
        stop_flag.store(true, std::memory_order_relaxed);
    });

    mutator.join();
    for (auto& w : workers) {
        w.join();
    }

    test_logger->flush();
    test_logger->stop();

    EXPECT_EQ(errors.load(), 0);
}
