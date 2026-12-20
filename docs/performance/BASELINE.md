---
doc_id: "LOG-PERF-006"
doc_title: "Logger System - Performance Baseline Metrics"
doc_version: "1.2.0"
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

---

## Tier 2 Refresh: `thread_system` P0-P3 (`9e27eb5c` -> `1e025c97`) Impact Assessment

Following `thread_system` P0-P3 optimizations (`9e27eb5c` -> `1e025c97`), both the default standalone logging pipeline and the optional `thread_system_integration` dispatch pipeline were re-measured out-of-tree on Apple M1 (8 cores, ARM64, macOS 27.2.1 Build 26B131, Apple clang 21.0.0, C++20, `-O3 -DNDEBUG`, local `common_system` via `-DUNIFIED_USE_LOCAL=ON`).

### Architectural Conclusion

- **Default Standalone Pipeline (`LOGGER_USE_THREAD_SYSTEM=OFF`, plus `logger::log()` / `log_collector` / `async_writer`)**: **~0% change (unchanged)**. `logger::log()` routes async entries through `log_collector` (`std::jthread` + 64-entry chunked `bounded_log_ring`) and `async_writer` (`std::thread` + `queued_writer_base`), bypassing `thread_system::thread_pool` completely.
- **Integrated Task-Dispatch Pipeline (`LOGGER_USE_THREAD_SYSTEM=ON` via `thread_system_integration::submit_task()`)**: **+16.78% (`1.168x`) at 1 worker, +108.48% (`2.085x`) at 4 workers, and +250.04% (`3.500x`) at 8 workers** for per-log task dispatch (`single_log_per_task`), and **+1.57% to +10.29%** when dispatch overhead is amortized over 16-entry batches (`batch16_logs_per_task`). Both `thread_system` P0-P3 (`9e27eb5c` -> `1e025c97`) and switching `submit_task()` in `src/integration/thread_system_integration.cpp` from `std::make_unique<callback_job>` to `kcenon::thread::make_callable_job()` contribute directly.

### (A) Default Standalone Pipeline Re-measurement (`decorator_benchmark` and `logger_benchmarks`)

Median across 3 repetitions (`--benchmark_repetitions=3 --benchmark_report_aggregates_only=true`), comparing `LOGGER_USE_THREAD_SYSTEM=OFF` vs `LOGGER_USE_THREAD_SYSTEM=ON` linked against `thread_system` `9e27eb5c` and `1e025c97`:

| Benchmark | `OFF` CPU (ns) | `OFF` (items/s) | `9e27eb5c` CPU (ns) | `9e27eb5c` (items/s) | `1e025c97` CPU (ns) | `1e025c97` (items/s) |
|-----------|---------------:|----------------:|--------------------:|---------------------:|--------------------:|---------------------:|
| `BM_DirectFileWriter` | 88.25 | 11,331,994 | 90.26 | 11,078,673 | 89.20 | 11,210,357 |
| `BM_BufferedDecorator` | 205.12 | 4,875,180 | 208.77 | 4,789,857 | 198.06 | 5,048,866 |
| `BM_DirectConsoleWriter` | 207.12 | 4,828,117 | 209.96 | 4,762,800 | 244.07 | 4,097,163 |
| `BM_AsyncDecorator` | 50.34 | 19,863,639 | 50.43 | 19,827,830 | 49.80 | 20,081,973 |
| `BM_ManualNesting_Async` | 44.37 | 22,537,107 | 49.24 | 20,307,233 | 45.33 | 22,061,065 |
| `BM_ConsoleAsyncDecorator` | 55.98 | 17,863,943 | 55.72 | 17,946,577 | 59.19 | 16,896,163 |
| `BM_BufferedAsyncDecorator` | 56.04 | 17,844,740 | 55.26 | 18,097,314 | 55.98 | 17,864,766 |
| `BM_ManualNesting_BufferedAsync` | 57.77 | 17,309,426 | 57.72 | 17,326,504 | 58.28 | 17,157,102 |
| `BM_Throughput_SmallMessages` | 57.14 | 17,501,037 | 55.77 | 17,929,224 | 61.52 | 16,253,801 |
| `BM_Throughput_LargeMessages` | 72.05 | 13,880,005 | 71.58 | 13,971,107 | 76.39 | 13,090,999 |
| `BM_ObjectPool_SingleThread` | 18.35 | 54,485,180 | 18.44 | 54,217,517 | 18.90 | 52,915,973 |
| `BM_ThreadLocalObjectPool_SingleThread` | 6.58 | 151,948,611 | 6.60 | 151,469,993 | 6.67 | 149,977,566 |
| `BM_ThreadLocalObjectPool_MultiThread/threads:4` | 92.96 | 43,013,884 | 122.16 | 32,708,989 | 94.51 | 42,210,606 |
| `BM_ThreadLocalObjectPool_CacheEfficiency/64/threads:4` | 13.14 | 304,343,975 | 16.28 | 245,152,560 | 13.92 | 278,024,376 |

### (B) `LOGGER_USE_THREAD_SYSTEM=ON` (`thread_system_integration`) 3-Way A/B Re-measurement

9-round interleaved A/B comparison exercising formatted log dispatch through `thread_system_integration::enable(pool)` + `thread_system_integration::submit_task(...)` into a `base_writer` subclass (`timestamp_formatter` -> atomic byte/entry sink), waiting for full batch completion on 1, 4, and 8 `thread_worker`s (`2` warmup runs + `9` measured interleaved rounds, median reported):

- **Point 1 (`Base`)**: `thread_system` `9e27eb5c` + `std::make_unique<callback_job>`
- **Point 2 (`Updated`)**: `thread_system` `1e025c97` + `std::make_unique<callback_job>`
- **Point 3 (`Updated + Inline`)**: `thread_system` `1e025c97` + `kcenon::thread::make_callable_job()`

#### Per-Log Task Dispatch (`single_log_per_task`: 50,000 tasks x 1 formatted entry/task)

| Workers | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | P2 vs P1 | P3 vs P2 | Total Speedup (P3 vs P1) |
|--------:|-----------------------------------:|-----------------------------------:|----------------------------------------:|---------:|---------:|-------------------------:|
| 1 | 4,317,494 (231.62 ns/log) | 4,741,527 (210.90 ns/log) | 5,042,059 (198.33 ns/log) | 1.098x | 1.063x | 1.168x (+16.78%) |
| 4 | 2,233,555 (447.72 ns/log) | 3,992,760 (250.45 ns/log) | 4,656,505 (214.75 ns/log) | 1.788x | 1.166x | 2.085x (+108.48%) |
| 8 | 1,118,089 (894.38 ns/log) | 3,481,248 (287.25 ns/log) | 3,913,779 (255.51 ns/log) | 3.114x | 1.124x | 3.500x (+250.04%) |

#### Batched Log Dispatch (`batch16_logs_per_task`: 10,000 tasks x 16 formatted entries/task = 160,000 logs/run)

| Workers | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | P2 vs P1 | P3 vs P2 | Total Speedup (P3 vs P1) |
|--------:|-----------------------------------:|-----------------------------------:|----------------------------------------:|---------:|---------:|-------------------------:|
| 1 | 14,182,564 (70.51 ns/log) | 14,218,009 (70.33 ns/log) | 14,405,654 (69.42 ns/log) | 1.002x | 1.013x | 1.016x (+1.57%) |
| 4 | 17,106,200 (58.46 ns/log) | 17,921,063 (55.80 ns/log) | 18,111,668 (55.21 ns/log) | 1.048x | 1.011x | 1.059x (+5.88%) |
| 8 | 9,626,690 (103.88 ns/log) | 10,672,863 (93.70 ns/log) | 10,617,413 (94.18 ns/log) | 1.109x | 0.995x | 1.103x (+10.29%) |

Note on `submit_task()` optimization: Replacing `std::make_unique<kcenon::thread::callback_job>(...)` with `kcenon::thread::make_callable_job(...)` eliminates the secondary `std::function<common::VoidResult()>` heap allocation inside `callback_job` when wrapping `[task = std::move(task)]`, storing the callable inline inside `inline_callable_job` in a single allocation while preserving the `bool submit_task(std::function<void()> task)` API.

---

## Historical Changes

| Date | Version | Change | Impact | Approved By |
|------|---------|--------|--------|-------------|
| 2025-10-09 | 1.0.0 | Phase 0 baseline established | 4.34M msg/s async baseline | Initial setup |
| 2026-12-20 | 1.1.0 | Tier 2 hot-path, queueing, and formatting optimizations (#698, #699, #700) | Up to 12.09x file writer, 15.01x timestamp formatter speedup | Benchmark validation |
| 2026-12-20 | 1.2.0 | `thread_system` P0-P3 (`9e27eb5c` -> `1e025c97`) refresh, `make_callable_job()` adoption in `thread_system_integration::submit_task()`, and `AsyncVsSyncComparison` stabilization | Standalone path ~0% (bypasses `thread_system`); `thread_system_integration::submit_task()` up to 3.500x (+250.04%) at 8 workers | Interleaved 3-way A/B |
