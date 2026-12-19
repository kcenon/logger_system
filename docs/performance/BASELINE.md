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
| `BM_DirectFileWriter` | 1090.04 | 92.07 | 1088.09 | 90.89 | 919,044 | 11,001,980 | 11.97x |
| `BM_BufferedDecorator` | 1178.92 | 207.11 | 1175.99 | 205.82 | 850,347 | 4,858,577 | 5.71x |
| `BM_DirectConsoleWriter` | 1156.56 | 208.33 | 1156.50 | 208.21 | 864,677 | 4,802,789 | 5.55x |
| `BM_AsyncDecorator` | 107.51 | 121.56 | 102.99 | 41.53 | 9,710,105 | 24,079,360 | 2.48x |
| `BM_ManualNesting_Async` | 114.35 | 121.22 | 106.43 | 41.57 | 9,395,530 | 24,055,881 | 2.56x |
| `BM_ConsoleAsyncDecorator` | 110.03 | 132.76 | 102.09 | 57.93 | 9,795,729 | 17,262,373 | 1.76x |
| `BM_BufferedAsyncDecorator` | 74.43 | 129.05 | 72.01 | 57.61 | 13,887,204 | 17,359,543 | 1.25x |
| `BM_ManualNesting_BufferedAsync` | 73.73 | 130.38 | 71.36 | 57.20 | 14,014,288 | 17,482,606 | 1.25x |
| `BM_Throughput_SmallMessages` | 73.67 | 132.05 | 71.09 | 58.76 | 14,065,956 | 17,019,558 | 1.21x |
| `BM_Throughput_LargeMessages` | 72.35 | 177.30 | 69.57 | 150.63 | 14,373,401 | 6,638,667 | 0.46x |
| `BM_ObjectPool_SingleThread` | 18.35 | 18.08 | 18.35 | 18.08 | 54,494,567 | 55,301,101 | 1.01x |
| `BM_ThreadLocalObjectPool_SingleThread` | 6.59 | 6.52 | 6.59 | 6.52 | 151,798,372 | 153,452,969 | 1.01x |
| `BM_ThreadLocalObjectPool_MultiThread/threads:4` | 152.76 | 96.49 | 152.75 | 96.36 | 26,185,539 | 41,455,770 | 1.59x |
| `BM_ThreadLocalObjectPool_CacheEfficiency/32/threads:4` | 13.56 | 7.03 | 13.56 | 7.02 | 295,051,502 | 568,911,854 | 1.93x |

Note on `BM_Throughput_LargeMessages`: the benchmark floods a bounded 10,000-entry async queue with 1 KB payloads faster than the sink drains it. Because `queued_writer_base::try_enqueue` copies the entry before acquiring `queue_mutex_` (#699), overflowing 1 KB entries incur a string copy before being rejected when `queue_.size() >= max_queue_size_`; non-overflow async workloads (`BM_AsyncWriter_Noop`, `BM_AsyncDecorator`) benefit directly from reduced lock hold time and batched worker draining.

### Targeted Subsystem Microbenchmarks (#698, #699, #700)

Out-of-tree microbenchmarks compiled against base (`f9b8d4bc`) and improved headers/libraries (3 repetitions, median):

| Microbenchmark | Base Real (ns) | Head Real (ns) | Base CPU (ns) | Head CPU (ns) | Base Throughput (items/s) | Head Throughput (items/s) | Real Speedup |
|----------------|----------------|----------------|---------------|---------------|---------------------------|---------------------------|--------------|
| `BM_Logger_Sync_String` | 176.79 | 46.79 | 176.77 | 46.79 | 5,656,923 | 21,373,342 | 3.78x |
| `BM_Logger_Sync_StringView` | 272.32 | 77.35 | 272.25 | 77.29 | 3,673,135 | 12,937,660 | 3.52x |
| `BM_Logger_Async_String` | 200.72 | 83.75 | 191.83 | 54.51 | 5,212,892 | 18,343,619 | 2.40x |
| `BM_LogCollector_Enqueue` | 160.90 | 84.97 | 93.65 | 53.22 | 10,678,216 | 18,789,198 | 1.89x |
| `BM_AsyncWriter_Noop` | 240.50 | 64.25 | 193.78 | 38.34 | 5,160,559 | 26,079,353 | 3.74x |
| `BM_BufferedWriter_Noop` | 59.00 | 46.24 | 58.89 | 46.24 | 16,979,799 | 21,626,610 | 1.28x |
| `BM_TimestampFormatter` | 1216.52 | 78.10 | 1216.30 | 78.10 | 822,165 | 12,803,901 | 15.58x |
| `BM_JsonFormatter` | 4664.56 | 507.18 | 4502.32 | 507.16 | 222,108 | 1,971,748 | 9.20x |
| `BM_EscapeJson_Plain` | 991.70 | 60.76 | 991.03 | 60.75 | 1,009,048 | 16,460,234 | 16.32x |
| `BM_SmallString_ConstructMove` | 9.23 | 1.61 | 9.23 | 1.61 | 108,370,063 | 620,913,263 | 5.73x |

### Optimization Summary
- **#698 (Logger Hot Path)**: Routed `logger::log(log_level, const std::string&)` through async collection when `async_mode_` is enabled (while preserving `realtime_analyzer_` and `log_router`), preserved full `log_entry` metadata in `dispatch_to_writers()`, gated filter/sampler/router/analyzer locks and metrics timing behind relaxed atomic flags, and replaced per-log writer vector copies with CoW `std::shared_ptr<const writer_snapshot>` snapshots.
- **#699 (Queueing and Batching)**: Moved entry copies/construction outside `queue_mutex` in `log_collector` and `queued_writer_base`, notified worker condition variables outside lock release only on empty-to-non-empty transitions, reused batch/writer vectors across worker iterations, batch-drained up to 256 entries per wake in `async_writer`, gated flush wait notifications on active flush waiters, fixed `buffered_writer` `total_flushes` accounting, and short-circuited time checks when full.
- **#700 (Formatting, Strings, and File I/O)**: Eliminated eager 128-byte zero-initialization in `small_string` SSO construction, added per-second thread-local timestamp caching with direct digit formatting in `time_utils`, replaced `std::ostringstream` in `timestamp_formatter`, `json_formatter`, and `string_utils::escape_json` with reserved strings and `std::to_chars` (guarded for Apple libc++ floating-point `to_chars`), formatted entries outside file writer mutexes, and attached a 64 KiB stream buffer in `file_writer`.
