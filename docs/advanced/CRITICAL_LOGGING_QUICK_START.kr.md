---
doc_id: "LOG-GUID-008"
doc_title: "크리티컬 로깅 빠른 시작"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "GUID"
---

> **Language:** [English](CRITICAL_LOGGING_QUICK_START.md) | **한국어**

## 목차

- [목표](#목표)
- [빠른 시작](#빠른-시작)
  - [1단계: 헤더 포함](#1단계-헤더-포함)
  - [2단계: Hybrid Writer 생성](#2단계-hybrid-writer-생성)
  - [3단계: 동작 확인](#3단계-동작-확인)
- [3가지 사용 시나리오](#3가지-사용-시나리오)
  - [시나리오 1: 일반 웹 서비스 (권장)](#시나리오-1-일반-웹-서비스-권장)
  - [시나리오 2: 금융 및 의료 시스템 (최고 신뢰성)](#시나리오-2-금융-및-의료-시스템-최고-신뢰성)
  - [시나리오 3: 게임 및 실시간 시스템 (고성능)](#시나리오-3-게임-및-실시간-시스템-고성능)
- [구성 옵션](#구성-옵션)
- [검증 방법](#검증-방법)
  - [테스트 1: 크리티컬 로그 즉시 기록 확인](#테스트-1-크리티컬-로그-즉시-기록-확인)
  - [테스트 2: 크래시 시뮬레이션](#테스트-2-크래시-시뮬레이션)
  - [테스트 3: Ctrl+C 인터럽트 테스트](#테스트-3-ctrlc-인터럽트-테스트)
- [더 알아보기](#더-알아보기)
- [문제 해결](#문제-해결)
  - [WAL 파일이 생성되지 않는 경우](#wal-파일이-생성되지-않는-경우)
  - [성능이 너무 느린 경우](#성능이-너무-느린-경우)
  - [시그널 핸들러가 동작하지 않는 경우](#시그널-핸들러가-동작하지-않는-경우)
- [핵심 요약](#핵심-요약)

# 크리티컬 로깅 빠른 시작

> **SSOT**: This document is the single source of truth for **크리티컬 로깅 빠른 시작**.

**5분 만에 프로덕션 환경의 크리티컬 로그 손실 방지 적용하기**

---

## 목표

프로덕션 환경에서 **크리티컬/치명적(critical/fatal) 로그가 절대 유실되지 않도록 보장**합니다.

---

## 빠른 시작

### 1단계: 헤더 포함

```cpp
#include <kcenon/logger/core/logger.h>
#include <kcenon/logger/core/logger_builder.h>
#include <kcenon/logger/writers/critical_writer.h>
#include <kcenon/logger/writers/file_writer.h>
```

### 2단계: Hybrid Writer 생성

```cpp
using namespace kcenon::logger;

// 기존 코드 (크래시 시 큐에 남은 크리티컬 로그 유실 위험)
auto basic_logger = logger_builder()
    .with_async(true)
    .add_writer("main", std::make_unique<file_writer>("app.log"))
    .build();

// 개선 코드 (일반 로그는 비동기, 크리티컬 로그는 즉시 플러시)
auto safe_logger = logger_builder()
    .with_async(true)
    .add_writer("main",
        std::make_unique<hybrid_writer>(
            std::make_unique<file_writer>("app.log")
        )
    )
    .build();
```

**변경 사항**: 기존 `file_writer`를 `hybrid_writer`로 감싸기만 하면 됩니다.

### 3단계: 동작 확인

```cpp
// 일반 로그 -> 비동기 처리 (고속)
log->log(log_level::info, "Normal message");

// 크리티컬 로그 -> 즉시 동기 플러시 (안전)
log->log(log_level::critical, "Critical error");
```

---

## 3가지 사용 시나리오

### 시나리오 1: 일반 웹 서비스 (권장)

```cpp
auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<rotating_file_writer>("app.log", 100 * 1024 * 1024, 10)
);
logger.add_writer(std::move(hybrid));
```

- `critical`/`fatal` 수준만 즉시 플러시
- `error` 이하는 비동기로 처리하여 성능 유지
- 일반적인 워크로드에서 오버헤드 1% 미만

### 시나리오 2: 금융 및 의료 시스템 (최고 신뢰성)

```cpp
auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<rotating_file_writer>("audit.log", 50 * 1024 * 1024, 20),
    critical_writer_config{
        .force_flush_on_critical = true,
        .force_flush_on_error = true,      // error 로그도 즉시 플러시
        .write_ahead_log = true,           // WAL 활성화
        .wal_path = "logs/.audit.wal",
        .sync_on_critical = true
    }
);
logger.add_writer(std::move(hybrid));
```

- `error` 이상 모든 로그를 즉시 디스크에 반영
- WAL(Write-Ahead Log)을 이용한 크래시 복구 지원
- 감사 로그 요구사항 충족

### 시나리오 3: 게임 및 실시간 시스템 (고성능)

```cpp
auto hybrid = std::make_unique<hybrid_writer>(
    std::make_unique<file_writer>("game.log"),
    critical_writer_config{
        .force_flush_on_critical = true,
        .force_flush_on_error = false,     // error는 비동기
        .sync_on_critical = false          // fsync 생략
    },
    100000  // 대용량 비동기 큐
);
logger.add_writer(std::move(hybrid));
```

- `critical` 로그만 즉시 플러시 (`fsync` 생략)
- 나머지 로그는 모두 논블로킹 비동기 경로 사용
- 지연 시간 민감 환경에 적합

---

## 구성 옵션

```cpp
critical_writer_config{
    .force_flush_on_critical = true,   // critical 즉시 플러시
    .force_flush_on_error = false,     // error 비동기 처리
    .write_ahead_log = false,          // WAL 비활성화
    .wal_path = "logs/.wal",           // WAL 파일 경로
    .sync_on_critical = true,          // fsync() 호출
    .critical_write_timeout_ms = 5000  // 5초 타임아웃
}
```

| 옵션 | 기본값 | 권장 (일반 서비스) | 권장 (고신뢰성) |
|------|--------|-------------------|----------------|
| `force_flush_on_critical` | `true` | `true` | `true` |
| `force_flush_on_error` | `false` | `false` | **`true`** |
| `write_ahead_log` | `false` | `false` | **`true`** |
| `sync_on_critical` | `true` | `true` | `true` |

---

## 검증 방법

### 테스트 1: 크리티컬 로그 즉시 기록 확인

```cpp
logger.log(log_level::critical, "Test critical log");

// 즉시 파일 내용 확인
std::system("tail -1 app.log");
```

### 테스트 2: 크래시 시뮬레이션

```cpp
logger.log(log_level::critical, "Before crash");
std::abort();  // 비정상 종료 시뮬레이션

// 재시작 후 확인
// cat app.log | grep 'Before crash'
```

### 테스트 3: Ctrl+C 인터럽트 테스트

```bash
$ ./your_app
[INFO] App started
^C
$ cat app.log
# crash_safe_logger / signal_manager와 함께 사용하면 종료 직전 버퍼가 플러시됩니다.
```

---

## 더 알아보기

- **상세 가이드**: [CRITICAL_LOG_PREVENTION.kr.md](CRITICAL_LOG_PREVENTION.kr.md)
- **크래시 안전 가이드**: [CRASH_SAFETY_GUIDE.md](../CRASH_SAFETY_GUIDE.md)
- **예제 코드**: [critical_logging_example.cpp](../../examples/critical_logging_example.cpp)
- **API 헤더**: [critical_writer.h](../../include/kcenon/logger/writers/critical_writer.h)

---

## 문제 해결

### WAL 파일이 생성되지 않는 경우

```cpp
#include <filesystem>
std::filesystem::create_directories("logs");
```

`wal_path`의 상위 디렉토리가 존재하는지 먼저 확인하세요.

### 성능이 너무 느린 경우

```cpp
config.sync_on_critical = false;  // fsync() 비용 제거
```

`error` 로그가 빈번하다면 `force_flush_on_error = false`로 유지하세요.

### 시그널 핸들러가 동작하지 않는 경우

시그널 핸들러 기반 비상 플러시가 필요하면 `crash_safe_logger` 또는 `signal_manager`를 함께 사용하고, Google Test나 새니타이저 등 다른 라이브러리의 시그널 핸들러와 충돌 여부를 확인하세요.

---

## 핵심 요약

1. **`hybrid_writer` 사용**: 비동기 성능과 동기 안전성을 동시에 확보합니다.
2. **`critical`/`fatal`만 즉시 플러시**: 평상시 처리량 저하를 최소화합니다.
3. **WAL은 선택 사항**: 금융/의료 등 무결성이 필수적인 경우에만 활성화합니다.
4. **`fsync` 트레이드오프**: 초저지연이 우선이면 `sync_on_critical = false`를 고려합니다.

---

*Last Updated: 2026-12-21*
