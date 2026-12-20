---
doc_id: "LOG-ARCH-001"
doc_title: "Logger System 아키텍처"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "ARCH"
---

> **Language:** [English](ARCHITECTURE.md) | **한국어**

# Logger System 아키텍처

> **SSOT**: This document is the single source of truth for **Logger System 아키텍처**.

**버전**: 1.0.0
**최종 업데이트**: 2026-12-21

`logger_system` 내부 아키텍처 및 14개 저장소 kcenon 에코시스템 통합 개요입니다.

## 목차

- [개요](#개요)
- [Logger 파이프라인 아키텍처](#logger-파이프라인-아키텍처)
- [Writer 아키텍처](#writer-아키텍처)
- [OTLP 및 관찰성 파이프라인](#otlp-및-관찰성-파이프라인)
- [샘플링 및 분석 파이프라인](#샘플링-및-분석-파이프라인)
- [에코시스템 개요](#에코시스템-개요)
- [프로젝트 역할 및 책임](#프로젝트-역할-및-책임)
- [의존성 흐름 및 인터페이스 계약](#의존성-흐름-및-인터페이스-계약)
- [통합 패턴](#통합-패턴)
- [성능 특성](#성능-특성)
- [아키텍처 진화: 모놀리식에서 모듈형 독립 실행으로](#아키텍처-진화-모놀리식에서-모듈형-독립-실행으로)
- [시작하기](#시작하기)
- [문서 구조](#문서-구조)

## 개요

> **상호 참조**:
> [API 레퍼런스](./API_REFERENCE.kr.md) — Logger, Writer, Builder API
> [벤치마크](./BENCHMARKS.kr.md) — Tier 2 처리량 및 지연 시간 측정 결과
> [성능 기준선](./performance/BASELINE.kr.md) — `v1.2.0` 기준선 표
> [구성 전략](./CONFIGURATION_STRATEGIES.md) — 로거 설정 패턴
> [의존성 아키텍처](./DEPENDENCY_ARCHITECTURE.md) — 빌드 타임 의존성 상세

> **에코시스템 참조**:
> [common_system API](https://github.com/kcenon/common_system/blob/main/docs/API_REFERENCE.md) — `ILogger` 인터페이스 및 `Result<T>` 오류 처리
> [thread_system Architecture](https://github.com/kcenon/thread_system/blob/main/docs/ARCHITECTURE.md) — 선택적 비동기 태스크 디스패치용 스레드 풀

---

## Logger 파이프라인 아키텍처

`logger_system`은 애플리케이션 스레드에서 포매팅된 출력 대상까지 로그 항목을 처리하는 다단계 비동기 파이프라인을 구현합니다.

### 파이프라인 흐름

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/async-logging-pipeline-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/async-logging-pipeline.svg">
  <img src="assets/diagrams/async-logging-pipeline.svg" alt="logger_system 비동기 로깅 파이프라인 아키텍처">
</picture>

### 백엔드 및 비동기 실행기 선택 전략

로거는 상호 보완적인 두 계층을 통해 통합을 구성합니다:

1. **통합 백엔드 (`include/kcenon/logger/backends/`)**:
   - `backends::integration_backend`: 외부 로그 레벨 정규화 및 수명 주기 훅을 추상화하는 인터페이스입니다.
   - `backends::standalone_backend`: 외부 스레딩 의존성이 없는 기본 패스스루(pass-through) 백엔드입니다.
   - `backends::monitoring_backend`: `ENABLE_MONITORING_INTEGRATION` 활성화 시 `IMonitor`를 통해 로그 카운터, 오류율, 큐 깊이를 발행하는 선택적 `monitoring_system` 연동 백엔드입니다.
2. **비동기 디스패치 백엔드 (`include/kcenon/logger/integration/`)**:
   - **독립 실행 (`async_backend_type::standalone`, 기본값)**: `log_collector`가 `std::jthread`(`jthread_compat.h`)로 64-entry 청크 기반 `bounded_log_ring`을 드레인하며, `KCENON_WITH_THREAD_SYSTEM=OFF`일 때 `standalone_executor`가 자체 실행을 담당합니다.
   - **스레드 풀 (`async_backend_type::thread_pool`, 선택적)**: `KCENON_WITH_THREAD_SYSTEM=ON` (`LOGGER_USE_THREAD_SYSTEM=ON`) 빌드 시 `integration::thread_system_integration`이 `LOGGER_HAS_THREAD_SYSTEM` 매크로 아래 활성화되어 `kcenon::thread::make_callable_job()`으로 `kcenon::thread::thread_pool`에 작업을 제출합니다.

### 핵심 아키텍처 결정

1. **PIMPL 패턴**: `kcenon::logger::logger`는 ABI 안정성과 컴파일 방화벽을 위해 PIMPL(`std::unique_ptr<impl>`)을 사용합니다.
2. **Move-Only `log_entry`**: `small_string<256>` SSO 버퍼를 사용하며 선제적 128바이트 0-초기화를 제거했습니다(`#700`).
3. **Zero-Overhead 선택적 단계**: `log_sampler`, `log_filter_interface`, `log_router`, `realtime_log_analyzer`, `logger_metrics_collector`는 비활성화 시 relaxed 원자적 플래그로 가드됩니다(`#698`).
4. **CoW 라이터 스냅샷**: `dispatch_to_writers()`는 로그 항목마다 라이터 벡터를 복사하지 않고 `std::shared_ptr<const writer_snapshot>`을 공유합니다(`#698`).
5. **데코레이터 패턴**: `decorator_writer_base`와 `queued_writer_base`를 통해 `log_writer_interface` 구현체를 조합합니다(`#356`, `#391`).

---

## Writer 아키텍처

라이터는 `writer_builder`로 조합 가능한 데코레이터 및 컴포지트 계층 구조를 따릅니다:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/writer-decorator-hierarchy-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/writer-decorator-hierarchy.svg">
  <img src="assets/diagrams/writer-decorator-hierarchy.svg" alt="라이터 및 데코레이터 조합 계층 구조">
</picture>

**라이터 카테고리 (`include/kcenon/logger/interfaces/writer_category.h`)**:
- `sync_writer_tag`: 동기 쓰기 (`console_writer`, `file_writer`, `rotating_file_writer`, `thread_safe_writer`).
- `async_writer_tag`: 내부 큐를 사용하는 비동기 쓰기 (`async_writer`, `batch_writer`, `network_writer`, `otlp_writer`).
- `decorator_writer_tag`: 다른 `log_writer_interface`를 감싸는 래퍼 (`decorator_writer_base` 하위 클래스, `critical_writer`, `hybrid_writer`).
- `composite_writer_tag`: 여러 라이터 또는 포매터+싱크 쌍을 결합 (`composite_writer`, `hybrid_writer`).

---

## OTLP 및 관찰성 파이프라인

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/otlp-observability-pipeline-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/otlp-observability-pipeline.svg">
  <img src="assets/diagrams/otlp-observability-pipeline.svg" alt="OTLP 관찰성 및 트레이스 컨텍스트 파이프라인">
</picture>

**트레이스 컨텍스트 흐름**:
- `unified_log_context::set_otel(const otlp::otel_context&)`가 OpenTelemetry `trace_id` / `span_id`를 `log_entry::otel_ctx`에 연결합니다.
- `otlp_writer`는 최대 `max_queue_size` (`10000`) 큐에서 `max_batch_size` (기본 `512`) 또는 `flush_interval` (`5000 ms`) 단위로 배치를 구성하여 OTLP/HTTP (`:4318`) 또는 OTLP/gRPC (`:4317`)로 내보내며 지수 백오프 재시도(`max_retries = 3`)를 수행합니다.
- `LOGGER_ENABLE_OTLP=ON` 및 `opentelemetry-cpp >= 1.14.0` 환경에서는 OpenTelemetry C++ SDK로 내보내고, 미사용 시 HTTP JSON 폴백 경로를 사용합니다.

---

## 샘플링 및 분석 파이프라인

```text
log_entry
    │
    ├──▶ log_sampler (큐 삽입 전 필터)
    │    ├── random (xorshift64 PRNG)
    │    ├── rate_limiting (토큰 버킷)
    │    ├── adaptive (처리량 기반 동적 조정)
    │    └── hash_based (FNV-1a 결정적 샘플링)
    │
    └──▶ realtime_log_analyzer (큐 추출 후 분석, LOGGER_WITH_ANALYSIS)
         ├── 오류 급증 탐지 (슬라이딩 윈도우)
         ├── 패턴 매칭 (컴파일된 정규식)
         ├── 비율 이상 탐지 (기준선 비교)
         └── 신규 오류 유형 추적 (메시지 정규화)
             │
             ▼
         anomaly_callback -> 알림 / monitoring_backend
```

**설계 원칙**:
- 샘플링은 큐 삽입 **전**에 수행하여 큐 압력을 사전에 줄입니다.
- `always_log_levels`는 샘플링을 우회하여 error/critical 로그가 누락되지 않도록 보장합니다.
- 실시간 분석은 소비자 스레드에서 큐 추출 **후**에 실행되어 생산자 스레드를 차단하지 않습니다.

---

## 에코시스템 개요

`logger_system`은 **14개 저장소**로 구성된 kcenon C++20 에코시스템의 **Tier 2**에 위치합니다:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/ecosystem-self-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/ecosystem-self.svg">
  <img src="assets/diagrams/ecosystem-self.svg" alt="logger_system이 강조된 kcenon 14개 저장소 에코시스템 토폴로지">
</picture>

`monitoring_system`, `database_system`, `network_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, `dicom_viewer`와의 전체 의존성 표는 [ECOSYSTEM.md](ECOSYSTEM.md)를 참조하세요.

---

## 프로젝트 역할 및 책임

### 1. `common_system` (Tier 0 기반 계층) — 필수

- **저장소**: [kcenon/common_system](https://github.com/kcenon/common_system)
- **CMake 옵션**: `KCENON_WITH_COMMON_SYSTEM=ON` (필수)
- **제공 요소**: `common::interfaces::ILogger`, `common::interfaces::IMonitor`, `common::interfaces::IExecutor`, `common::Result<T>`, `common::VoidResult`, `common::source_location`, C++20 concepts 및 DI `service_container`.

### 2. `thread_system` (Tier 1 코어 스레딩) — 선택적

- **저장소**: [kcenon/thread_system](https://github.com/kcenon/thread_system)
- **CMake 옵션**: `KCENON_WITH_THREAD_SYSTEM=OFF` (`LOGGER_USE_THREAD_SYSTEM`의 표준 별칭)
- **역할**: `integration::thread_system_integration`을 통한 공유 `kcenon::thread::thread_pool` 및 `kcenon::thread::make_callable_job()` 태스크 디스패치. 기본값(`OFF`)에서는 `std::jthread` 기반 독립 실행 모드로 동작합니다.

### 3. `logger_system` (Tier 2 로깅) — 현재 저장소

- **버전**: `1.0.0` (C++20 `std::format` 필수, CMake `>= 3.20`, `LOGGER_USE_MODULES` 사용 시 `3.28+`)
- **라이선스**: `Apache-2.0 WITH LLVM-exception`
- **CMake 타깃**: `logger_system` (내보내기 이름 `logger_system::logger`, 별칭 `logger_system::logger_system`)
- **책임**:
  - `common::interfaces::ILogger` 및 `security::critical_logger_interface` 구현.
  - 동기, 비동기, 버퍼, 배치, 필터, 포매팅, 암호화(`OpenSSL 3.0+` AES-256-GCM 및 `rotating_file_writer`의 무조건적 `OpenSSL::Crypto` HMAC-SHA256 `EVP_MAC` 무결성 정책), 네트워크, 크리티컬, 하이브리드, OTLP 라이터 제공.

### 4. 상위 계층 관찰성 및 소비자 (Tier 3–6)

- **Tier 3 (`monitoring_system`, `database_system`)**: `logger_system`을 선택적으로 사용하며, `monitoring_backend`는 `monitoring_system::IMonitor`와 연동합니다.
- **Tier 4–6 (`network_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, `dicom_viewer`)**: 네트워크 진단, 파일 전송 로그, DICOM DIMSE/IHE 감사 로그, HL7/FHIR 임상 로깅에 `ILogger` / `logger_system`을 사용합니다.

---

## 의존성 흐름 및 인터페이스 계약

### 인터페이스 계층

```text
common::interfaces::ILogger
    ▲ 구현
kcenon::logger::logger

kcenon::logger::log_writer_interface
    ▲ 구현
base_writer / decorator_writer_base / composite_writer

kcenon::logger::backends::integration_backend
    ▲ 구현
standalone_backend / monitoring_backend
```

### 빌드 순서 및 단방향 의존성

모든 의존성은 엄격히 단방향(`logger_system -> common_system`, 선택적으로 `logger_system -> thread_system`)이며 `cmake/dependencies.cmake`의 `check_bidirectional_dependency_guard()`가 과거 역방향 옵션(`BUILD_WITH_LOGGER_SYSTEM`) 충돌을 검사합니다:

1. `common_system` (Tier 0, 필수)
2. `thread_system` (Tier 1, 선택) 및 `container_system` (Tier 1)
3. `logger_system` (Tier 2)
4. `monitoring_system` / `database_system` (Tier 3), `network_system` (Tier 4), `messaging_system` / `file_trans_system` / `pacs_system` (Tier 5), `pacs_bridge` / `dicom_viewer` (Tier 6)

---

## 통합 패턴

### 1. 빌더 및 통합 컨텍스트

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

### 2. 플루언트 데코레이터 조합 (`writer_builder`)

```cpp
#include <kcenon/logger/builders/writer_builder.h>

auto writer = writer_builder()
    .file("app.log")
    .buffered(100)
    .async(10000)
    .build();
```

### 3. 구성 전략

```cpp
auto log = logger_builder()
    .for_environment(deployment_env::production)
    .with_performance_tuning(performance_level::high_throughput)
    .auto_configure()
    .build();
```

---

## 성능 특성

Apple M1 Release (`2026-12-20`, [BASELINE.kr.md](performance/BASELINE.kr.md) 및 [BENCHMARKS.kr.md](BENCHMARKS.kr.md)의 `v1.2.0` 기준선) 측정 결과입니다:

| 벤치마크 / 모드 | 중앙값 CPU 지연 시간 | 중앙값 처리량 | 비고 |
|-----------------|-------------------:|--------------:|------|
| `BM_DirectFileWriter` | `88.25-90.02 ns` | `11.11M-11.33M items/s` | 64 KiB 버퍼 적용 `file_writer` (`#700`) |
| `BM_AsyncDecorator` | `49.80-51.39 ns` | `19.46M-20.08M items/s` | `writer_builder().file().async()` |
| `BM_Throughput_SmallMessages` | `57.14 ns` | `17.50M items/s` | 독립 실행 비동기 (`LOGGER_USE_THREAD_SYSTEM=OFF`) |
| `BM_TimestampFormatter` | `80.62 ns` | `12.40M items/s` | 스레드 로컬 초 단위 타임스탬프 캐시 |
| `thread_system_integration` (`batch16`, 4워커) | `55.21 ns/log` | `18.11M logs/s` | 선택적 `make_callable_job()` 풀 디스패치 |

---

## 아키텍처 진화: 모놀리식에서 모듈형 독립 실행으로

1. **모놀리식 단계**: 단일 저장소 내 로깅, 스레딩, 모니터링의 강한 결합.
2. **모듈형 단계**: 개별 저장소 분리 및 `thread_system` 필수 의존 구조.
3. **독립 실행 가능 에코시스템 (`1.0.0`, 현재)**:
   - `common_system`이 Tier 0 `ILogger` / `Result<T>` 계약을 제공합니다.
   - `logger_system`은 기본적으로 `std::jthread` + `bounded_log_ring`으로 독립 실행(`KCENON_WITH_THREAD_SYSTEM=OFF`)하며, 필요 시 `thread_system` (`1e025c97+`)과 선택적으로 통합됩니다.
   - OpenSSL `3.0+` 환경에서는 `rotating_file_writer`의 HMAC-SHA256 `EVP_MAC` 무결성 정책을 위해 `OpenSSL::Crypto`가 무조건 링크되며, `encrypted_writer` 사용 시 `OpenSSL::SSL`이 함께 활성화됩니다.

---

## 시작하기

### CMake 소비자 연동

```cmake
find_package(common_system CONFIG REQUIRED)
find_package(logger_system CONFIG REQUIRED)

target_link_libraries(your_app PRIVATE
    logger_system::logger_system
)
```

> `logger_system`은 `logger_system::logger` 타깃을 내보내며 `logger_system-config.cmake`에서 `logger_system::logger_system` 별칭을 제공합니다.

### 소스 빌드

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

## 문서 구조

- **[시작 가이드](GETTING_STARTED.md)** — 단계별 튜토리얼 및 설정 안내
- **[API 레퍼런스](API_REFERENCE.kr.md)** — 코어, 라이터, 보안 API 명세
- **[라이터 가이드](WRITER_GUIDE.md)** — 데코레이터 조합 및 커스텀 라이터
- **[프로젝트 구조](PROJECT_STRUCTURE.kr.md)** — 소스, 헤더 및 테스트 디렉토리 구조
- **[벤치마크](BENCHMARKS.kr.md)** 및 **[기준선](performance/BASELINE.kr.md)** — 성능 검증 수치
- **[에코시스템 통합](ECOSYSTEM.md)** — 14개 저장소 의존성 매트릭스

---

*Last Updated: 2026-12-21*
