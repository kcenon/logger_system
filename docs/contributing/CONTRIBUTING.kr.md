---
doc_id: "LOG-PROJ-008"
doc_title: "Logger System 기여하기"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "PROJ"
---

> **Language:** [English](CONTRIBUTING.md) | **한국어**

# Logger System 기여하기

> **SSOT**: This document is the single source of truth for **Logger System 기여하기**.

Logger System에 기여해 주셔서 감사합니다! 이 문서는 기여자를 위한 개발 환경 설정, 코드 스타일, 테스트 및 Pull Request 절차를 안내합니다.

## 목차
- [행동 강령](#행동-강령)
- [시작하기](#시작하기)
- [개발 프로세스](#개발-프로세스)
- [코드 스타일](#코드-스타일)
- [테스트](#테스트)
- [문서화](#문서화)
- [변경사항 제출](#변경사항-제출)

## 행동 강령

이 프로젝트는 행동 강령([CODE_OF_CONDUCT.md](../../CODE_OF_CONDUCT.md))을 준수합니다. 모든 참여자는 다음을 지켜야 합니다:
- 환영하고 포용적인 언어 사용
- 서로 다른 관점과 경험 존중
- 건설적인 비판 수용
- 커뮤니티에 최선이 되는 방향 지향
- 다른 구성원에 대한 공감 표현

## 시작하기

1. **저장소 포크 및 클론**
   ```bash
   git clone https://github.com/kcenon/logger_system.git
   cd logger_system
   ```

2. **작업 브랜치 생성**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **개발 환경 구성**
   ```bash
   cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug -DBUILD_TESTS=ON -DBUILD_BENCHMARKS=ON
   cmake --build build --parallel
   ```

4. **테스트 실행**
   ```bash
   ctest --test-dir build --output-on-failure
   ```

## 개발 프로세스

### 1. 시작 전 확인사항

- 기존 이슈 및 Pull Request 검색
- 대규모 변경은 먼저 이슈를 생성해 방향 논의
- 프로젝트 아키텍처와 방향성 부합 여부 확인

### 2. 변경사항 작성

- 기존 코드 스타일 준수
- 명확한 Conventional Commits 메시지 작성
- 새 기능에 대한 유닛 테스트 추가
- 관련 문서 및 예제 업데이트
- 모든 테스트 및 린터 통과 확인

### 3. 커밋 메시지 형식

Conventional Commits 규칙을 따릅니다:

```text
type(scope): description

[optional body]

[optional footer(s)]
```

주요 타입:
- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포매팅 등 스타일 변경
- `refactor`: 기능 변경 없는 리팩토링
- `perf`: 성능 개선
- `test`: 테스트 추가 및 수정
- `build`: 빌드 시스템 변경
- `ci`: CI 구성 변경
- `chore`: 기타 유지보수 작업

예시:
```text
feat(writer): add rotating file writer

Implement a file writer that automatically rotates files based on size.
Includes configuration for max file size and number of backups.

Closes #123
```

## 코드 스타일

### C++ 가이드라인

수정된 Google C++ 스타일 가이드를 따릅니다:
- 들여쓰기: 스페이스 4칸
- 네이밍: 모든 식별자에 `snake_case` 사용
- 여는 중괄호(`{`)는 같은 줄에 배치
- 제어문에는 항상 중괄호 사용

### 코드 포매팅

프로젝트 루트의 `.clang-format` 설정으로 `clang-format`을 실행하세요:

```bash
# 단일 파일 포매팅
clang-format -i src/core/logger.cpp

# 전체 소스 포매팅
./scripts/format_code.sh
```

### 네이밍 규칙

```cpp
namespace kcenon::logger {

class my_writer : public base_writer {
private:
    int member_variable_;
    static constexpr int CONSTANT_VALUE = 42;

public:
    void public_method();

private:
    void private_method();
};

void free_function();

} // namespace kcenon::logger
```

## 테스트

### 유닛 테스트

모든 신규 코드는 유닛 테스트를 포함해야 합니다:

```cpp
TEST(LoggerTest, AsyncLogging) {
    auto log = std::make_shared<logger>(true);
    auto mock = std::make_unique<mock_writer>();
    auto* raw_mock = mock.get();
    log->add_writer(std::move(mock));

    log->start();
    log->log(log_level::info, "Test message");
    log->stop();

    EXPECT_EQ(raw_mock->message_count(), 1);
}
```

### 테스트 실행

```bash
# 전체 테스트 실행
ctest --test-dir build --output-on-failure

# 특정 테스트 실행
ctest --test-dir build -R LoggerTest

# 상세 로그 출력
ctest --test-dir build -V
```

### 벤치마크

성능에 민감한 변경은 Google Benchmark 케이스를 포함하세요:

```cpp
static void BM_AsyncLogging(benchmark::State& state) {
    auto log = std::make_shared<logger>(true, state.range(0));
    log->add_writer(std::make_unique<null_writer>());
    log->start();

    for (auto _ : state) {
        log->log(log_level::info, "Benchmark message");
    }

    log->stop();
}
BENCHMARK(BM_AsyncLogging)->Range(1024, 65536);
```

## 문서화

### 코드 문서화

공개 헤더에는 Doxygen 스타일 주석을 작성합니다:

```cpp
/**
 * @brief High-performance asynchronous logger
 *
 * This logger provides thread-safe logging with multiple output
 * destinations and configurable filtering.
 *
 * @see base_writer for creating custom outputs
 */
class logger : public common::interfaces::ILogger {
public:
    explicit logger(bool async = true, std::size_t buffer_size = 8192);
};
```

### 문서 업데이트 체크리스트

기능을 추가하거나 변경할 때:
1. 관련 영문/한국어 문서를 함께 업데이트하세요.
2. 필요 시 `examples/`에 실행 가능한 예제를 추가하세요.
3. API 변경 시 `docs/API_REFERENCE*.md`를 갱신하세요.
4. 성능 특성이 변하면 `docs/BENCHMARKS.md` 및 `docs/performance/BASELINE.md`를 확인하세요.
5. `python3 scripts/readme_lint.py` 및 `python3 scripts/conformance_lint.py --root .`가 통과하는지 확인하세요.

## 변경사항 제출

### Pull Request 절차

1. **원본 저장소와 동기화**
   ```bash
   git remote add upstream https://github.com/kcenon/logger_system.git
   git fetch upstream
   git rebase upstream/main
   ```

2. **브랜치 푸시**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Pull Request 생성**
   - 명확하고 설명적인 제목 사용
   - 관련 이슈 번호 연결 (`Closes #<번호>`)
   - 변경 배경, 내용, 테스트 방법 명시
   - 호환성 변경(Breaking changes)이 있으면 명시

4. **PR 체크리스트**
   - [ ] 코드 스타일 및 `clang-format` 준수
   - [ ] 자가 리뷰 완료
   - [ ] 유닛 테스트 추가 및 전체 통과
   - [ ] 관련 문서 업데이트
   - [ ] 새로운 컴파일러 경고 없음

### 리뷰 프로세스

- 최소 1명 이상의 메인테이너 리뷰 필요
- 모든 CI 체크(`ci.yml`, `sanitizers.yml`, `doc-audit.yml` 등) 통과 필수
- 리뷰 피드백에 신속히 대응
- Squash merge 정책 준수

## 질문 및 문의

궁금한 점이 있다면:
- [문서 색인](../README.kr.md) 확인
- [GitHub Issues](https://github.com/kcenon/logger_system/issues)에 질문 등록

기여에 감사드립니다!

---

*Last Updated: 2026-12-21*
