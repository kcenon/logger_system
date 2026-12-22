# logger_system

## Overview

High-performance C++20 asynchronous logging framework for multithreaded applications.
Modular, interface-driven architecture with pluggable components via the Decorator pattern.
See `docs/BENCHMARKS.md` and `docs/performance/BASELINE.md` for reproducible throughput and latency measurements.

## Architecture

```
include/kcenon/logger/
  compatibility.h        - Compatibility type definitions
  forward.h              - Forward declarations
  logger_export.h        - DLL/shared library symbol visibility macros
  adapters/              - common_logger_adapter, common_system_adapter, logger_adapter
  analysis/              - log_analyzer, realtime_log_analyzer (gated by LOGGER_WITH_ANALYSIS)
  backends/              - integration_backend, standalone_backend, monitoring_backend
  builders/              - writer_builder (fluent API for decorator composition)
  core/                  - logger, logger_builder, logger_config, logger_config_builder,
                           logger_context, logger_registry, log_collector, log_context,
                           log_context_scope, scoped_context_guard, signal_manager_context,
                           unified_log_context, filtered_logger, error_codes, small_string,
                           structured_log_builder, thread_integration_detector,
                           monitoring_integration_detector, metrics/, strategies/
  di/                    - service_registration (DI integration)
  factories/             - filter_factory, formatter_factory, writer_factory
  filters/               - log_filter
  formatters/            - base_formatter, json_formatter, logfmt_formatter,
                           raw_formatter, template_formatter, timestamp_formatter
  integration/           - executor_integration, standalone_executor, thread_system_integration
  interfaces/            - log_entry, log_filter_interface, log_formatter_interface,
                           log_sink_interface, log_writer_interface, logger_types,
                           output_sink_interface, writer_category
  otlp/                  - otel_context (OpenTelemetry trace/span propagation)
  routing/               - log_router
  safety/                - crash_safe_logger
  sampling/              - log_sampler, sampling_config
  security/              - audit_logger, integrity_policy, log_sanitizer, path_validator,
                           secure_key_storage, signal_manager, signal_manager_interface
  server/                - log_server (gated by LOGGER_WITH_SERVER)
  sinks/                 - console_sink, file_sink
  structured/            - structured_logger
  utils/                 - error_handling_utils, file_utils, string_utils, time_utils
  writers/               - async_writer, base_writer, batch_writer, buffered_writer,
                           composite_writer, console_writer, critical_writer (and hybrid_writer),
                           decorator_writer_base, encrypted_writer, file_writer,
                           filtered_writer, formatted_writer, network_writer, otlp_writer,
                           queued_writer_base, rotating_file_writer, thread_safe_writer
```

Key abstractions:
- `log_writer_interface` — Base interface returning `common::VoidResult`
- `decorator_writer_base` — Base class for decorator pattern writers
- `queued_writer_base` — Shared queue management for async/batch writers
- `logger_builder` — Builder pattern for constructing loggers
- `writer_builder` — Fluent API for composing decorator chains
- CMake targets: `logger_system` (exported as `logger_system::logger`, alias `logger_system::logger_system`)

## Build & Test

```bash
# Standard build
cmake -B build && cmake --build build

# With tests
cmake -B build -DBUILD_TESTS=ON && cmake --build build
ctest --test-dir build --output-on-failure

# Using presets
cmake --preset debug && cmake --build --preset debug
```

Key CMake options:
- `KCENON_WITH_COMMON_SYSTEM` (ON, alias `BUILD_WITH_COMMON_SYSTEM`) — Required `common_system` integration
- `KCENON_WITH_THREAD_SYSTEM` (OFF, canonical alias for `LOGGER_USE_THREAD_SYSTEM`) — Optional `thread_system` integration
- `BUILD_TESTS` (ON) — Unit tests
- `BUILD_BENCHMARKS` (OFF) — Performance benchmarks
- `LOGGER_USE_ENCRYPTION` (ON) — AES-256-GCM via OpenSSL 3.0+
- `LOGGER_ENABLE_OTLP` (OFF) — OpenTelemetry export (`opentelemetry-cpp >= 1.14.0`, `protobuf >= 3.21.0`, `grpc >= 1.51.1`)
- `LOGGER_USE_COMPRESSION` (OFF) — Optional compression via ZLIB
- `LOGGER_USE_MODULES` (OFF) — C++20 modules (CMake 3.28+)

Presets: `default`, `debug`, `release`, `asan`, `tsan`, `ubsan`, `ci`, `vcpkg`

CI: Multi-platform (Ubuntu GCC/Clang, macOS, Windows MSVC), sanitizers, coverage (65%),
static analysis (clang-tidy, cppcheck), benchmarks, CVE scan, documentation audit.

## Key Patterns

- **Decorator pattern** — `decorator_writer_base` wraps `log_writer_interface` implementations;
  chain: Core Writer -> Filtering -> Buffering -> Encryption -> Thread-Safety -> Async
- **Async writers** — `log_collector` (`std::jthread` + 64-entry chunked `bounded_log_ring`) and `async_writer`; optional `thread_system_integration::submit_task()` with `make_callable_job()`
- **OpenTelemetry** — `otlp_writer` exports via HTTP/gRPC with batch export, retry, trace correlation
- **Result-based errors** — `write()` returns `common::VoidResult`; `build()` returns `result<std::unique_ptr<logger>>`
- **Fluent builder** — `writer_builder` for composing decorator chains (preferred over manual nesting)

## Ecosystem Position

**Tier 2** — Depends on `common_system` (Tier 0, required) and `thread_system` (Tier 1, optional).

```
common_system (Tier 0) [required] — ILogger, Result<T>, concepts
thread_system (Tier 1) [optional] — Thread pool for async task dispatch
```

Consumed by higher-tier projects (`monitoring_system`, `database_system`, `network_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, `dicom_viewer`).

## Dependencies

**Required**: `kcenon-common-system` (`common_system`)
**OpenSSL 3.0+**: `OpenSSL::Crypto` is linked unconditionally when found (`rotating_file_writer`'s `hmac_sha256_integrity_policy` uses OpenSSL `EVP_MAC` independent of `LOGGER_USE_ENCRYPTION`); `OpenSSL::SSL` + `OpenSSL::Crypto` enabled for `encrypted_writer` (vcpkg override `3.4.1`)
**Optional**: `kcenon-thread-system` (`KCENON_WITH_THREAD_SYSTEM`), `opentelemetry-cpp >= 1.14.0` (OTLP), `ZLIB` (compression)
**Dev/test**: Google Test 1.17.0, Google Benchmark 1.9.5, spdlog 1.15.3 (benchmark comparison)

## Known Constraints

- C++20 with `std::format` required (GCC 13+, Clang 14+, Apple Clang 15+, MSVC 19.29+ / VS 2019 16.10+)
- MinGW: Tests and benchmarks disabled
- UWP/Xbox unsupported
- `thread_system` is optional (`KCENON_WITH_THREAD_SYSTEM=OFF` / `LOGGER_USE_THREAD_SYSTEM=OFF`); standalone `std::jthread` is default
- C++20 modules experimental (CMake 3.28+, Clang 16+/GCC 14+)
- Manual decorator nesting deprecated in favor of `writer_builder`

## Documentation & Branching Conventions

- **Diagrams**: Active Markdown docs use declarative Light/Dark SVG pairs under `docs/assets/diagrams/`. Do not embed Mermaid blocks in active docs.
- **Doc checks**: Run `python3 scripts/readme_lint.py README.md README.kr.md` and `common_system` `diagram-gen lint` / `doc_audit`.
- **Branching**: Feature PRs squash-merge into `develop`; `develop` promotes to `main` via merge commit (`gh pr merge --merge`). Never direct-push to `main` or `develop`.
