---
doc_id: "LOG-GUID-017"
doc_title: "Logger System 모범 사례 가이드"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "GUID"
---

> **Language:** [English](BEST_PRACTICES.md) | **한국어**

# Logger System 모범 사례 가이드

> **SSOT**: This document is the single source of truth for **Logger System 모범 사례 가이드**.

## 목차
1. [설계 원칙](#설계-원칙)
2. [구성 모범 사례](#구성-모범-사례)
3. [성능 가이드라인](#성능-가이드라인)
4. [오류 처리](#오류-처리)
5. [보안 고려사항](#보안-고려사항)
6. [테스팅 전략](#테스팅-전략)
7. [프로덕션 배포](#프로덕션-배포)
8. [흔한 실수](#흔한-실수)

## 설계 원칙

### 1. 단일 책임 원칙 (SRP)
로거 인스턴스마다 명확한 단일 역할을 부여하세요:

```cpp
// 권장: 관심사별 로거 분리
auto app_logger = create_logger("application");
auto audit_logger = create_logger("audit");
auto perf_logger = create_logger("performance");

// 지양: 모든 용도에 단일 전역 로거 사용
auto single_logger = create_logger("everything");
```

### 2. 의존성 주입 (DI)
전역 상태에 직접 접근하는 대신 인터페이스(`common::interfaces::ILogger` 또는 `std::shared_ptr<logger>`)를 주입하세요:

```cpp
// 권장: 생성자 주입
class DatabaseService {
    std::shared_ptr<common::interfaces::ILogger> logger_;
public:
    explicit DatabaseService(std::shared_ptr<common::interfaces::ILogger> logger)
        : logger_(std::move(logger)) {}
};
```

### 3. 인터페이스 분리 원칙 (ISP)
라이터만 필요한 함수에는 `log_writer_interface&` 등 최소 인터페이스를 전달하세요:

```cpp
void process_data(kcenon::logger::log_writer_interface& writer);
```

## 구성 모범 사례

### 환경별 구성

```cpp
// 개발 환경 구성
auto create_dev_logger() {
    return logger_builder()
        .for_environment(deployment_env::development)
        .add_writer("console", std::make_unique<console_writer>())
        .build();
}

// 프로덕션 환경 구성
auto create_prod_logger() {
    return logger_builder()
        .for_environment(deployment_env::production)
        .with_async(true)
        .with_min_level(log_level::info)
        .add_writer("file", std::make_unique<rotating_file_writer>(
            "/var/log/app.log", 100 * 1024 * 1024, 10))
        .build();
}
```

### 구성 검증

빌드 전 `logger_config::validate()` 또는 `logger_builder::validate()`로 버퍼 크기, 큐 용량, 로테이션 정책을 검증하세요:

```cpp
auto check = builder.validate();
if (check.is_err()) {
    std::cerr << "Invalid logger config: " << check.error().message << "\n";
}
```

### 동적 재구성

`logger->set_level(level)`은 런타임에 스레드 안전하게 최소 로그 레벨을 조정할 수 있습니다.

## 성능 가이드라인

### 1. 할당 최소화
- 고정 문자열은 `std::string_view` 오버로드를 사용하세요.
- `logger->log_structured()`와 `small_string<256>` SSO 버퍼를 활용하여 불필요한 문자열 복사를 줄이세요.

### 2. 지연 평가 (`is_enabled`)
비용이 큰 디버그 정보 직렬화는 반드시 레벨 확인 후에 수행하세요:

```cpp
if (log->is_enabled(log_level::debug)) {
    auto debug_info = collect_expensive_debug_info();
    log->log(log_level::debug, debug_info);
}
```

### 3. 배치 및 데코레이터 조합 (`writer_builder`)
고처리량 워크로드에서는 `writer_builder`로 버퍼링과 비동기를 조합하세요:

```cpp
auto writer = writer_builder()
    .file("app.log")
    .buffered(500)
    .async(20000)
    .build();
```

### 4. 비동기 큐 오버플로 정책
메트릭 유실 허용 범위와 백프레셔 요구사항에 맞게 `overflow_policy` (`drop_newest`, `drop_oldest`, `block`)를 명시적으로 선택하세요.

## 오류 처리

### 우아한 성능 저하 (Graceful Degradation)
- 모든 쓰기(`write()`)와 빌더(`build()`)는 예외 대신 `common::VoidResult` / `result<T>`를 반환합니다.
- 주 라이터의 `is_healthy()`가 `false`를 반환할 경우 보조 라이터 또는 `stderr` 폴백 경로를 구성할 수 있습니다.
- `logger_builder::with_error_handler(...)`를 등록해 비동기 소비 스레드의 오류를 추적하세요.

## 보안 고려사항

1. **민감 데이터 마스킹**: `security::log_sanitizer`를 사용하여 비밀번호, 토큰, 신용카드 번호 등 PII가 로그에 평문 기록되지 않도록 차단하세요.
2. **경로 검증**: `security::path_validator`로 사용자 입력 경로의 디렉토리 트래버설(`../`)을 방지하세요.
3. **로그 인젝션 방지**: 줄바꿈/제어 문자 이스케이프를 적용하고 `json_formatter` / `logfmt_formatter`의 제어 문자 정제 기능을 활용하세요.
4. **암호화 및 무결성**: 민감 로그는 `encrypted_writer`(AES-256-GCM)와 `secure_key_storage`를 사용하고, 변조 탐지가 필요할 때 `rotating_file_writer`의 HMAC-SHA256 무결성 정책을 활성화하세요. 자세한 내용은 [보안 가이드](SECURITY.kr.md)를 참조하세요.

## 테스팅 전략

1. **모의(Mock) `ILogger` 사용**: 비즈니스 로직 단위 테스트에서는 `common::interfaces::ILogger`를 구현한 인메모리 목 로거를 주입해 로그 메시지와 레벨을 단언하세요.
2. **동시성 검증**: 다중 생산자 스레드 스트레스 테스트 및 ThreadSanitizer(`TSan`)로 락 순서와 데이터 경쟁을 검증하세요.
3. **성능 회귀 검증**: 실제 릴리스 빌드(`-O3 -DNDEBUG`)에서 `decorator_benchmark` / `logger_benchmarks`를 실행하여 기준선과 비교하세요.

## 프로덕션 배포

1. **모니터링 통합**: `enable_metrics_collection(true)`를 통해 큐 사용률과 드롭 카운트를 관찰하세요.
2. **로그 로테이션 정책**: `rotating_file_writer`로 파일당 최대 크기와 보관 파일 수(또는 일/시간 단위 주기)를 설정하세요.
3. **우아한 종료**: 프로세스 종료 시 `logger->flush()` 및 `logger->stop()`을 호출하여 비동기 큐의 잔여 로그를 완전히 기록하고 스레드를 조인하세요. 크래시 안전성이 필요하면 `crash_safe_logger`와 `hybrid_writer`를 조합하세요.

## 흔한 실수

### 1. 콜백 수명 주기 오류 (순환 참조)
에러 핸들러나 분석기 콜백에 `std::shared_ptr<Service>`를 직접 캡처하면 로거와 서비스 간 순환 참조로 메모리 누수가 발생할 수 있습니다. 콜백에서는 반드시 `std::weak_ptr`를 캡처하세요:

```cpp
std::weak_ptr<my_service> weak_self = shared_from_this();
builder.with_error_handler([weak_self](const logger_error_code& code) {
    if (auto self = weak_self.lock()) {
        self->handle_error(code);
    }
});
```

### 2. 외부 뮤텍스 보유 중 로깅 (데드락 위험)
사용자 뮤텍스를 잠근 상태에서 동기 로거 또는 `flush()`를 호출하면 락 순서 역전 위험이 있으므로, 가능하면 락 범위 밖에서 로깅하거나 비동기 로거를 사용하세요.

### 3. 핫 패스에서의 동기 I/O 및 문자열 결합
고빈도 루프에서 매 반복마다 동기 디스크 쓰기나 `std::string` `+` 결합을 수행하지 말고, 비동기 모드와 `std::format` / `log_structured()`를 사용하세요.

---

*Last Updated: 2026-12-21*
