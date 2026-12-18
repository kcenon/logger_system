// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2021-2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

#include <gtest/gtest.h>
#include <kcenon/logger/sampling/log_sampler.h>
#include <kcenon/logger/sampling/sampling_config.h>
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/base_writer.h>
#include <kcenon/logger/interfaces/log_entry.h>
#include <kcenon/common/interfaces/logger_interface.h>

#include <chrono>
#include <memory>
#include <string>
#include <thread>
#include <vector>

// Use ILogger interface log_level for log() calls
namespace ci = kcenon::common::interfaces;
// Use logger namespace for other types (but not log_level to avoid ambiguity)
using namespace kcenon::logger;
using namespace kcenon::logger::sampling;
// Alias for sampling config which still uses kcenon::common::interfaces::log_level internally
namespace ls = logger_system;

namespace {

class memory_writer final : public base_writer {
public:
    struct entry_record {
        kcenon::common::interfaces::log_level level = kcenon::common::interfaces::log_level::info;
        std::string message;
    };

    kcenon::common::VoidResult write(const log_entry& entry) override {
        entry_record rec;
        rec.level = static_cast<kcenon::common::interfaces::log_level>(static_cast<int>(entry.level));
        rec.message = entry.message.to_string();
        records_.push_back(std::move(rec));
        return kcenon::common::ok();
    }

    kcenon::common::VoidResult flush() override {
        return kcenon::common::ok();
    }

    std::string get_name() const override {
        return "memory_writer";
    }

    const std::vector<entry_record>& records() const {
        return records_;
    }

    void clear() {
        records_.clear();
    }

    size_t count() const {
        return records_.size();
    }

private:
    std::vector<entry_record> records_;
};

} // namespace

// =============================================================================
// sampling_config tests
// =============================================================================

TEST(SamplingConfigTest, DefaultConfigIsDisabled) {
    sampling_config config;
    EXPECT_FALSE(config.enabled);
    EXPECT_DOUBLE_EQ(config.rate, 1.0);
    EXPECT_EQ(config.strategy, sampling_strategy::random);
}

TEST(SamplingConfigTest, DisabledFactoryMethod) {
    auto config = sampling_config::disabled();
    EXPECT_FALSE(config.enabled);
}

TEST(SamplingConfigTest, RandomSamplingFactoryMethod) {
    auto config = sampling_config::random_sampling(0.5);
    EXPECT_TRUE(config.enabled);
    EXPECT_DOUBLE_EQ(config.rate, 0.5);
    EXPECT_EQ(config.strategy, sampling_strategy::random);
}

TEST(SamplingConfigTest, RateLimitedFactoryMethod) {
    auto config = sampling_config::rate_limited(500);
    EXPECT_TRUE(config.enabled);
    EXPECT_EQ(config.strategy, sampling_strategy::rate_limiting);
    EXPECT_EQ(config.rate_limit_per_second, 500U);
}

TEST(SamplingConfigTest, AdaptiveFactoryMethod) {
    auto config = sampling_config::adaptive(5000, 0.05);
    EXPECT_TRUE(config.enabled);
    EXPECT_EQ(config.strategy, sampling_strategy::adaptive);
    EXPECT_EQ(config.adaptive_threshold, 5000U);
    EXPECT_DOUBLE_EQ(config.adaptive_min_rate, 0.05);
}

TEST(SamplingConfigTest, HashBasedFactoryMethod) {
    auto config = sampling_config::hash_based(0.3, 12345);
    EXPECT_TRUE(config.enabled);
    EXPECT_EQ(config.strategy, sampling_strategy::hash_based);
    EXPECT_DOUBLE_EQ(config.rate, 0.3);
    EXPECT_EQ(config.hash_seed, 12345U);
}

TEST(SamplingConfigTest, AlwaysLogLevelsDefault) {
    sampling_config config;
    EXPECT_EQ(config.always_log_levels.size(), 2U);
    EXPECT_NE(std::find(config.always_log_levels.begin(),
                        config.always_log_levels.end(),
                        kcenon::logger::log_level::error),
              config.always_log_levels.end());
    EXPECT_NE(std::find(config.always_log_levels.begin(),
                        config.always_log_levels.end(),
                        kcenon::logger::log_level::critical),
              config.always_log_levels.end());
}

// =============================================================================
// sampling_stats tests
// =============================================================================

TEST(SamplingStatsTest, InitialValuesAreZero) {
    sampling_stats stats;
    EXPECT_EQ(stats.total_count, 0U);
    EXPECT_EQ(stats.sampled_count, 0U);
    EXPECT_EQ(stats.dropped_count, 0U);
    EXPECT_EQ(stats.bypassed_count, 0U);
    EXPECT_DOUBLE_EQ(stats.effective_rate, 1.0);
    EXPECT_FALSE(stats.is_throttling);
}

TEST(SamplingStatsTest, ActualRatioWithZeroTotal) {
    sampling_stats stats;
    EXPECT_DOUBLE_EQ(stats.actual_ratio(), 1.0);
}

TEST(SamplingStatsTest, ActualRatioCalculation) {
    sampling_stats stats;
    stats.total_count = 100;
    stats.sampled_count = 45;
    stats.bypassed_count = 5;
    // actual_ratio = (sampled + bypassed) / total = 50/100 = 0.5
    EXPECT_DOUBLE_EQ(stats.actual_ratio(), 0.5);
}

TEST(SamplingStatsTest, Reset) {
    sampling_stats stats;
    stats.total_count = 100;
    stats.sampled_count = 50;
    stats.dropped_count = 50;
    stats.is_throttling = true;

    stats.reset();

    EXPECT_EQ(stats.total_count, 0U);
    EXPECT_EQ(stats.sampled_count, 0U);
    EXPECT_EQ(stats.dropped_count, 0U);
    EXPECT_FALSE(stats.is_throttling);
}

// =============================================================================
// log_sampler tests - Basic functionality
// =============================================================================

TEST(LogSamplerTest, DisabledSamplerPassesAll) {
    log_sampler sampler(sampling_config::disabled());

    for (int i = 0; i < 100; ++i) {
        EXPECT_TRUE(sampler.should_sample(kcenon::logger::log_level::info, "test message"));
    }

    auto stats = sampler.get_stats();
    EXPECT_EQ(stats.total_count, 100U);
    EXPECT_EQ(stats.sampled_count, 100U);
    EXPECT_EQ(stats.dropped_count, 0U);
}

TEST(LogSamplerTest, FullRatePassesAll) {
    auto config = sampling_config::random_sampling(1.0);
    log_sampler sampler(config);

    for (int i = 0; i < 100; ++i) {
        EXPECT_TRUE(sampler.should_sample(kcenon::logger::log_level::info, "test message"));
    }

    auto stats = sampler.get_stats();
    EXPECT_EQ(stats.sampled_count, 100U);
    EXPECT_EQ(stats.dropped_count, 0U);
}

TEST(LogSamplerTest, ZeroRateDropsAll) {
    auto config = sampling_config::random_sampling(0.0);
    config.always_log_levels.clear();  // Remove bypass levels
    log_sampler sampler(config);

    for (int i = 0; i < 100; ++i) {
        EXPECT_FALSE(sampler.should_sample(kcenon::logger::log_level::info, "test message"));
    }

    auto stats = sampler.get_stats();
    EXPECT_EQ(stats.sampled_count, 0U);
    EXPECT_EQ(stats.dropped_count, 100U);
}

TEST(LogSamplerTest, AlwaysLogLevelBypassesSampling) {
    auto config = sampling_config::random_sampling(0.0);  // Drop all
    config.always_log_levels = {kcenon::logger::log_level::error, kcenon::logger::log_level::critical};
    log_sampler sampler(config);

    // Info should be dropped
    EXPECT_FALSE(sampler.should_sample(kcenon::logger::log_level::info, "info message"));

    // Error should bypass
    EXPECT_TRUE(sampler.should_sample(kcenon::logger::log_level::error, "error message"));

    // Fatal should bypass
    EXPECT_TRUE(sampler.should_sample(kcenon::logger::log_level::critical, "fatal message"));

    auto stats = sampler.get_stats();
    EXPECT_EQ(stats.bypassed_count, 2U);
    EXPECT_EQ(stats.dropped_count, 1U);
}

// =============================================================================
// log_sampler tests - Random sampling
// =============================================================================

TEST(LogSamplerTest, RandomSamplingApproximatesRate) {
    auto config = sampling_config::random_sampling(0.5);
    config.always_log_levels.clear();  // Remove bypass levels
    log_sampler sampler(config);

    const int iterations = 10000;
    int sampled = 0;

    for (int i = 0; i < iterations; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "test message " + std::to_string(i))) {
            ++sampled;
        }
    }

    // With 50% sampling, expect roughly 5000 samples
    // Allow 10% tolerance for randomness
    EXPECT_GT(sampled, iterations * 0.4);
    EXPECT_LT(sampled, iterations * 0.6);
}

TEST(LogSamplerTest, RandomSamplingLowRate) {
    auto config = sampling_config::random_sampling(0.1);
    config.always_log_levels.clear();
    log_sampler sampler(config);

    const int iterations = 10000;
    int sampled = 0;

    for (int i = 0; i < iterations; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "test message " + std::to_string(i))) {
            ++sampled;
        }
    }

    // With 10% sampling, expect roughly 1000 samples
    EXPECT_GT(sampled, iterations * 0.05);
    EXPECT_LT(sampled, iterations * 0.15);
}

// =============================================================================
// log_sampler tests - Rate limiting
// =============================================================================

TEST(LogSamplerTest, RateLimitingBasic) {
    auto config = sampling_config::rate_limited(100);  // 100 per second
    config.always_log_levels.clear();
    log_sampler sampler(config);

    int sampled = 0;
    for (int i = 0; i < 200; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "test message")) {
            ++sampled;
        }
    }

    // Should allow at most ~100 messages (within the window)
    EXPECT_LE(sampled, 110);  // Allow some tolerance
}

// =============================================================================
// log_sampler tests - Hash-based sampling
// =============================================================================

TEST(LogSamplerTest, HashBasedSamplingIsDeterministic) {
    auto config = sampling_config::hash_based(0.5, 12345);
    config.always_log_levels.clear();
    log_sampler sampler(config);

    // Same message should always get same result
    bool result1 = sampler.should_sample(kcenon::logger::log_level::info, "specific message");
    sampler.reset_stats();
    bool result2 = sampler.should_sample(kcenon::logger::log_level::info, "specific message");

    EXPECT_EQ(result1, result2);
}

TEST(LogSamplerTest, HashBasedSamplingDifferentMessages) {
    auto config = sampling_config::hash_based(0.5, 12345);
    config.always_log_levels.clear();
    log_sampler sampler(config);

    // Use more varied message patterns for better hash distribution
    const int iterations = 10000;
    int sampled = 0;

    for (int i = 0; i < iterations; ++i) {
        std::string msg = "log_event_" + std::to_string(i) + "_action_" +
                          std::to_string(i * 7 % 100);
        if (sampler.should_sample(kcenon::logger::log_level::info, msg)) {
            ++sampled;
        }
    }

    // Hash-based sampling should approximate the configured rate
    // Allow wider tolerance due to hash distribution properties
    double actual_rate = static_cast<double>(sampled) / static_cast<double>(iterations);
    EXPECT_GT(actual_rate, 0.2);  // At least 20%
    EXPECT_LT(actual_rate, 0.8);  // At most 80%
}

// =============================================================================
// log_sampler tests - Category-based sampling
// =============================================================================

TEST(LogSamplerTest, CategorySpecificRates) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.5;
    config.always_log_levels.clear();
    config.category_rates["database"] = 0.1;  // Only 10% of database logs
    config.category_rates["security"] = 1.0;   // All security logs

    log_sampler sampler(config);

    // Test security category - should all pass
    int security_passed = 0;
    for (int i = 0; i < 100; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "security event", std::string("security"))) {
            ++security_passed;
        }
    }
    EXPECT_EQ(security_passed, 100);

    sampler.reset_stats();

    // Test database category - should have low pass rate
    int database_passed = 0;
    for (int i = 0; i < 1000; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "db query " + std::to_string(i), std::string("database"))) {
            ++database_passed;
        }
    }
    EXPECT_GT(database_passed, 50);   // At least 5%
    EXPECT_LT(database_passed, 200);  // At most 20%
}

// =============================================================================
// log_sampler tests - Configuration updates
// =============================================================================

TEST(LogSamplerTest, ConfigCanBeUpdated) {
    log_sampler sampler(sampling_config::disabled());

    // Initially passes all
    EXPECT_TRUE(sampler.should_sample(kcenon::logger::log_level::info, "test"));

    // Update to drop all
    auto new_config = sampling_config::random_sampling(0.0);
    new_config.always_log_levels.clear();
    sampler.set_config(new_config);

    // Now should drop
    EXPECT_FALSE(sampler.should_sample(kcenon::logger::log_level::info, "test"));
}

TEST(LogSamplerTest, EnableDisableToggle) {
    auto config = sampling_config::random_sampling(0.0);
    config.always_log_levels.clear();
    log_sampler sampler(config);

    // Enabled by default via config
    EXPECT_TRUE(sampler.is_enabled());
    EXPECT_FALSE(sampler.should_sample(kcenon::logger::log_level::info, "test"));

    // Disable
    sampler.set_enabled(false);
    EXPECT_FALSE(sampler.is_enabled());
    EXPECT_TRUE(sampler.should_sample(kcenon::logger::log_level::info, "test"));  // Now passes

    // Re-enable
    sampler.set_enabled(true);
    EXPECT_TRUE(sampler.is_enabled());
    EXPECT_FALSE(sampler.should_sample(kcenon::logger::log_level::info, "test"));  // Back to dropping
}

// =============================================================================
// log_sampler tests - Statistics
// =============================================================================

TEST(LogSamplerTest, StatsAreAccurate) {
    auto config = sampling_config::random_sampling(0.5);
    config.always_log_levels = {kcenon::logger::log_level::error};
    log_sampler sampler(config);

    const int iterations = 1000;
    for (int i = 0; i < iterations; ++i) {
        (void)sampler.should_sample(kcenon::logger::log_level::info, "info " + std::to_string(i));
        (void)sampler.should_sample(kcenon::logger::log_level::error, "error " + std::to_string(i));  // Bypassed
    }

    auto stats = sampler.get_stats();

    // Total should be 2000
    EXPECT_EQ(stats.total_count, 2000U);

    // Bypassed should be 1000 (all error messages)
    EXPECT_EQ(stats.bypassed_count, 1000U);

    // Sampled + dropped should equal iterations (1000 info messages)
    EXPECT_EQ(stats.sampled_count + stats.dropped_count, 1000U);
}

TEST(LogSamplerTest, ResetStats) {
    auto config = sampling_config::random_sampling(0.5);
    log_sampler sampler(config);

    for (int i = 0; i < 100; ++i) {
        (void)sampler.should_sample(kcenon::logger::log_level::info, "test");
    }

    auto stats = sampler.get_stats();
    EXPECT_GT(stats.total_count, 0U);

    sampler.reset_stats();

    stats = sampler.get_stats();
    EXPECT_EQ(stats.total_count, 0U);
    EXPECT_EQ(stats.sampled_count, 0U);
    EXPECT_EQ(stats.dropped_count, 0U);
}

// =============================================================================
// sampler_factory tests
// =============================================================================

TEST(SamplerFactoryTest, CreateDisabled) {
    auto sampler = sampler_factory::create_disabled();
    EXPECT_NE(sampler, nullptr);
    EXPECT_FALSE(sampler->is_enabled());
}

TEST(SamplerFactoryTest, CreateRandom) {
    auto sampler = sampler_factory::create_random(0.3);
    EXPECT_NE(sampler, nullptr);
    EXPECT_TRUE(sampler->is_enabled());
}

TEST(SamplerFactoryTest, CreateRateLimited) {
    auto sampler = sampler_factory::create_rate_limited(500);
    EXPECT_NE(sampler, nullptr);
    EXPECT_TRUE(sampler->is_enabled());
}

TEST(SamplerFactoryTest, CreateAdaptive) {
    auto sampler = sampler_factory::create_adaptive(10000, 0.01);
    EXPECT_NE(sampler, nullptr);
    EXPECT_TRUE(sampler->is_enabled());
}

TEST(SamplerFactoryTest, CreateProduction) {
    auto sampler = sampler_factory::create_production(0.1);
    EXPECT_NE(sampler, nullptr);
    EXPECT_TRUE(sampler->is_enabled());
}

// =============================================================================
// Integration tests - Logger with sampling
// =============================================================================

TEST(LoggerSamplingTest, LoggerWithSampler) {
    logger log(false);  // Sync mode
    auto writer = std::make_unique<memory_writer>();
    auto* writer_ptr = writer.get();

    log.add_writer(std::move(writer));

    // Set a sampler that drops all (rate=0)
    auto config = sampling_config::random_sampling(0.0);
    config.always_log_levels = {kcenon::logger::log_level::error, kcenon::logger::log_level::critical};
    log.set_sampler(std::make_unique<log_sampler>(config));

    // Info messages should be dropped
    for (int i = 0; i < 10; ++i) {
        log.log(ci::log_level::info, std::string("info message ") + std::to_string(i));
    }
    EXPECT_EQ(writer_ptr->count(), 0U);

    // Error messages should pass (bypass level)
    for (int i = 0; i < 5; ++i) {
        log.log(ci::log_level::error, std::string("error message ") + std::to_string(i));
    }
    EXPECT_EQ(writer_ptr->count(), 5U);
}

TEST(LoggerSamplingTest, LoggerHasSampling) {
    logger log(false);

    EXPECT_FALSE(log.has_sampling());

    log.set_sampler(std::make_unique<log_sampler>(sampling_config::random_sampling(0.5)));

    EXPECT_TRUE(log.has_sampling());
}

TEST(LoggerSamplingTest, LoggerSamplingStats) {
    logger log(false);
    auto writer = std::make_unique<memory_writer>();
    log.add_writer(std::move(writer));

    auto config = sampling_config::random_sampling(0.5);
    config.always_log_levels.clear();
    log.set_sampler(std::make_unique<log_sampler>(config));

    for (int i = 0; i < 100; ++i) {
        log.log(ci::log_level::info, std::string("message ") + std::to_string(i));
    }

    auto stats = log.get_sampling_stats();
    EXPECT_EQ(stats.total_count, 100U);
    EXPECT_GT(stats.sampled_count, 0U);
    EXPECT_GT(stats.dropped_count, 0U);
}

// =============================================================================
// Integration tests - Builder with sampling
// =============================================================================

TEST(LoggerBuilderSamplingTest, WithSampler) {
    auto result = logger_builder()
        .with_sampler(sampler_factory::create_random(0.5))
        .with_async(false)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& log = result.value();
    EXPECT_TRUE(log->has_sampling());
}

TEST(LoggerBuilderSamplingTest, WithSamplingConfig) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.3;
    config.strategy = sampling_strategy::random;

    auto result = logger_builder()
        .with_sampling(config)
        .with_async(false)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& log = result.value();
    EXPECT_TRUE(log->has_sampling());
}

TEST(LoggerBuilderSamplingTest, WithRandomSampling) {
    auto result = logger_builder()
        .with_sampling(sampling::sampling_config::random_sampling(0.1))
        .with_async(false)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& log = result.value();
    EXPECT_TRUE(log->has_sampling());
}

TEST(LoggerBuilderSamplingTest, WithRateLimiting) {
    auto result = logger_builder()
        .with_sampling(sampling::sampling_config::rate_limited(1000))
        .with_async(false)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& log = result.value();
    EXPECT_TRUE(log->has_sampling());
}

TEST(LoggerBuilderSamplingTest, WithAdaptiveSampling) {
    auto result = logger_builder()
        .with_sampling(sampling::sampling_config::adaptive(50000, 0.01))
        .with_async(false)
        .build();

    ASSERT_TRUE(result.has_value());
    auto& log = result.value();
    EXPECT_TRUE(log->has_sampling());
}

// =============================================================================
// log_sampler tests - Move semantics
// =============================================================================

TEST(LogSamplerTest, MoveConstructorPreservesStatsAndConfig) {
    auto config = sampling_config::random_sampling(0.5);
    config.always_log_levels.clear();
    log_sampler source(config);

    for (int i = 0; i < 100; ++i) {
        (void)source.should_sample(kcenon::logger::log_level::info, "payload");
    }
    const auto before = source.get_stats();
    ASSERT_EQ(before.total_count, 100U);

    log_sampler moved(std::move(source));
    const auto after = moved.get_stats();

    EXPECT_EQ(after.total_count, before.total_count);
    EXPECT_EQ(after.sampled_count, before.sampled_count);
    EXPECT_EQ(after.dropped_count, before.dropped_count);
    EXPECT_TRUE(moved.is_enabled());
    EXPECT_DOUBLE_EQ(moved.get_config().rate, 0.5);
}

TEST(LogSamplerTest, MoveAssignmentReplacesState) {
    auto src_cfg = sampling_config::random_sampling(0.25);
    src_cfg.always_log_levels.clear();
    log_sampler source(src_cfg);

    for (int i = 0; i < 40; ++i) {
        (void)source.should_sample(kcenon::logger::log_level::info, "m");
    }

    log_sampler target(sampling_config::disabled());
    target = std::move(source);

    const auto stats = target.get_stats();
    EXPECT_EQ(stats.total_count, 40U);
    EXPECT_TRUE(target.is_enabled());
    EXPECT_DOUBLE_EQ(target.get_config().rate, 0.25);
}

// =============================================================================
// log_sampler tests - Entry overload with structured fields
// =============================================================================

TEST(LogSamplerTest, EntryOverloadBypassFieldIsCounted) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;  // Would drop everything...
    config.always_log_levels.clear();
    config.always_log_fields = {"transaction_id"};  // ...unless this field is present.

    log_sampler sampler(config);

    log_entry entry_with_field(kcenon::logger::log_level::info, "tagged");
    log_fields fields;
    fields.emplace("transaction_id", std::string{"tx-42"});
    entry_with_field.fields = std::move(fields);

    log_entry entry_without_field(kcenon::logger::log_level::info, "plain");

    EXPECT_TRUE(sampler.should_sample(entry_with_field));
    EXPECT_FALSE(sampler.should_sample(entry_without_field));

    const auto stats = sampler.get_stats();
    EXPECT_EQ(stats.bypassed_count, 1U);
    EXPECT_EQ(stats.dropped_count, 1U);
    EXPECT_EQ(stats.total_count, 2U);
}

TEST(LogSamplerTest, EntryOverloadStringFieldRateOverride) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;  // Drop by default.
    config.always_log_levels.clear();
    config.field_rates["severity"]["high"] = 1.0;  // But always keep "high".

    log_sampler sampler(config);

    log_entry high(kcenon::logger::log_level::info, "hi");
    log_fields high_fields;
    high_fields.emplace("severity", std::string{"high"});
    high.fields = std::move(high_fields);

    log_entry low(kcenon::logger::log_level::info, "lo");
    log_fields low_fields;
    low_fields.emplace("severity", std::string{"low"});
    low.fields = std::move(low_fields);

    EXPECT_TRUE(sampler.should_sample(high));
    EXPECT_FALSE(sampler.should_sample(low));
}

TEST(LogSamplerTest, EntryOverloadIntFieldRateOverride) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;
    config.always_log_levels.clear();
    config.field_rates["tenant_id"]["7"] = 1.0;

    log_sampler sampler(config);

    log_entry entry(kcenon::logger::log_level::info, "int-keyed");
    log_fields f;
    f.emplace("tenant_id", static_cast<int64_t>(7));
    entry.fields = std::move(f);

    EXPECT_TRUE(sampler.should_sample(entry));
}

TEST(LogSamplerTest, EntryOverloadDoubleFieldRateOverride) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;
    config.always_log_levels.clear();
    // log_sampler::get_field_rate stringifies doubles via std::to_string.
    // Build the same string locally so the key matches regardless of the C
    // locale active on the test host.
    config.field_rates["score"][std::to_string(3.14)] = 1.0;

    log_sampler sampler(config);

    log_entry entry(kcenon::logger::log_level::info, "dbl-keyed");
    log_fields f;
    f.emplace("score", 3.14);
    entry.fields = std::move(f);

    EXPECT_TRUE(sampler.should_sample(entry));
}

TEST(LogSamplerTest, EntryOverloadBoolFieldRateOverride) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;
    config.always_log_levels.clear();
    config.field_rates["vip"]["true"] = 1.0;
    config.field_rates["vip"]["false"] = 0.0;

    log_sampler sampler(config);

    log_entry vip(kcenon::logger::log_level::info, "vip");
    log_fields vip_fields;
    vip_fields.emplace("vip", true);
    vip.fields = std::move(vip_fields);

    log_entry non_vip(kcenon::logger::log_level::info, "non-vip");
    log_fields non_vip_fields;
    non_vip_fields.emplace("vip", false);
    non_vip.fields = std::move(non_vip_fields);

    EXPECT_TRUE(sampler.should_sample(vip));
    EXPECT_FALSE(sampler.should_sample(non_vip));
}

TEST(LogSamplerTest, EntryOverloadFallsBackToCategoryRate) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;
    config.always_log_levels.clear();
    config.category_rates["audit"] = 1.0;

    log_sampler sampler(config);

    log_entry entry(kcenon::logger::log_level::info, "audited");
    entry.category = std::string{"audit"};

    EXPECT_TRUE(sampler.should_sample(entry));
}

TEST(LogSamplerTest, EntryOverloadBypassedLevelTakesPrecedence) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.0;  // Drop all non-bypassed
    config.always_log_levels = {kcenon::logger::log_level::error};

    log_sampler sampler(config);

    log_entry entry(kcenon::logger::log_level::error, "boom");
    EXPECT_TRUE(sampler.should_sample(entry));

    const auto stats = sampler.get_stats();
    EXPECT_EQ(stats.bypassed_count, 1U);
}

// =============================================================================
// log_sampler tests - Adaptive throttling
// =============================================================================

TEST(LogSamplerTest, AdaptiveReducesEffectiveRateAboveThreshold) {
    sampling_config config;
    config.enabled = true;
    config.rate = 1.0;
    config.strategy = sampling_strategy::adaptive;
    config.adaptive_enabled = true;
    config.adaptive_threshold = 10;  // Low threshold to force throttling.
    config.adaptive_min_rate = 0.05;
    config.always_log_levels.clear();

    log_sampler sampler(config);

    // Burst above the threshold and wait for the 1-second window to roll over.
    for (int i = 0; i < 200; ++i) {
        (void)sampler.should_sample(kcenon::logger::log_level::info, "burst");
    }
    std::this_thread::sleep_for(std::chrono::milliseconds(1100));
    (void)sampler.should_sample(kcenon::logger::log_level::info, "trigger-recalc");

    EXPECT_LT(sampler.get_effective_rate(), 1.0);
    const auto stats = sampler.get_stats();
    EXPECT_TRUE(stats.is_throttling);
}

TEST(LogSamplerTest, AdaptiveResetsRateWhenBelowThreshold) {
    sampling_config config;
    config.enabled = true;
    config.rate = 0.75;
    config.strategy = sampling_strategy::adaptive;
    config.adaptive_enabled = true;
    config.adaptive_threshold = 100000;  // Very high — we stay under.
    config.adaptive_min_rate = 0.01;
    config.always_log_levels.clear();

    log_sampler sampler(config);

    // Two window rollovers with light traffic keep the rate at base_rate.
    for (int window = 0; window < 2; ++window) {
        for (int i = 0; i < 3; ++i) {
            (void)sampler.should_sample(kcenon::logger::log_level::info, "trickle");
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(1100));
        (void)sampler.should_sample(kcenon::logger::log_level::info, "rollover");
    }

    EXPECT_DOUBLE_EQ(sampler.get_effective_rate(), 0.75);
    EXPECT_FALSE(sampler.get_stats().is_throttling);
}

// =============================================================================
// log_sampler tests - Rate limiting window reset
// =============================================================================

TEST(LogSamplerTest, RateLimitWindowResetsAfterElapsed) {
    sampling_config config;
    config.enabled = true;
    config.strategy = sampling_strategy::rate_limiting;
    config.rate_limit_per_second = 3;
    config.rate_limit_window_ms = 200;  // Short window so the test stays fast.
    config.always_log_levels.clear();

    log_sampler sampler(config);

    int accepted_first = 0;
    for (int i = 0; i < 20; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "first-window")) {
            ++accepted_first;
        }
    }
    EXPECT_LE(accepted_first, 5);  // Small tolerance for scheduling jitter.

    std::this_thread::sleep_for(std::chrono::milliseconds(250));

    int accepted_second = 0;
    for (int i = 0; i < 20; ++i) {
        if (sampler.should_sample(kcenon::logger::log_level::info, "second-window")) {
            ++accepted_second;
        }
    }
    EXPECT_GT(accepted_second, 0);
}

// =============================================================================
// log_sampler tests - Miscellaneous public API
// =============================================================================

TEST(LogSamplerTest, GetEffectiveRateMatchesConfigAtConstruction) {
    auto config = sampling_config::random_sampling(0.42);
    log_sampler sampler(config);
    EXPECT_DOUBLE_EQ(sampler.get_effective_rate(), 0.42);
}

TEST(LogSamplerTest, SetConfigUpdatesEffectiveRate) {
    log_sampler sampler(sampling_config::random_sampling(0.9));
    EXPECT_DOUBLE_EQ(sampler.get_effective_rate(), 0.9);

    sampler.set_config(sampling_config::random_sampling(0.1));
    EXPECT_DOUBLE_EQ(sampler.get_effective_rate(), 0.1);
    EXPECT_DOUBLE_EQ(sampler.get_config().rate, 0.1);
}
