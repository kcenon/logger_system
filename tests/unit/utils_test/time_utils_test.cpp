// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file time_utils_test.cpp
 * @brief Unit tests for time utility functions
 * @since 4.0.0
 */

#include <gtest/gtest.h>

#include <kcenon/logger/utils/time_utils.h>

#include <chrono>
#include <regex>
#include <string>
#include <thread>
#include <vector>

using namespace kcenon::logger::utils;

// =============================================================================
// format_timestamp
// =============================================================================

TEST(TimeUtilsTest, FormatTimestampHasExpectedFormat) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_timestamp(now);

    // Pattern: YYYY-MM-DD HH:MM:SS.mmm
    std::regex pattern(R"(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3})");
    EXPECT_TRUE(std::regex_match(result, pattern))
        << "Timestamp format mismatch: " << result;
}

TEST(TimeUtilsTest, FormatTimestampNotEmpty) {
    auto now = std::chrono::system_clock::now();
    EXPECT_FALSE(time_utils::format_timestamp(now).empty());
}

TEST(TimeUtilsTest, FormatTimestampEpoch) {
    auto epoch = std::chrono::system_clock::time_point{};
    auto result = time_utils::format_timestamp(epoch);
    // Should produce a valid timestamp string even for epoch
    EXPECT_FALSE(result.empty());
}

// =============================================================================
// format_iso8601
// =============================================================================

TEST(TimeUtilsTest, FormatISO8601HasExpectedFormat) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_iso8601(now);

    // Pattern: YYYY-MM-DDTHH:MM:SS.mmmZ
    std::regex pattern(R"(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z)");
    EXPECT_TRUE(std::regex_match(result, pattern))
        << "ISO 8601 format mismatch: " << result;
}

TEST(TimeUtilsTest, FormatISO8601EndsWithZ) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_iso8601(now);
    EXPECT_EQ(result.back(), 'Z');
}

TEST(TimeUtilsTest, FormatISO8601ContainsT) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_iso8601(now);
    EXPECT_NE(result.find('T'), std::string::npos);
}

// =============================================================================
// format_compact
// =============================================================================

TEST(TimeUtilsTest, FormatCompactHasExpectedFormat) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_compact(now);

    // Pattern: YYYYMMDDHHMMSSmmm (17 digits)
    std::regex pattern(R"(\d{17})");
    EXPECT_TRUE(std::regex_match(result, pattern))
        << "Compact format mismatch: " << result;
}

TEST(TimeUtilsTest, FormatCompactLength) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_compact(now);
    EXPECT_EQ(result.length(), 17u);
}

// =============================================================================
// format_for_rotation
// =============================================================================

TEST(TimeUtilsTest, FormatForRotationDateOnly) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_for_rotation(now, false);

    // Pattern: YYYYMMDD (8 digits)
    std::regex pattern(R"(\d{8})");
    EXPECT_TRUE(std::regex_match(result, pattern))
        << "Rotation date format mismatch: " << result;
    EXPECT_EQ(result.length(), 8u);
}

TEST(TimeUtilsTest, FormatForRotationWithHour) {
    auto now = std::chrono::system_clock::now();
    auto result = time_utils::format_for_rotation(now, true);

    // Pattern: YYYYMMDD_HH
    std::regex pattern(R"(\d{8}_\d{2})");
    EXPECT_TRUE(std::regex_match(result, pattern))
        << "Rotation date+hour format mismatch: " << result;
    EXPECT_EQ(result.length(), 11u);
}

// =============================================================================
// now()
// =============================================================================

TEST(TimeUtilsTest, NowReturnsReasonableTime) {
    auto before = std::chrono::system_clock::now();
    auto result = time_utils::now();
    auto after = std::chrono::system_clock::now();

    EXPECT_GE(result, before);
    EXPECT_LE(result, after);
}

// =============================================================================
// Consistency checks
// =============================================================================

TEST(TimeUtilsTest, DifferentFormatsForSameTimepoint) {
    auto tp = std::chrono::system_clock::now();

    auto timestamp = time_utils::format_timestamp(tp);
    auto iso8601 = time_utils::format_iso8601(tp);
    auto compact = time_utils::format_compact(tp);

    // All should be non-empty
    EXPECT_FALSE(timestamp.empty());
    EXPECT_FALSE(iso8601.empty());
    EXPECT_FALSE(compact.empty());

    // They should have different formats
    EXPECT_NE(timestamp, iso8601);
    EXPECT_NE(iso8601, compact);
}

// Regression #700: Verify per-second thread_local cache updates milliseconds
// within the same second, refreshes on second boundaries, and formats UTC exactly.
TEST(TimeUtilsTest, PerSecondCacheHandlesSameAndCrossSecondMilliseconds) {
    using namespace std::chrono;

    // Fixed UTC timestamp: 2025-01-15T12:34:56.000Z = 1736944496s
    const auto base = system_clock::time_point{seconds{1736944496}};

    EXPECT_EQ(time_utils::format_iso8601(base), "2025-01-15T12:34:56.000Z");
    EXPECT_EQ(time_utils::format_iso8601(base + milliseconds{7}), "2025-01-15T12:34:56.007Z");
    EXPECT_EQ(time_utils::format_iso8601(base + milliseconds{42}), "2025-01-15T12:34:56.042Z");
    EXPECT_EQ(time_utils::format_iso8601(base + milliseconds{999}), "2025-01-15T12:34:56.999Z");

    // Cross into next second (cache invalidation) and back to previous second
    EXPECT_EQ(time_utils::format_iso8601(base + seconds{1} + milliseconds{123}),
              "2025-01-15T12:34:57.123Z");
    EXPECT_EQ(time_utils::format_iso8601(base + milliseconds{500}),
              "2025-01-15T12:34:56.500Z");

    // Local timestamp and compact timestamp within same and next second
    const auto ts0 = time_utils::format_timestamp(base + milliseconds{5});
    const auto ts1 = time_utils::format_timestamp(base + milliseconds{80});
    EXPECT_EQ(ts0.substr(0, 19), ts1.substr(0, 19));
    EXPECT_EQ(ts0.substr(19), ".005");
    EXPECT_EQ(ts1.substr(19), ".080");

    const auto c0 = time_utils::format_compact(base + milliseconds{9});
    const auto c1 = time_utils::format_compact(base + milliseconds{120});
    EXPECT_EQ(c0.substr(0, 14), c1.substr(0, 14));
    EXPECT_EQ(c0.substr(14), "009");
    EXPECT_EQ(c1.substr(14), "120");
}

TEST(TimeUtilsTest, ThreadLocalTimestampCacheIsThreadSafe) {
    using namespace std::chrono;
    const auto base = system_clock::time_point{seconds{1736944496}};

    std::vector<std::thread> threads;
    for (int t = 0; t < 4; ++t) {
        threads.emplace_back([base, t]() {
            for (int i = 0; i < 100; ++i) {
                const auto tp = base + seconds{(i + t) % 3} + milliseconds{i % 1000};
                const auto iso = time_utils::format_iso8601(tp);
                EXPECT_EQ(iso.size(), 24u);
                EXPECT_EQ(iso.back(), 'Z');
            }
        });
    }
    for (auto& th : threads) {
        th.join();
    }
}
