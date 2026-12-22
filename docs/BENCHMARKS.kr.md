---
doc_id: "LOG-PERF-001"
doc_title: "Logger System 성능 벤치마크"
doc_version: "1.0.0"
doc_date: "2026-12-20"
doc_status: "Released"
project: "logger_system"
category: "PERF"
---

# Logger System 성능 벤치마크

> **SSOT**: This document is the single source of truth for **Logger System 성능 벤치마크**.

**언어:** [English](BENCHMARKS.md) | **한국어**

**최종 업데이트**: 2026-12-20
**버전**: 1.0.0 (Tier 2 기준선 `v1.2.0`)

이 문서는 `logger_system`의 재현 가능한 벤치마크 스위트, 측정 방법론 및 검증된 Tier 2 성능 기준선 결과를 요약합니다. 전체 원시 비교 표는 [docs/performance/BASELINE.kr.md](performance/BASELINE.kr.md)에서 확인할 수 있습니다.

---

## 목차

- [요약](#요약)
- [테스트 환경](#테스트-환경)
- [공식 벤치마크 스위트](#공식-벤치마크-스위트)
- [서브시스템 마이크로벤치마크](#서브시스템-마이크로벤치마크)
- [Thread System 통합 벤치마크](#thread-system-통합-벤치마크)
- [벤치마크 방법론](#벤치마크-방법론)
- [성능 회귀 기준](#성능-회귀-기준)
- [관련 문서](#관련-문서)

---

## 요약

Tier 2 핫 패스, 큐잉 및 포매팅 최적화(`#698`, `#699`, `#700`)와 `thread_system` P0-P3 리프레시(`#703`) 이후 Apple M1 Release 환경(`2026-12-20`)에서 측정한 중앙값 결과입니다:

- **비동기 데코레이터 처리량 (`BM_AsyncDecorator`)**: `49.80-51.39 ns` CPU (`19.46M-20.08M items/s`, 최적화 전 `102.99 ns` 대비 `2.00x` 향상)
- **단문 비동기 처리량 (`BM_Throughput_SmallMessages`)**: `57.14 ns` CPU (독립 실행 `OFF` 기준 `17.50M items/s`, `thread_system` 링크 시 최대 `17.93M items/s`)
- **직접 파일 라이터 (`BM_DirectFileWriter`)**: `88.25-90.02 ns` CPU (`11.11M-11.33M items/s`, 최적화 전 `1088.09 ns` 대비 `12.09x` 향상)
- **포매터 속도 향상**: `BM_TimestampFormatter` `80.62 ns` (`12.40M items/s`, `15.01x` 실제 속도 향상), `BM_JsonFormatter` `505.59 ns` (`1.98M items/s`, `9.22x` 실제 속도 향상)
- **선택적 `thread_system` 디스패치 (`batch16_logs_per_task`, 4워커)**: `thread_system_integration::submit_task()`와 `kcenon::thread::make_callable_job()` 조합으로 `18.11M logs/s` (`55.21 ns/log`) 달성

---

## 테스트 환경

### 하드웨어 및 소프트웨어 구성 (`2026-12-20`)

- **CPU**: Apple M1 (8코어, ARM64)
- **RAM**: 8 GB
- **OS**: macOS 27.2.1 (Build 26B131)
- **컴파일러**: Apple clang 21.0.0 (`clang-2100.4.1.1`), C++20, Release (`-O3 -DNDEBUG`)
- **의존성**: `-DUNIFIED_USE_LOCAL=ON`으로 연결된 로컬 `common_system` (`31978e9`) 및 `thread_system` (`9e27eb5c` vs `1e025c97`)
- **Google Benchmark 실행 옵션**: `--benchmark_repetitions=3 --benchmark_report_aggregates_only=true` (중앙값 기록)

### 빌드 구성

```bash
cmake -S . -B build-bench \
  -DCMAKE_BUILD_TYPE=Release \
  -DBUILD_BENCHMARKS=ON \
  -DUNIFIED_USE_LOCAL=ON
cmake --build build-bench --parallel
```

---

## 공식 벤치마크 스위트

`decorator_benchmark` 및 `logger_benchmarks`에서 최적화 전(`origin/main` @ `f9b8d4bc`)과 Tier 2 최적화 독립 실행(`OFF`) 및 `thread_system` (`1e025c97`) 빌드를 비교한 결과입니다:

| 벤치마크 | 최적화 전 CPU (ns) | Tier 2 `OFF` CPU (ns) | Tier 2 `OFF` (items/s) | Tier 2 `1e025c97` CPU (ns) | Tier 2 `1e025c97` (items/s) |
|-----------|-------------------:|----------------------:|-----------------------:|---------------------------:|----------------------------:|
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

### 핵심 아키텍처 결론

- **기본 독립 실행 비동기 경로 (`LOGGER_USE_THREAD_SYSTEM=OFF`)**: `logger::log()`는 `log_collector`(`std::jthread` + 64-entry 청크 `bounded_log_ring`)와 `async_writer`(`std::thread` + `queued_writer_base`)를 통해 동작하며 `thread_system::thread_pool`을 거치지 않습니다.
- **제한 큐 복사 안전성 (`BM_Throughput_LargeMessages`)**: `queued_writer_base::try_enqueue()`는 `queue_mutex_` 밖에서 1024바이트 페이로드를 복사하기 전에 relaxed `queue_full_` 빠른 경로 검사를 수행하여 기준치(`69.57 ns` vs `71.46-72.05 ns`)를 유지합니다.
- **데코레이터 동등성**: `writer_builder` 조합(`BM_AsyncDecorator`, `BM_BufferedAsyncDecorator`)은 수동 데코레이터 중첩과 동등하거나 더 높은 처리량을 보입니다.

---

## 서브시스템 마이크로벤치마크

기저(`f9b8d4bc`) 대비 Tier 2 최적화 헤더/라이브러리 out-of-tree 측정 중앙값(3회 반복):

| 마이크로벤치마크 | Base CPU (ns) | Head CPU (ns) | Head 처리량 (items/s) | Real 속도 향상 |
|------------------|--------------:|--------------:|----------------------:|---------------:|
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

## Thread System 통합 벤치마크

`LOGGER_USE_THREAD_SYSTEM=ON` (`KCENON_WITH_THREAD_SYSTEM=ON`) 빌드에서 `thread_system_integration::submit_task()`는 공유 `kcenon::thread::thread_pool`에 작업을 제출합니다. `thread_system` `1e025c97` 및 `kcenon::thread::make_callable_job()` 적용 후 9라운드 교차 A/B 중앙값입니다:

### 로그당 태스크 디스패치 (`single_log_per_task`: 50,000 태스크 x 1 포매팅 엔트리/태스크)

| 워커 수 | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | 지연 시간 (ns/log) | 총 속도 향상 |
|--------:|-----------------------------------:|----------------------------------------:|-------------------:|-------------:|
| 1 | 4,317,494 | 5,042,059 | 198.33 | 1.168x (+16.78%) |
| 4 | 2,233,555 | 4,656,505 | 214.75 | 2.085x (+108.48%) |
| 8 | 1,118,089 | 3,913,779 | 255.51 | 3.500x (+250.04%) |

### 배치 로그 디스패치 (`batch16_logs_per_task`: 10,000 태스크 x 16 포매팅 엔트리/태스크)

| 워커 수 | `9e27eb5c + callback_job` (logs/s) | `1e025c97 + make_callable_job` (logs/s) | 지연 시간 (ns/log) | 총 속도 향상 |
|--------:|-----------------------------------:|----------------------------------------:|-------------------:|-------------:|
| 1 | 14,182,564 | 14,405,654 | 69.42 | 1.016x (+1.57%) |
| 4 | 17,106,200 | 18,111,668 | 55.21 | 1.059x (+5.88%) |
| 8 | 9,626,690 | 10,617,413 | 94.18 | 1.103x (+10.29%) |

---

## 벤치마크 방법론

### 주요 타깃

- `decorator_benchmark`: 직접 라이터(`BM_DirectFileWriter`, `BM_DirectConsoleWriter`), 버퍼/비동기 데코레이터 체인(`BM_BufferedDecorator`, `BM_AsyncDecorator`, `BM_BufferedAsyncDecorator`), 수동 중첩 대비 `writer_builder` 성능 비교.
- `logger_benchmarks`: 단문/장문 비동기 처리량(`BM_Throughput_SmallMessages`, `BM_Throughput_LargeMessages`) 및 객체 풀 할당 기준선(`BM_ObjectPool_*`, `BM_ThreadLocalObjectPool_*`).
- `logger_performance_test` (`integration_tests/performance/`): 비동기/동기 배치 비교(`AsyncVsSyncComparison`, 65,536-entry 링 버퍼 워밍업 후 20,000건 측정).

### 로컬 재현 명령

```bash
# 벤치마크가 활성화된 Release 빌드 구성
cmake --preset release -DBUILD_BENCHMARKS=ON -DUNIFIED_USE_LOCAL=ON
cmake --build --preset release --parallel

# 중앙값 집계 옵션으로 Google Benchmark 실행
./build/release/bin/decorator_benchmark \
  --benchmark_repetitions=3 \
  --benchmark_report_aggregates_only=true

./build/release/bin/logger_benchmarks \
  --benchmark_repetitions=3 \
  --benchmark_report_aggregates_only=true
```

### 벤치마크 주의사항

1. **플랫폼 차이**: 수치는 Apple M1 Release 빌드 기준이며 x86_64 Linux/Windows 서버의 코어 수, 캐시 크기 및 파일시스템 플러시 지연 시간에 따라 달라질 수 있습니다.
2. **I/O 포화**: 파일 기반 벤치마크는 OS 페이지 캐시와 NVMe 특성에 영향을 받으며, noop/메모리 싱크는 큐잉 및 포매팅 비용을 분리 측정합니다.
3. **빌드 설정**: 반드시 새니타이저가 비활성화된 `Release` (`-O3 -DNDEBUG`) 빌드로 측정해야 합니다.

---

## 성능 회귀 기준

지속적 회귀 모니터링 기준:
- [docs/performance/BASELINE.kr.md](performance/BASELINE.kr.md) (`v1.2.0` 기준선 표)
- [Performance Regression Workflow](https://github.com/kcenon/logger_system/actions/workflows/performance-regression.yml)

**회귀 허용 임계값**:
- **처리량**: 기준선 대비 ±5%
- **지연 시간**: ±10%
- **메모리**: ±2%

---

## 관련 문서

- [성능 기준선](performance/BASELINE.kr.md) — Tier 2 및 교차 A/B 전체 기준 표
- [데코레이터 성능](performance/DECORATOR_PERFORMANCE.md) — 데코레이터 패턴 비용 분석
- [아키텍처 개요](ARCHITECTURE.kr.md) — 시스템 설계 및 비동기 파이프라인 내부 구조
- [성능 가이드](guides/PERFORMANCE.kr.md) — 애플리케이션 튜닝 권장사항
- [프로덕션 품질](PRODUCTION_QUALITY.kr.md) — CI, 새니타이저 및 품질 메트릭
