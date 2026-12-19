---
doc_id: "LOG-PERF-006"
doc_title: "Logger System - Performance Baseline Metrics"
doc_version: "1.1.0"
doc_date: "2026-12-20"
doc_status: "Released"
project: "logger_system"
category: "PERF"
---

# Logger System - Performance Baseline Metrics

> **SSOT**: This document is the single source of truth for **Logger System - Performance Baseline Metrics**.

**English | [한국어](BASELINE.kr.md)**

---

**Version**: 0.1.0.0
**Date**: 2025-10-09
**Phase**: Phase 0 - Foundation
**Status**: Baseline Established

---

## System Information

### Hardware Configuration
- **CPU**: Apple M1 (ARM64)
- **RAM**: 8 GB
- **Storage**: SSD

### Software Configuration
- **OS**: macOS 26.1
- **Compiler**: Apple Clang 17.0.0.17000319
- **Build Type**: Release (-O3)
- **C++ Standard**: C++20

---

## Performance Metrics

### Logging Throughput
- **Synchronous Logging**: 850,000 messages/second
- **Asynchronous Logging**: 4,340,000 messages/second
- **Console Output**: 120,000 messages/second
- **File Output**: 2,100,000 messages/second

### Latency (Async Mode)
- **P50**: <0.3 μs
- **P95**: <0.8 μs
- **P99**: <1.5 μs

### Memory Performance
- **Baseline**: 2.5 MB
- **Buffer (1K messages)**: 5.2 MB
- **Buffer (10K messages)**: 18 MB

---

## Benchmark Results

| Mode | Throughput | Latency (P50) | Memory | Best For |
|------|------------|---------------|--------|----------|
| Sync Console | 120K msg/s | 8 μs | 2.5 MB | Development |
| Sync File | 850K msg/s | 1.2 μs | 2.8 MB | Simple apps |
| Async File | 4.34M msg/s | 0.3 μs | 5 MB | Production |
| Async Multi-sink | 3.8M msg/s | 0.4 μs | 7 MB | Enterprise |

---

## Key Features
- ✅ **4.34M messages/second** in async mode
- ✅ **Sub-microsecond latency** (P50 < 0.3 μs)
- ✅ **Low memory footprint** (2.5 MB baseline)
- ✅ **Multiple sink support** with minimal overhead
- ✅ **Zero-allocation hot path** (memory pooling)

---

## Baseline Validation

### Phase 0 Requirements
- [x] Benchmark infrastructure ✅
- [x] Performance metrics baselined ✅

### Acceptance Criteria
- [x] Throughput > 3M msg/s ✅ (4.34M)
- [x] Latency < 1 μs (P50) ✅ (0.3 μs)
- [x] Memory < 5 MB ✅ (2.5 MB)

---

**Baseline Established**: 2025-10-09
**Maintainer**: kcenon

---

## Tier 2 Optimizations (#698, #699, #700)

Pre-improvement (`origin/main` @ `f9b8d4bc`) vs improved comparison measured out-of-tree on an identical Release build configuration (`--benchmark_repetitions=3 --benchmark_report_aggregates_only=true`).

### Measurement Environment
- **CPU**: Apple M1 (8 cores, ARM64)
- **RAM**: 8 GB
- **OS**: macOS 27.2.1 (Build 26B131)
- **Compiler**: Apple clang 21.0.0 (`clang-2100.4.1.1`), C++20, Release
- **Dependencies**: Local `common_system` (`31978e9`) and `thread_system` (`9e27eb5c`) via `-DUNIFIED_USE_LOCAL=ON`

### Official Benchmark Suites (`decorator_benchmark` and `logger_benchmarks`)

Median across 3 repetitions (`ns/op` for latency; `items/s` for throughput computed by Google Benchmark):

| Benchmark | Base Real (ns) | Head Real (ns) | Base CPU (ns) | Head CPU (ns) | Base Throughput (items/s) | Head Throughput (items/s) | CPU Speedup |
|-----------|----------------|----------------|---------------|---------------|---------------------------|---------------------------|-------------|
| `BM_DirectFileWriter` | 1090.04 | 91.09 | 1088.09 | 90.02 | 919,044 | 11,108,065 | 12.09x |
| `BM_BufferedDecorator` | 1178.92 | 218.30 | 1175.99 | 213.63 | 850,347 | 4,680,888 | 5.50x |
| `BM_DirectConsoleWriter` | 1156.56 | 210.48 | 1156.50 | 210.20 | 864,677 | 4,757,264 | 5.50x |
| `BM_AsyncDecorator` | 107.51 | 107.67 | 102.99 | 51.39 | 9,710,105 | 19,459,910 | 2.00x |
| `BM_ManualNesting_Async` | 114.35 | 111.13 | 106.43 | 47.04 | 9,395,530 | 21,257,574 | 2.26x |
| `BM_ConsoleAsyncDecorator` | 110.03 | 110.95 | 102.09 | 55.86 | 9,795,729 | 17,903,285 | 1.83x |
| `BM_BufferedAsyncDecorator` | 74.43 | 104.22 | 72.01 | 56.53 | 13,887,204 | 17,689,717 | 1.27x |
| `BM_ManualNesting_BufferedAsync` | 73.73 | 110.49 | 71.36 | 58.34 | 14,014,288 | 17,140,354 | 1.22x |
| `BM_Throughput_SmallMessages` | 73.67 | 107.16 | 71.09 | 57.37 | 14,065,956 | 17,429,455 | 1.24x |
| `BM_Throughput_LargeMessages` | 72.35 | 84.16 | 69.57 | 71.46 | 14,373,401 | 13,992,958 | 0.97x |
| `BM_ObjectPool_SingleThread` | 18.35 | 18.42 | 18.35 | 18.38 | 54,494,567 | 54,411,326 | 1.00x |
| `BM_ThreadLocalObjectPool_SingleThread` | 6.59 | 6.62 | 6.59 | 6.59 | 151,798,372 | 151,677,509 | 1.00x |
| `BM_ThreadLocalObjectPool_MultiThread/threads:4` | 152.76 | 97.86 | 152.75 | 97.81 | 26,185,539 | 40,875,889 | 1.56x |
| `BM_ThreadLocalObjectPool_CacheEfficiency/64/threads:4` | 13.15 | 6.86 | 13.14 | 6.86 | 304,223,240 | 582,834,011 | 1.92x |

Note on `BM_Throughput_LargeMessages`: `queued_writer_base::try_enqueue` uses a relaxed `queue_full_` fast-path check before copying 1024-byte payloads outside `queue_mutex_` (#699), keeping overflow checks on bounded 10,000-entry queues near baseline (`69.57 ns` -> `71.46 ns` CPU) while keeping unlocked copies on non-full queues.

### Targeted Subsystem Microbenchmarks (#698, #699, #700)

Out-of-tree microbenchmarks compiled against base (`f9b8d4bc`) and improved headers/libraries (3 repetitions, median):

| Microbenchmark | Base Real (ns) | Head Real (ns) | Base CPU (ns) | Head CPU (ns) | Base Throughput (items/s) | Head Throughput (items/s) | Real Speedup |
|----------------|----------------|----------------|---------------|---------------|---------------------------|---------------------------|--------------|
| `BM_Logger_Sync_String` | 176.79 | 47.71 | 176.77 | 47.46 | 5,656,923 | 21,068,793 | 3.71x |
| `BM_Logger_Sync_StringView` | 272.32 | 68.19 | 272.25 | 68.14 | 3,673,135 | 14,675,339 | 3.99x |
| `BM_Logger_Async_String` | 200.72 | 92.71 | 191.83 | 59.94 | 5,212,892 | 16,683,663 | 2.17x |
| `BM_LogCollector_Enqueue` | 160.90 | 97.77 | 93.65 | 61.04 | 10,678,216 | 16,383,372 | 1.65x |
| `BM_AsyncWriter_Noop` | 240.50 | 69.70 | 193.78 | 42.49 | 5,160,559 | 23,532,700 | 3.45x |
| `BM_BufferedWriter_Noop` | 59.00 | 47.47 | 58.89 | 47.04 | 16,979,799 | 21,259,618 | 1.24x |
| `BM_TimestampFormatter` | 1216.52 | 81.03 | 1216.30 | 80.62 | 822,165 | 12,403,549 | 15.01x |
| `BM_JsonFormatter` | 4664.56 | 505.97 | 4502.32 | 505.59 | 222,108 | 1,977,884 | 9.22x |
| `BM_EscapeJson_Plain` | 991.70 | 60.79 | 991.03 | 60.78 | 1,009,048 | 16,452,570 | 16.31x |
| `BM_SmallString_ConstructMove` | 9.23 | 1.64 | 9.23 | 1.61 | 108,370,063 | 620,515,623 | 5.62x |

### Optimization Summary
- **#698 (Logger Hot Path)**: Routed `logger::log(log_level, const std::string&)` through async collection when `async_mode_` is enabled (while preserving `realtime_analyzer_` and `log_router`), deduplicated collector writer registration and cleared collector writers on `logger::stop()`, preserved full `log_entry` metadata in `dispatch_to_writers()`, gated filter/sampler/router/analyzer locks and metrics timing behind relaxed atomic flags, and replaced per-log writer vector copies with CoW `std::shared_ptr<const writer_snapshot>` snapshots.
- **#699 (Queueing and Batching)**: Moved entry copies/construction outside `queue_mutex` with a relaxed `queue_full_` overflow fast path, notified worker condition variables outside lock release only on empty-to-non-empty transitions, replaced `log_collector`'s `std::queue` / `std::condition_variable_any` with a 64-entry recycled chunk FIFO and plain `std::condition_variable`, cached resolved collector writers by generation while busy, reused batch/writer vectors across worker iterations, batch-drained up to 256 entries per wake in `async_writer`, gated flush wait notifications on active flush waiters, fixed `buffered_writer` `total_flushes` accounting, and short-circuited time checks when full.
- **#700 (Formatting, Strings, and File I/O)**: Eliminated eager 128-byte zero-initialization in `small_string` SSO construction, added per-second thread-local timestamp caching with direct digit formatting in `time_utils`, replaced `std::ostringstream` in `timestamp_formatter`, `json_formatter`, and `string_utils::escape_json` with reserved strings and `std::to_chars` (guarded for Apple libc++ floating-point `to_chars`), formatted entries outside file writer mutexes, and attached a 64 KiB stream buffer in `file_writer`.
