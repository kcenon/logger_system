---
doc_id: "LOG-PERF-002"
doc_title: "Logger System Performance Benchmarks"
doc_version: "1.0.0"
doc_date: "2026-12-20"
doc_status: "Released"
project: "logger_system"
category: "PERF"
---

# Logger System Performance Benchmarks

> **SSOT**: This document is the single source of truth for **Logger System Performance Benchmarks**.

**Language:** **English** | [한국어](BENCHMARKS.kr.md)

**Last Updated**: 2026-12-20
**Version**: 1.0.0 (Tier 2 Baseline `v1.2.0`)

This document summarizes reproducible benchmark suites, measurement methodology, and verified Tier 2 baseline measurements for `logger_system`. Full raw comparison tables live in [docs/performance/BASELINE.md](performance/BASELINE.md).

---

## Table of Contents

- [Executive Summary](#executive-summary)
- [Test Environment](#test-environment)
- [Official Benchmark Suites](#official-benchmark-suites)
- [Subsystem Microbenchmarks](#subsystem-microbenchmarks)
- [Thread System Integration Benchmarks](#thread-system-integration-benchmarks)
- [Benchmark Methodology](#benchmark-methodology)
- [Performance Regression Baselines](#performance-regression-baselines)
- [See Also](#see-also)

---

## Executive Summary

Following Tier 2 hot-path, queueing, and formatting optimizations (`#698`, `#699`, `#700`) and the `thread_system` P0-P3 refresh (`#703`), `logger_system` achieves the following verified Apple M1 Release medians (`2026-12-20`):

- **Async Decorator Throughput (`BM_AsyncDecorator`)**: `49.80-51.39 ns` CPU (`19.46M-20.08M items/s`, `2.00x` speedup over pre-optimization `102.99 ns`)
- **Small-Message Async Throughput (`BM_Throughput_SmallMessages`)**: `57.14 ns` CPU (`17.50M items/s` standalone `OFF`; up to `17.93M items/s` with `thread_system` linked)
- **Direct File Writer (`BM_DirectFileWriter`)**: `88.25-90.02 ns` CPU (`11.11M-11.33M items/s`, `12.09x` speedup over pre-optimization `1088.09 ns`)
- **Formatter Speedups**: `BM_TimestampFormatter` at `80.62 ns` (`12.40M items/s`, `15.01x` real speedup) and `BM_JsonFormatter` at `505.59 ns` (`1.98M items/s`, `9.22x` real speedup)
- **Optional `thread_system` Dispatch (`batch16_logs_per_task`, 4 workers)**: `18.11M logs/s` (`55.21 ns/log`) using `thread_system_integration::submit_task()` with `kcenon::thread::make_callable_job()`

---

## Test Environment

### Hardware and Software Configuration (`2026-12-20`)

- **CPU**: Apple M1 (8 cores, ARM64)
- **RAM**: 8 GB
- **OS**: macOS 27.2.1 (Build 26B131)
- **Compiler**: Apple clang 21.0.0 (`clang-2100.4.1.1`), C++20, Release (`-O3 -DNDEBUG`)
- **Dependencies**: Local `common_system` (`31978e9`) and `thread_system` (`9e27eb5c` vs `1e025c97`) via `-DUNIFIED_USE_LOCAL=ON`
- **Google Benchmark Invocation**: `--benchmark_repetitions=3 --benchmark_report_aggregates_only=true` (median reported)

### Build Configuration

```bash
cmake -S . -B build-bench \
  -DCMAKE_BUILD_TYPE=Release \
  -DBUILD_BENCHMARKS=ON \
  -DUNIFIED_USE_LOCAL=ON
cmake --build build-bench --parallel
```

---

## Official Benchmark Suites

Measured across `decorator_benchmark` and `logger_benchmarks` comparing pre-optimization (`origin/main` @ `f9b8d4bc`) against Tier 2 optimized standalone (`OFF`) and `thread_system` (`1e025c97`) builds:

| Benchmark | Pre-Opt CPU (ns) | Tier 2 `OFF` CPU (ns) | Tier 2 `OFF` (items/s) | Tier 2 `1e025c97` CPU (ns) | Tier 2 `1e025c97` (items/s) |
|-----------|-----------------:|----------------------:|-----------------------:|---------------------------:|----------------------------:|
| `BM_DirectFileWriter` | 1088.09 | 88.25 | 11,331,994 | 89.20 | 11,210,357 |
| `BM_BufferedDecorator` | 1175.99 | 205.12 | 4,875,180 | 198.06 | 5,048,866 |
| `BM_DirectConsoleWriter` | 1156.50 | 207.12 | 4,828,117 | 244.07 | 4,097,163 |
| `BM_AsyncDecorator` | 102.99 | 50.34 | 19,863,639 | 49.80 | 20,081,973 |
| `BM_ManualNesting_Async` | 106.43 | 44.37 | 22,537,107 | 45.33 | 22,061,065 |
| `BM_ConsoleAsyncDecorator` | 102.09 | 55.98 | 17,863,943 | 59.19 | 16,896,163 |
| `BM_BufferedAsyncDecorator` | 72.01 | 56.04 | 17,844,740 | 55.98 | 17,864,766 |
| `BM_ManualNesting_BufferedAsync` | 71.36 | 57.77 | 17,309,426 | 58.28 | 17,157,102 |
| `BM_Throughput_SmallMessages` | 71.09 | 57.14 | 17,501,037 | 61.52 | 16,253,801 |
| `BM_Throughput_LargeMessages` | 69.57 | 72.05 | 13,880,005 | 76.39 | 13,090,999 |
| `BM_ObjectPool_SingleThread` | 18.35 | 18.35 | 54,485,180 | 18.90 | 52,915,973 |
| `BM_ThreadLocalObjectPool_SingleThread` | 6.59 | 6.58 | 151,948,611 | 6.67 | 149,977,566 |
| `BM_ThreadLocalObjectPool_MultiThread/threads:4` | 152.75 | 92.96 | 43,013,884 | 94.51 | 42,210,606 |
| `BM_ThreadLocalObjectPool_CacheEfficiency/64/threads:4` | 13.14 | 13.14 | 304,343,975 | 13.92 | 278,024,376 |

### Key Architectural Takeaways

- **Default Standalone Async Path (`LOGGER_USE_THREAD_SYSTEM=OFF`)**: `logger::log()` routes async entries through `log_collector` (`std::jthread` + 64-entry chunked `bounded_log_ring`) and `async_writer` (`std::thread` + `queued_writer_base`), keeping the default pipeline completely decoupled from `thread_system::thread_pool`.
- **Bounded Queue Copy Safety (`BM_Throughput_LargeMessages`)**: `queued_writer_base::try_enqueue()` performs a relaxed `queue_full_` fast-path check before copying 1024-byte payloads outside `queue_mutex_`, preserving near-baseline CPU time (`69.57 ns` vs `71.46-72.05 ns`) while avoiding lock contention on non-full queues.
- **Decorator Parity**: `writer_builder` compositions (`BM_AsyncDecorator`, `BM_BufferedAsyncDecorator`) achieve equivalent or better throughput compared to legacy manual decorator nesting.

---

## Subsystem Microbenchmarks

Out-of-tree microbenchmarks comparing base (`f9b8d4bc`) and Tier 2 optimized headers/libraries (3 repetitions, median):

| Microbenchmark | Base CPU (ns) | Head CPU (ns) | Head Throughput (items/s) | Real Speedup |
|----------------|--------------:|--------------:|--------------------------:|-------------:|
| `BM_Logger_Sync_String` | 176.77 | 47.46 | 21,068,793 | 3.71x |
| `BM_Logger_Sync_StringView` | 272.25 | 68.14 | 14,675,339 | 3.99x |
| `BM_Logger_Async_String` | 191.83 | 59.94 | 16,683,663 | 2.17x |
| `BM_LogCollector_Enqueue` | 93.65 | 61.04 | 16,383,372 | 1.65x |
| `BM_AsyncWriter_Noop` | 193.78 | 42.49 | 23,532,700 | 3.45x |
| `BM_BufferedWriter_Noop` | 58.89 | 47.04 | 21,259,618 | 1.24x |
| `BM_TimestampFormatter` | 1216.30 | 80.62 | 12,403,549 | 15.01x |
| `BM_JsonFormatter` | 4502.32 | 505.59 | 1,977,884 | 9.22x |
| `BM_EscapeJson_Plain` | 991.03 | 60.78 | 16,452,570 | 16.31x |
| `BM_SmallString_ConstructMove` | 9.23 | 1.61 | 620,515,623 | 5.62x |

---

## Thread System Integration Benchmarks

When `LOGGER_USE_THREAD_SYSTEM=ON` (`KCENON_WITH_THREAD_SYSTEM=ON`), `thread_system_integration::submit_task()` dispatches tasks onto a shared `kcenon::thread::thread_pool`. Adopting `kcenon::thread::make_callable_job()` alongside `thread_system` `1e025c97` yielded the following 9-round interleaved A/B medians:

### Per-Log Task Dispatch (`single_log_per_task`: 50,000 tasks x 1 formatted entry/task)

| Workers | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | Latency (ns/log) | Total Speedup |
|--------:|-----------------------------------:|----------------------------------------:|-----------------:|--------------:|
| 1 | 4,317,494 | 5,042,059 | 198.33 | 1.168x (+16.78%) |
| 4 | 2,233,555 | 4,656,505 | 214.75 | 2.085x (+108.48%) |
| 8 | 1,118,089 | 3,913,779 | 255.51 | 3.500x (+250.04%) |

### Batched Log Dispatch (`batch16_logs_per_task`: 10,000 tasks x 16 formatted entries/task)

| Workers | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | Latency (ns/log) | Total Speedup |
|--------:|-----------------------------------:|----------------------------------------:|-----------------:|--------------:|
| 1 | 14,182,564 | 14,405,654 | 69.42 | 1.016x (+1.57%) |
| 4 | 17,106,200 | 18,111,668 | 55.21 | 1.059x (+5.88%) |
| 8 | 9,626,690 | 10,617,413 | 94.18 | 1.103x (+10.29%) |

---

## Benchmark Methodology

### Available Targets

- `decorator_benchmark`: Measures direct writers (`BM_DirectFileWriter`, `BM_DirectConsoleWriter`), buffered/async decorator chains (`BM_BufferedDecorator`, `BM_AsyncDecorator`, `BM_BufferedAsyncDecorator`), and manual vs `writer_builder` parity.
- `logger_benchmarks`: Measures small/large message async throughput (`BM_Throughput_SmallMessages`, `BM_Throughput_LargeMessages`) and object-pool allocation baselines (`BM_ObjectPool_*`, `BM_ThreadLocalObjectPool_*`).
- `logger_performance_test` (in `integration_tests/performance/`): Validates async vs sync batch comparison (`AsyncVsSyncComparison`, 20,000 messages after warmup with a 65,536-entry ring buffer).

### Reproducing Locally

```bash
# Configure Release build with benchmarks enabled
cmake --preset release -DBUILD_BENCHMARKS=ON -DUNIFIED_USE_LOCAL=ON
cmake --build --preset release --parallel

# Run Google Benchmark suites with median aggregation
./build/release/bin/decorator_benchmark \
  --benchmark_repetitions=3 \
  --benchmark_report_aggregates_only=true

./build/release/bin/logger_benchmarks \
  --benchmark_repetitions=3 \
  --benchmark_report_aggregates_only=true
```

### Benchmark Caveats

1. **Platform Variance**: Numbers reflect Apple M1 Release builds; x86_64 Linux/Windows servers exhibit different core counts, cache sizes, and filesystem flush latencies.
2. **I/O Saturation**: File-backed benchmarks depend on OS page-cache and NVMe behavior; noop/memory sinks isolate queueing and formatting costs.
3. **Build Configuration**: Always measure in `Release` (`-O3 -DNDEBUG`) with sanitizers disabled.

---

## Performance Regression Baselines

Continuous regression checks are tracked via:
- [docs/performance/BASELINE.md](performance/BASELINE.md) (`v1.2.0` baseline tables)
- [Performance Regression Workflow](https://github.com/kcenon/logger_system/actions/workflows/performance-regression.yml)

**Regression Thresholds**:
- **Throughput**: ±5% tolerance against host baseline
- **Latency**: ±10% tolerance
- **Memory**: ±2% tolerance

---

## See Also

- [Performance Baseline](performance/BASELINE.md) — Complete Tier 2 and interleaved A/B baseline tables
- [Decorator Performance](performance/DECORATOR_PERFORMANCE.md) — Decorator pattern cost analysis
- [Architecture Overview](ARCHITECTURE.md) — System design and async pipeline internals
- [Performance Guide](guides/PERFORMANCE.md) — Application-level tuning recommendations
- [Production Quality](PRODUCTION_QUALITY.md) — CI, sanitizer, and quality metrics
