---
doc_id: "LOG-PERF-005"
doc_title: "Logger System - 성능 기준 메트릭"
doc_version: "1.2.0"
doc_date: "2026-12-20"
doc_status: "Released"
project: "logger_system"
category: "PERF"
---

# Logger System - 성능 기준 메트릭

> **SSOT**: This document is the single source of truth for **Logger System - 성능 기준 메트릭**.

**[English](BASELINE.md) | 한국어**

---

**버전**: 1.0.0 (기준선 리비전 `v1.2.0`)
**기준일**: 2026-12-20
**상태**: Tier 2 기준선 확정

---

## 시스템 정보

### Phase 0 초기 기준 환경 (2025-10-09)
- **CPU**: Apple M1 (ARM64), **RAM**: 8 GB, **스토리지**: SSD
- **OS**: macOS 26.1, **컴파일러**: Apple Clang 17.0.0, **빌드**: Release (`-O3`), **C++ 표준**: C++20

### Tier 2 최적화 및 P0-P3 재측정 환경 (2026-12-20)
- **CPU**: Apple M1 (8코어, ARM64)
- **RAM**: 8 GB
- **OS**: macOS 27.2.1 (Build 26B131)
- **컴파일러**: Apple clang 21.0.0 (`clang-2100.4.1.1`), C++20, Release (`-O3 -DNDEBUG`)
- **의존성**: `-DUNIFIED_USE_LOCAL=ON`으로 연결된 로컬 `common_system` (`31978e9`) 및 `thread_system` (`9e27eb5c` vs `1e025c97`)

---

## Tier 2 최적화 결과 (#698, #699, #700)

개선 전(`origin/main` @ `f9b8d4bc`)과 개선 후 빌드를 동일한 Release 구성으로 out-of-tree 비교 측정한 결과입니다 (`--benchmark_repetitions=3 --benchmark_report_aggregates_only=true`).

### 공식 벤치마크 스위트 (`decorator_benchmark` 및 `logger_benchmarks`)

3회 반복 측정의 중앙값(`ns/op`는 지연 시간, `items/s`는 Google Benchmark 산출 처리량):

| 벤치마크 | Base Real (ns) | Head Real (ns) | Base CPU (ns) | Head CPU (ns) | Base 처리량 (items/s) | Head 처리량 (items/s) | CPU 속도 향상 |
|-----------|----------------|----------------|---------------|---------------|----------------------|----------------------|--------------|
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

`BM_Throughput_LargeMessages` 참고: `queued_writer_base::try_enqueue`는 `queue_mutex_` 밖에서 1024바이트 페이로드를 복사하기 전에 relaxed `queue_full_` 빠른 경로 검사를 수행합니다(#699). 따라서 10,000개 제한 큐의 오버플로 검사는 기준치(`69.57 ns` -> `71.46 ns` CPU) 수준을 유지하면서 가득 차지 않은 큐에서는 락 없는 복사를 수행합니다.

### 서브시스템 타깃 마이크로벤치마크 (#698, #699, #700)

개선 전(`f9b8d4bc`) 대비 개선 후 헤더/라이브러리에 대해 out-of-tree 측정한 3회 반복 중앙값:

| 마이크로벤치마크 | Base Real (ns) | Head Real (ns) | Base CPU (ns) | Head CPU (ns) | Base 처리량 (items/s) | Head 처리량 (items/s) | Real 속도 향상 |
|------------------|----------------|----------------|---------------|---------------|----------------------|----------------------|---------------|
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

### 최적화 요약
- **#698 (Logger 핫 패스)**: `async_mode_` 활성화 시 `logger::log(log_level, const std::string&)`를 비동기 수집 경로로 라우팅(`realtime_analyzer_` 및 `log_router` 유지), 수집기 라이터 중복 등록 방지 및 `logger::stop()` 시 정리, `dispatch_to_writers()`의 전체 `log_entry` 메타데이터 보존, relaxed 원자적 플래그로 필터/샘플러/라우터/분석기 락 및 메트릭 타이밍 가드, 로그당 라이터 벡터 복사 대신 CoW `std::shared_ptr<const writer_snapshot>` 스냅샷 도입.
- **#699 (큐잉 및 배칭)**: relaxed `queue_full_` 빠른 경로로 `queue_mutex` 밖에서 엔트리 복사/생성 수행, 빈 큐에서 비어 있지 않은 상태로 전이할 때만 락 해제 후 조건 변수 알림, `log_collector`의 `std::queue` / `std::condition_variable_any`를 64개 재활용 청크 FIFO(`bounded_log_ring`)와 `std::condition_variable`로 교체, 워커 반복 간 벡터 재사용, `async_writer` 깨우기당 최대 256개 배치 드레인, 플러시 대기자 존재 시에만 알림, `buffered_writer`의 `total_flushes` 집계 수정.
- **#700 (포매팅, 문자열, 파일 I/O)**: `small_string` SSO 생성자의 선제적 128바이트 0-초기화 제거, `time_utils`에 초당 스레드 로컬 타임스탬프 캐싱 및 직접 숫자 포매팅 적용, `timestamp_formatter`/`json_formatter`/`string_utils::escape_json`에서 `std::ostringstream`을 사전 예약 문자열과 `std::to_chars`로 교체, 파일 라이터 뮤텍스 외부에서 포매팅 수행, `file_writer`에 64 KiB 스트림 버퍼 연결.

---

## Tier 2 재측정: `thread_system` P0-P3 (`9e27eb5c` -> `1e025c97`) 영향 평가

`thread_system` P0-P3 최적화(`9e27eb5c` -> `1e025c97`) 이후, 기본 독립 실행 로깅 파이프라인과 선택적 `thread_system_integration` 디스패치 파이프라인을 Apple M1 (8코어, ARM64, macOS 27.2.1 Build 26B131, Apple clang 21.0.0, C++20, `-O3 -DNDEBUG`, `-DUNIFIED_USE_LOCAL=ON`) 환경에서 재측정했습니다.

### 아키텍처 결론

- **기본 독립 실행 파이프라인 (`LOGGER_USE_THREAD_SYSTEM=OFF`, `logger::log()` / `log_collector` / `async_writer`)**: **~0% 변화(영향 없음)**. `logger::log()`는 `log_collector`(`std::jthread` + 64-entry 청크 `bounded_log_ring`)와 `async_writer`(`std::thread` + `queued_writer_base`)를 통해 비동기 엔트리를 처리하며 `thread_system::thread_pool`을 완전히 우회합니다.
- **통합 태스크 디스패치 파이프라인 (`LOGGER_USE_THREAD_SYSTEM=ON`, `thread_system_integration::submit_task()`)**: 로그당 태스크 디스패치(`single_log_per_task`)에서 1워커 **+16.78% (`1.168x`)**, 4워커 **+108.48% (`2.085x`)**, 8워커 **+250.04% (`3.500x`)** 향상되었으며, 16개 배치 단위 디스패치(`batch16_logs_per_task`)에서도 **+1.57% ~ +10.29%** 향상되었습니다. `thread_system` P0-P3 개선과 `src/integration/thread_system_integration.cpp`의 `submit_task()`를 `std::make_unique<callback_job>`에서 `kcenon::thread::make_callable_job()`으로 전환한 효과가 함께 반영되었습니다.

### (A) 기본 독립 실행 파이프라인 재측정 (`decorator_benchmark` 및 `logger_benchmarks`)

3회 반복 중앙값(`--benchmark_repetitions=3 --benchmark_report_aggregates_only=true`), `LOGGER_USE_THREAD_SYSTEM=OFF` 대비 `thread_system` `9e27eb5c` 및 `1e025c97` 링크 결과 비교:

| 벤치마크 | `OFF` CPU (ns) | `OFF` (items/s) | `9e27eb5c` CPU (ns) | `9e27eb5c` (items/s) | `1e025c97` CPU (ns) | `1e025c97` (items/s) |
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

### (B) `LOGGER_USE_THREAD_SYSTEM=ON` (`thread_system_integration`) 3-Way A/B 재측정

1, 4, 8개 `thread_worker`에서 `thread_system_integration::enable(pool)` + `thread_system_integration::submit_task(...)`를 통해 포매팅된 로그 디스패치(`timestamp_formatter` -> 원자적 바이트/엔트리 싱크)를 9라운드 교차 A/B 비교한 중앙값(워밍업 2회 + 측정 9라운드):

- **Point 1 (`Base`)**: `thread_system` `9e27eb5c` + `std::make_unique<callback_job>`
- **Point 2 (`Updated`)**: `thread_system` `1e025c97` + `std::make_unique<callback_job>`
- **Point 3 (`Updated + Inline`)**: `thread_system` `1e025c97` + `kcenon::thread::make_callable_job()`

#### 로그당 태스크 디스패치 (`single_log_per_task`: 50,000 태스크 x 1 포매팅 엔트리/태스크)

| 워커 수 | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | P2 vs P1 | P3 vs P2 | 총 속도 향상 (P3 vs P1) |
|--------:|-----------------------------------:|-----------------------------------:|----------------------------------------:|---------:|---------:|------------------------:|
| 1 | 4,317,494 (231.62 ns/log) | 4,741,527 (210.90 ns/log) | 5,042,059 (198.33 ns/log) | 1.098x | 1.063x | 1.168x (+16.78%) |
| 4 | 2,233,555 (447.72 ns/log) | 3,992,760 (250.45 ns/log) | 4,656,505 (214.75 ns/log) | 1.788x | 1.166x | 2.085x (+108.48%) |
| 8 | 1,118,089 (894.38 ns/log) | 3,481,248 (287.25 ns/log) | 3,913,779 (255.51 ns/log) | 3.114x | 1.124x | 3.500x (+250.04%) |

#### 배치 로그 디스패치 (`batch16_logs_per_task`: 10,000 태스크 x 16 포매팅 엔트리/태스크 = 실행당 160,000 로그)

| 워커 수 | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | P2 vs P1 | P3 vs P2 | 총 속도 향상 (P3 vs P1) |
|--------:|-----------------------------------:|-----------------------------------:|----------------------------------------:|---------:|---------:|------------------------:|
| 1 | 14,182,564 (70.51 ns/log) | 14,218,009 (70.33 ns/log) | 14,405,654 (69.42 ns/log) | 1.002x | 1.013x | 1.016x (+1.57%) |
| 4 | 17,106,200 (58.46 ns/log) | 17,921,063 (55.80 ns/log) | 18,111,668 (55.21 ns/log) | 1.048x | 1.011x | 1.059x (+5.88%) |
| 8 | 9,626,690 (103.88 ns/log) | 10,672,863 (93.70 ns/log) | 10,617,413 (94.18 ns/log) | 1.109x | 0.995x | 1.103x (+10.29%) |

`submit_task()` 최적화 참고: `std::make_unique<kcenon::thread::callback_job>(...)`를 `kcenon::thread::make_callable_job(...)`로 대체하면 `[task = std::move(task)]` 래핑 시 `callback_job` 내부의 2차 `std::function<common::VoidResult()>` 힙 할당을 제거하여 단일 할당으로 `inline_callable_job` 내부에 호출 가능 객체를 인라인 저장하며, 기존 `bool submit_task(std::function<void()> task)` 공개 API는 그대로 유지됩니다.

---

## Phase 0 초기 기준선 (참고, 2025-10-09)

- **비동기 파일 로깅**: 4,340,000 msg/s (`P50 < 0.3 μs`, `P95 < 0.8 μs`, `P99 < 1.5 μs`)
- **동기 파일 로깅**: 850,000 msg/s (`P50 1.2 μs`)
- **동기 콘솔 로깅**: 120,000 msg/s (`P50 8 μs`)

---

## 변경 이력

| 날짜 | 버전 | 변경 내용 | 영향 | 승인 |
|------|------|-----------|------|------|
| 2025-10-09 | 1.0.0 | Phase 0 기준선 수립 | 비동기 4.34M msg/s 기준선 | 초기 설정 |
| 2026-12-20 | 1.1.0 | Tier 2 핫 패스, 큐잉, 포매팅 최적화 (#698, #699, #700) | 파일 라이터 최대 12.09x, 타임스탬프 포매터 15.01x 향상 | 벤치마크 검증 |
| 2026-12-20 | 1.2.0 | `thread_system` P0-P3 (`9e27eb5c` -> `1e025c97`) 재측정, `make_callable_job()` 적용 및 `AsyncVsSyncComparison` 안정화 | 독립 실행 ~0%(영향 없음); `submit_task()` 8워커 최대 3.500x (+250.04%) 향상 | 교차 3-way A/B |
