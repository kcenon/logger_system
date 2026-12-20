---
doc_id: "LOG-GUID-010"
doc_title: "크리티컬 로그 손실 방지 가이드"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "GUID"
---

> **Language:** [English](CRITICAL_LOG_PREVENTION.md) | **한국어**

## 목차

- [개요](#개요)
  - [문제점](#문제점)
  - [해결 방안](#해결-방안)
- [아키텍처](#아키텍처)
- [클래스 구조](#클래스-구조)
  - [1. `critical_writer`](#1-critical_writer)
  - [2. `hybrid_writer`](#2-hybrid_writer)
- [동작 원리](#동작-원리)
  - [1. 레벨 기반 라우팅](#1-레벨-기반-라우팅)
  - [2. 크리티컬 쓰기 흐름](#2-크리티컬-쓰기-흐름)
  - [3. Write-Ahead Logging (WAL)](#3-write-ahead-logging-wal)
  - [4. 시그널 핸들러](#4-시그널-핸들러)
  - [5. 파일 디스크립터 동기화 (`fsync`)](#5-파일-디스크립터-동기화-fsync)
- [성능 영향](#성능-영향)
  - [1. 크리티컬 로그 오버헤드](#1-크리티컬-로그-오버헤드)
  - [2. 일반 로그 영향](#2-일반-로그-영향)
  - [3. 최적화 전략](#3-최적화-전략)
- [프로덕션 권장 설정](#프로덕션-권장-설정)
- [테스트 및 검증](#테스트-및-검증)
- [문제 해결](#문제-해결)
- [자주 묻는 질문 (FAQ)](#자주-묻는-질문-faq)
- [참고 자료](#참고-자료)

# 크리티컬 로그 손실 방지 가이드

> **SSOT**: This document is the single source of truth for **크리티컬 로그 손실 방지 가이드**.

**버전**: 1.0.0
**최종 업데이트**: 2026-12-21

## 개요

이 문서는 `logger_system`에서 크리티컬 및 치명적(`critical`/`fatal`) 로그 메시지의 손실을 방지하는 메커니즘을 설명합니다.

### 문제점

비동기 로거 사용 시 비정상 종료 상황에서 다음 문제가 발생할 수 있습니다:

1. **큐 메시지 유실**: 프로세스 크래시 시 비동기 큐에 대기 중이던 로그 유실
2. **플러시되지 않은 버퍼**: 비정상 종료 시 OS/C 라이브러리 버퍼의 데이터가 디스크에 기록되지 않음
3. **시그널 처리 부재**: `SIGTERM`, `SIGINT`, `SIGSEGV`, `SIGABRT` 수신 시 미기록 버퍼 유실
4. **파일시스템 버퍼링**: OS 커널 페이지 캐시 지연으로 인한 디스크 미반영

### 해결 방안

`logger_system`은 다음 메커니즘으로 크리티컬 로그 유실을 방지합니다:

1. **동기식 `critical_writer`**: 크리티컬 로그는 큐를 우회하여 즉시 기록
2. **즉시 플러시 (`flush()`)**: 크리티컬 레벨 기록 직후 버퍼 플러시
3. **시그널 안전 비상 플러시**: `crash_safe_logger` 및 `signal_manager`를 통한 `SIGTERM`, `SIGINT`, `SIGSEGV`, `SIGABRT` 처리
4. **Write-Ahead Logging (WAL)**: 본 로그 파일 기록 전 별도 WAL 파일에 우선 기록
5. **파일 디스크립터 동기화 (`fsync()`)**: OS 커널 버퍼까지 디스크에 강제 플러시

---

## 아키텍처

일반 로그는 비동기 큐로 처리하여 높은 처리량을 유지하고, 크리티컬/치명적 로그는 `critical_writer`가 큐를 우회하여 WAL 기록, 본 라이터 쓰기, 즉시 플러시 및 `fsync()`를 수행합니다. 시그널 발생 시 비상 플러시 시퀀스는 [크래시 안전 가이드](../CRASH_SAFETY_GUIDE.md)의 시퀀스 다이어그램을 참조하세요.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/crash-safety-flush-sequence-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagrams/crash-safety-flush-sequence.svg">
  <img src="../assets/diagrams/crash-safety-flush-sequence.svg" alt="크래시 안전 로거 일반 플러시 및 시그널 비상 플러시 시퀀스">
</picture>

---

## 클래스 구조

### 1. `critical_writer`

크리티컬 로그를 동기적으로 처리하는 데코레이터 라이터(`decorator_writer_tag`)입니다.

#### 주요 기능
- **레벨 기반 라우팅**: 로그 레벨에 따라 즉시 동기 플러시 여부 결정
- **즉시 플러시**: `critical`/`fatal` 메시지 즉시 플러시
- **WAL 지원**: 선택적 Write-Ahead Logging
- **파일 동기화**: `sync_on_critical` 활성화 시 `fsync()` 호출

#### 구성 (`critical_writer_config`)

```cpp
struct critical_writer_config {
    bool force_flush_on_critical = true;       // critical/fatal 즉시 플러시
    bool force_flush_on_error = false;         // error 즉시 플러시 여부
    bool write_ahead_log = false;              // WAL 사용 여부
    std::string wal_path = "logs/.wal";        // WAL 파일 경로
    bool sync_on_critical = true;              // critical 쓰기 후 fsync() 호출
    uint32_t critical_write_timeout_ms = 5000; // 타임아웃(ms, 0 = 무제한)
};
```

#### 사용 예제

```cpp
#include <kcenon/logger/writers/critical_writer.h>
#include <kcenon/logger/writers/rotating_file_writer.h>

auto critical = std::make_unique<critical_writer>(
    std::make_unique<rotating_file_writer>("app.log", 10 * 1024 * 1024, 5),
    critical_writer_config{
        .force_flush_on_critical = true,
        .force_flush_on_error = true,
        .write_ahead_log = true,
        .wal_path = "logs/.app.wal",
        .sync_on_critical = true
    }
);

logger.add_writer(std::move(critical));
```

### 2. `hybrid_writer`

일반 로그는 비동기로, 크리티컬 로그는 동기 즉시 플러시로 결합한 컴포지트/데코레이터 라이터(`composite_writer_tag`, `decorator_writer_tag`)입니다.

#### 사용 예제

```cpp
#include <kcenon/logger/writers/critical_writer.h>
#include <kcenon/logger/writers/file_writer.h>

auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<file_writer>("app.log"),
    critical_writer_config{
        .force_flush_on_critical = true
    },
    10000  // 비동기 큐 크기
);

logger.add_writer(std::move(hybrid));
```

---

## 동작 원리

### 1. 레벨 기반 라우팅

- `log_level::fatal` / `log_level::critical`: `force_flush_on_critical`이 true이면 항상 즉시 플러시
- `log_level::error`: `force_flush_on_error`가 true인 경우 즉시 플러시
- `log_level::warn` 이하: 래핑된 라이터의 일반 경로로 위임

### 2. 크리티컬 쓰기 흐름

1. **배타적 락 획득**: `critical_mutex_`로 크리티컬 쓰기 순서 보장
2. **WAL 기록**: `write_ahead_log`가 활성화되어 있으면 WAL 파일에 먼저 기록
3. **본 라이터 쓰기**: 래핑된 대상 라이터(`wrapped_writer_->write()`) 호출
4. **즉시 플러시**: `wrapped_writer_->flush()` 호출로 사용자 공간 버퍼 비움
5. **파일 디스크립터 동기화**: `sync_on_critical` 설정 시 `fsync()` / `_commit()` 호출

### 3. Write-Ahead Logging (WAL)

WAL은 크래시 직전 로그 복구를 위한 별도 순차 파일 기록입니다:

```cpp
critical_writer_config config;
config.write_ahead_log = true;
config.wal_path = "logs/.critical.wal";

auto critical = std::make_unique<critical_writer>(
    std::make_unique<file_writer>("app.log"),
    config
);
```

### 4. 시그널 핸들러

`crash_safe_logger` 및 `signal_manager`는 다음 시그널을 처리합니다:

| 시그널 | 설명 | 동작 |
|--------|------|------|
| `SIGTERM` | 정상 종료 요청 | 비상 플러시 후 종료 |
| `SIGINT` | Ctrl+C 인터럽트 | 비상 플러시 후 종료 |
| `SIGSEGV` | 세그멘테이션 폴트 | 비상 플러시 후 기존 핸들러 체인 또는 재발생 |
| `SIGABRT` | `abort()` 호출 | 비상 플러시 후 기존 핸들러 체인 또는 재발생 |

시그널 핸들러 내부에서는 힙 할당(`new`/`malloc`), 블로킹 뮤텍스 `lock()`, `std::cout`/`printf` 등 async-signal-safe하지 않은 연산을 금지하고 원자적 플래그와 `try_lock()`만 사용합니다.

### 5. 파일 디스크립터 동기화 (`fsync`)

`fflush()`는 C 라이브러리 버퍼만 비우므로 커널 버퍼까지 디스크에 기록하려면 `fsync()`(POSIX) 또는 `_commit()`(Windows)이 필요합니다:

```text
Application -> [C Library Buffer] (fflush) -> [OS Kernel Buffer] (fsync) -> Physical Disk
```

---

## 성능 영향

### 1. 크리티컬 로그 오버헤드

| 단계 | 예상 소요 시간 | 설명 |
|------|----------------|------|
| 뮤텍스 락 | ~20 ns | 경합 없는 뮤텍스 획득 |
| WAL 쓰기 | ~50 μs | SSD 순차 쓰기 |
| 본 파일 쓰기 | ~50 μs | SSD 순차 쓰기 |
| `fflush()` | ~100 μs | C 라이브러리 버퍼 플러시 |
| `fsync()` | **1-10 ms** | OS 커널 버퍼 -> 물리 디스크 동기화 |

### 2. 일반 로그 영향

- **Trace / Debug / Info / Warn**: 일반 비동기 경로를 사용하므로 추가 지연 없음
- **Error** (`force_flush_on_error = false`일 때): 영향 없음

### 3. 최적화 전략

- **`sync_on_critical = false`**: `fsync()` 생략으로 크리티컬 로그 지연 시간을 1-10 ms에서 ~200 μs 수준으로 단축 (커널 크래시 시 OS 버퍼 유실 위험 트레이드오프)
- **`force_flush_on_error = false`**: 에러 로그는 비동기 큐로 처리하고 `critical`/`fatal`만 즉시 플러시
- **`hybrid_writer` 사용**: 일반 로그 고성능 처리량과 크리티컬 로그 내구성 결합

---

## 프로덕션 권장 설정

### 1. 일반 웹 서비스 (기본 권장)

```cpp
auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<rotating_file_writer>(
        "logs/production.log",
        100 * 1024 * 1024,
        10
    ),
    critical_writer_config{
        .force_flush_on_critical = true,
        .force_flush_on_error = false,
        .write_ahead_log = false,
        .sync_on_critical = true
    },
    50000
);
```

### 2. 금융 / 의료 시스템 (최고 신뢰성)

```cpp
auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<rotating_file_writer>(
        "logs/critical.log",
        50 * 1024 * 1024,
        20
    ),
    critical_writer_config{
        .force_flush_on_critical = true,
        .force_flush_on_error = true,
        .write_ahead_log = true,
        .wal_path = "logs/.critical.wal",
        .sync_on_critical = true,
        .critical_write_timeout_ms = 10000
    },
    10000
);
```

### 3. 게임 / 실시간 시스템 (고성능)

```cpp
auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<file_writer>("logs/performance.log"),
    critical_writer_config{
        .force_flush_on_critical = true,
        .force_flush_on_error = false,
        .write_ahead_log = false,
        .sync_on_critical = false
    },
    100000
);
```

---

## 테스트 및 검증

```cpp
#include <kcenon/logger/safety/crash_safe_logger.h>
#include <kcenon/logger/writers/critical_writer.h>
#include <csignal>

void verify_signal_flush() {
    auto safe = safety::crash_safe_logger::create();
    safe->install_crash_handlers();
    safe->start();

    safe->get_underlying_logger()->add_writer(
        std::make_unique<critical_writer>(
            std::make_unique<file_writer>("test_signal.log"),
            critical_writer_config{
                .write_ahead_log = true,
                .wal_path = "test_signal.wal"
            }
        )
    );

    safe->log(log_level::critical, "Before signal");
    safe->flush_with_timeout(std::chrono::seconds(2));
}
```

---

## 문제 해결

- **WAL 파일이 생성되지 않음**: `std::filesystem::create_directories("logs");`로 WAL 대상 디렉토리를 먼저 생성하세요.
- **시그널 핸들러 충돌**: AddressSanitizer(`ASAN_OPTIONS=handle_segv=0`)나 테스트 프레임워크가 시그널 핸들러를 덮어쓰는 경우 `install_crash_handlers()` 호출 순서를 마지막으로 배치하세요.
- **성능 저하**: 일반 이벤트에 `log_level::critical`을 남용하지 말고, 필요 시 `sync_on_critical = false`를 적용하세요.

---

## 자주 묻는 질문 (FAQ)

- **Q1: 모든 로그에 `critical_writer`를 적용해야 하나요?**
  - 아니요. 일반 로그는 `async_writer`, 크리티컬 로그는 `critical_writer`로 분리하거나 `hybrid_writer`를 사용하세요.
- **Q2: 언제 WAL을 사용해야 하나요?**
  - 금융 트랜잭션, 의료 기록, 보안 감사 등 단일 크리티컬 로그 유실도 허용되지 않는 환경에서 사용합니다.
- **Q3: `fsync()` 오버헤드가 너무 큽니다.**
  - `sync_on_critical = false`로 설정하면 C 라이브러리 버퍼까지만 즉시 플러시하여 지연 시간을 크게 줄일 수 있습니다.
- **Q4: 시그널 핸들러에서 허용되는 작업은 무엇인가요?**
  - `std::atomic` 연산, `try_lock()`, 저수준 `write()` / `_exit()` 등 async-signal-safe 연산만 허용됩니다.

---

## 참고 자료

- [POSIX Signal Safety](https://man7.org/linux/man-pages/man7/signal-safety.7.html)
- [크래시 안전 가이드](../CRASH_SAFETY_GUIDE.md)
- [크리티컬 로깅 빠른 시작](CRITICAL_LOGGING_QUICK_START.kr.md)

---

*Last Updated: 2026-12-21*
