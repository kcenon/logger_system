---
doc_id: "LOG-API-001"
doc_title: "API 레퍼런스"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "API"
---

> **Language:** [English](API_REFERENCE.md) | **한국어**

# API 레퍼런스

> **SSOT**: This document is the single source of truth for **API 레퍼런스**.

**버전**: 1.0.0
**최종 업데이트**: 2026-12-21

이 문서는 탐색 편의를 위해 하위 문서로 나뉘어 있습니다.

## 하위 문서

| 문서 | 설명 |
|------|------|
| [API_REFERENCE_CORE.md](API_REFERENCE_CORE.md) | 코어 `logger` 클래스, `ILogger` 인터페이스, `unified_log_context`, `scoped_context_guard`, `structured_log_builder`, `writer_builder`, 설정, 빌더 패턴 및 오류 처리 |
| [API_REFERENCE_WRITERS.md](API_REFERENCE_WRITERS.md) | 라이터 클래스(콘솔, 파일, 로테이션 파일, 네트워크, 크리티컬, 배치, OTLP), 필터, 포매터, 로그 샘플링, 실시간 분석, 백엔드 통합 및 모니터링 |
| [API_REFERENCE_SECURITY.md](API_REFERENCE_SECURITY.md) | 보안 오류 코드, 암호화 라이터, 안전한 키 저장소, 크리티컬 로거 인터페이스, 로그 마스킹, 경로 검증, 보안 필터 및 감사 로깅 |

## 개요

Logger System (`1.0.0`)은 고성능, 스레드 안전 C++20 로깅 프레임워크로 다음을 제공합니다:

- **통합 인터페이스**: `common::interfaces::ILogger` 구현 및 `kcenon::logger::log_level` 별칭 제공
- **독립 실행 모드**: 외부 스레딩 의존성 없이 `std::jthread` 기반으로 기본 동작
- **선택적 통합**: `thread_system` 통합은 선택 사항(`KCENON_WITH_THREAD_SYSTEM` / `LOGGER_USE_THREAD_SYSTEM`)
- **C++20 기능**: Concepts와 `source_location` 기반 자동 위치 캡처 지원
- **통합 로그 컨텍스트**: `logger->context().set(...)` 기반 스레드 안전, 카테고리별 타입 안전 컨텍스트 관리 (`#534`에서 구식 `set_context()` 제거)
- **구조화 로깅**: 임의의 필드를 지원하는 `log_structured(level)` 빌더 API
- **Writer Builder**: 복잡한 데코레이터 체인을 구성하는 플루언트 `writer_builder` API
- **로그 샘플링**: 무작위, 속도 제한, 적응형, 해시 기반 샘플링 전략
- **실시간 분석**: 오류 급증, 패턴 매칭, 비율 이상 감지 알림

## 빠른 시작

```cpp
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/console_writer.h>

using namespace kcenon::logger;

int main() {
    auto result = logger_builder()
        .use_template("production")
        .add_writer("console", std::make_unique<console_writer>())
        .build();

    if (!result) {
        std::cerr << "실패: " << result.error().message() << "\n";
        return 1;
    }

    auto log = std::move(result.value());
    log->context().set("service", "orders");

    // ILogger 인터페이스 사용 (권장)
    log->log(common::interfaces::log_level::info, "애플리케이션 시작");

    // C++20 source_location 자동 캡처
    log->log(common::interfaces::log_level::debug, "디버그 메시지");

    log->flush();
    return 0;
}
```

## 빠른 링크

### 코어
- [Logger Class](API_REFERENCE_CORE.md#core-classes)
- [ILogger Interface](API_REFERENCE_CORE.md#ilogger-interface-phase-20)
- [Unified Log Context](API_REFERENCE_CORE.md#unified-log-context-v330)
- [Scoped Context Guard](API_REFERENCE_CORE.md#scoped-context-guard-v330)
- [Structured Log Builder](API_REFERENCE_CORE.md#structured-log-builder-v310)
- [Writer Builder](API_REFERENCE_CORE.md#writer-builder-v410)

### 라이터 및 보안
- [Writers](API_REFERENCE_WRITERS.md#writers)
- [Filters](API_REFERENCE_WRITERS.md#filters)
- [Formatters](API_REFERENCE_WRITERS.md#formatters)
- [Security Error Codes](API_REFERENCE_SECURITY.md#security-error-codes)
- [Encrypted Writer](API_REFERENCE_SECURITY.md#encrypted-writer)

---

*자세한 전체 API 명세는 영문 문서 [API_REFERENCE.md](API_REFERENCE.md) 및 하위 레퍼런스 문서를 참조하세요.*

---

*Last Updated: 2026-12-21*
