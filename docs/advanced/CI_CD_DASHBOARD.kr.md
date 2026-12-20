---
doc_id: "LOG-PROJ-006"
doc_title: "Logger System CI/CD 대시보드"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "PROJ"
---

> **Language:** [English](CI_CD_DASHBOARD.md) | **한국어**

# Logger System CI/CD 대시보드

> **SSOT**: This document is the single source of truth for **Logger System CI/CD 대시보드**.

## 빌드 상태

### Main 브랜치
| 플랫폼 | 컴파일러 | 상태 | 커버리지 | 테스트 |
|--------|----------|------|----------|--------|
| Ubuntu | GCC | ![CI](https://github.com/kcenon/logger_system/actions/workflows/ci.yml/badge.svg) | ![Coverage](https://github.com/kcenon/logger_system/actions/workflows/coverage.yml/badge.svg) | CI 워크플로우 |
| Ubuntu | Clang | ![CI](https://github.com/kcenon/logger_system/actions/workflows/ci.yml/badge.svg) | - | CI 워크플로우 |
| macOS | Apple Clang | ![CI](https://github.com/kcenon/logger_system/actions/workflows/ci.yml/badge.svg) | - | CI 워크플로우 |
| Windows | MSVC | ![CI](https://github.com/kcenon/logger_system/actions/workflows/ci.yml/badge.svg) | - | CI 워크플로우 |
| 문서 | Doxygen | ![Documentation](https://github.com/kcenon/logger_system/actions/workflows/build-Doxygen.yaml/badge.svg) | - | - |

## 성능 메트릭

### 최신 벤치마크 기준선
| 메트릭 | 측정값 (`2026-12-20`) | 목표 | 상태 |
|--------|-----------------------|------|------|
| `BM_AsyncDecorator` CPU 지연 시간 | `49.80-51.39 ns` | < 100 ns | 충족 |
| `BM_DirectFileWriter` 처리량 | `11.11M-11.33M items/s` | > 1M items/s | 충족 |
| `BM_Throughput_SmallMessages` | `17.50M items/s` | > 5M items/s | 충족 |
| `thread_system` (`batch16`, 4워커) | `18.11M logs/s` | > 10M logs/s | 충족 |

자세한 기준선 데이터는 [docs/performance/BASELINE.kr.md](../performance/BASELINE.kr.md) 및 [docs/BENCHMARKS.kr.md](../BENCHMARKS.kr.md)를 참조하세요.

### 성능 추이
```text
지연 시간 / 회귀 추적
  - performance-regression.yml: PR 기준 회귀 검증
  - benchmarks.yml: 수동/Push 벤치마크 스위트
```

## 코드 품질

### 정적 분석
| 도구 | 이슈 | 경고 | 정보 | 상태 |
|------|------|------|------|------|
| cppcheck | 0 | 0 | 0 | `static-analysis.yml` |
| clang-tidy | 0 | 0 | 0 | `static-analysis.yml` |
| doc_audit | 0 Critical | - | - | `doc-audit.yml` |

### 테스트 커버리지
| 컴포넌트 | 라인 커버리지 | 브랜치 커버리지 | 함수 커버리지 |
|----------|--------------|----------------|--------------|
| Core | - | - | - |
| Writers | - | - | - |
| Formatters | - | - | - |
| Filters | - | - | - |
| Config | - | - | - |
| **전체** | `coverage.yml` 참조 | `coverage.yml` 참조 | `coverage.yml` 참조 |

## 테스트 결과

### 테스트 실행 요약
| 테스트 스위트 | 설명 | 실행 워크플로우 |
|---------------|------|----------------|
| 유닛 테스트 (`tests/`) | 코어, 라이터, 포매터, 필터, 보안 유닛 테스트 | `ci.yml` |
| 통합 테스트 (`integration_tests/`) | 시나리오, 장애 복구, 성능 통합 테스트 | `integration-tests.yml` |
| 퍼징 (`fuzz/`) | `log_entry`, JSON/logfmt 포매터 퍼징 | `fuzzing.yml` |
| 벤치마크 (`benchmarks/`) | `decorator_benchmark`, `logger_benchmarks` | `benchmarks.yml` |

## 새니타이저 결과

| 새니타이저 | 플랫폼 | 워크플로우 | 검사 범위 |
|-----------|--------|-----------|----------|
| AddressSanitizer | Linux GCC | `sanitizers.yml` | 메모리 누수 및 경계 오류 |
| ThreadSanitizer | Linux GCC | `sanitizers.yml` | 데이터 경쟁 검증 |
| UndefinedBehaviorSanitizer | Linux Clang | `sanitizers.yml` | 정의되지 않은 동작 검증 |

## 빌드 시간 분석

### 평균 빌드 시간
| 구성 | 클린 빌드 | 증분 빌드 | 캐시 적중률 |
|------|----------|----------|------------|
| Debug | - | - | vcpkg 캐시 |
| Release | - | - | vcpkg 캐시 |
| RelWithDebInfo | - | - | vcpkg 캐시 |

## 의존성 상태

### 외부 의존성
| 라이브러리 | 버전 | 용도 | 비고 |
|-----------|------|------|------|
| `common_system` | `1.0.0` | 필수 기반 인터페이스 | `KCENON_WITH_COMMON_SYSTEM=ON` |
| `thread_system` | `1.0.0` | 선택적 스레드 풀 | `KCENON_WITH_THREAD_SYSTEM=OFF` |
| OpenSSL | `3.0+` (오버라이드 `3.4.1`) | 암호화 및 HMAC 무결성 | `OpenSSL::Crypto` 무조건 링크 |
| GoogleTest | `1.17.0` | 유닛/통합 테스트 | `BUILD_TESTS=ON` |

## CI/CD 파이프라인 상태

### 워크플로우 목록
| 워크플로우 | 트리거 | 용도 |
|-----------|--------|------|
| `ci.yml` | push, pull_request | Ubuntu/macOS/Windows 빌드 및 테스트 |
| `sanitizers.yml` | push, pull_request | ASan / TSan / UBSan 검증 |
| `coverage.yml` | push, pull_request | 코드 커버리지 리포트 |
| `static-analysis.yml` | push, pull_request | clang-tidy 및 cppcheck |
| `doc-audit.yml` | pull_request (문서 변경) | `readme_lint`, `doc_audit` 게이트 |
| `build-Doxygen.yaml` | push, pull_request | Doxygen 문서 생성 및 배포 |

## 빠른 링크

- [GitHub 저장소](https://github.com/kcenon/logger_system)
- [생성된 문서](https://kcenon.github.io/logger_system/)
- [이슈 트래커](https://github.com/kcenon/logger_system/issues)
- [Pull Requests](https://github.com/kcenon/logger_system/pulls)
- [GitHub Actions](https://github.com/kcenon/logger_system/actions)

## 대시보드 업데이트

**최종 업데이트**: 2026-12-21
**업데이트 주기**: CI 워크플로우 실행 시 자동 갱신
**데이터 보존 기간**: 90일

---

*실시간 워크플로우 실행 상태는 [GitHub Actions 페이지](https://github.com/kcenon/logger_system/actions)를 참조하세요.*
