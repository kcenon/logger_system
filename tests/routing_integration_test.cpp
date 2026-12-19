// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include <gtest/gtest.h>
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/file_writer.h>
#include <kcenon/logger/filters/log_filter.h>
#include <kcenon/common/interfaces/logger_interface.h>

#include <filesystem>
#include <fstream>
#include <string>
#include <thread>
#include <chrono>

using namespace kcenon::logger;
using namespace std::chrono_literals;
namespace ci = kcenon::common::interfaces;

class RoutingIntegrationTest : public ::testing::Test {
protected:
    void SetUp() override {
        cleanup_test_files();
    }

    void TearDown() override {
        cleanup_test_files();
    }

    void cleanup_test_files() {
        std::vector<std::string> test_files = {
            "test_all.log",
            "test_errors.log",
            "test_security.log",
            "test_debug.log"
        };

        for (const auto& file : test_files) {
            std::filesystem::remove(file);
        }
    }

    std::string read_file_content(const std::string& filename) {
        std::ifstream file(filename);
        if (!file.is_open()) {
            return "";
        }
        return std::string((std::istreambuf_iterator<char>(file)),
                          std::istreambuf_iterator<char>());
    }

    bool file_contains(const std::string& filename, const std::string& text) {
        return read_file_content(filename).find(text) != std::string::npos;
    }
};

// Test 1: Basic router access
TEST_F(RoutingIntegrationTest, GetRouterAccess) {
    auto result = logger_builder()
        .with_async(false)
        .add_writer("console", std::make_unique<file_writer>("test_all.log"))
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Should be able to access router
    auto& router = test_logger->get_router();
    EXPECT_FALSE(router.is_exclusive_routing());
}

// Test 2: Exclusive routing - errors only to specific file
TEST_F(RoutingIntegrationTest, ExclusiveRoutingByLevel) {
    // Use with_route() with exact_level_filter for precise level matching
    routing::route_config error_route;
    error_route.writer_names = {"errors"};
    error_route.filter = std::make_unique<filters::exact_level_filter>(static_cast<kcenon::common::interfaces::log_level>(ci::log_level::error));
    error_route.stop_propagation = false;

    auto result = logger_builder()
        .with_async(false)
        .add_writer("all", std::make_unique<file_writer>("test_all.log"))
        .add_writer("errors", std::make_unique<file_writer>("test_errors.log"))
        .with_route(std::move(error_route))
        .with_exclusive_routing(true)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Log messages at different levels
    test_logger->log(ci::log_level::info, std::string_view("Info message"));
    test_logger->log(ci::log_level::error, std::string_view("Error message"));
    test_logger->log(ci::log_level::warning, std::string_view("Warning message"));

    test_logger->flush();

    // In exclusive mode with exact error route:
    // - Only error messages match and go to "errors" writer
    // - Info/Warning don't match any route, so they are dropped (exclusive mode)
    EXPECT_TRUE(file_contains("test_errors.log", "Error message"));
    EXPECT_FALSE(file_contains("test_errors.log", "Info message"));
    EXPECT_FALSE(file_contains("test_errors.log", "Warning message"));
}

// Test 3: Non-exclusive routing - all messages to all writers
TEST_F(RoutingIntegrationTest, NonExclusiveRouting) {
    auto result = logger_builder()
        .with_async(false)
        .add_writer("all", std::make_unique<file_writer>("test_all.log"))
        .add_writer("errors", std::make_unique<file_writer>("test_errors.log"))
        .route_level(static_cast<log_level>(static_cast<int>(ci::log_level::error)), {"errors"})
        .with_exclusive_routing(false)  // Non-exclusive (default)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Log messages
    test_logger->log(ci::log_level::info, std::string_view("Info message"));
    test_logger->log(ci::log_level::error, std::string_view("Error message"));

    test_logger->flush();

    // In non-exclusive mode, all messages go to all writers
    EXPECT_TRUE(file_contains("test_all.log", "Info message"));
    EXPECT_TRUE(file_contains("test_all.log", "Error message"));
}

// Test 4: Pattern-based routing
TEST_F(RoutingIntegrationTest, PatternBasedRouting) {
    auto result = logger_builder()
        .with_async(false)
        .add_writer("all", std::make_unique<file_writer>("test_all.log"))
        .add_writer("security", std::make_unique<file_writer>("test_security.log"))
        .route_pattern("[Ss]ecurity|[Aa]uth", {"security"})  // Case-insensitive pattern
        .with_exclusive_routing(true)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Log messages
    test_logger->log(ci::log_level::info, std::string_view("Normal operation"));
    test_logger->log(ci::log_level::info, std::string_view("Security check passed"));
    test_logger->log(ci::log_level::warning, std::string_view("Authentication failed for user"));

    test_logger->flush();

    // Security-related messages should go to security file
    EXPECT_TRUE(file_contains("test_security.log", "Security check passed"));
    EXPECT_TRUE(file_contains("test_security.log", "Authentication failed"));
    EXPECT_FALSE(file_contains("test_security.log", "Normal operation"));
}

// Test 5: Direct router configuration
TEST_F(RoutingIntegrationTest, DirectRouterConfiguration) {
    auto result = logger_builder()
        .with_async(false)
        .with_min_level(static_cast<kcenon::common::interfaces::log_level>(ci::log_level::debug))  // Enable debug level
        .add_writer("all", std::make_unique<file_writer>("test_all.log"))
        .add_writer("debug", std::make_unique<file_writer>("test_debug.log"))
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Configure router directly
    auto& router = test_logger->get_router();
    router.set_exclusive_routes(true);

    // Use exact_level_filter for precise level matching
    routing::route_config config;
    config.writer_names = {"debug"};
    config.filter = std::make_unique<filters::exact_level_filter>(static_cast<kcenon::common::interfaces::log_level>(ci::log_level::debug));
    config.stop_propagation = false;
    router.add_route(std::move(config));

    // Log messages
    test_logger->log(ci::log_level::debug, std::string_view("Debug message"));
    test_logger->log(ci::log_level::info, std::string_view("Info message"));

    test_logger->flush();

    // Only debug messages should go to debug file (exact match)
    EXPECT_TRUE(file_contains("test_debug.log", "Debug message"));
    EXPECT_FALSE(file_contains("test_debug.log", "Info message"));
}

// Test 6: Multiple routes with exact level matching
TEST_F(RoutingIntegrationTest, MultipleRoutes) {
    // Create routes with exact level filters
    routing::route_config error_route;
    error_route.writer_names = {"errors"};
    error_route.filter = std::make_unique<filters::exact_level_filter>(static_cast<kcenon::common::interfaces::log_level>(ci::log_level::error));
    error_route.stop_propagation = false;

    routing::route_config debug_route;
    debug_route.writer_names = {"debug"};
    debug_route.filter = std::make_unique<filters::exact_level_filter>(static_cast<kcenon::common::interfaces::log_level>(ci::log_level::debug));
    debug_route.stop_propagation = false;

    auto result = logger_builder()
        .with_async(false)
        .with_min_level(static_cast<kcenon::common::interfaces::log_level>(ci::log_level::debug))  // Enable debug level
        .add_writer("all", std::make_unique<file_writer>("test_all.log"))
        .add_writer("errors", std::make_unique<file_writer>("test_errors.log"))
        .add_writer("debug", std::make_unique<file_writer>("test_debug.log"))
        .with_route(std::move(error_route))
        .with_route(std::move(debug_route))
        .with_exclusive_routing(true)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Log messages at different levels
    test_logger->log(ci::log_level::debug, std::string_view("Debug message"));
    test_logger->log(ci::log_level::info, std::string_view("Info message"));  // No route, dropped in exclusive mode
    test_logger->log(ci::log_level::error, std::string_view("Error message"));

    test_logger->flush();

    // Each level should go to appropriate file only
    EXPECT_TRUE(file_contains("test_debug.log", "Debug message"));
    EXPECT_FALSE(file_contains("test_debug.log", "Error message"));
    EXPECT_FALSE(file_contains("test_debug.log", "Info message"));

    EXPECT_TRUE(file_contains("test_errors.log", "Error message"));
    EXPECT_FALSE(file_contains("test_errors.log", "Debug message"));
    EXPECT_FALSE(file_contains("test_errors.log", "Info message"));
}

// Test 7: has_routing() check
TEST_F(RoutingIntegrationTest, HasRoutingCheck) {
    auto result = logger_builder()
        .with_async(false)
        .add_writer("all", std::make_unique<file_writer>("test_all.log"))
        .build();

    ASSERT_TRUE(result.has_value());
    auto& test_logger = result.value();

    // Initially has router but it's empty
    EXPECT_TRUE(test_logger->has_routing());
}

// Regression #698: logger::log(level, const std::string&) routes through async
// collector when async_mode_ is enabled, and preserves exclusive routing rules.
TEST_F(RoutingIntegrationTest, StringOverloadRoutesAsyncAndPreservesExclusiveRouting) {
    // Part 1: Async queueing via log(level, const std::string&)
    {
        auto test_logger = std::make_unique<logger>(true, 256);
        test_logger->add_writer("all", std::make_unique<file_writer>("test_all.log"));

        // Log before start(): async collector buffers without writing yet
        const std::string queued_msg = "Async string overload message";
        test_logger->log(ci::log_level::info, queued_msg);
        EXPECT_FALSE(file_contains("test_all.log", queued_msg));

        test_logger->start();
        test_logger->flush();
        test_logger->stop();

        EXPECT_TRUE(file_contains("test_all.log", queued_msg));
    }

    cleanup_test_files();

    // Part 2: Exclusive routing preserved on async logger with string overload
    {
        routing::route_config error_route;
        error_route.writer_names = {"errors"};
        error_route.filter = std::make_unique<filters::exact_level_filter>(ci::log_level::error);

        auto result = logger_builder()
            .with_async(true)
            .add_writer("all", std::make_unique<file_writer>("test_all.log"))
            .add_writer("errors", std::make_unique<file_writer>("test_errors.log"))
            .with_route(std::move(error_route))
            .with_exclusive_routing(true)
            .build();

        ASSERT_TRUE(result.has_value());
        auto& test_logger = result.value();

        const std::string info_msg = "Routed async info dropped";
        const std::string err_msg = "Routed async error delivered";
        test_logger->log(ci::log_level::info, info_msg);
        test_logger->log(ci::log_level::error, err_msg);

        test_logger->flush();
        test_logger->stop();

        EXPECT_TRUE(file_contains("test_errors.log", err_msg));
        EXPECT_FALSE(file_contains("test_errors.log", info_msg));
        EXPECT_FALSE(file_contains("test_all.log", err_msg));
    }
}

int main(int argc, char** argv) {
    ::testing::InitGoogleTest(&argc, argv);
    return RUN_ALL_TESTS();
}
