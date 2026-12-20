---
doc_id: "LOG-PERF-003"
doc_title: "Logger System 성능 가이드"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "PERF"
---

> **Language:** [English](PERFORMANCE.md) | **한국어**

# Logger System 성능 가이드

> **SSOT**: This document is the single source of truth for **Logger System 성능 가이드**.

## 개요

`logger_system`은 멀티스레드 애플리케이션에서의 고성능 로깅을 위해 설계되었습니다. 이 가이드는 동기/비동기 모드 특성, 튜닝 전략 및 프로파일링 기법을 설명합니다. 최신 실측 기준선은 [BENCHMARKS.kr.md](../BENCHMARKS.kr.md) 및 [BASELINE.kr.md](../performance/BASELINE.kr.md)를 참조하세요.

## 성능 특성

### 동기 모드 (Synchronous Mode)

| 연산 | 일반적 지연 시간 | 특성 |
|------|----------------|------|
| 콘솔 출력 | I/O 및 터미널 속도에 종속 | 호출 스레드 직접 차단 |
| 파일 출력 | ~88–90 ns (`BM_DirectFileWriter`, 64 KiB 버퍼) | OS 페이지 캐시 활용, 즉시 쓰기 |
| 메모리/Noop 출력 | ~47 ns (`BM_Logger_Sync_String`) | I/O 비용 없음 |

**특징**:
- 호출 스레드에서 직접 포매팅 및 쓰기 수행
- 추가 백그라운드 스레드 및 큐 메모리 오버헤드 없음

### 비동기 모드 (Asynchronous Mode)

| 연산 | 최신 Tier 2 중앙값 (`2026-12-20`) | 비고 |
|------|----------------------------------|------|
| `BM_AsyncDecorator` | `49.80-51.39 ns` CPU (`19.46M-20.08M items/s`) | `writer_builder().file().async()` |
| `BM_Throughput_SmallMessages` | `57.14 ns` CPU (`17.50M items/s`) | 기본 독립 실행 비동기 경로 |
| `BM_LogCollector_Enqueue` | `61.04 ns` CPU (`16.38M items/s`) | 64-entry 청크 `bounded_log_ring` |

**특징**:
- 생산자 스레드는 I/O 지연 시간으로부터 분리됨
- `log_collector`는 64-entry 재활용 청크 FIFO(`bounded_log_ring`)와 `std::condition_variable` 사용
- `async_writer`는 깨우기당 최대 256개 엔트리를 배치 드레인

## 최적화 전략

### 1. 올바른 동작 모드 선택

- **동기 모드 권장**: 로깅 빈도가 매우 낮거나(< 100 logs/sec), 메모리 제약이 극심하거나, 호출 시점의 즉시 디스크 반영이 필수인 경우(`critical_writer`).
- **비동기 모드 권장**: 고빈도 로깅, 다중 생산자 스레드 경합 환경, 지연 시간 변동에 민감한 경로.

### 2. 버퍼 및 배치 크기 튜닝

```cpp
// 버스트 트래픽 대비 큐 및 배치 크기 조정
auto built = logger_builder()
    .with_async(true)
    .with_buffer_size(16384)
    .with_batch_size(256)
    .with_max_queue_size(20000)
    .with_flush_interval(std::chrono::milliseconds(100))
    .build();
```

**가이드라인**:
- 기본값(`buffer_size=8192`, `batch_size=100`, `max_queue_size=10000`)으로 시작
- `logger_metrics`의 드롭률과 큐 사용률을 모니터링하며 버스트 용량 조정

### 3. 조기 레벨 필터링

```cpp
log->set_level(log_level::info);

if (log->is_enabled(log_level::debug)) {
    std::string expensive = build_debug_string();
    log->log(log_level::debug, expensive);
}
```

### 4. 메시지 생성 및 포매터 최적화

- **문자열 결합 회피**: 핫 패스에서 `"a" + b + "c"` 대신 `std::format(...)` 또는 `log_structured()`를 사용하세요.
- **포매터 최적화**: `time_utils`의 초당 스레드 로컬 타임스탬프 캐싱 및 `timestamp_formatter` / `json_formatter`의 `std::to_chars` 기반 직렬화가 `12.40M items/s` (`timestamp_formatter`) 수준의 포매팅 성능을 제공합니다.

### 5. 라이터 최적화

- **콘솔 라이터**: 고빈도 출력 시 색상을 비활성화(`set_use_color(false)`)하세요.
- **버퍼링 + 비동기 조합**: `writer_builder().file("app.log").buffered(256).async(20000).build()`로 시스템 콜 횟수를 줄이세요.

## 성능 안티패턴

1. **핫 패스에서의 동기 I/O**: 수백만 회 반복 루프에서 동기 파일 쓰기 호출 지양
2. **과도한 임시 문자열 생성**: 여러 번의 `+` 연산 대신 단일 `std::format` 또는 `std::string_view` 전달
3. **밀집 루프 내 무분별한 Trace 로깅**: 루프 내부 로그는 샘플링(`log_sampler`) 또는 주기적 요약 사용

## 전송 및 저장소 고려사항

- 원격 로깅(`network_writer`, `otlp_writer`)에서는 네트워크 지연 시간과 패킷 손실이 병목이므로 배칭(`max_batch_size`)을 활용하세요.
- 전송 구간은 TLS/mTLS를 사용하고, 저장 시에는 로테이션 정책과 필요 시 AES-256-GCM 암호화(`encrypted_writer`)를 적용하세요.

## 프로파일링 및 모니터링

### 내장 메트릭 활용

```cpp
log->enable_metrics_collection(true);
auto stats = log->get_current_metrics();
```

### 외부 프로파일링 도구

- **Linux**: `perf record -g ./your_app && perf report`, 시스템 콜 분석용 `strace -c`, 힙 프로파일링용 `valgrind --tool=massif`
- **macOS**: Instruments (Time Profiler / Allocations)

## 핵심 모범 사례 요약

1. 기본적으로 **비동기 모드**를 사용하세요.
2. **최소 로그 레벨**과 `is_enabled()` 가드로 불필요한 작업을 차단하세요.
3. 워크로드 버스트에 맞게 **큐/배치 크기**를 설정하세요.
4. `std::string_view`, `std::format`, `log_structured()`로 **임시 할당을 최소화**하세요.
5. `writer_builder`로 **버퍼링/배치 데코레이터**를 조합하세요.
6. 반드시 `-O3 -DNDEBUG` Release 빌드에서 **실제 워크로드를 프로파일링**하세요.

---

*Last Updated: 2026-12-21*
