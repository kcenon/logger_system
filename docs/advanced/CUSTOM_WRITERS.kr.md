---
doc_id: "LOG-GUID-012"
doc_title: "커스텀 작성기 생성"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "GUID"
---

> **Language:** [English](CUSTOM_WRITERS.md) | **한국어**

# 커스텀 작성기 생성

> **SSOT**: This document is the single source of truth for **커스텀 작성기 생성**.

이 가이드는 Logger System에서 다양한 출력 대상으로 로그를 전송하기 위한 커스텀 작성기(Writer) 구현 방법을 설명합니다.

## 개요

라이터(Writer)는 로그 메시지의 실제 출력을 담당합니다. Logger System은 `log_writer_interface`, `base_writer`, `thread_safe_writer`, `decorator_writer_base`로 이어지는 확장 가능한 계층 구조를 제공합니다.

## 라이터 계층 구조

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagrams/writer-decorator-hierarchy-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagrams/writer-decorator-hierarchy.svg">
  <img src="../assets/diagrams/writer-decorator-hierarchy.svg" alt="라이터 및 데코레이터 조합 계층 구조">
</picture>

> **참고**: 라이터는 타입 태그(`sync_writer_tag`, `async_writer_tag`, `decorator_writer_tag`, `composite_writer_tag`)로 분류됩니다. 자세한 내용은 [Writer Hierarchy](WRITER_HIERARCHY.md) 및 [Writer Selection Guide](WRITER_SELECTION_GUIDE.md)를 참조하세요.

## 권장 방식: `thread_safe_writer` 상속 (v1.3.0+)

대부분의 동기식 커스텀 라이터는 `base_writer` 대신 `thread_safe_writer`를 상속하는 것이 권장됩니다:
- **자동 스레드 안전성**: 기반 클래스가 뮤텍스 잠금을 자동 처리
- **일관된 동기화 전략**: 모든 라이터가 동일한 락 정책 공유
- **보일러플레이트 감소**: 수동 락 관리 불필요
- **Template Method 패턴**: `write_entry_impl()` 및 `flush_impl()`만 구현

```cpp
#include <kcenon/logger/writers/thread_safe_writer.h>
#include <iostream>

class my_custom_writer : public kcenon::logger::thread_safe_writer {
public:
    my_custom_writer() : thread_safe_writer() {}

    std::string get_name() const override { return "my_custom"; }

protected:
    // 기반 클래스가 뮤텍스를 이미 보유한 상태에서 호출됩니다.
    common::VoidResult write_entry_impl(const kcenon::logger::log_entry& entry) override {
        std::cout << format_entry(entry) << "\n";
        return common::ok();
    }

    common::VoidResult flush_impl() override {
        std::cout.flush();
        return common::ok();
    }
};
```

### `thread_safe_writer`의 장점

1. **뮤텍스 보일러플레이트 제거**: 출력 로직에만 집중 가능
2. **락 누락 방지**: 공개 `write()` / `flush()` 메서드가 `final`로 잠금 보장
3. **데드락 예방**: 락 보유 범위가 명확히 정의됨
4. **RAII 보장**: 예외 발생 시에도 뮤텍스 안전 해제

## 기본 라이터 인터페이스 (`base_writer`)

비동기, 배칭 또는 커스텀 동기화가 필요한 고급 사례에서는 `base_writer` 또는 `decorator_writer_base`를 직접 상속합니다:

```cpp
class base_writer : public log_writer_interface {
public:
    virtual ~base_writer() = default;

    common::VoidResult write(const log_entry& entry) override = 0;
    common::VoidResult flush() override = 0;

    virtual void set_use_color(bool use_color);
    bool is_use_color() const;

protected:
    std::string format_entry(const log_entry& entry) const;
};
```

## 구현 예제

### 1. 간단한 파일 라이터 (`thread_safe_writer` 사용)

```cpp
#include <kcenon/logger/writers/thread_safe_writer.h>
#include <kcenon/logger/utils/error_handling_utils.h>
#include <fstream>
#include <stdexcept>

class simple_file_writer : public kcenon::logger::thread_safe_writer {
private:
    std::ofstream file_;
    std::string filename_;

public:
    explicit simple_file_writer(const std::string& filename)
        : filename_(filename) {
        file_.open(filename_, std::ios::app);
        if (!file_.is_open()) {
            throw std::runtime_error("Failed to open log file: " + filename);
        }
    }

    ~simple_file_writer() override {
        if (file_.is_open()) {
            file_.close();
        }
    }

    std::string get_name() const override { return "simple_file"; }

protected:
    common::VoidResult write_entry_impl(const kcenon::logger::log_entry& entry) override {
        file_ << format_entry(entry) << '\n';
        if (!file_.good()) {
            return kcenon::logger::make_logger_void_result(
                kcenon::logger::logger_error_code::file_write_failed,
                "Failed to write to file: " + filename_);
        }
        return common::ok();
    }

    common::VoidResult flush_impl() override {
        file_.flush();
        return common::ok();
    }
};

// 사용
logger->add_writer(std::make_unique<simple_file_writer>("application.log"));
```

> **참고**: 내장 `file_writer`와 `rotating_file_writer`는 64 KiB 스트림 버퍼, 바이트 카운팅, 크기/시간 기반 로테이션 및 HMAC-SHA256 무결성 정책을 추가로 제공합니다.

### 2. 커스텀 회전 파일 라이터 (`base_writer` 사용)

```cpp
class custom_rotating_writer : public kcenon::logger::base_writer {
private:
    std::ofstream file_;
    std::mutex mutex_;
    std::string base_filename_;
    std::size_t max_size_;
    std::size_t current_size_{0};
    int file_index_{0};

    void rotate() {
        file_.close();
        std::string rotated = base_filename_ + "." + std::to_string(file_index_++);
        std::rename(base_filename_.c_str(), rotated.c_str());
        file_.open(base_filename_, std::ios::app);
        current_size_ = 0;
    }

public:
    custom_rotating_writer(const std::string& filename, std::size_t max_size)
        : base_filename_(filename), max_size_(max_size) {
        file_.open(filename, std::ios::app);
    }

    std::string get_name() const override { return "custom_rotating"; }

    common::VoidResult write(const kcenon::logger::log_entry& entry) override {
        std::string formatted = format_entry(entry);
        std::lock_guard<std::mutex> lock(mutex_);
        if (current_size_ + formatted.size() + 1 > max_size_) {
            rotate();
        }
        file_ << formatted << '\n';
        current_size_ += formatted.size() + 1;
        return common::ok();
    }

    common::VoidResult flush() override {
        std::lock_guard<std::mutex> lock(mutex_);
        file_.flush();
        return common::ok();
    }
};
```

### 3. 네트워크 소켓 라이터

원격 로그 서버로 전송하는 커스텀 라이터는 `write()` 내부에서 `format_entry(entry)`로 포매팅한 뒤 소켓 `send()`를 수행하고, Windows 지원을 위해 `_WIN32` 분기에서 WinSock 초기화 및 `closesocket()`을 처리합니다.

### 4. 데이터베이스 라이터 (SQLite 예시)

SQLite 등 데이터베이스 싱크를 구현할 때는 `thread_safe_writer`를 상속하고 생성자에서 `sqlite3_prepare_v2()`로 `INSERT` 문을 준비한 뒤 `write_entry_impl()`에서 파라미터를 바인딩합니다. 고처리량 환경에서는 `batch_writer`로 감싸 트랜잭션 단위로 커밋하는 것이 효율적입니다.

## 고급 패턴

### 1. 데코레이터 필터링 라이터 (`decorator_writer_base`)

```cpp
#include <kcenon/logger/writers/decorator_writer_base.h>

class custom_filtering_decorator : public kcenon::logger::decorator_writer_base {
private:
    std::function<bool(const kcenon::logger::log_entry&)> predicate_;

public:
    custom_filtering_decorator(
        std::unique_ptr<kcenon::logger::log_writer_interface> inner,
        std::function<bool(const kcenon::logger::log_entry&)> predicate)
        : decorator_writer_base(std::move(inner), "custom_filter")
        , predicate_(std::move(predicate)) {}

    common::VoidResult write(const kcenon::logger::log_entry& entry) override {
        if (predicate_(entry)) {
            return wrapped().write(entry);
        }
        return common::ok();
    }
};
```

### 2. 비동기 라이터 래퍼 (`async_writer` / `writer_builder`)

임의의 커스텀 라이터를 비동기화하려면 `async_writer` 또는 `writer_builder`를 사용합니다. 자세한 내용은 [비동기 라이터 가이드](ASYNC_WRITERS.kr.md)를 참조하세요.

```cpp
#include <kcenon/logger/builders/writer_builder.h>

auto writer = kcenon::logger::writer_builder()
    .custom(std::make_unique<my_custom_writer>())
    .buffered(100)
    .async(10000)
    .build();
```

## 올바른 기반 클래스 선택

| 기반 클래스 | 적합한 사용 사례 |
|-------------|-----------------|
| `thread_safe_writer` | 파일, 콘솔, DB 등 단순 동기 I/O 라이터 (**권장**) |
| `decorator_writer_base` | 기존 라이터를 감싸 필터링/변환/버퍼링 기능을 추가하는 데코레이터 |
| `base_writer` | 자체 스레딩, 락프리 큐 또는 특수 동기화가 필요한 라이터 |

## 모범 사례

1. **`thread_safe_writer` 우선 사용**: 단순 출력 대상에는 보일러플레이트 없이 스레드 안전성을 확보할 수 있습니다.
2. **오류 처리 계약 준수**: 실패 시 `make_logger_void_result(...)`로 명확한 `logger_error_code`를 반환하세요.
3. **I/O 배칭**: 파일/네트워크 라이터는 락 외부에서 포매팅하고 배치 쓰기를 통해 시스템 콜 횟수를 줄이세요.
4. **RAII 리소스 관리**: 파일 핸들, 소켓, DB 커넥션은 소멸자에서 안전하게 플러시 및 해제하고 `flush()`는 멱등성을 유지하세요.
5. **보안 고려**: 민감 정보 마스킹(`log_sanitizer`)과 경로 검증(`path_validator`)을 연계하세요.

## 커스텀 라이터 테스트

```cpp
void test_custom_writer(std::unique_ptr<kcenon::logger::log_writer_interface> writer) {
    // 기본 쓰기 및 레벨별 검증
    for (auto lvl : {log_level::trace, log_level::debug, log_level::info,
                     log_level::warn, log_level::error, log_level::fatal}) {
        kcenon::logger::log_entry entry(lvl, "Level test");
        ASSERT_TRUE(writer->write(entry).is_ok());
    }

    // 멀티스레드 동시 쓰기 검증
    std::vector<std::thread> threads;
    for (int i = 0; i < 10; ++i) {
        threads.emplace_back([&writer, i]() {
            for (int j = 0; j < 100; ++j) {
                kcenon::logger::log_entry entry(
                    log_level::info, "Thread " + std::to_string(i));
                writer->write(entry);
            }
        });
    }
    for (auto& t : threads) {
        t.join();
    }
    ASSERT_TRUE(writer->flush().is_ok());
}
```

---

*Last Updated: 2026-12-21*
