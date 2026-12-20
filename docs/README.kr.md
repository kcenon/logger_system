---
doc_id: "LOG-GUID-003"
doc_title: "Logger System 문서"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "GUID"
---

> **Language:** [English](README.md) | **한국어**

# Logger System 문서

> **SSOT**: This document is the single source of truth for **Logger System 문서**.

고성능, 스레드 안전한 C++20 로깅 프레임워크인 `logger_system` (`1.0.0`)의 종합 문서에 오신 것을 환영합니다.

## 문서 구조

### 핵심 문서
- **[README.md](../README.md)** ([한국어](../README.kr.md)) - 프로젝트 개요, 기능 및 빠른 시작
- **[API_REFERENCE.md](API_REFERENCE.md)** ([한국어](API_REFERENCE.kr.md)) - 예제가 포함된 완전한 API 문서
- **[ARCHITECTURE.md](ARCHITECTURE.md)** ([한국어](ARCHITECTURE.kr.md)) - 아키텍처 및 에코시스템 통합 개요
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** ([한국어](PROJECT_STRUCTURE.kr.md)) - 디렉토리 구조 및 모듈 구성
- **[BENCHMARKS.md](BENCHMARKS.md)** ([한국어](BENCHMARKS.kr.md)) - 벤치마크 결과 및 방법론
- **[BASELINE.md](performance/BASELINE.md)** ([한국어](performance/BASELINE.kr.md)) - Tier 2 성능 기준선 메트릭
- **[CHANGELOG.md](../CHANGELOG.md)** - 버전 히스토리 및 릴리스 노트
- **[CONTRIBUTING.md](contributing/CONTRIBUTING.md)** ([한국어](contributing/CONTRIBUTING.kr.md)) - 기여 가이드라인
- **[SECURITY.md](guides/SECURITY.md)** ([한국어](guides/SECURITY.kr.md)) - 보안 고려사항 및 보고
- **[ECOSYSTEM.md](ECOSYSTEM.md)** - 14개 저장소 kcenon 에코시스템 의존성 맵

### 가이드 (`docs/guides/`)
시작하기 및 모범 사례를 위한 필수 가이드:

- **[GETTING_STARTED.md](guides/GETTING_STARTED.md)** ([한국어](guides/GETTING_STARTED.kr.md)) - 단계별 설정 및 기본 사용법
- **[BEST_PRACTICES.md](guides/BEST_PRACTICES.md)** ([한국어](guides/BEST_PRACTICES.kr.md)) - 모범 사례 패턴 및 권장사항
- **[MIGRATION_GUIDE.md](guides/MIGRATION_GUIDE.md)** ([한국어](guides/MIGRATION_GUIDE.kr.md)) - 이전 버전에서 마이그레이션
- **[PERFORMANCE.md](guides/PERFORMANCE.md)** ([한국어](guides/PERFORMANCE.kr.md)) - 성능 분석 및 최적화

### 고급 주제 (`docs/advanced/`)
고급 사용자 및 기여자를 위한 심층 문서:

- **[ASYNC_WRITERS.md](advanced/ASYNC_WRITERS.md)** ([한국어](advanced/ASYNC_WRITERS.kr.md)) - 비동기 라이터 구현체 가이드
- **[CRITICAL_LOGGING_QUICK_START.md](advanced/CRITICAL_LOGGING_QUICK_START.md)** ([한국어](advanced/CRITICAL_LOGGING_QUICK_START.kr.md)) - 크리티컬 로깅 빠른 시작
- **[CRITICAL_LOG_PREVENTION.md](advanced/CRITICAL_LOG_PREVENTION.md)** ([한국어](advanced/CRITICAL_LOG_PREVENTION.kr.md)) - 크리티컬 로그 손실 방지 가이드
- **[CUSTOM_WRITERS.md](advanced/CUSTOM_WRITERS.md)** ([한국어](advanced/CUSTOM_WRITERS.kr.md)) - 커스텀 로그 작성기 생성
- **[CI_CD_DASHBOARD.md](advanced/CI_CD_DASHBOARD.md)** ([한국어](advanced/CI_CD_DASHBOARD.kr.md)) - 빌드 및 지속적 통합

## 빠른 탐색

### 신규 사용자
1. 프로젝트 개요를 위해 **[README.kr.md](../README.kr.md)**부터 시작하세요
2. 설정을 위해 **[GETTING_STARTED.md](guides/GETTING_STARTED.md)** ([한국어](guides/GETTING_STARTED.kr.md))를 따라하세요
3. 상세한 API 사용법은 **[API_REFERENCE.md](API_REFERENCE.md)** ([한국어](API_REFERENCE.kr.md))를 참조하세요

### 기존 사용자
1. 최근 변경사항은 **[CHANGELOG.md](../CHANGELOG.md)**를 확인하세요
2. 업그레이드 시 **[MIGRATION_GUIDE.md](guides/MIGRATION_GUIDE.md)** ([한국어](guides/MIGRATION_GUIDE.kr.md))를 사용하세요
3. 최적 사용법은 **[BEST_PRACTICES.md](guides/BEST_PRACTICES.md)** ([한국어](guides/BEST_PRACTICES.kr.md))를 참조하세요

### 기여자
1. 가이드라인을 위해 **[CONTRIBUTING.md](contributing/CONTRIBUTING.md)** ([한국어](contributing/CONTRIBUTING.kr.md))를 읽으세요
2. 구현 세부사항은 **[ARCHITECTURE.md](ARCHITECTURE.md)** ([한국어](ARCHITECTURE.kr.md))를 학습하세요
3. 확장 패턴은 **[CUSTOM_WRITERS.md](advanced/CUSTOM_WRITERS.md)** ([한국어](advanced/CUSTOM_WRITERS.kr.md))를 탐색하세요

### 성능 엔지니어
1. 벤치마크는 **[BENCHMARKS.md](BENCHMARKS.md)** ([한국어](BENCHMARKS.kr.md)) 및 **[BASELINE.md](performance/BASELINE.md)** ([한국어](performance/BASELINE.kr.md))를 검토하세요
2. 설계 결정은 **[ARCHITECTURE.md](ARCHITECTURE.md)** ([한국어](ARCHITECTURE.kr.md))를 확인하세요
3. 최적화 팁은 **[PERFORMANCE.md](guides/PERFORMANCE.md)** ([한국어](guides/PERFORMANCE.kr.md))를 참조하세요

## 문서 유지관리

이 문서 구조는 다음을 위해 구성되었습니다:
- **중복 제거**: 각 주제에 대한 단일 진실 공급원 (`docs/README.md` SSOT 레지스트리)
- **탐색 개선**: 명확한 분류 및 논리적 흐름
- **사용성 향상**: 역할 기반 진입점 및 상호 참조

## 외부 리소스

- **[GitHub 저장소](https://github.com/kcenon/logger_system)** - 소스 코드 및 이슈
- **[common_system](https://github.com/kcenon/common_system)** - 기반 인터페이스(`ILogger`, `Result<T>`)
- **[thread_system](https://github.com/kcenon/thread_system)** - 선택적 비동기 스레드 풀 통합
- **[에코시스템 통합](ECOSYSTEM.md)** - 14개 저장소 kcenon 에코시스템 토폴로지
- **[생성된 문서](https://kcenon.github.io/logger_system/)** - Doxygen API 문서 (GitHub Pages)

## 도움 및 지원

- **이슈**: [GitHub Issues](https://github.com/kcenon/logger_system/issues)에서 버그 보고 및 기능 요청
- **토론**: [GitHub Discussions](https://github.com/kcenon/logger_system/discussions)에서 유지보수 지원 및 질문
- **보안**: **[SECURITY.md](guides/SECURITY.md)** ([한국어](guides/SECURITY.kr.md)) 가이드라인에 따라 보안 이슈 보고

---

*Last Updated: 2026-12-21 - logger_system 1.0.0*
