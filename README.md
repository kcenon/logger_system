[![CI](https://github.com/kcenon/logger_system/actions/workflows/ci.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/ci.yml)
[![Sanitizers](https://github.com/kcenon/logger_system/actions/workflows/sanitizers.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/sanitizers.yml)
[![Performance Regression](https://github.com/kcenon/logger_system/actions/workflows/performance-regression.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/performance-regression.yml)
[![Code Coverage](https://github.com/kcenon/logger_system/actions/workflows/coverage.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/coverage.yml)
[![Static Analysis](https://github.com/kcenon/logger_system/actions/workflows/static-analysis.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/static-analysis.yml)
[![Documentation](https://github.com/kcenon/logger_system/actions/workflows/build-Doxygen.yaml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/build-Doxygen.yaml)

# Logger System

**Status: active** | **Latest published release:** [v0.1.3](https://github.com/kcenon/logger_system/releases/tag/v0.1.3) (version `2.0.0` staged, untagged)

> **Language:** **English** | [한국어](README.kr.md)

## Overview

`logger_system` is a C++20 asynchronous logging framework in the [kcenon](https://github.com/kcenon) ecosystem. It provides an interface-driven Decorator architecture (`decorator_writer_base`, `writer_builder`), fluent logger construction (`logger_builder`), structured logging (JSON and logfmt), AES-256-GCM encrypted writers, OpenTelemetry (OTLP) export, crash-safe flushing, and `common_system` `ILogger` / `Result<T>` integration.

Benchmark suites, methodology, and measured throughput/latency figures are maintained separately in [docs/BENCHMARKS.md](docs/BENCHMARKS.md) and [docs/performance/BASELINE.md](docs/performance/BASELINE.md).

## Key Features

- **Composable Decorator Writers**: `console_writer`, `file_writer`, `rotating_file_writer`, `async_writer`, `buffered_writer`, `batch_writer`, `filtered_writer`, `formatted_writer`, `encrypted_writer`, `thread_safe_writer`, `composite_writer`, `critical_writer`, `network_writer`, and `otlp_writer` — composed via `writer_builder`.
- **Structured Logging & Unified Context**: Structured field builders (`log_structured(level)`) plus unified key-value context (`logger->context().set(...)`) and OpenTelemetry trace context (`context().set_otel(...)`).
- **Security Controls**: Optional AES-256-GCM log encryption (`LOGGER_USE_ENCRYPTION=ON`), secure key storage, path validation, audit logging, and fuzzed JSON/logfmt formatters (see [docs/SECURITY_GUIDE.md](docs/SECURITY_GUIDE.md); formal compliance certification remains the integrator's responsibility).
- **Standalone or Thread-Pool Async Execution**: Uses standalone `std::jthread` by default (`LOGGER_USE_THREAD_SYSTEM=OFF`) with optional `thread_system` executor integration.
- **C++20 Modules (Experimental)**: Optional module target (`LOGGER_USE_MODULES=ON`, CMake 3.28+).

## Quick Start

### Requirements

| Dependency | Version | Required | Notes |
|------------|---------|----------|-------|
| C++20 Compiler | GCC 13+ / Clang 14+ / Apple Clang 15+ / MSVC 19.29+ (VS 2019 16.10+ / VS 2022) | Yes | `std::format` enforced by `cmake/compiler.cmake` |
| CMake | 3.20+ | Yes | 3.28+ for C++20 modules |
| [common_system](https://github.com/kcenon/common_system) (`kcenon-common-system`) | 2.0.0 | Yes | Only required production dependency (`ILogger`, `Result<T>`, concepts) |

> **Note**: `kcenon-common-system` is the only required production dependency (no required third-party production dependencies in the default vcpkg build). See [docs/SOUP.md](docs/SOUP.md) and [LICENSE-THIRD-PARTY](LICENSE-THIRD-PARTY) for the dependency inventory.

#### Optional Feature Dependencies

| Feature | Third-Party Dependencies | Purpose |
|---------|--------------------------|---------|
| `encryption` | OpenSSL | AES-256-GCM encrypted log writer |
| `otlp` | OpenTelemetry C++ SDK, gRPC, Protocol Buffers | OTLP telemetry export |
| `benchmarks` | spdlog | Comparative logging benchmark target |
| `thread-system` | `kcenon-thread-system` | Optional `thread_system` async executor backend |

#### Development and Benchmark Dependencies

| Category | Dependencies | Purpose |
|----------|--------------|---------|
| Test-only | Google Test | Unit and integration test suites |
| Benchmark-only | Google Benchmark | Performance benchmark suites |

#### Dependency Flow

```text
logger_system -> common_system (required), thread_system (optional)
```

### Installation via vcpkg

Configure the [kcenon vcpkg registry](https://github.com/kcenon/vcpkg-registry) in `vcpkg-configuration.json`, then install:

```bash
vcpkg install kcenon-logger-system
```

In your `CMakeLists.txt`:

```cmake
find_package(logger_system CONFIG REQUIRED)
target_link_libraries(your_target PRIVATE logger_system::logger_system)
```

### Building from Source

```bash
git clone https://github.com/kcenon/logger_system.git
cd logger_system
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure
```

### Basic Usage Example

```cpp
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/console_writer.h>
#include <kcenon/logger/writers/rotating_file_writer.h>

#include <memory>

using namespace kcenon::logger;

int main() {
    auto result = logger_builder()
        .with_async(true)
        .with_min_level(log_level::info)
        .add_writer("console", std::make_unique<console_writer>())
        .add_writer("file", std::make_unique<rotating_file_writer>("app.log", 10 * 1024 * 1024, 5))
        .build();

    if (!result) {
        return 1;
    }

    auto log = std::move(result.value());
    log->context().set("service", "api-gateway");
    log->context().set("version", "1.0.0");

    log->log(log_level::info, "Application started");
    log->log_structured(log_level::info)
        .message("Request handled")
        .field("status", 200)
        .field("latency_ms", 4.2)
        .emit();

    log->flush();
    return 0;
}
```

## Build Options

| Option | Default | Description |
|--------|---------|-------------|
| `KCENON_WITH_COMMON_SYSTEM` | `ON` | Required `common_system` integration |
| `BUILD_TESTS` | `ON` | Build unit tests (`ctest --test-dir build`) |
| `BUILD_BENCHMARKS` | `OFF` | Build Google Benchmark targets |
| `BUILD_SAMPLES` | `ON` | Build sample applications |
| `BUILD_SHARED_LIBS` | `OFF` | Build shared instead of static library |
| `BUILD_FUZZERS` | `OFF` | Build libFuzzer targets (JSON/logfmt formatters; requires Clang) |
| `LOGGER_USE_ENCRYPTION` | `ON` | Enable AES-256-GCM encrypted writer (OpenSSL) |
| `LOGGER_USE_THREAD_SYSTEM` | `OFF` | Use `thread_system` pool instead of standalone `std::jthread` |
| `LOGGER_ENABLE_OTLP` | `OFF` | Enable OpenTelemetry (OTLP) log export |
| `LOGGER_ENABLE_NETWORK_WRITER` | `OFF` | Enable network log writer |
| `LOGGER_ENABLE_CRASH_HANDLER` | `ON` | Enable crash-safe flush handler |
| `LOGGER_ENABLE_STRUCTURED_LOGGING` | `OFF` | Enable JSON structured logging helpers |
| `LOGGER_USE_MODULES` | `OFF` | Build experimental C++20 module target (CMake 3.28+) |

### Running Specific Tests

```bash
ctest --test-dir build --output-on-failure
# Individual test executables built under build/bin/ (e.g., logger_min_level_threshold_test,
# logger_thread_safety_test, logger_resilience_test, logger_encrypted_writer_test,
# logger_structured_logging_test)
```

## Ecosystem Integration

`logger_system` sits at **Tier 2** of the 14-repository kcenon C++20 ecosystem. It requires `common_system` (Tier 0) and optionally integrates with `thread_system` (Tier 1). Downstream consumers include `network_system`, `monitoring_system`, `database_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, and `dicom_viewer`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/diagrams/ecosystem-self-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/diagrams/ecosystem-self.svg">
  <img src="docs/assets/diagrams/ecosystem-self.svg" alt="kcenon 14-repository ecosystem topology highlighting logger_system">
</picture>

See [docs/ECOSYSTEM.md](docs/ECOSYSTEM.md) for the dependency matrix and [kcenon Ecosystem Overview](https://github.com/kcenon/common_system/blob/main/docs/ECOSYSTEM_OVERVIEW.md) for the full 14-repository catalog.

## Project Layout

Follows the kcenon ecosystem repository layout standard (`include/kcenon/logger/`, `src/`, `tests/`, `integration_tests/`, `benchmarks/`, `examples/`, `cmake/`, `docs/`). See [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) for details.

## Documentation

| Document | Description |
|----------|-------------|
| [Getting Started](docs/GETTING_STARTED.md) | Installation, presets, and first logger setup |
| [Architecture](docs/ARCHITECTURE.md) | Decorator architecture, async pipeline, and internals |
| [API Reference](docs/API_REFERENCE.md) | Public interfaces, writers, formatters, and filters |
| [Writer Guide](docs/WRITER_GUIDE.md) | Composing writers with `writer_builder` |
| [Configuration Strategies](docs/CONFIGURATION_STRATEGIES.md) | Environment templates and configuration strategies |
| [Security Guide](docs/SECURITY_GUIDE.md) | AES-256-GCM encryption, key storage, and audit logging |
| [Crash Safety Guide](docs/CRASH_SAFETY_GUIDE.md) | Signal-safe flushing and crash recovery |
| [Benchmarks](docs/BENCHMARKS.md) | Reproducible benchmark suites and measurement methodology |
| [Performance Baseline](docs/performance/BASELINE.md) | Tier 2 baseline metrics and thread_system P0-P3 comparisons |
| [SOUP Compliance](docs/SOUP.md) | IEC 62304 third-party software provenance |
| [Changelog](CHANGELOG.md) | Release history and breaking changes |
| [Documentation Index](docs/README.md) | Full documentation registry |

## Contributing & License

Contributions are welcome via Pull Request; see [docs/contributing/CONTRIBUTING.md](docs/contributing/CONTRIBUTING.md) and [GitHub Issues](https://github.com/kcenon/logger_system/issues).

Licensed under the Apache-2.0 WITH LLVM-exception license — see [LICENSE](LICENSE) for details.
