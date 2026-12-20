---
doc_id: "LOG-ARCH-002"
doc_title: "Logger System Architecture"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "ARCH"
---

> **Language:** **English** | [한국어](ARCHITECTURE.kr.md)

# Logger System Architecture

> **SSOT**: This document is the single source of truth for **Logger System Architecture**.

**Version**: 1.0.0
**Last Updated**: 2026-12-21

Logger system internal architecture and 14-repository kcenon ecosystem integration overview.

## Table of Contents

- [Overview](#overview)
- [Logger Pipeline Architecture](#logger-pipeline-architecture)
- [Writer Architecture](#writer-architecture)
- [OTLP and Observability Pipeline](#otlp-and-observability-pipeline)
- [Sampling and Analysis Pipeline](#sampling-and-analysis-pipeline)
- [Ecosystem Overview](#ecosystem-overview)
- [Project Roles and Responsibilities](#project-roles-and-responsibilities)
- [Dependency Flow and Interface Contracts](#dependency-flow-and-interface-contracts)
- [Integration Patterns](#integration-patterns)
- [Performance Characteristics](#performance-characteristics)
- [Evolution: Monolithic to Modular to Standalone](#evolution-monolithic-to-modular-to-standalone)
- [Getting Started](#getting-started)
- [Documentation Structure](#documentation-structure)

## Overview

> **Cross-reference**:
> [API Reference](./API_REFERENCE.md) — Logger, writer, and builder APIs
> [Benchmarks](./BENCHMARKS.md) — Tier 2 throughput and latency measurements
> [Performance Baseline](./performance/BASELINE.md) — `v1.2.0` baseline tables
> [Configuration Strategies](./CONFIGURATION_STRATEGIES.md) — Logger setup patterns
> [Dependency Architecture](./DEPENDENCY_ARCHITECTURE.md) — Build-time dependency details

> **Ecosystem reference**:
> [common_system API](https://github.com/kcenon/common_system/blob/main/docs/API_REFERENCE.md) — `ILogger` interface and `Result<T>` error handling
> [thread_system Architecture](https://github.com/kcenon/thread_system/blob/main/docs/ARCHITECTURE.md) — Optional thread pool for async task dispatch

---

## Logger Pipeline Architecture

`logger_system` implements a multi-stage asynchronous pipeline for processing log entries from application threads to formatted output destinations.

### Pipeline Flow

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/async-logging-pipeline-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/async-logging-pipeline.svg">
  <img src="assets/diagrams/async-logging-pipeline.svg" alt="logger_system asynchronous logging pipeline architecture">
</picture>

### Backend and Async Executor Selection

The logger uses two complementary integration layers:

1. **Integration Backends (`include/kcenon/logger/backends/`)**:
   - `backends::integration_backend`: Abstract interface normalizing external log levels and lifecycle hooks.
   - `backends::standalone_backend`: Default pass-through backend with zero external threading dependencies.
   - `backends::monitoring_backend`: Optional `monitoring_system` integration backend (`ENABLE_MONITORING_INTEGRATION`) for emitting log counters, error rates, and queue depth via `IMonitor`.
2. **Async Dispatch Backends (`include/kcenon/logger/integration/`)**:
   - **Standalone (`async_backend_type::standalone`, default)**: `log_collector` uses `std::jthread` (via `jthread_compat.h`) draining a 64-entry chunked `bounded_log_ring`, while `standalone_executor` provides self-contained execution when `KCENON_WITH_THREAD_SYSTEM=OFF`.
   - **Thread Pool (`async_backend_type::thread_pool`, optional)**: When built with `KCENON_WITH_THREAD_SYSTEM=ON` (`LOGGER_USE_THREAD_SYSTEM=ON`), `integration::thread_system_integration` defines `LOGGER_HAS_THREAD_SYSTEM` and dispatches tasks to `kcenon::thread::thread_pool` via `submit_task()` using `kcenon::thread::make_callable_job()`.

### Key Architectural Decisions

1. **PIMPL Pattern**: `kcenon::logger::logger` uses PIMPL (`std::unique_ptr<impl>`) for ABI stability and compilation isolation.
2. **Move-Only `log_entry`**: Uses `small_string<256>` SSO payload storage without eager 128-byte zero-fill (`#700`).
3. **Zero-Overhead Optional Stages**: `log_sampler`, `log_filter_interface`, `log_router`, `realtime_log_analyzer`, and `logger_metrics_collector` are guarded by relaxed atomic flags when disabled (`#698`).
4. **CoW Writer Snapshots**: `dispatch_to_writers()` shares a `std::shared_ptr<const writer_snapshot>` instead of copying writer vectors per log entry (`#698`).
5. **Decorator Pattern**: Writers wrap `log_writer_interface` via `decorator_writer_base` and `queued_writer_base` (`#356`, `#391`).

---

## Writer Architecture

Writers follow a decorator and composite hierarchy composed fluently via `writer_builder`:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/writer-decorator-hierarchy-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/writer-decorator-hierarchy.svg">
  <img src="assets/diagrams/writer-decorator-hierarchy.svg" alt="Writer and decorator composition hierarchy">
</picture>

**Writer Categories (`include/kcenon/logger/interfaces/writer_category.h`)**:
- `sync_writer_tag`: Synchronous write (`console_writer`, `file_writer`, `rotating_file_writer`, `thread_safe_writer`).
- `async_writer_tag`: Asynchronous write backed by an internal queue (`async_writer`, `batch_writer`, `network_writer`, `otlp_writer`).
- `decorator_writer_tag`: Wraps another `log_writer_interface` (`decorator_writer_base` subclasses, `critical_writer`, `hybrid_writer`).
- `composite_writer_tag`: Combines multiple writers or formatter+sink pairs (`composite_writer`, `hybrid_writer`).

---

## OTLP and Observability Pipeline

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/otlp-observability-pipeline-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/otlp-observability-pipeline.svg">
  <img src="assets/diagrams/otlp-observability-pipeline.svg" alt="OTLP observability and trace context pipeline">
</picture>

**Trace Context Flow**:
- `unified_log_context::set_otel(const otlp::otel_context&)` attaches OpenTelemetry trace/span identifiers (`trace_id`, `span_id`) to `log_entry::otel_ctx`.
- `otlp_writer` batches up to `max_batch_size` (default `512`) or `flush_interval` (`5000 ms`) across a `max_queue_size` (`10000`) queue and exports over OTLP/HTTP (`:4318`) or OTLP/gRPC (`:4317`) with exponential backoff retries (`max_retries = 3`).
- When built with `LOGGER_ENABLE_OTLP=ON` and `opentelemetry-cpp >= 1.14.0`, exports via the OpenTelemetry C++ SDK; otherwise falls back to direct HTTP JSON export.

---

## Sampling and Analysis Pipeline

```text
log_entry
    │
    ├──▶ log_sampler (pre-enqueue gate)
    │    ├── random (xorshift64 PRNG)
    │    ├── rate_limiting (token bucket)
    │    ├── adaptive (volume-based adjustment)
    │    └── hash_based (FNV-1a deterministic)
    │
    └──▶ realtime_log_analyzer (post-dequeue, LOGGER_WITH_ANALYSIS)
         ├── Error spike detection (sliding window)
         ├── Pattern matching (compiled regex)
         ├── Rate anomaly detection (baseline comparison)
         └── New error type tracking (message normalization)
             │
             ▼
         anomaly_callback -> alerting / monitoring_backend
```

**Design Principles**:
- Sampling executes **before** enqueueing to shed queue pressure early.
- `always_log_levels` bypasses sampling so error and critical entries are never dropped.
- Real-time analysis runs **after** dequeuing on the consumer side so producer threads never block on regex matching.

---

## Ecosystem Overview

`logger_system` sits at **Tier 2** of the **14-repository** kcenon C++20 ecosystem:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/ecosystem-self-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/ecosystem-self.svg">
  <img src="assets/diagrams/ecosystem-self.svg" alt="kcenon 14-repository ecosystem topology highlighting logger_system">
</picture>

See [ECOSYSTEM.md](ECOSYSTEM.md) for the complete 14-repository table and downstream consumer relationships across `monitoring_system`, `database_system`, `network_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, and `dicom_viewer`.

---

## Project Roles and Responsibilities

### 1. `common_system` (Tier 0 Foundation) — Required

- **Repository**: [kcenon/common_system](https://github.com/kcenon/common_system)
- **CMake Option**: `KCENON_WITH_COMMON_SYSTEM=ON` (required)
- **Provides**: `common::interfaces::ILogger`, `common::interfaces::IMonitor`, `common::interfaces::IExecutor`, `common::Result<T>`, `common::VoidResult`, `common::source_location`, C++20 concepts, and DI `service_container`.

### 2. `thread_system` (Tier 1 Core Threading) — Optional

- **Repository**: [kcenon/thread_system](https://github.com/kcenon/thread_system)
- **CMake Option**: `KCENON_WITH_THREAD_SYSTEM=OFF` (canonical alias for `LOGGER_USE_THREAD_SYSTEM`)
- **Role**: Optional shared `kcenon::thread::thread_pool` and `kcenon::thread::make_callable_job()` task dispatch via `integration::thread_system_integration`. By default (`OFF`), `logger_system` operates standalone using `std::jthread`.

### 3. `logger_system` (Tier 2 Logging) — This Repository

- **Version**: `1.0.0` (C++20 with mandatory `std::format`, CMake `>= 3.20`, `3.28+` for `LOGGER_USE_MODULES`)
- **License**: `Apache-2.0 WITH LLVM-exception`
- **CMake Target**: `logger_system` (exported as `logger_system::logger`, alias `logger_system::logger_system`)
- **Responsibilities**:
  - Implements `common::interfaces::ILogger` and `security::critical_logger_interface`.
  - Provides composable sync, async, buffered, batch, filtered, formatted, encrypted (`OpenSSL 3.0+` AES-256-GCM + unconditional `OpenSSL::Crypto` HMAC-SHA256 `EVP_MAC` integrity policy in `rotating_file_writer`), network, critical, hybrid, and OTLP writers.

### 4. Higher-Tier Observability and Consumers (Tiers 3–6)

- **Tier 3 (`monitoring_system`, `database_system`)**: Optional consumers of `logger_system`; `monitoring_backend` also integrates with `monitoring_system::IMonitor`.
- **Tier 4–6 (`network_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, `dicom_viewer`)**: Consume `ILogger` / `logger_system` for network diagnostics, file transfer logs, DICOM DIMSE/IHE audit trails, and HL7/FHIR clinical logging.

---

## Dependency Flow and Interface Contracts

### Interface Hierarchy

```text
common::interfaces::ILogger
    ▲ implements
kcenon::logger::logger

kcenon::logger::log_writer_interface
    ▲ implements
base_writer / decorator_writer_base / composite_writer

kcenon::logger::backends::integration_backend
    ▲ implements
standalone_backend / monitoring_backend
```

### Build Order and Dependency Direction

All dependencies are strictly unidirectional (`logger_system -> common_system`, optionally `logger_system -> thread_system`; bidirectional `BUILD_WITH_LOGGER_SYSTEM` in `thread_system` is guarded by `check_bidirectional_dependency_guard()` in `cmake/dependencies.cmake`):

1. `common_system` (Tier 0, required)
2. `thread_system` (Tier 1, optional) and `container_system` (Tier 1)
3. `logger_system` (Tier 2)
4. `monitoring_system` / `database_system` (Tier 3), `network_system` (Tier 4), `messaging_system` / `file_trans_system` / `pacs_system` (Tier 5), `pacs_bridge` / `dicom_viewer` (Tier 6)

---

## Integration Patterns

### 1. Builder and Unified Context

```cpp
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/console_writer.h>

using namespace kcenon::logger;

auto built = logger_builder()
    .use_template("production")
    .add_writer("console", std::make_unique<console_writer>())
    .build();

if (built) {
    auto log = std::move(built.value());
    log->context().set("service", "gateway");

    common::interfaces::ILogger* ilogger = log.get();
    ilogger->log(common::interfaces::log_level::info, "Service initialized");
}
```

### 2. Fluent Decorator Composition (`writer_builder`)

```cpp
#include <kcenon/logger/builders/writer_builder.h>

auto writer = writer_builder()
    .file("app.log")
    .buffered(100)
    .async(10000)
    .build();
```

### 3. Configuration Strategies

```cpp
auto log = logger_builder()
    .for_environment(deployment_env::production)
    .with_performance_tuning(performance_level::high_throughput)
    .auto_configure()
    .build();
```

---

## Performance Characteristics

Measured on Apple M1 Release (`2026-12-20`, `v1.2.0` baseline in [BASELINE.md](performance/BASELINE.md) and [BENCHMARKS.md](BENCHMARKS.md)):

| Benchmark / Mode | Median CPU Latency | Median Throughput | Notes |
|------------------|-------------------:|------------------:|-------|
| `BM_DirectFileWriter` | `88.25-90.02 ns` | `11.11M-11.33M items/s` | `file_writer` with 64 KiB buffer (`#700`) |
| `BM_AsyncDecorator` | `49.80-51.39 ns` | `19.46M-20.08M items/s` | `writer_builder().file().async()` |
| `BM_Throughput_SmallMessages` | `57.14 ns` | `17.50M items/s` | Standalone async (`LOGGER_USE_THREAD_SYSTEM=OFF`) |
| `BM_TimestampFormatter` | `80.62 ns` | `12.40M items/s` | Thread-local per-second timestamp cache |
| `thread_system_integration` (`batch16`, 4 workers) | `55.21 ns/log` | `18.11M logs/s` | Optional `make_callable_job()` pool dispatch |

---

## Evolution: Monolithic to Modular to Standalone

1. **Monolithic Era**: Tightly coupled logging, threading, and monitoring inside a single repository.
2. **Modular Era**: Split repositories with `thread_system` required by `logger_system`.
3. **Standalone-Capable Ecosystem (`1.0.0`, Current)**:
   - `common_system` provides the Tier 0 `ILogger` / `Result<T>` contract.
   - `logger_system` runs standalone via `std::jthread` + `bounded_log_ring` (`KCENON_WITH_THREAD_SYSTEM=OFF` by default) while optionally integrating `thread_system` (`1e025c97+`).
   - OpenSSL `3.0+` links `OpenSSL::Crypto` unconditionally when found for `rotating_file_writer` HMAC-SHA256 `EVP_MAC`, and optional `OpenSSL::SSL` for AES-256-GCM `encrypted_writer`.

---

## Getting Started

### CMake Consumer Integration

```cmake
find_package(common_system CONFIG REQUIRED)
find_package(logger_system CONFIG REQUIRED)

target_link_libraries(your_app PRIVATE
    logger_system::logger_system
)
```

> `logger_system` exports `logger_system::logger` and provides the `logger_system::logger_system` alias in `logger_system-config.cmake`.

### Building from Source

```bash
git clone https://github.com/kcenon/common_system.git
git clone https://github.com/kcenon/logger_system.git

cmake -S common_system -B common_system/build -DCMAKE_BUILD_TYPE=Release
cmake --build common_system/build --parallel

cmake -S logger_system -B logger_system/build -DCMAKE_BUILD_TYPE=Release -DUNIFIED_USE_LOCAL=ON
cmake --build logger_system/build --parallel
ctest --test-dir logger_system/build --output-on-failure
```

---

## Documentation Structure

- **[Getting Started](GETTING_STARTED.md)** — Tutorial and setup guide
- **[API Reference](API_REFERENCE.md)** — Core, Writer, and Security API specifications
- **[Writer Guide](WRITER_GUIDE.md)** — Decorator composition and custom writers
- **[Project Structure](PROJECT_STRUCTURE.md)** — Source, header, and test tree layout
- **[Benchmarks](BENCHMARKS.md)** and **[Baseline](performance/BASELINE.md)** — Performance verification
- **[Ecosystem Integration](ECOSYSTEM.md)** — 14-repository dependency matrix

---

*Last Updated: 2026-12-21*
