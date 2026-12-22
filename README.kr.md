[![CI](https://github.com/kcenon/logger_system/actions/workflows/ci.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/ci.yml)
[![Sanitizers](https://github.com/kcenon/logger_system/actions/workflows/sanitizers.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/sanitizers.yml)
[![Performance Regression](https://github.com/kcenon/logger_system/actions/workflows/performance-regression.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/performance-regression.yml)
[![Code Coverage](https://github.com/kcenon/logger_system/actions/workflows/coverage.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/coverage.yml)
[![Static Analysis](https://github.com/kcenon/logger_system/actions/workflows/static-analysis.yml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/static-analysis.yml)
[![Documentation](https://github.com/kcenon/logger_system/actions/workflows/build-Doxygen.yaml/badge.svg)](https://github.com/kcenon/logger_system/actions/workflows/build-Doxygen.yaml)

# Logger System

**Status: active** | **Latest published release:** [v0.1.3](https://github.com/kcenon/logger_system/releases/tag/v0.1.3) (version `1.0.0` staged, untagged)

> **Language:** [English](README.md) | **한국어**

## 개요

`logger_system`은 [kcenon](https://github.com/kcenon) 에코시스템의 C++20 비동기 로깅 프레임워크입니다. 인터페이스 기반 데코레이터 아키텍처(`decorator_writer_base`, `writer_builder`), 빌더 패턴 구성(`logger_builder`), 구조화 로깅(JSON 및 logfmt), AES-256-GCM 암호화 라이터, OpenTelemetry(OTLP) 내보내기, 크래시 안전 플러시 및 `common_system`의 `ILogger`/`Result<T>` 통합을 제공합니다.

벤치마크 스위트, 측정 방법론 및 처리량/지연 시간 수치는 [docs/BENCHMARKS.kr.md](docs/BENCHMARKS.kr.md)와 [docs/performance/BASELINE.kr.md](docs/performance/BASELINE.kr.md)에서 별도로 관리합니다.

## 주요 기능

- **조합 가능한 데코레이터 라이터**: `console_writer`, `file_writer`, `rotating_file_writer`, `async_writer`, `buffered_writer`, `batch_writer`, `filtered_writer`, `formatted_writer`, `encrypted_writer`, `thread_safe_writer`, `composite_writer`, `critical_writer`, `network_writer`, `otlp_writer`를 `writer_builder`로 조합.
- **구조화 로깅 및 통합 컨텍스트**: 구조화 로그 빌더(`log_structured(level)`), 통합 키-값 컨텍스트(`logger->context().set(...)`) 및 OpenTelemetry 트레이스 컨텍스트(`context().set_otel(...)`).
- **보안 기능**: 선택적 AES-256-GCM 로그 암호화(`LOGGER_USE_ENCRYPTION=ON`), 안전한 키 저장소, 경로 검증, 감사 로깅 및 퍼징 검증된 JSON/logfmt 포매터([docs/SECURITY_GUIDE.md](docs/SECURITY_GUIDE.md) 참조; 규제 인증 획득은 도입 조직의 책임).
- **독립 실행 또는 스레드 풀 비동기 처리**: 기본적으로 독립 `std::jthread` 사용(`LOGGER_USE_THREAD_SYSTEM=OFF`), 선택적으로 `thread_system` 스레드 풀 연동 가능.
- **C++20 모듈 (실험적)**: 선택적 모듈 타깃 (`LOGGER_USE_MODULES=ON`, CMake 3.28+).

## 빠른 시작

### 요구사항

| 의존성 | 버전 | 필수 | 비고 |
|--------|------|------|------|
| C++20 컴파일러 | GCC 13+ / Clang 14+ / Apple Clang 15+ / MSVC 19.29+ (VS 2019 16.10+ / VS 2022) | 예 | `cmake/compiler.cmake`에서 `std::format` 검증 |
| CMake | 3.20+ | 예 | C++20 모듈 빌드 시 3.28+ |
| [common_system](https://github.com/kcenon/common_system) (`kcenon-common-system`) | 1.0.0 | 예 | 유일한 필수 프로덕션 의존성 (`ILogger`, `Result<T>`, concepts) |

> **참고**: 기본 vcpkg 빌드의 유일한 필수 프로덕션 의존성은 `kcenon-common-system`입니다(필수 서드파티 프로덕션 의존성 없음). 전체 목록은 [docs/SOUP.md](docs/SOUP.md) 및 [LICENSE-THIRD-PARTY](LICENSE-THIRD-PARTY)를 참조하세요.

#### 선택 기능 의존성

| 기능 | 서드파티 의존성 | 용도 |
|------|-----------------|------|
| `encryption` | OpenSSL | AES-256-GCM 암호화 로그 라이터 |
| `otlp` | OpenTelemetry C++ SDK, gRPC, Protocol Buffers | OTLP 텔레메트리 내보내기 |
| `benchmarks` | spdlog | 비교 로깅 벤치마크 타깃 |
| `thread-system` | `kcenon-thread-system` | 선택적 `thread_system` 비동기 실행기 백엔드 |

#### 개발 및 벤치마크 의존성

| 구분 | 의존성 | 용도 |
|------|--------|------|
| 테스트 전용 | Google Test | 유닛 및 통합 테스트 스위트 |
| 벤치마크 전용 | Google Benchmark | 성능 벤치마크 스위트 |

#### 의존성 흐름

```text
logger_system -> common_system (필수), thread_system (선택)
```

### vcpkg 설치

`vcpkg-configuration.json`에 [kcenon vcpkg registry](https://github.com/kcenon/vcpkg-registry)를 설정한 뒤 설치합니다:

```bash
vcpkg install kcenon-logger-system
```

`CMakeLists.txt` 연동:

```cmake
find_package(logger_system CONFIG REQUIRED)
target_link_libraries(your_target PRIVATE logger_system::logger_system)
```

### 소스 빌드

```bash
git clone https://github.com/kcenon/logger_system.git
cd logger_system
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure
```

### 기본 사용 예제

```cpp
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/console_writer.h>
#include <kcenon/logger/writers/rotating_file_writer.h>

#include <memory>

using namespace kcenon::logger;

int main() {
    auto result = logger_builder()
        .with_async(true)
        .with_min_level(log_level::info)
        .add_writer("console", std::make_unique<console_writer>())
        .add_writer("file", std::make_unique<rotating_file_writer>("app.log", 10 * 1024 * 1024, 5))
        .build();

    if (!result) {
        return 1;
    }

    auto log = std::move(result.value());
    log->context().set("service", "api-gateway");
    log->context().set("version", "1.0.0");

    log->log(log_level::info, "Application started");
    log->log_structured(log_level::info)
        .message("Request handled")
        .field("status", 200)
        .field("latency_ms", 4.2)
        .emit();

    log->flush();
    return 0;
}
```

## 빌드 옵션

| 옵션 | 기본값 | 설명 |
|------|--------|------|
| `KCENON_WITH_COMMON_SYSTEM` | `ON` | 필수 `common_system` 연동 |
| `BUILD_TESTS` | `ON` | 유닛 테스트 빌드 (`ctest --test-dir build`) |
| `BUILD_BENCHMARKS` | `OFF` | Google Benchmark 타깃 빌드 |
| `BUILD_SAMPLES` | `ON` | 샘플 애플리케이션 빌드 |
| `BUILD_SHARED_LIBS` | `OFF` | 정적 대신 공유 라이브러리 빌드 |
| `BUILD_FUZZERS` | `OFF` | libFuzzer 타깃 빌드 (JSON/logfmt 포매터, Clang 필요) |
| `LOGGER_USE_ENCRYPTION` | `ON` | AES-256-GCM 암호화 라이터 활성화 (OpenSSL) |
| `LOGGER_USE_THREAD_SYSTEM` | `OFF` | 독립 `std::jthread` 대신 `thread_system` 풀 사용 |
| `LOGGER_ENABLE_OTLP` | `OFF` | OpenTelemetry(OTLP) 로그 내보내기 활성화 |
| `LOGGER_ENABLE_NETWORK_WRITER` | `OFF` | 네트워크 로그 라이터 활성화 |
| `LOGGER_ENABLE_CRASH_HANDLER` | `ON` | 크래시 안전 플러시 핸들러 활성화 |
| `LOGGER_ENABLE_STRUCTURED_LOGGING` | `OFF` | JSON 구조화 로깅 헬퍼 활성화 |
| `LOGGER_USE_MODULES` | `OFF` | 실험적 C++20 모듈 타깃 빌드 (CMake 3.28+) |

### 개별 테스트 실행

```bash
ctest --test-dir build --output-on-failure
# 개별 테스트 실행 파일은 build/bin/ 아래에 생성됩니다
# (예: logger_min_level_threshold_test, logger_thread_safety_test,
#  logger_resilience_test, logger_encrypted_writer_test, logger_structured_logging_test)
```

## 에코시스템 통합

`logger_system`은 14개 저장소 kcenon C++20 에코시스템의 **Tier 2**에 위치합니다. `common_system`(Tier 0)을 필수로 의존하며 `thread_system`(Tier 1)과 선택적으로 연동합니다. 하위 소비자로 `network_system`, `monitoring_system`, `database_system`, `messaging_system`, `file_trans_system`, `pacs_system`, `pacs_bridge`, `dicom_viewer`가 있습니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/diagrams/ecosystem-self-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/diagrams/ecosystem-self.svg">
  <img src="docs/assets/diagrams/ecosystem-self.svg" alt="logger_system이 강조된 kcenon 14개 저장소 에코시스템 토폴로지">
</picture>

자세한 의존성 매트릭스는 [docs/ECOSYSTEM.md](docs/ECOSYSTEM.md), 전체 14개 저장소 카탈로그는 [kcenon Ecosystem Overview](https://github.com/kcenon/common_system/blob/main/docs/ECOSYSTEM_OVERVIEW.md)를 참조하세요.

## 프로젝트 구조

kcenon 에코시스템 저장소 레이아웃 표준(`include/kcenon/logger/`, `src/`, `tests/`, `integration_tests/`, `benchmarks/`, `examples/`, `cmake/`, `docs/`)을 따릅니다. 자세한 내용은 [docs/PROJECT_STRUCTURE.kr.md](docs/PROJECT_STRUCTURE.kr.md)를 참조하세요.

## 문서

| 문서 | 설명 |
|------|------|
| [시작 가이드](docs/GETTING_STARTED.md) | 설치, 프리셋 및 첫 로거 구성 |
| [아키텍처](docs/ARCHITECTURE.kr.md) | 데코레이터 아키텍처, 비동기 파이프라인 및 내부 구조 |
| [API 레퍼런스](docs/API_REFERENCE.kr.md) | 공개 인터페이스, 라이터, 포매터 및 필터 |
| [라이터 가이드](docs/WRITER_GUIDE.md) | `writer_builder`를 이용한 라이터 조합 |
| [구성 전략](docs/CONFIGURATION_STRATEGIES.md) | 환경 템플릿 및 구성 전략 |
| [보안 가이드](docs/SECURITY_GUIDE.md) | AES-256-GCM 암호화, 키 저장소 및 감사 로깅 |
| [크래시 안전 가이드](docs/CRASH_SAFETY_GUIDE.md) | 시그널 안전 플러시 및 크래시 복구 |
| [벤치마크](docs/BENCHMARKS.kr.md) | 재현 가능한 벤치마크 스위트 및 측정 방법론 |
| [성능 기준선](docs/performance/BASELINE.kr.md) | Tier 2 기준 메트릭 및 thread_system P0-P3 비교 결과 |
| [SOUP 준수](docs/SOUP.md) | IEC 62304 서드파티 소프트웨어 출처 |
| [변경 이력](CHANGELOG.md) | 릴리스 이력 및 호환성 변경 안내 |
| [문서 색인](docs/README.kr.md) | 전체 문서 레지스트리 |

## 기여 및 라이선스

기여는 Pull Request로 환영하며, 가이드라인은 [docs/contributing/CONTRIBUTING.md](docs/contributing/CONTRIBUTING.md) 및 [GitHub Issues](https://github.com/kcenon/logger_system/issues)를 참조하세요.

Apache-2.0 WITH LLVM-exception — 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.
