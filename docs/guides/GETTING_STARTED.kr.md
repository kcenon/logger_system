---
doc_id: "LOG-GUID-020"
doc_title: "Logger System 시작하기"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "GUID"
---

> **Language:** [English](GETTING_STARTED.md) | **한국어**

# Logger System 시작하기

> **SSOT**: This document is the single source of truth for **Logger System 시작하기**.

이 가이드는 Logger System을 빠르게 설치하고 첫 로거를 구성하는 방법을 설명합니다. 장문 튜토리얼은 [docs/GETTING_STARTED.md](../GETTING_STARTED.md)를 참고하세요.

## 목차
- [요구사항](#요구사항)
- [설치](#설치)
- [기본 사용법](#기본-사용법)
- [구성](#구성)
- [Thread System 통합](#thread-system-통합)
- [다음 단계](#다음-단계)

## 요구사항

- `std::format`을 지원하는 C++20 호환 컴파일러:
  - GCC 13+
  - Clang 14+ (Apple Clang 15+)
  - MSVC 19.29+ (Visual Studio 2019 16.10+ / Visual Studio 2022)
- CMake 3.20 이상 (C++20 모듈 사용 시 3.28+)
- 운영체제:
  - Linux (Ubuntu 24.04+ 권장)
  - macOS
  - Windows 10/11

## 설치

### CMake FetchContent 사용 (권장)

`CMakeLists.txt`에 다음을 추가하세요:

```cmake
include(FetchContent)

FetchContent_Declare(
    logger_system
    GIT_REPOSITORY https://github.com/kcenon/logger_system.git
    GIT_TAG v0.1.3  # main 대신 특정 릴리스 태그 고정 권장
)
FetchContent_MakeAvailable(logger_system)

target_link_libraries(your_target PRIVATE logger_system::logger_system)
```

### 소스에서 빌드

```bash
# 저장소 클론
git clone https://github.com/kcenon/logger_system.git
cd logger_system

# 구성 및 빌드
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure

# 설치 (선택 사항)
sudo cmake --install build
```

### 설치된 패키지로 사용

`logger_system`을 설치한 경우 또는 vcpkg를 통해 설치한 경우:

```cmake
find_package(logger_system CONFIG REQUIRED)
target_link_libraries(your_target PRIVATE logger_system::logger_system)
```

## 기본 사용법

### 간단한 콘솔 로깅

```cpp
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/writers/console_writer.h>

using namespace kcenon::logger;

int main() {
    // 로거 인스턴스 생성
    auto log = std::make_shared<logger>();

    // 콘솔 라이터 추가
    log->add_writer(std::make_unique<console_writer>());

    // 비동기 모드 시작
    log->start();

    // 메시지 기록
    log->log(log_level::info, "Application started");
    log->log(log_level::warn, "This is a warning");
    log->log(log_level::error, "An error occurred!");

    // 종료 및 플러시
    log->stop();
    return 0;
}
```

### `source_location`을 활용한 로깅

C++20 `common::source_location`을 통해 호출 위치 정보가 자동으로 캡처됩니다. `__FILE__`, `__LINE__`, `__func__`를 수동으로 전달할 필요가 없습니다.

```cpp
#include <kcenon/common/interfaces/logger_interface.h>

// source_location이 자동 캡처되는 로깅
log->log(common::interfaces::log_level::debug, "Debug with automatic location");

// common_system의 LOG_* 편의 매크로 활용 가능
#include <kcenon/common/logging/log_macros.h>
LOG_DEBUG("This includes auto-captured source location");
```

### 구조화 로깅 (JSON / logfmt)

`log_structured()`와 `json_formatter` 또는 `logfmt_formatter`를 사용하여 구조화된 로그를 출력할 수 있습니다:

```cpp
log->context().set("service", "api-gateway");

log->log_structured(log_level::info)
    .message("User logged in")
    .field("user_id", 12345)
    .field("latency_ms", 4.2)
    .emit();
```

### 로그 레벨

로거는 6단계 표준 로그 레벨(`common::interfaces::log_level`)을 지원합니다:

```cpp
enum class log_level {
    trace,    // 가장 상세한 추적 정보
    debug,    // 디버깅 정보
    info,     // 일반 정보 메시지
    warn,     // 경고 메시지 (warning 별칭 포함)
    error,    // 오류 메시지
    fatal     // 치명적 오류 (critical 별칭 포함)
};
```

### 레벨 필터링

```cpp
// 최소 로그 레벨 설정
log->set_level(log_level::info);

// 기록되지 않음
log->log(log_level::trace, "Too detailed");
log->log(log_level::debug, "Debug info");

// 기록됨
log->log(log_level::info, "Important info");
log->log(log_level::error, "Error!");
```

## 구성

### 동기 vs 비동기 로깅

```cpp
// 비동기 로거 (기본값)
auto async_logger = std::make_shared<logger>(true, 8192);

// 동기 로거
auto sync_logger = std::make_shared<logger>(false);
```

### 다중 라이터 구성

```cpp
// 색상 지원 콘솔 출력
log->add_writer("console", std::make_unique<console_writer>());

// 파일 출력
log->add_writer("file", std::make_unique<file_writer>("app.log"));

// thread_safe_writer 상속을 통한 커스텀 라이터
class my_writer : public kcenon::logger::thread_safe_writer {
public:
    std::string get_name() const override { return "my_writer"; }

protected:
    common::VoidResult write_entry_impl(const log_entry& entry) override {
        // 동기화된 출력 로직
        return common::ok();
    }

    common::VoidResult flush_impl() override {
        return common::ok();
    }
};

log->add_writer("custom", std::make_unique<my_writer>());
```

### Windows 네트워킹 참고사항

`network_writer`와 `log_server`는 Windows에서 WinSock(`WSAStartup` / `WSACleanup`, `closesocket()`) 기반 소켓 처리를 사용합니다.

### 콘솔 라이터 옵션

```cpp
// stdout 대신 stderr로 출력
auto console_err = std::make_unique<console_writer>(true);

// 색상 출력 비활성화
auto console_plain = std::make_unique<console_writer>(false, false);
console_plain->set_use_color(false);
```

## Thread System 통합

`KCENON_WITH_THREAD_SYSTEM=ON` (`LOGGER_USE_THREAD_SYSTEM=ON`)으로 빌드하면 선택적으로 `thread_system`의 공유 `thread_pool`을 비동기 디스패치 백엔드로 사용할 수 있습니다. 기본값(`OFF`)에서는 `std::jthread` 기반 독립 실행 모드로 동작합니다.

```cpp
#ifdef LOGGER_HAS_THREAD_SYSTEM
#include <kcenon/logger/integration/thread_system_integration.h>
#include <kcenon/thread/core/thread_pool.h>

auto pool = std::make_shared<kcenon::thread::thread_pool>("LoggerPool");
pool->start();
kcenon::logger::integration::thread_system_integration::set_thread_pool(pool);
#endif
```

자세한 내용은 [Thread System 통합 가이드](../integration/THREAD_SYSTEM.kr.md)를 참조하세요.

## 다음 단계

- 시스템 설계 이해: [아키텍처 개요](../ARCHITECTURE.kr.md)
- 상세 API 명세 확인: [API 레퍼런스](../API_REFERENCE.kr.md)
- 성능 튜닝 가이드: [성능 가이드](PERFORMANCE.kr.md)
- 커스텀 라이터 제작: [커스텀 작성기 가이드](../advanced/CUSTOM_WRITERS.kr.md)

---

*Last Updated: 2026-12-21*
