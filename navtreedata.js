/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "Logger System", "index.html", [
    [ "System Overview", "index.html#overview", null ],
    [ "Key Features", "index.html#features", null ],
    [ "Architecture Diagram", "index.html#architecture", null ],
    [ "Learning Resources", "index.html#learning", null ],
    [ "Quick Start", "index.html#quickstart", null ],
    [ "Installation", "index.html#installation", [
      [ "CMake FetchContent (Recommended)", "index.html#install_fetchcontent", null ],
      [ "vcpkg", "index.html#install_vcpkg", null ]
    ] ],
    [ "Module Overview", "index.html#modules", null ],
    [ "Examples", "index.html#examples", null ],
    [ "Related Systems", "index.html#related", null ],
    [ "README", "md_README.html", [
      [ "Logger System", "md_README.html#autotoc_md0", [
        [ "Overview", "md_README.html#autotoc_md1", null ],
        [ "Key Features", "md_README.html#autotoc_md2", null ],
        [ "Quick Start", "md_README.html#autotoc_md3", [
          [ "Requirements", "md_README.html#autotoc_md4", [
            [ "Optional Feature Dependencies", "md_README.html#autotoc_md5", null ],
            [ "Development and Benchmark Dependencies", "md_README.html#autotoc_md6", null ],
            [ "Dependency Flow", "md_README.html#autotoc_md7", null ]
          ] ],
          [ "Installation via vcpkg", "md_README.html#autotoc_md8", null ],
          [ "Building from Source", "md_README.html#autotoc_md9", null ],
          [ "Basic Usage Example", "md_README.html#autotoc_md10", null ]
        ] ],
        [ "Build Options", "md_README.html#autotoc_md11", [
          [ "Running Specific Tests", "md_README.html#autotoc_md12", null ]
        ] ],
        [ "Ecosystem Integration", "md_README.html#autotoc_md13", null ],
        [ "Project Layout", "md_README.html#autotoc_md14", null ],
        [ "Documentation", "md_README.html#autotoc_md15", null ],
        [ "Contributing & License", "md_README.html#autotoc_md16", null ]
      ] ]
    ] ],
    [ "Security Policy", "md_SECURITY.html", [
      [ "Supported Versions", "md_SECURITY.html#autotoc_md18", null ],
      [ "Reporting a Vulnerability", "md_SECURITY.html#autotoc_md19", [
        [ "What to Include", "md_SECURITY.html#autotoc_md20", null ],
        [ "Response Timeline", "md_SECURITY.html#autotoc_md21", null ],
        [ "After Reporting", "md_SECURITY.html#autotoc_md22", null ]
      ] ],
      [ "Security Best Practices", "md_SECURITY.html#autotoc_md23", null ]
    ] ],
    [ "ADR-001-decorator-pattern-adoption", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html", [
      [ "ADR-001: Decorator Pattern for Writer Composition", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md29", [
        [ "autotoc_md27", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md27", null ],
        [ "category: \"ADR\"", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md28", null ],
        [ "Context", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md30", null ],
        [ "Decision", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md31", null ],
        [ "Alternatives Considered", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md32", [
          [ "Monolithic Writer Classes", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md33", null ],
          [ "Template-Based Policy Composition (Mixin)", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md34", null ],
          [ "Strategy Pattern with Feature Flags", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md35", null ]
        ] ],
        [ "Consequences", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md36", [
          [ "Positive", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md37", null ],
          [ "Negative", "md_docs_2adr_2ADR-001-decorator-pattern-adoption.html#autotoc_md38", null ]
        ] ]
      ] ]
    ] ],
    [ "ADR-002-async-writer-architecture", "md_docs_2adr_2ADR-002-async-writer-architecture.html", [
      [ "ADR-002: Async Writer Architecture", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md41", [
        [ "autotoc_md39", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md39", null ],
        [ "category: \"ADR\"", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md40", null ],
        [ "Context", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md42", null ],
        [ "Decision", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md43", null ],
        [ "Alternatives Considered", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md44", [
          [ "Always Use std::jthread", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md45", null ],
          [ "Always Require thread_system", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md46", null ],
          [ "Lock-Free Ring Buffer", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md47", null ]
        ] ],
        [ "Consequences", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md48", [
          [ "Positive", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md49", null ],
          [ "Negative", "md_docs_2adr_2ADR-002-async-writer-architecture.html#autotoc_md50", null ]
        ] ]
      ] ]
    ] ],
    [ "ARCHITECTURE", "md_docs_2advanced_2ARCHITECTURE.html", [
      [ "Architecture - Logger System", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md53", [
        [ "autotoc_md51", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md51", null ],
        [ "category: \"ARCH\"", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md52", null ],
        [ "Overview", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md54", null ],
        [ "Table of Contents", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md56", null ],
        [ "Design Philosophy", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md58", [
          [ "Core Principles", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md59", null ]
        ] ],
        [ "Layered Architecture", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md61", [
          [ "Layer Responsibilities", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md62", null ]
        ] ],
        [ "Core Components", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md64", [
          [ "Logger (core/logger.h, core/logger.cpp)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md65", null ],
          [ "Logger Builder (core/logger_builder.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md67", null ],
          [ "Log Collector (core/log_collector.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md69", null ],
          [ "Writers", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md71", [
            [ "Console Writer (writers/console_writer.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md72", null ],
            [ "File Writer (writers/file_writer.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md73", null ],
            [ "Rotating File Writer (writers/rotating_file_writer.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md74", null ],
            [ "Network Writer (writers/network_writer.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md75", null ],
            [ "Critical Writer (writers/critical_writer.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md76", null ],
            [ "Async Writer (writers/async_writer.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md77", null ]
          ] ],
          [ "Formatters", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md79", [
            [ "Base Formatter (formatters/base_formatter.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md80", null ],
            [ "JSON Formatter", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md81", null ],
            [ "XML Formatter", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md82", null ]
          ] ],
          [ "Filters", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md84", [
            [ "Level Filter (filters/log_filter.h)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md85", null ],
            [ "Regex Filter", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md86", null ],
            [ "Function Filter", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md87", null ]
          ] ]
        ] ],
        [ "Integration Architecture", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md89", [
          [ "Common System Integration", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md90", null ],
          [ "Thread System Integration", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md91", null ],
          [ "Monitoring System Integration", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md92", null ]
        ] ],
        [ "Threading Model", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md94", [
          [ "Asynchronous Processing", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md95", null ],
          [ "Thread Safety Guarantees", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md96", null ]
        ] ],
        [ "Memory Management", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md98", [
          [ "Small String Optimization (SSO)", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md99", null ],
          [ "Log Entry Structure", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md100", null ]
        ] ],
        [ "Performance Characteristics", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md102", [
          [ "Benchmarks", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md103", null ],
          [ "Optimization Techniques", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md104", null ]
        ] ],
        [ "Design Patterns", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md106", [
          [ "Observer Pattern", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md107", null ],
          [ "Strategy Pattern", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md108", null ],
          [ "Builder Pattern", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md109", null ],
          [ "Template Method Pattern", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md110", null ],
          [ "Dependency Injection", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md111", null ],
          [ "Factory Pattern", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md112", null ]
        ] ],
        [ "Build Configuration", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md114", [
          [ "CMake Options", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md115", null ],
          [ "Dependency Resolution", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md116", null ],
          [ "Compiler Requirements", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md117", null ]
        ] ],
        [ "Future Enhancements", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md119", [
          [ "Planned Features", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md120", null ],
          [ "Research Areas", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md121", null ]
        ] ],
        [ "Error Code Allocation", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md123", null ],
        [ "References", "md_docs_2advanced_2ARCHITECTURE.html#autotoc_md125", null ]
      ] ]
    ] ],
    [ "ASYNC_WRITERS.kr", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html", [
      [ "비동기 Writer 구현체 가이드", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md129", [
        [ "autotoc_md127", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md127", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md128", null ],
        [ "개요", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md130", null ],
        [ "목차", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md132", null ],
        [ "빠른 선택 가이드", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md134", [
          [ "선택 플로우차트", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md135", null ]
        ] ],
        [ "구현체 비교", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md137", null ],
        [ "상세 설명", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md139", [
          [ "async_writer (공개 API)", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md140", [
            [ "주요 특징", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md141", null ],
            [ "아키텍처", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md142", null ],
            [ "API 레퍼런스", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md143", null ],
            [ "사용 시기", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md144", null ]
          ] ],
          [ "async_worker (내부)", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md146", [
            [ "주요 특징", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md147", null ],
            [ "아키텍처", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md148", null ],
            [ "사용 시기", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md149", null ]
          ] ]
        ] ],
        [ "", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md150", [
          [ "high_performance_async_writer (내부)", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md151", [
            [ "주요 특징", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md152", null ],
            [ "아키텍처", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md153", null ],
            [ "설정", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md154", null ],
            [ "사용 시기", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md155", null ]
          ] ]
        ] ],
        [ "", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md156", null ],
        [ "성능 특성", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md157", [
          [ "벤치마크 비교", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md158", null ],
          [ "지연 시간 분포", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md159", null ]
        ] ],
        [ "사용 예제", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md161", [
          [ "예제 1: 기본 async_writer 사용", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md162", null ],
          [ "예제 2: 콘솔 출력과 async_writer", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md163", null ],
          [ "예제 3: 큐 가득 참 처리", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md164", null ],
          [ "예제 4: 정상 종료 패턴", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md165", null ]
        ] ],
        [ "모범 사례", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md167", [
          [ "큐 크기 선택", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md168", null ],
          [ "플러시 타임아웃 설정", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md169", null ],
          [ "에러 처리", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md170", null ],
          [ "생명주기 관리", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md171", null ],
          [ "스레드 안전성 고려사항", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md172", null ]
        ] ],
        [ "마이그레이션 가이드", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md174", [
          [ "동기에서 async_writer로", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md175", null ],
          [ "큐 가득 참 마이그레이션", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md176", null ]
        ] ],
        [ "관련 문서", "md_docs_2advanced_2ASYNC__WRITERS_8kr.html#autotoc_md178", null ]
      ] ]
    ] ],
    [ "ASYNC_WRITERS", "md_docs_2advanced_2ASYNC__WRITERS.html", [
      [ "Asynchronous Writer Implementations Guide", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md182", [
        [ "autotoc_md180", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md180", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md181", null ],
        [ "Overview", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md183", null ],
        [ "Table of Contents", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md185", null ],
        [ "Quick Decision Guide", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md187", [
          [ "Decision Flowchart", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md188", null ]
        ] ],
        [ "Implementation Comparison", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md190", null ],
        [ "Detailed Descriptions", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md192", [
          [ "async_writer (Public API)", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md193", [
            [ "Key Features", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md194", null ],
            [ "Architecture", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md195", null ],
            [ "API Reference", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md196", null ],
            [ "When to Use", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md197", null ]
          ] ],
          [ "async_worker (Internal)", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md199", [
            [ "Key Features", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md200", null ],
            [ "Architecture", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md201", null ],
            [ "When to Use", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md202", null ]
          ] ]
        ] ],
        [ "", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md203", [
          [ "high_performance_async_writer (Internal)", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md204", [
            [ "Key Features", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md205", null ],
            [ "Architecture", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md206", null ],
            [ "Configuration", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md207", null ],
            [ "When to Use", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md208", null ]
          ] ]
        ] ],
        [ "", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md209", null ],
        [ "Performance Characteristics", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md210", [
          [ "Benchmark Comparison", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md211", null ],
          [ "Latency Distribution", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md212", null ]
        ] ],
        [ "Usage Examples", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md214", [
          [ "Example 1: Basic async_writer Usage", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md215", null ],
          [ "Example 2: async_writer with Console Output", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md216", null ],
          [ "Example 3: Queue Full Handling", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md217", null ],
          [ "Example 4: Graceful Shutdown Pattern", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md218", null ]
        ] ],
        [ "Best Practices", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md220", [
          [ "Queue Size Selection", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md221", null ],
          [ "Flush Timeout Configuration", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md222", null ],
          [ "Error Handling", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md223", null ],
          [ "Lifecycle Management", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md224", null ],
          [ "Thread Safety Considerations", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md225", null ]
        ] ],
        [ "Migration Guide", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md227", [
          [ "From Synchronous to async_writer", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md228", null ],
          [ "Queue Full Migration", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md229", null ]
        ] ],
        [ "Related Documentation", "md_docs_2advanced_2ASYNC__WRITERS.html#autotoc_md231", null ]
      ] ]
    ] ],
    [ "CI_CD_DASHBOARD.kr", "md_docs_2advanced_2CI__CD__DASHBOARD_8kr.html", [
      [ "Logger System CI/CD 대시보드", "md_docs_2advanced_2CI__CD__DASHBOARD_8kr.html#autotoc_md235", null ]
    ] ],
    [ "CI_CD_DASHBOARD", "md_docs_2advanced_2CI__CD__DASHBOARD.html", [
      [ "Logger System CI/CD Dashboard", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md240", [
        [ "autotoc_md238", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md238", null ],
        [ "category: \"PROJ\"", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md239", null ],
        [ "🚀 Build Status", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md241", [
          [ "Main Branch", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md242", null ]
        ] ],
        [ "📊 Performance Metrics", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md243", [
          [ "Latest Benchmark Results", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md244", null ],
          [ "Performance Trends", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md245", null ]
        ] ],
        [ "🔍 Code Quality", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md246", [
          [ "Static Analysis", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md247", null ],
          [ "Test Coverage", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md248", null ]
        ] ],
        [ "🧪 Test Results", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md249", [
          [ "Test Execution Summary", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md250", null ],
          [ "Recent Test Failures", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md251", null ]
        ] ],
        [ "🔥 Sanitizer Results", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md252", null ],
        [ "📈 Build Time Analysis", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md253", [
          [ "Average Build Times", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md254", null ]
        ] ],
        [ "🚨 Recent Issues", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md255", [
          [ "Build Failures (Last 7 Days)", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md256", null ],
          [ "Performance Regressions", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md257", null ]
        ] ],
        [ "📝 Dependency Status", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md258", [
          [ "External Dependencies", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md259", null ]
        ] ],
        [ "🔄 CI/CD Pipeline Health", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md260", [
          [ "Workflow Execution Stats (Last 30 Days)", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md261", null ],
          [ "Resource Usage", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md262", null ]
        ] ],
        [ "📅 Release History", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md263", [
          [ "Recent Releases", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md264", null ]
        ] ],
        [ "🔗 Quick Links", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md265", null ],
        [ "📊 Dashboard Update", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md266", null ],
        [ "This dashboard is automatically updated by CI/CD workflows. For real-time data, check the GitHub Acti...", "md_docs_2advanced_2CI__CD__DASHBOARD.html#autotoc_md268", null ]
      ] ]
    ] ],
    [ "CONDITIONAL_COMPILATION_REFACTORING", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html", [
      [ "Conditional Compilation Refactoring Strategy", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md271", [
        [ "autotoc_md269", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md269", null ],
        [ "category: \"ARCH\"", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md270", null ],
        [ "Problem Statement", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md272", [
          [ "Current State", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md273", null ],
          [ "Issues", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md274", null ],
          [ "Example of Current Pattern", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md275", null ]
        ] ],
        [ "Proposed Solution: Adapter Pattern", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md276", [
          [ "Architecture", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md277", null ],
          [ "Benefits", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md278", null ],
          [ "Trade-offs", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md279", null ]
        ] ],
        [ "Implementation Plan", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md280", [
          [ "Phase 3.1: Analysis and Documentation ✅", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md281", null ],
          [ "Phase 3.2: Core Interface Design", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md282", null ],
          [ "Phase 3.3: Adapter Implementation", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md283", null ],
          [ "Phase 3.4: Migration", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md284", null ],
          [ "Phase 3.5: Validation", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md285", null ]
        ] ],
        [ "Detailed Design", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md286", [
          [ "Core Logger Interface", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md287", null ],
          [ "Adapter Interface", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md288", null ],
          [ "Thread System Adapter", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md289", null ],
          [ "Common System Adapter", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md290", null ],
          [ "Factory Pattern", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md291", null ]
        ] ],
        [ "Migration Strategy", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md292", [
          [ "Step 1: Extract Core (1 week)", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md293", null ],
          [ "Step 2: Implement Adapters (1 week)", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md294", null ],
          [ "Step 3: Update Public Interface (3 days)", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md295", null ],
          [ "Step 4: Remove Conditional Compilation (2 days)", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md296", null ],
          [ "Step 5: Testing and Validation (3 days)", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md297", null ]
        ] ],
        [ "Performance Considerations", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md298", [
          [ "Virtual Function Overhead", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md299", null ],
          [ "Binary Size Impact", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md300", null ]
        ] ],
        [ "Risk Mitigation", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md301", [
          [ "Risks", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md302", null ],
          [ "Rollback Plan", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md303", null ]
        ] ],
        [ "Success Criteria", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md304", null ],
        [ "References", "md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md305", null ]
      ] ]
    ] ],
    [ "CRITICAL_LOG_PREVENTION.kr", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION_8kr.html", [
      [ "크리티컬 로그 손실 방지 가이드", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION_8kr.html#autotoc_md309", null ]
    ] ],
    [ "CRITICAL_LOG_PREVENTION", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html", [
      [ "Critical Log Loss Prevention Guide", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md315", [
        [ "autotoc_md312", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md312", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md313", null ],
        [ "Table of Contents", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md314", null ],
        [ "Overview", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md316", [
          [ "Problem", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md317", null ],
          [ "Solution", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md318", null ]
        ] ],
        [ "Architecture", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md320", null ],
        [ "Class Structure", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md322", [
          [ "critical_writer", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md323", [
            [ "Key Features:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md324", null ],
            [ "Configuration:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md325", null ],
            [ "Usage Example:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md326", null ]
          ] ],
          [ "hybrid_writer", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md327", [
            [ "Features:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md328", null ],
            [ "Usage Example:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md329", null ]
          ] ]
        ] ],
        [ "How It Works", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md331", [
          [ "Level-Based Routing", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md332", null ],
          [ "Critical Write Flow", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md333", [
            [ "Step-by-Step Explanation:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md334", null ]
          ] ],
          [ "Write-Ahead Logging (WAL)", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md335", [
            [ "WAL Format:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md336", null ],
            [ "WAL Usage:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md337", null ]
          ] ],
          [ "Signal Handler", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md338", [
            [ "Handled Signals:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md339", null ],
            [ "Signal Handler Implementation:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md340", null ],
            [ "Important Notes:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md341", null ]
          ] ],
          [ "File Descriptor Sync", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md342", [
            [ "Buffer Layers:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md343", null ],
            [ "Implementation:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md344", null ]
          ] ]
        ] ],
        [ "Performance Impact", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md346", [
          [ "Critical Log Overhead", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md347", null ],
          [ "Normal Log Impact", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md348", null ],
          [ "Optimization Strategies", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md349", [
            [ "Strategy 1: Disable sync_on_critical", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md350", null ],
            [ "Strategy 2: Disable force_flush_on_error", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md351", null ],
            [ "Strategy 3: Use Hybrid Writer", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md352", null ]
          ] ],
          [ "Benchmark Results (Estimated)", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md353", null ]
        ] ],
        [ "Production Recommendations", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md355", [
          [ "Default Configuration (General Services)", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md356", null ],
          [ "High Reliability Configuration (Finance/Medical)", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md357", null ],
          [ "High Performance Configuration (Games/Real-time Systems)", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md358", null ]
        ] ],
        [ "Testing & Verification", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md360", [
          [ "Critical Log Loss Test", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md361", [
            [ "Verification Method:", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md362", null ]
          ] ],
          [ "WAL Recovery Test", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md363", null ],
          [ "Performance Benchmark", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md364", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md366", [
          [ "Issue 1: WAL File Not Created", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md367", null ],
          [ "Issue 2: Signal Handler Not Working", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md368", null ],
          [ "Issue 3: Performance Degradation", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md369", null ]
        ] ],
        [ "FAQ", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md371", [
          [ "Q1: Should I wrap all logs with critical_writer?", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md372", null ],
          [ "Q2: When should I use WAL?", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md373", null ],
          [ "Q3: fsync() overhead is too high.", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md374", null ],
          [ "Q4: What can I do in a signal handler?", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md375", null ]
        ] ],
        [ "References", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md377", null ],
        [ "Version History", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md379", null ],
        [ "License", "md_docs_2advanced_2CRITICAL__LOG__PREVENTION.html#autotoc_md381", null ]
      ] ]
    ] ],
    [ "CRITICAL_LOGGING_QUICK_START.kr", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START_8kr.html", [
      [ "크리티컬 로깅 빠른 시작", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START_8kr.html#autotoc_md385", null ]
    ] ],
    [ "CRITICAL_LOGGING_QUICK_START", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html", [
      [ "Critical Logging Quick Start", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md391", [
        [ "autotoc_md388", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md388", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md389", null ],
        [ "Table of Contents", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md390", null ],
        [ "🎯 Goal", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md393", null ],
        [ "🚀 Quick Start", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md395", [
          [ "Step 1: Include Headers", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md396", null ],
          [ "Step 2: Create Hybrid Writer", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md397", null ],
          [ "Step 3: Verify", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md398", null ]
        ] ],
        [ "📊 3 Usage Scenarios", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md400", [
          [ "Scenario 1: General Web Services (Recommended)", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md401", null ],
          [ "Scenario 2: Finance/Medical Systems (Maximum Reliability)", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md402", null ],
          [ "Scenario 3: Games/Real-time Systems (High Performance)", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md403", null ]
        ] ],
        [ "🔧 Configuration Options", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md405", null ],
        [ "✅ Verification Methods", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md407", [
          [ "Test 1: Check Critical Logs", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md408", null ],
          [ "Test 2: Crash Simulation", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md409", null ],
          [ "Test 3: Ctrl+C Test", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md410", null ]
        ] ],
        [ "📚 Learn More", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md412", null ],
        [ "🐛 Troubleshooting", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md414", [
          [ "\"WAL file not created\"", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md415", null ],
          [ "\"Performance too slow\"", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md416", null ],
          [ "\"Signal handler not working\"", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md417", null ]
        ] ],
        [ "💡 Key Points", "md_docs_2advanced_2CRITICAL__LOGGING__QUICK__START.html#autotoc_md419", null ]
      ] ]
    ] ],
    [ "CUSTOM_WRITERS.kr", "md_docs_2advanced_2CUSTOM__WRITERS_8kr.html", [
      [ "커스텀 작성기 생성", "md_docs_2advanced_2CUSTOM__WRITERS_8kr.html#autotoc_md424", null ]
    ] ],
    [ "CUSTOM_WRITERS", "md_docs_2advanced_2CUSTOM__WRITERS.html", [
      [ "Creating Custom Writers", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md429", [
        [ "autotoc_md427", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md427", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md428", null ],
        [ "Overview", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md430", null ],
        [ "Writer Hierarchy", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md431", null ],
        [ "Recommended: Using thread_safe_writer (Since v1.3.0)", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md432", [
          [ "Benefits of thread_safe_writer", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md433", null ]
        ] ],
        [ "Base Writer Interface", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md434", null ],
        [ "Simple Examples", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md435", [
          [ "Simple File Writer (Using thread_safe_writer)", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md436", null ],
          [ "Rotating File Writer", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md437", null ],
          [ "Network Writer", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md438", null ],
          [ "Database Writer", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md439", null ]
        ] ],
        [ "Advanced Patterns", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md440", [
          [ "Filtering Writer", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md441", null ],
          [ "Async Writer Wrapper", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md442", null ]
        ] ],
        [ "Choosing the Right Base Class", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md443", [
          [ "When to Use thread_safe_writer", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md444", null ],
          [ "When to Use base_writer Directly", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md445", null ]
        ] ],
        [ "Best Practices", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md446", null ],
        [ "Testing Custom Writers", "md_docs_2advanced_2CUSTOM__WRITERS.html#autotoc_md447", null ]
      ] ]
    ] ],
    [ "LOG_LEVEL_SEMANTIC_STANDARD", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html", [
      [ "Log Level Semantic Standard", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md451", [
        [ "autotoc_md449", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md449", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md450", null ],
        [ "Problem Statement", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md453", [
          [ "logger_system (Ascending: Low → High)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md454", null ],
          [ "thread_system (Descending: High → Low)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md455", null ],
          [ "Impact", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md456", null ]
        ] ],
        [ "Decision", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md458", [
          [ "Rationale", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md459", null ]
        ] ],
        [ "Migration Plan", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md461", [
          [ "Phase 1: Documentation (Sprint 1 - Current)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md462", null ],
          [ "Phase 2: thread_system Unification (Sprint 2)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md463", null ],
          [ "Phase 3: Adapter Simplification (Sprint 3)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md464", null ]
        ] ],
        [ "Implementation Details", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md466", [
          [ "Standard Definition (logger_system - already compliant)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md467", null ],
          [ "thread_system Changes (Sprint 2)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md468", null ],
          [ "Adapter Simplification (Sprint 3)", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md469", null ]
        ] ],
        [ "Compatibility Considerations", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md471", [
          [ "Breaking Change Assessment", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md472", null ],
          [ "Mitigation Strategy", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md473", null ],
          [ "User Impact", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md474", null ]
        ] ],
        [ "Testing Requirements", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md476", [
          [ "Unit Tests", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md477", null ],
          [ "Integration Tests", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md478", null ],
          [ "Regression Tests", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md479", null ]
        ] ],
        [ "Documentation Updates Required", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md481", null ],
        [ "Success Criteria", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md483", null ],
        [ "Timeline", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md485", null ],
        [ "References", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md487", null ],
        [ "Approval", "md_docs_2advanced_2LOG__LEVEL__SEMANTIC__STANDARD.html#autotoc_md489", null ]
      ] ]
    ] ],
    [ "LOGGER_SYSTEM_ARCHITECTURE.kr", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html", [
      [ "로거 시스템 아키텍처", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md493", [
        [ "autotoc_md491", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md491", null ],
        [ "category: \"ARCH\"", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md492", null ],
        [ "개요", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md494", [
          [ "주요 기능 (v3.0)", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md495", null ]
        ] ],
        [ "아키텍처 다이어그램", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md496", null ],
        [ "핵심 컴포넌트", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md497", [
          [ "ILogger 인터페이스 구현", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md498", null ],
          [ "Dual API 설계", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md499", null ],
          [ "백엔드 추상화", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md500", null ]
        ] ],
        [ "성능 특성", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md501", [
          [ "벤치마크 (v3.0)", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md502", null ],
          [ "멀티스레드 성능", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE_8kr.html#autotoc_md503", null ]
        ] ]
      ] ]
    ] ],
    [ "LOGGER_SYSTEM_ARCHITECTURE", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html", [
      [ "Logger System Architecture", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md508", [
        [ "autotoc_md506", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md506", null ],
        [ "category: \"ARCH\"", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md507", null ],
        [ "Table of Contents", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md509", null ],
        [ "Overview", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md510", [
          [ "Key Features (v3.0)", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md511", null ]
        ] ],
        [ "Architecture Diagram", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md512", null ],
        [ "Core Components", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md513", [
          [ "ILogger Interface Implementation", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md514", null ],
          [ "Dual API Design", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md515", null ],
          [ "Configuration Management", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md516", [
            [ "Logger Configuration with Validation", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md517", null ],
            [ "Configuration Templates", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md518", null ]
          ] ],
          [ "Builder Pattern with Validation", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md519", null ],
          [ "Backend Abstraction", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md520", null ],
          [ "Interface Segregation", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md521", [
            [ "Writer Interface", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md522", null ],
            [ "Filter Interface", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md523", null ],
            [ "Formatter Interface", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md524", null ]
          ] ],
          [ "Log Entry Structure", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md525", null ]
        ] ],
        [ "Advanced Features", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md526", [
          [ "Asynchronous Pipeline", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md527", null ],
          [ "Error Handling with Result Pattern", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md528", null ],
          [ "C++20 Source Location", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md529", null ],
          [ "Performance Monitoring", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md530", null ],
          [ "Configuration Strategies", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md531", null ]
        ] ],
        [ "Threading Model", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md532", [
          [ "Synchronous Mode", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md533", null ],
          [ "Asynchronous Mode (Default)", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md534", null ],
          [ "Thread Safety Guarantees", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md535", null ]
        ] ],
        [ "Memory Management", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md536", [
          [ "Buffer Management", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md537", null ],
          [ "Object Lifetime", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md538", null ]
        ] ],
        [ "Performance Characteristics", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md539", [
          [ "Benchmarks (v3.0)", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md540", null ],
          [ "Multi-threaded Performance", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md541", null ],
          [ "Optimization Strategies", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md542", null ]
        ] ],
        [ "Integration Patterns", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md543", [
          [ "ILogger Interface Integration", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md544", null ],
          [ "Dependency Injection", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md545", null ],
          [ "With Monitoring (Phase 2.2.4)", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md546", null ]
        ] ],
        [ "Extension Points", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md547", [
          [ "Custom Writers", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md548", null ],
          [ "Custom Filters", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md549", null ],
          [ "Custom Formatters", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md550", null ]
        ] ],
        [ "Future Enhancements", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md551", [
          [ "Performance Improvements", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md552", null ],
          [ "Feature Additions", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md553", null ],
          [ "Platform Extensions", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md554", null ]
        ] ],
        [ "Best Practices", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md555", [
          [ "For Library Users", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md556", null ],
          [ "For Contributors", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md557", null ]
        ] ],
        [ "Platform Notes", "md_docs_2advanced_2LOGGER__SYSTEM__ARCHITECTURE.html#autotoc_md558", null ]
      ] ]
    ] ],
    [ "MIGRATION", "md_docs_2advanced_2MIGRATION.html", [
      [ "Migration Guide - Logger System", "md_docs_2advanced_2MIGRATION.html#autotoc_md562", [
        [ "autotoc_md560", "md_docs_2advanced_2MIGRATION.html#autotoc_md560", null ],
        [ "category: \"MIGR\"", "md_docs_2advanced_2MIGRATION.html#autotoc_md561", null ],
        [ "Overview", "md_docs_2advanced_2MIGRATION.html#autotoc_md563", null ],
        [ "Table of Contents", "md_docs_2advanced_2MIGRATION.html#autotoc_md565", null ],
        [ "Quick Migration Checklist", "md_docs_2advanced_2MIGRATION.html#autotoc_md567", null ],
        [ "Migration Path 1: From Integrated thread_system", "md_docs_2advanced_2MIGRATION.html#autotoc_md569", [
          [ "Background", "md_docs_2advanced_2MIGRATION.html#autotoc_md570", null ],
          [ "Step 1: Update CMakeLists.txt", "md_docs_2advanced_2MIGRATION.html#autotoc_md571", null ],
          [ "Step 2: Update Header Includes", "md_docs_2advanced_2MIGRATION.html#autotoc_md572", null ],
          [ "Step 3: Update Namespace", "md_docs_2advanced_2MIGRATION.html#autotoc_md573", null ],
          [ "Step 4: Migrate Logger Creation", "md_docs_2advanced_2MIGRATION.html#autotoc_md574", null ],
          [ "Step 5: Update Thread System Integration (Optional)", "md_docs_2advanced_2MIGRATION.html#autotoc_md575", null ]
        ] ],
        [ "Migration Path 2: From spdlog", "md_docs_2advanced_2MIGRATION.html#autotoc_md577", [
          [ "Overview", "md_docs_2advanced_2MIGRATION.html#autotoc_md578", null ],
          [ "API Mapping", "md_docs_2advanced_2MIGRATION.html#autotoc_md579", null ],
          [ "Example Migration", "md_docs_2advanced_2MIGRATION.html#autotoc_md580", null ],
          [ "Pattern Support", "md_docs_2advanced_2MIGRATION.html#autotoc_md581", null ]
        ] ],
        [ "Migration Path 3: From Custom Logger", "md_docs_2advanced_2MIGRATION.html#autotoc_md583", [
          [ "Common Custom Logger Patterns", "md_docs_2advanced_2MIGRATION.html#autotoc_md584", [
            [ "Pattern 1: Direct File Writing", "md_docs_2advanced_2MIGRATION.html#autotoc_md585", null ],
            [ "Pattern 2: Multiple Output Targets", "md_docs_2advanced_2MIGRATION.html#autotoc_md586", null ],
            [ "Pattern 3: Thread-Safe Singleton", "md_docs_2advanced_2MIGRATION.html#autotoc_md587", null ]
          ] ]
        ] ],
        [ "Common Migration Issues", "md_docs_2advanced_2MIGRATION.html#autotoc_md589", [
          [ "Issue 1: Namespace Conflicts", "md_docs_2advanced_2MIGRATION.html#autotoc_md590", null ],
          [ "Issue 2: CMake Cache Issues", "md_docs_2advanced_2MIGRATION.html#autotoc_md591", null ],
          [ "Issue 3: Header Not Found", "md_docs_2advanced_2MIGRATION.html#autotoc_md592", null ],
          [ "Issue 4: Result<T> Pattern Unfamiliar", "md_docs_2advanced_2MIGRATION.html#autotoc_md593", null ],
          [ "Issue 5: Performance Regression", "md_docs_2advanced_2MIGRATION.html#autotoc_md594", null ]
        ] ],
        [ "Testing Your Migration", "md_docs_2advanced_2MIGRATION.html#autotoc_md596", [
          [ "Compile Test", "md_docs_2advanced_2MIGRATION.html#autotoc_md597", null ],
          [ "Unit Tests", "md_docs_2advanced_2MIGRATION.html#autotoc_md598", null ],
          [ "Integration Tests", "md_docs_2advanced_2MIGRATION.html#autotoc_md599", null ],
          [ "Performance Benchmark", "md_docs_2advanced_2MIGRATION.html#autotoc_md600", null ]
        ] ],
        [ "Rollback Plan", "md_docs_2advanced_2MIGRATION.html#autotoc_md602", [
          [ "Option 1: Revert Changes", "md_docs_2advanced_2MIGRATION.html#autotoc_md603", null ],
          [ "Option 2: Gradual Migration", "md_docs_2advanced_2MIGRATION.html#autotoc_md604", null ]
        ] ],
        [ "Migration Assistance", "md_docs_2advanced_2MIGRATION.html#autotoc_md606", [
          [ "Automated Migration Script", "md_docs_2advanced_2MIGRATION.html#autotoc_md607", null ]
        ] ],
        [ "Support", "md_docs_2advanced_2MIGRATION.html#autotoc_md609", null ],
        [ "Next Steps After Migration", "md_docs_2advanced_2MIGRATION.html#autotoc_md611", null ]
      ] ]
    ] ],
    [ "STRUCTURE.kr", "md_docs_2advanced_2STRUCTURE_8kr.html", [
      [ "Logger System - 프로젝트 구조", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md615", [
        [ "autotoc_md613", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md613", null ],
        [ "category: \"ARCH\"", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md614", null ],
        [ "📁 디렉토리 레이아웃", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md617", null ],
        [ "🏗️ Namespace 구조", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md618", [
          [ "Core Namespaces", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md619", null ],
          [ "Nested Namespaces", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md620", null ]
        ] ],
        [ "🔧 주요 컴포넌트 개요", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md621", [
          [ "🎯 Public API Layer (include/kcenon/logger/)", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md622", null ],
          [ "⚙️ Implementation Layer (src/)", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md623", null ]
        ] ],
        [ "📊 성능 특성", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md624", null ],
        [ "🔄 마이그레이션 가이드", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md625", [
          [ "Step 1: 현재 설정 백업", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md626", null ],
          [ "Step 2: Include 경로 업데이트", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md627", null ],
          [ "Step 3: Namespace 사용 업데이트", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md628", null ],
          [ "Step 4: 마이그레이션 스크립트 실행", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md629", null ]
        ] ],
        [ "🚀 새로운 구조로 빠른 시작", "md_docs_2advanced_2STRUCTURE_8kr.html#autotoc_md630", null ]
      ] ]
    ] ],
    [ "STRUCTURE", "md_docs_2advanced_2STRUCTURE.html", [
      [ "Logger System - Project Structure", "md_docs_2advanced_2STRUCTURE.html#autotoc_md633", [
        [ "autotoc_md631", "md_docs_2advanced_2STRUCTURE.html#autotoc_md631", null ],
        [ "category: \"ARCH\"", "md_docs_2advanced_2STRUCTURE.html#autotoc_md632", null ],
        [ "Table of Contents", "md_docs_2advanced_2STRUCTURE.html#autotoc_md635", null ],
        [ "Directory Layout", "md_docs_2advanced_2STRUCTURE.html#autotoc_md636", null ],
        [ "Namespace Organization", "md_docs_2advanced_2STRUCTURE.html#autotoc_md637", [
          [ "Primary Namespace Hierarchy", "md_docs_2advanced_2STRUCTURE.html#autotoc_md638", null ],
          [ "Namespace Usage Examples", "md_docs_2advanced_2STRUCTURE.html#autotoc_md639", null ]
        ] ],
        [ "Component Layout", "md_docs_2advanced_2STRUCTURE.html#autotoc_md640", [
          [ "Core Components", "md_docs_2advanced_2STRUCTURE.html#autotoc_md641", [
            [ "Logger Core (core/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md642", null ],
            [ "Interfaces (interfaces/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md643", null ],
            [ "Writers (writers/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md644", null ],
            [ "Formatters (formatters/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md645", null ],
            [ "Filters (filters/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md646", null ],
            [ "Routing (routing/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md647", null ],
            [ "Analysis (analysis/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md648", null ],
            [ "Structured Logging (structured/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md649", null ],
            [ "Safety (safety/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md650", null ],
            [ "Server (server/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md651", null ],
            [ "Adapters (adapters/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md652", null ]
          ] ],
          [ "Monitoring (core/monitoring/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md653", null ]
        ] ],
        [ "Module Dependencies", "md_docs_2advanced_2STRUCTURE.html#autotoc_md654", [
          [ "Internal Dependencies", "md_docs_2advanced_2STRUCTURE.html#autotoc_md655", null ],
          [ "External Dependencies", "md_docs_2advanced_2STRUCTURE.html#autotoc_md656", null ],
          [ "Compilation Units", "md_docs_2advanced_2STRUCTURE.html#autotoc_md657", null ]
        ] ],
        [ "Key Components Overview", "md_docs_2advanced_2STRUCTURE.html#autotoc_md658", [
          [ "Public API Layer (include/kcenon/logger/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md659", null ],
          [ "Implementation Layer (src/)", "md_docs_2advanced_2STRUCTURE.html#autotoc_md660", null ],
          [ "Test Organization", "md_docs_2advanced_2STRUCTURE.html#autotoc_md661", null ]
        ] ],
        [ "Performance Characteristics", "md_docs_2advanced_2STRUCTURE.html#autotoc_md662", [
          [ "Throughput", "md_docs_2advanced_2STRUCTURE.html#autotoc_md663", null ],
          [ "Memory", "md_docs_2advanced_2STRUCTURE.html#autotoc_md664", null ],
          [ "Threading", "md_docs_2advanced_2STRUCTURE.html#autotoc_md665", null ],
          [ "Resource Management", "md_docs_2advanced_2STRUCTURE.html#autotoc_md666", null ]
        ] ],
        [ "Build Configuration", "md_docs_2advanced_2STRUCTURE.html#autotoc_md667", [
          [ "CMake Targets", "md_docs_2advanced_2STRUCTURE.html#autotoc_md668", null ],
          [ "Feature Flags", "md_docs_2advanced_2STRUCTURE.html#autotoc_md669", null ]
        ] ],
        [ "References", "md_docs_2advanced_2STRUCTURE.html#autotoc_md670", null ]
      ] ]
    ] ],
    [ "WRITER_HIERARCHY", "md_docs_2advanced_2WRITER__HIERARCHY.html", [
      [ "Writer Hierarchy and Categories", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md673", [
        [ "autotoc_md671", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md671", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md672", null ],
        [ "Overview", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md674", null ],
        [ "Category System", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md675", [
          [ "Writer Categories", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md676", null ],
          [ "Category Tags", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md677", null ]
        ] ],
        [ "Complete Writer Hierarchy", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md678", null ],
        [ "Category Characteristics", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md679", [
          [ "Synchronous Writers (sync_writer_tag)", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md680", null ],
          [ "Asynchronous Writers (async_writer_tag)", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md681", null ],
          [ "Decorator Writers (decorator_writer_tag)", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md682", null ],
          [ "Composite Writers (composite_writer_tag)", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md683", null ]
        ] ],
        [ "Using Category Information", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md684", [
          [ "Compile-Time Type Traits", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md685", null ],
          [ "C++20 Concepts", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md686", null ],
          [ "Runtime Category Query", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md687", null ]
        ] ],
        [ "Design Patterns Used", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md688", [
          [ "Template Method Pattern (thread_safe_writer)", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md689", null ],
          [ "Decorator Pattern", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md690", null ],
          [ "Pipeline Pattern (composite_writer)", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md691", null ]
        ] ],
        [ "Related Documentation", "md_docs_2advanced_2WRITER__HIERARCHY.html#autotoc_md692", null ]
      ] ]
    ] ],
    [ "WRITER_SELECTION_GUIDE", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html", [
      [ "Writer Selection Guide", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md696", [
        [ "autotoc_md694", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md694", null ],
        [ "category: \"GUID\"", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md695", null ],
        [ "Quick Selection Flowchart", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md697", null ],
        [ "Writer Selection by Use Case", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md698", [
          [ "Simple Console Logging", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md699", null ],
          [ "Basic File Logging", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md701", null ],
          [ "Production File Logging with Rotation", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md703", null ],
          [ "High-Throughput Logging (>10K msg/sec)", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md705", null ],
          [ "Network/Remote Logging", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md707", null ],
          [ "Encrypted/Secure Logging", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md709", null ],
          [ "Critical/Safety-Critical Logging", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md711", null ],
          [ "Custom Pipeline (Formatter + Sink)", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md713", null ]
        ] ],
        [ "Decorator Stacking Patterns", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md715", [
          [ "Pattern 1: Async + Encrypted", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md716", null ],
          [ "Pattern 2: Critical + Async + Rotating", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md717", null ],
          [ "Pattern 3: Batch + Network", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md718", null ]
        ] ],
        [ "Performance Comparison", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md719", null ],
        [ "Decision Matrix", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md720", null ],
        [ "Related Documentation", "md_docs_2advanced_2WRITER__SELECTION__GUIDE.html#autotoc_md721", null ]
      ] ]
    ] ],
    [ "API_QUICK_REFERENCE", "md_docs_2API__QUICK__REFERENCE.html", [
      [ "API Quick Reference", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md725", [
        [ "autotoc_md723", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md723", null ],
        [ "category: \"API\"", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md724", null ],
        [ "Logger Creation", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md726", [
          [ "Logger Builder", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md727", null ],
          [ "Config Builder", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md728", null ]
        ] ],
        [ "Logging Messages", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md729", [
          [ "Log Levels (low to high severity)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md730", null ]
        ] ],
        [ "Writer Builder (Decorator Chain)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md731", [
          [ "Adding Writers to Logger", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md732", null ],
          [ "Starting Async Writers", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md733", null ]
        ] ],
        [ "Core Writers", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md734", null ],
        [ "Structured Logging", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md735", [
          [ "Logger Context (applies to all subsequent logs)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md736", null ],
          [ "RAII Context Scopes (thread-local)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md737", null ],
          [ "Trace Context (distributed tracing)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md738", null ]
        ] ],
        [ "Filters", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md739", [
          [ "Per-Writer Filtering (via decorator)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md740", null ]
        ] ],
        [ "Formatters", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md741", null ],
        [ "Metrics", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md742", null ],
        [ "Critical Logging", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md743", [
          [ "Hybrid Writer (async normal + sync critical)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md744", null ]
        ] ],
        [ "Custom Writer", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md745", null ],
        [ "Composite Writer (SRP Architecture)", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md746", null ],
        [ "Header Quick Index", "md_docs_2API__QUICK__REFERENCE.html#autotoc_md747", null ]
      ] ]
    ] ],
    [ "API_REFERENCE.kr", "md_docs_2API__REFERENCE_8kr.html", [
      [ "API 레퍼런스", "md_docs_2API__REFERENCE_8kr.html#autotoc_md750", [
        [ "autotoc_md748", "md_docs_2API__REFERENCE_8kr.html#autotoc_md748", null ],
        [ "category: \"API\"", "md_docs_2API__REFERENCE_8kr.html#autotoc_md749", null ],
        [ "v3.0 주요 변경사항", "md_docs_2API__REFERENCE_8kr.html#autotoc_md751", [
          [ "네임스페이스 변경", "md_docs_2API__REFERENCE_8kr.html#autotoc_md752", null ],
          [ "인터페이스 변경", "md_docs_2API__REFERENCE_8kr.html#autotoc_md753", null ],
          [ "헤더 경로 변경", "md_docs_2API__REFERENCE_8kr.html#autotoc_md754", null ],
          [ "주요 기능", "md_docs_2API__REFERENCE_8kr.html#autotoc_md755", null ]
        ] ],
        [ "빠른 시작", "md_docs_2API__REFERENCE_8kr.html#autotoc_md756", null ]
      ] ]
    ] ],
    [ "API_REFERENCE", "md_docs_2API__REFERENCE.html", [
      [ "API Reference", "md_docs_2API__REFERENCE.html#autotoc_md761", [
        [ "autotoc_md759", "md_docs_2API__REFERENCE.html#autotoc_md759", null ],
        [ "category: \"API\"", "md_docs_2API__REFERENCE.html#autotoc_md760", null ],
        [ "Sub-Documents", "md_docs_2API__REFERENCE.html#autotoc_md762", null ],
        [ "Overview", "md_docs_2API__REFERENCE.html#autotoc_md763", null ],
        [ "Quick Links", "md_docs_2API__REFERENCE.html#autotoc_md764", [
          [ "Core", "md_docs_2API__REFERENCE.html#autotoc_md765", null ],
          [ "Writers and Filters", "md_docs_2API__REFERENCE.html#autotoc_md766", null ],
          [ "Security", "md_docs_2API__REFERENCE.html#autotoc_md767", null ]
        ] ]
      ] ]
    ] ],
    [ "API_REFERENCE_CORE", "md_docs_2API__REFERENCE__CORE.html", [
      [ "API Reference - Core", "md_docs_2API__REFERENCE__CORE.html#autotoc_md771", [
        [ "autotoc_md769", "md_docs_2API__REFERENCE__CORE.html#autotoc_md769", null ],
        [ "category: \"API\"", "md_docs_2API__REFERENCE__CORE.html#autotoc_md770", null ],
        [ "Table of Contents", "md_docs_2API__REFERENCE__CORE.html#autotoc_md772", null ],
        [ "Overview", "md_docs_2API__REFERENCE__CORE.html#autotoc_md773", [
          [ "Namespace", "md_docs_2API__REFERENCE__CORE.html#autotoc_md774", null ]
        ] ],
        [ "Core Classes", "md_docs_2API__REFERENCE__CORE.html#autotoc_md775", [
          [ "kcenon::logger::logger", "md_docs_2API__REFERENCE__CORE.html#autotoc_md776", [
            [ "Constructor", "md_docs_2API__REFERENCE__CORE.html#autotoc_md777", null ],
            [ "Destructor", "md_docs_2API__REFERENCE__CORE.html#autotoc_md778", null ]
          ] ]
        ] ],
        [ "ILogger Interface (Phase 2.0)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md779", [
          [ "Log Methods (ILogger Interface)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md780", null ],
          [ "Level Management (ILogger Interface)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md781", null ],
          [ "Native API (Backward Compatible)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md782", null ],
          [ "Writer Management", "md_docs_2API__REFERENCE__CORE.html#autotoc_md783", null ],
          [ "Lifecycle Management", "md_docs_2API__REFERENCE__CORE.html#autotoc_md784", null ],
          [ "Metrics", "md_docs_2API__REFERENCE__CORE.html#autotoc_md785", null ],
          [ "Filtering", "md_docs_2API__REFERENCE__CORE.html#autotoc_md786", null ],
          [ "Emergency Flush (Signal Safety)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md787", null ]
        ] ],
        [ "Unified Log Context (v3.3.0)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md788", [
          [ "kcenon::logger::unified_log_context", "md_docs_2API__REFERENCE__CORE.html#autotoc_md789", [
            [ "Value Type", "md_docs_2API__REFERENCE__CORE.html#autotoc_md790", null ],
            [ "Context Categories", "md_docs_2API__REFERENCE__CORE.html#autotoc_md791", null ],
            [ "Constructor", "md_docs_2API__REFERENCE__CORE.html#autotoc_md792", null ],
            [ "Setters", "md_docs_2API__REFERENCE__CORE.html#autotoc_md793", null ],
            [ "Getters", "md_docs_2API__REFERENCE__CORE.html#autotoc_md794", null ],
            [ "Query Methods", "md_docs_2API__REFERENCE__CORE.html#autotoc_md795", null ],
            [ "Removal and Export", "md_docs_2API__REFERENCE__CORE.html#autotoc_md796", null ],
            [ "Usage Example", "md_docs_2API__REFERENCE__CORE.html#autotoc_md797", null ],
            [ "Thread Safety", "md_docs_2API__REFERENCE__CORE.html#autotoc_md798", null ]
          ] ]
        ] ],
        [ "Scoped Context Guard (v3.3.0)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md800", [
          [ "kcenon::logger::scoped_context_guard", "md_docs_2API__REFERENCE__CORE.html#autotoc_md801", [
            [ "Constructor", "md_docs_2API__REFERENCE__CORE.html#autotoc_md802", null ],
            [ "Setters (Chainable)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md803", null ],
            [ "Usage Example", "md_docs_2API__REFERENCE__CORE.html#autotoc_md804", null ]
          ] ]
        ] ],
        [ "Structured Log Builder (v3.1.0)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md806", [
          [ "kcenon::logger::structured_log_builder", "md_docs_2API__REFERENCE__CORE.html#autotoc_md807", [
            [ "Constructor", "md_docs_2API__REFERENCE__CORE.html#autotoc_md808", null ],
            [ "Builder Methods", "md_docs_2API__REFERENCE__CORE.html#autotoc_md809", null ],
            [ "Logger Integration (log_structured)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md810", null ],
            [ "Usage Example", "md_docs_2API__REFERENCE__CORE.html#autotoc_md811", null ],
            [ "Thread Safety", "md_docs_2API__REFERENCE__CORE.html#autotoc_md812", null ]
          ] ]
        ] ],
        [ "Writer Builder (v4.1.0)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md814", [
          [ "kcenon::logger::writer_builder", "md_docs_2API__REFERENCE__CORE.html#autotoc_md815", [
            [ "Core Writers (Terminal Nodes)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md816", null ],
            [ "Decorator Writers (Middleware)", "md_docs_2API__REFERENCE__CORE.html#autotoc_md817", null ],
            [ "Build and Utility", "md_docs_2API__REFERENCE__CORE.html#autotoc_md818", null ],
            [ "Usage Examples", "md_docs_2API__REFERENCE__CORE.html#autotoc_md819", null ]
          ] ]
        ] ],
        [ "Configuration", "md_docs_2API__REFERENCE__CORE.html#autotoc_md821", [
          [ "kcenon::logger::logger_config", "md_docs_2API__REFERENCE__CORE.html#autotoc_md822", null ],
          [ "Static Factory Methods", "md_docs_2API__REFERENCE__CORE.html#autotoc_md823", null ]
        ] ],
        [ "Builder Pattern", "md_docs_2API__REFERENCE__CORE.html#autotoc_md824", [
          [ "kcenon::logger::logger_builder", "md_docs_2API__REFERENCE__CORE.html#autotoc_md825", [
            [ "Basic Configuration", "md_docs_2API__REFERENCE__CORE.html#autotoc_md826", null ],
            [ "Feature Flags", "md_docs_2API__REFERENCE__CORE.html#autotoc_md827", null ],
            [ "Output Configuration", "md_docs_2API__REFERENCE__CORE.html#autotoc_md828", null ],
            [ "Writers and Filters", "md_docs_2API__REFERENCE__CORE.html#autotoc_md829", null ],
            [ "Backend Selection", "md_docs_2API__REFERENCE__CORE.html#autotoc_md830", null ],
            [ "Environment and Error Handling", "md_docs_2API__REFERENCE__CORE.html#autotoc_md831", null ],
            [ "Build", "md_docs_2API__REFERENCE__CORE.html#autotoc_md832", null ]
          ] ]
        ] ],
        [ "Configuration Strategies", "md_docs_2API__REFERENCE__CORE.html#autotoc_md833", [
          [ "Deployment Strategy", "md_docs_2API__REFERENCE__CORE.html#autotoc_md834", null ],
          [ "Performance Strategy", "md_docs_2API__REFERENCE__CORE.html#autotoc_md835", null ],
          [ "Environment Strategy", "md_docs_2API__REFERENCE__CORE.html#autotoc_md836", null ],
          [ "Composite Strategy", "md_docs_2API__REFERENCE__CORE.html#autotoc_md837", null ]
        ] ],
        [ "Interfaces", "md_docs_2API__REFERENCE__CORE.html#autotoc_md838", [
          [ "kcenon::logger::log_writer_interface", "md_docs_2API__REFERENCE__CORE.html#autotoc_md839", null ],
          [ "kcenon::logger::log_filter_interface", "md_docs_2API__REFERENCE__CORE.html#autotoc_md840", null ],
          [ "kcenon::logger::log_formatter_interface", "md_docs_2API__REFERENCE__CORE.html#autotoc_md841", null ],
          [ "kcenon::logger::log_entry", "md_docs_2API__REFERENCE__CORE.html#autotoc_md842", null ]
        ] ],
        [ "Error Handling", "md_docs_2API__REFERENCE__CORE.html#autotoc_md843", [
          [ "Error Codes", "md_docs_2API__REFERENCE__CORE.html#autotoc_md844", [
            [ "Error Code Categories Summary", "md_docs_2API__REFERENCE__CORE.html#autotoc_md845", null ]
          ] ],
          [ "Result Types", "md_docs_2API__REFERENCE__CORE.html#autotoc_md846", null ],
          [ "Helper Functions", "md_docs_2API__REFERENCE__CORE.html#autotoc_md847", [
            [ "kcenon::logger::result<T> Wrapper", "md_docs_2API__REFERENCE__CORE.html#autotoc_md848", null ]
          ] ]
        ] ]
      ] ]
    ] ],
    [ "API_REFERENCE_SECURITY", "md_docs_2API__REFERENCE__SECURITY.html", [
      [ "API Reference - Security", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md852", [
        [ "autotoc_md850", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md850", null ],
        [ "category: \"API\"", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md851", null ],
        [ "Table of Contents", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md853", null ],
        [ "Overview", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md854", null ],
        [ "Security Error Codes", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md856", null ],
        [ "Encrypted Writer", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md858", [
          [ "Writer Builder Integration", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md859", null ],
          [ "writer_builder::encrypted()", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md860", null ]
        ] ],
        [ "Secure Key Storage", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md862", [
          [ "Key Generation", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md863", null ],
          [ "Usage Example", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md864", null ]
        ] ],
        [ "Security-Critical Logger Interface", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md866", null ],
        [ "Log Sanitization", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md868", [
          [ "Common Sanitization Patterns", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md869", null ],
          [ "Integration with Filters", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md870", null ]
        ] ],
        [ "Path Validation", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md872", [
          [ "Validation Checks", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md873", null ],
          [ "Error Codes", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md874", null ],
          [ "Example", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md875", null ]
        ] ],
        [ "Security Filters", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md877", [
          [ "Level-Based Security Filtering", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md878", null ],
          [ "Sampling Bypass for Security Events", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md879", null ]
        ] ],
        [ "Audit Logging", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md881", [
          [ "Best Practices for Audit Logs", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md882", null ],
          [ "Example: Audit Trail", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md883", null ]
        ] ],
        [ "Related Documentation", "md_docs_2API__REFERENCE__SECURITY.html#autotoc_md885", null ]
      ] ]
    ] ],
    [ "API_REFERENCE_WRITERS", "md_docs_2API__REFERENCE__WRITERS.html", [
      [ "API Reference - Writers", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md889", [
        [ "autotoc_md887", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md887", null ],
        [ "category: \"API\"", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md888", null ],
        [ "Table of Contents", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md890", null ],
        [ "Writers", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md891", [
          [ "kcenon::logger::console_writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md892", null ],
          [ "kcenon::logger::file_writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md893", null ],
          [ "kcenon::logger::rotating_file_writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md894", null ],
          [ "kcenon::logger::network_writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md895", null ],
          [ "kcenon::logger::critical_writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md896", null ],
          [ "kcenon::logger::batch_writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md897", null ]
        ] ],
        [ "Filters", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md898", [
          [ "kcenon::logger::filters::level_filter", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md899", null ],
          [ "kcenon::logger::filters::regex_filter", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md900", null ],
          [ "kcenon::logger::filters::function_filter", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md901", null ],
          [ "kcenon::logger::filters::composite_filter", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md902", null ]
        ] ],
        [ "Formatters", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md903", [
          [ "kcenon::logger::plain_formatter", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md904", null ],
          [ "kcenon::logger::json_formatter", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md905", null ]
        ] ],
        [ "Log Sampling (v3.3.0)", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md906", [
          [ "Sampling Strategies", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md907", null ],
          [ "kcenon::logger::sampling::sampling_config", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md908", [
            [ "Static Factory Methods", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md909", null ]
          ] ],
          [ "kcenon::logger::sampling::sampling_stats", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md910", null ],
          [ "kcenon::logger::sampling::log_sampler", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md911", [
            [ "Key Methods", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md912", null ]
          ] ],
          [ "kcenon::logger::sampling::sampler_factory", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md913", [
            [ "Usage Examples", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md914", null ]
          ] ]
        ] ],
        [ "Real-time Analysis (v3.2.0)", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md916", [
          [ "kcenon::logger::analysis::anomaly_event", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md917", null ],
          [ "kcenon::logger::analysis::realtime_analysis_config", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md918", null ],
          [ "kcenon::logger::analysis::realtime_log_analyzer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md919", [
            [ "Callback Type", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md920", null ],
            [ "Constructor", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md921", null ],
            [ "Key Methods", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md922", null ],
            [ "Statistics", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md923", null ]
          ] ],
          [ "kcenon::logger::analysis::realtime_analyzer_factory", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md924", [
            [ "Usage Example", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md925", null ],
            [ "Thread Safety", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md926", null ]
          ] ]
        ] ],
        [ "Backend Integration", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md928", [
          [ "Integration Backend Interface", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md929", null ],
          [ "Standalone Backend (Default)", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md930", null ]
        ] ],
        [ "Monitoring Integration", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md931", [
          [ "IMonitor Integration (Phase 2.2.4)", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md932", null ]
        ] ],
        [ "Usage Examples", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md933", [
          [ "Basic Usage with ILogger Interface", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md934", null ],
          [ "Native API (Backward Compatible)", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md935", null ],
          [ "Configuration Strategies", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md936", null ],
          [ "Custom Writer", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md937", null ],
          [ "Filtering", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md938", null ]
        ] ],
        [ "Thread Safety", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md939", null ],
        [ "Performance Considerations", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md940", null ],
        [ "Migration from v2.x", "md_docs_2API__REFERENCE__WRITERS.html#autotoc_md941", null ]
      ] ]
    ] ],
    [ "ARCHITECTURE.kr", "md_docs_2ARCHITECTURE_8kr.html", [
      [ "Logger System 아키텍처", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md945", [
        [ "autotoc_md943", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md943", null ],
        [ "category: \"ARCH\"", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md944", null ],
        [ "Logger 파이프라인 아키텍처", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md946", [
          [ "파이프라인 흐름", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md947", null ],
          [ "핵심 아키텍처 결정", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md948", null ],
          [ "OTLP 관찰성 파이프라인", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md949", null ],
          [ "샘플링 및 분석 파이프라인", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md950", null ]
        ] ],
        [ "v3.0 주요 변경사항", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md952", [
          [ "의존성 구조 변경", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md953", null ],
          [ "핵심 변경사항", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md954", null ],
          [ "독립 실행 모드 vs 통합 모드", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md955", null ],
          [ "성능 비교", "md_docs_2ARCHITECTURE_8kr.html#autotoc_md956", null ]
        ] ]
      ] ]
    ] ],
    [ "ARCHITECTURE", "md_docs_2ARCHITECTURE.html", [
      [ "Logger System Architecture", "md_docs_2ARCHITECTURE.html#autotoc_md961", [
        [ "autotoc_md959", "md_docs_2ARCHITECTURE.html#autotoc_md959", null ],
        [ "category: \"ARCH\"", "md_docs_2ARCHITECTURE.html#autotoc_md960", null ],
        [ "Table of Contents", "md_docs_2ARCHITECTURE.html#autotoc_md962", null ],
        [ "Overview", "md_docs_2ARCHITECTURE.html#autotoc_md963", null ],
        [ "", "md_docs_2ARCHITECTURE.html#autotoc_md964", null ],
        [ "Logger Pipeline Architecture", "md_docs_2ARCHITECTURE.html#autotoc_md965", [
          [ "Pipeline Flow", "md_docs_2ARCHITECTURE.html#autotoc_md966", null ],
          [ "Backend Selection Strategy", "md_docs_2ARCHITECTURE.html#autotoc_md967", null ],
          [ "Key Architectural Decisions", "md_docs_2ARCHITECTURE.html#autotoc_md968", null ]
        ] ],
        [ "✍️ Writer Architecture", "md_docs_2ARCHITECTURE.html#autotoc_md970", null ],
        [ "🔭 OTLP & Observability Pipeline", "md_docs_2ARCHITECTURE.html#autotoc_md972", null ],
        [ "📊 Sampling & Analysis Pipeline", "md_docs_2ARCHITECTURE.html#autotoc_md974", null ],
        [ "🏗️ Ecosystem Overview", "md_docs_2ARCHITECTURE.html#autotoc_md976", null ],
        [ "📋 Project Roles & Responsibilities", "md_docs_2ARCHITECTURE.html#autotoc_md977", [
          [ "common_system (Foundation) - Required", "md_docs_2ARCHITECTURE.html#autotoc_md978", [
            [ "Responsibilities:", "md_docs_2ARCHITECTURE.html#autotoc_md979", null ],
            [ "Key Components:", "md_docs_2ARCHITECTURE.html#autotoc_md980", null ],
            [ "Dependencies:", "md_docs_2ARCHITECTURE.html#autotoc_md981", null ]
          ] ],
          [ "logger_system (Logging) - Standalone Capable", "md_docs_2ARCHITECTURE.html#autotoc_md983", [
            [ "Responsibilities:", "md_docs_2ARCHITECTURE.html#autotoc_md984", null ],
            [ "Key Components:", "md_docs_2ARCHITECTURE.html#autotoc_md985", null ],
            [ "Dependencies:", "md_docs_2ARCHITECTURE.html#autotoc_md986", null ]
          ] ],
          [ "thread_system (Threading) - Optional", "md_docs_2ARCHITECTURE.html#autotoc_md988", [
            [ "Responsibilities:", "md_docs_2ARCHITECTURE.html#autotoc_md989", null ],
            [ "Key Components:", "md_docs_2ARCHITECTURE.html#autotoc_md990", null ],
            [ "Dependencies:", "md_docs_2ARCHITECTURE.html#autotoc_md991", null ]
          ] ],
          [ "monitoring_system (Metrics)", "md_docs_2ARCHITECTURE.html#autotoc_md993", [
            [ "Responsibilities:", "md_docs_2ARCHITECTURE.html#autotoc_md994", null ],
            [ "Key Components:", "md_docs_2ARCHITECTURE.html#autotoc_md995", null ],
            [ "Dependencies:", "md_docs_2ARCHITECTURE.html#autotoc_md996", null ]
          ] ],
          [ "integrated_thread_system (Integration Hub)", "md_docs_2ARCHITECTURE.html#autotoc_md998", [
            [ "Dependencies:", "md_docs_2ARCHITECTURE.html#autotoc_md999", null ]
          ] ]
        ] ],
        [ "🔄 Dependency Flow & Interface Contracts", "md_docs_2ARCHITECTURE.html#autotoc_md1000", [
          [ "Interface Hierarchy (v3.0)", "md_docs_2ARCHITECTURE.html#autotoc_md1001", null ],
          [ "Dependency Graph (v3.0)", "md_docs_2ARCHITECTURE.html#autotoc_md1002", null ],
          [ "Build Order Requirements", "md_docs_2ARCHITECTURE.html#autotoc_md1003", null ],
          [ "Standalone vs Integrated Mode", "md_docs_2ARCHITECTURE.html#autotoc_md1004", null ]
        ] ],
        [ "🔧 Integration Patterns", "md_docs_2ARCHITECTURE.html#autotoc_md1005", [
          [ "Interface-Based Integration (v3.0)", "md_docs_2ARCHITECTURE.html#autotoc_md1006", null ],
          [ "Dependency Injection Pattern", "md_docs_2ARCHITECTURE.html#autotoc_md1007", null ],
          [ "Configuration Management", "md_docs_2ARCHITECTURE.html#autotoc_md1008", null ],
          [ "Backend Selection Pattern", "md_docs_2ARCHITECTURE.html#autotoc_md1009", null ]
        ] ],
        [ "📊 Performance Characteristics", "md_docs_2ARCHITECTURE.html#autotoc_md1010", [
          [ "Design Principles", "md_docs_2ARCHITECTURE.html#autotoc_md1011", null ],
          [ "Performance Metrics (v3.0)", "md_docs_2ARCHITECTURE.html#autotoc_md1012", null ],
          [ "Standalone vs Thread System Performance", "md_docs_2ARCHITECTURE.html#autotoc_md1013", null ]
        ] ],
        [ "🔄 Evolution: Monolithic → Modular → Standalone", "md_docs_2ARCHITECTURE.html#autotoc_md1014", [
          [ "Phase 1: Monolithic (v1.x)", "md_docs_2ARCHITECTURE.html#autotoc_md1015", null ],
          [ "Phase 2: Modular (v2.x)", "md_docs_2ARCHITECTURE.html#autotoc_md1016", null ],
          [ "Phase 3: Standalone (v3.0) - Current", "md_docs_2ARCHITECTURE.html#autotoc_md1017", null ],
          [ "Migration Benefits (v3.0)", "md_docs_2ARCHITECTURE.html#autotoc_md1018", null ]
        ] ],
        [ "🚀 Getting Started", "md_docs_2ARCHITECTURE.html#autotoc_md1019", [
          [ "Minimal Setup (Standalone)", "md_docs_2ARCHITECTURE.html#autotoc_md1020", null ],
          [ "Full Ecosystem Setup", "md_docs_2ARCHITECTURE.html#autotoc_md1021", null ],
          [ "Build Order", "md_docs_2ARCHITECTURE.html#autotoc_md1022", null ],
          [ "CMake Integration", "md_docs_2ARCHITECTURE.html#autotoc_md1023", null ]
        ] ],
        [ "📚 Documentation Structure", "md_docs_2ARCHITECTURE.html#autotoc_md1024", [
          [ "common_system", "md_docs_2ARCHITECTURE.html#autotoc_md1025", null ],
          [ "logger_system", "md_docs_2ARCHITECTURE.html#autotoc_md1026", null ],
          [ "thread_system", "md_docs_2ARCHITECTURE.html#autotoc_md1027", null ],
          [ "monitoring_system", "md_docs_2ARCHITECTURE.html#autotoc_md1028", null ]
        ] ],
        [ "Ecosystem Dependencies", "md_docs_2ARCHITECTURE.html#autotoc_md1029", null ],
        [ "", "md_docs_2ARCHITECTURE.html#autotoc_md1030", null ],
        [ "Future Roadmap", "md_docs_2ARCHITECTURE.html#autotoc_md1031", [
          [ "Phase 3.1: Enhancement", "md_docs_2ARCHITECTURE.html#autotoc_md1032", null ],
          [ "Phase 3.2: Optimization (Current)", "md_docs_2ARCHITECTURE.html#autotoc_md1033", null ],
          [ "Phase 4: Ecosystem Expansion", "md_docs_2ARCHITECTURE.html#autotoc_md1034", null ]
        ] ]
      ] ]
    ] ],
    [ "BENCHMARKS.kr", "md_docs_2BENCHMARKS_8kr.html", [
      [ "Logger System 성능 벤치마크", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1039", [
        [ "autotoc_md1037", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1037", null ],
        [ "category: \"PERF\"", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1038", null ],
        [ "목차", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1041", null ],
        [ "요약", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1043", [
          [ "핵심 하이라이트", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1044", null ],
          [ "경쟁 우위", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1045", null ]
        ] ],
        [ "테스트 환경", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1047", [
          [ "하드웨어 구성", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1048", null ],
          [ "소프트웨어 구성", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1049", null ]
        ] ],
        [ "핵심 성능 메트릭", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1051", [
          [ "단일 스레드 성능", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1052", null ],
          [ "멀티스레드 성능", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1053", [
            [ "스레드 수별 처리량", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1054", null ]
          ] ]
        ] ],
        [ "업계 비교", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1056", [
          [ "vs spdlog (가장 인기 있는 C++ 로거)", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1057", [
            [ "단일 스레드 비교", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1058", null ],
            [ "멀티스레드 비교 (4 스레드)", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1059", null ]
          ] ],
          [ "vs Boost.Log", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1060", null ],
          [ "vs glog (Google 로깅 라이브러리)", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1061", null ]
        ] ],
        [ "지연시간 벤치마크", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1063", [
          [ "지연시간 분포 (단일 스레드, 비동기)", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1064", null ],
          [ "부하 시 지연시간", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1065", null ]
        ] ],
        [ "메모리 프로파일링", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1067", [
          [ "구성별 메모리 풋프린트", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1068", null ],
          [ "경쟁사와 메모리 비교", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1069", null ]
        ] ],
        [ "성능 회귀 기준", "md_docs_2BENCHMARKS_8kr.html#autotoc_md1071", null ]
      ] ]
    ] ],
    [ "BENCHMARKS", "md_docs_2BENCHMARKS.html", [
      [ "Logger System Performance Benchmarks", "md_docs_2BENCHMARKS.html#autotoc_md1076", [
        [ "autotoc_md1074", "md_docs_2BENCHMARKS.html#autotoc_md1074", null ],
        [ "category: \"PERF\"", "md_docs_2BENCHMARKS.html#autotoc_md1075", null ],
        [ "Table of Contents", "md_docs_2BENCHMARKS.html#autotoc_md1078", null ],
        [ "Executive Summary", "md_docs_2BENCHMARKS.html#autotoc_md1080", [
          [ "Key Highlights", "md_docs_2BENCHMARKS.html#autotoc_md1081", null ],
          [ "Competitive Advantages", "md_docs_2BENCHMARKS.html#autotoc_md1082", null ]
        ] ],
        [ "Test Environment", "md_docs_2BENCHMARKS.html#autotoc_md1084", [
          [ "Hardware Configuration", "md_docs_2BENCHMARKS.html#autotoc_md1085", null ],
          [ "Software Configuration", "md_docs_2BENCHMARKS.html#autotoc_md1086", null ]
        ] ],
        [ "Core Performance Metrics", "md_docs_2BENCHMARKS.html#autotoc_md1088", [
          [ "Single-Threaded Performance", "md_docs_2BENCHMARKS.html#autotoc_md1089", null ],
          [ "Multi-Threaded Performance", "md_docs_2BENCHMARKS.html#autotoc_md1090", [
            [ "Throughput by Thread Count", "md_docs_2BENCHMARKS.html#autotoc_md1091", null ],
            [ "Performance Scaling Graph", "md_docs_2BENCHMARKS.html#autotoc_md1092", null ]
          ] ]
        ] ],
        [ "Industry Comparisons", "md_docs_2BENCHMARKS.html#autotoc_md1094", [
          [ "vs spdlog (Most Popular C++ Logger)", "md_docs_2BENCHMARKS.html#autotoc_md1095", [
            [ "Single-Threaded Comparison", "md_docs_2BENCHMARKS.html#autotoc_md1096", null ],
            [ "Multi-Threaded Comparison (4 Threads)", "md_docs_2BENCHMARKS.html#autotoc_md1097", null ]
          ] ],
          [ "vs Boost.Log", "md_docs_2BENCHMARKS.html#autotoc_md1098", null ],
          [ "vs glog (Google's Logging Library)", "md_docs_2BENCHMARKS.html#autotoc_md1099", null ],
          [ "vs log4cxx", "md_docs_2BENCHMARKS.html#autotoc_md1100", null ]
        ] ],
        [ "Scalability Analysis", "md_docs_2BENCHMARKS.html#autotoc_md1102", [
          [ "Thread Scaling Efficiency", "md_docs_2BENCHMARKS.html#autotoc_md1103", null ],
          [ "Queue Utilization vs Thread Count", "md_docs_2BENCHMARKS.html#autotoc_md1104", null ],
          [ "CPU Utilization Efficiency", "md_docs_2BENCHMARKS.html#autotoc_md1105", null ]
        ] ],
        [ "Latency Benchmarks", "md_docs_2BENCHMARKS.html#autotoc_md1107", [
          [ "Latency Distribution (Single Thread, Async)", "md_docs_2BENCHMARKS.html#autotoc_md1108", null ],
          [ "Latency Comparison (p99)", "md_docs_2BENCHMARKS.html#autotoc_md1109", null ],
          [ "Latency Under Load", "md_docs_2BENCHMARKS.html#autotoc_md1110", null ]
        ] ],
        [ "Memory Profiling", "md_docs_2BENCHMARKS.html#autotoc_md1112", [
          [ "Memory Footprint by Configuration", "md_docs_2BENCHMARKS.html#autotoc_md1113", null ],
          [ "Memory Comparison with Competitors", "md_docs_2BENCHMARKS.html#autotoc_md1114", null ],
          [ "Memory Allocation Patterns", "md_docs_2BENCHMARKS.html#autotoc_md1115", null ]
        ] ],
        [ "Benchmark Methodology", "md_docs_2BENCHMARKS.html#autotoc_md1117", [
          [ "Test Scenarios", "md_docs_2BENCHMARKS.html#autotoc_md1118", [
            [ "Single-Threaded Throughput Test", "md_docs_2BENCHMARKS.html#autotoc_md1119", null ],
            [ "Multi-Threaded Contention Test", "md_docs_2BENCHMARKS.html#autotoc_md1120", null ],
            [ "Latency Measurement Test", "md_docs_2BENCHMARKS.html#autotoc_md1121", null ]
          ] ],
          [ "Measurement Tools", "md_docs_2BENCHMARKS.html#autotoc_md1122", null ],
          [ "Benchmark Caveats", "md_docs_2BENCHMARKS.html#autotoc_md1123", null ]
        ] ],
        [ "Performance Regression Baselines", "md_docs_2BENCHMARKS.html#autotoc_md1125", null ],
        [ "See Also", "md_docs_2BENCHMARKS.html#autotoc_md1127", null ]
      ] ]
    ] ],
    [ "CHANGELOG.kr", "md_docs_2CHANGELOG_8kr.html", [
      [ "변경 이력 - Logger System", "md_docs_2CHANGELOG_8kr.html#autotoc_md1130", [
        [ "autotoc_md1128", "md_docs_2CHANGELOG_8kr.html#autotoc_md1128", null ],
        [ "category: \"PROJ\"", "md_docs_2CHANGELOG_8kr.html#autotoc_md1129", null ],
        [ "[3.0.0] - 2025-12-31", "md_docs_2CHANGELOG_8kr.html#autotoc_md1132", [
          [ "제거됨 - Deprecated API 정리 (Issues #268, #324)", "md_docs_2CHANGELOG_8kr.html#autotoc_md1133", [
            [ "Breaking Changes", "md_docs_2CHANGELOG_8kr.html#autotoc_md1134", null ],
            [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1135", null ]
          ] ]
        ] ],
        [ "[Unreleased]", "md_docs_2CHANGELOG_8kr.html#autotoc_md1137", [
          [ "실시간 로그 분석 통합 (Issue #281)", "md_docs_2CHANGELOG_8kr.html#autotoc_md1138", [
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1139", null ],
            [ "예제", "md_docs_2CHANGELOG_8kr.html#autotoc_md1140", null ]
          ] ],
          [ "고용량 시나리오를 위한 로그 샘플링 (Issue #282)", "md_docs_2CHANGELOG_8kr.html#autotoc_md1142", [
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1143", null ],
            [ "예제", "md_docs_2CHANGELOG_8kr.html#autotoc_md1144", null ]
          ] ],
          [ "Phase 3.4: 구조화된 로깅 통합 (Issue #311) - 2026-01-11", "md_docs_2CHANGELOG_8kr.html#autotoc_md1146", [
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1147", null ],
            [ "예제", "md_docs_2CHANGELOG_8kr.html#autotoc_md1148", null ]
          ] ],
          [ "Coverage 빌드 수정 (PR #291) - 2026-01-08", "md_docs_2CHANGELOG_8kr.html#autotoc_md1150", [
            [ "수정됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1151", null ]
          ] ],
          [ "CI 워크플로우 수정 (PR #290) - 2026-01-08", "md_docs_2CHANGELOG_8kr.html#autotoc_md1153", [
            [ "수정됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1154", null ]
          ] ],
          [ "OpenTelemetry 통합 수정 (Issue #283) - 2026-01-08", "md_docs_2CHANGELOG_8kr.html#autotoc_md1156", [
            [ "수정됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1157", null ]
          ] ],
          [ "C++20 모듈 파일 (Issue #275) - 2026-01-03", "md_docs_2CHANGELOG_8kr.html#autotoc_md1159", [
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1160", null ],
            [ "모듈 구조", "md_docs_2CHANGELOG_8kr.html#autotoc_md1161", null ],
            [ "CMake 사용법", "md_docs_2CHANGELOG_8kr.html#autotoc_md1162", null ]
          ] ],
          [ "중복 Writer 추가 로직 수정 (Issue #270) - 2025-12-31", "md_docs_2CHANGELOG_8kr.html#autotoc_md1164", [
            [ "수정됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1165", null ],
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1166", null ],
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1167", null ]
          ] ],
          [ "KCENON 기능 감지 사용 (Issue #250) - 2025-12-22", "md_docs_2CHANGELOG_8kr.html#autotoc_md1169", [
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1170", null ],
            [ "수정됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1171", null ],
            [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1172", null ]
          ] ],
          [ "Deprecated common_system API 마이그레이션 (Issue #248) - 2025-12-22", "md_docs_2CHANGELOG_8kr.html#autotoc_md1174", [
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1175", null ],
            [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1176", null ]
          ] ],
          [ "thread_system v3.0 호환성 (Issue #244) - 2025-12-19", "md_docs_2CHANGELOG_8kr.html#autotoc_md1178", [
            [ "주요 변경 (Breaking Changes)", "md_docs_2CHANGELOG_8kr.html#autotoc_md1179", null ],
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1180", null ],
            [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1181", null ]
          ] ],
          [ "#226 API 변경 후 손상된 예제 파일 수정 (Issue #228) - 2025-12-06", "md_docs_2CHANGELOG_8kr.html#autotoc_md1183", [
            [ "제거됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1184", null ],
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1185", null ],
            [ "비활성화됨 (기능 구현 대기)", "md_docs_2CHANGELOG_8kr.html#autotoc_md1186", null ],
            [ "관련 이슈", "md_docs_2CHANGELOG_8kr.html#autotoc_md1187", null ]
          ] ],
          [ "common::interfaces::ILogger 구현 - 2025-12-06", "md_docs_2CHANGELOG_8kr.html#autotoc_md1189", [
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1190", null ],
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1191", null ],
            [ "사용 중단됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1192", null ],
            [ "하위 호환성", "md_docs_2CHANGELOG_8kr.html#autotoc_md1193", null ],
            [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1194", null ],
            [ "관련 이슈", "md_docs_2CHANGELOG_8kr.html#autotoc_md1195", null ]
          ] ],
          [ "독립형 비동기 구현 (Issue #222) - 2025-12-06", "md_docs_2CHANGELOG_8kr.html#autotoc_md1197", [
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1198", null ],
            [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1199", null ],
            [ "이점", "md_docs_2CHANGELOG_8kr.html#autotoc_md1200", null ],
            [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1201", null ],
            [ "관련 이슈", "md_docs_2CHANGELOG_8kr.html#autotoc_md1202", null ]
          ] ],
          [ "CMake fmt Fallback 제거 - 2025-12-03", "md_docs_2CHANGELOG_8kr.html#autotoc_md1204", [
            [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1205", null ],
            [ "제거됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1206", null ],
            [ "이점", "md_docs_2CHANGELOG_8kr.html#autotoc_md1207", null ],
            [ "관련 이슈", "md_docs_2CHANGELOG_8kr.html#autotoc_md1208", null ]
          ] ]
        ] ],
        [ "[1.0.0] - 2025-10-22", "md_docs_2CHANGELOG_8kr.html#autotoc_md1210", [
          [ "추가됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1211", null ],
          [ "변경됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1212", null ],
          [ "사용 중단됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1213", null ],
          [ "제거됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1214", null ],
          [ "수정됨", "md_docs_2CHANGELOG_8kr.html#autotoc_md1215", null ],
          [ "보안", "md_docs_2CHANGELOG_8kr.html#autotoc_md1216", null ]
        ] ],
        [ "프로젝트 정보", "md_docs_2CHANGELOG_8kr.html#autotoc_md1218", null ],
        [ "버전 지원 매트릭스", "md_docs_2CHANGELOG_8kr.html#autotoc_md1220", null ],
        [ "마이그레이션 가이드", "md_docs_2CHANGELOG_8kr.html#autotoc_md1222", null ]
      ] ]
    ] ],
    [ "CHANGELOG", "md_docs_2CHANGELOG.html", [
      [ "Changelog - Logger System", "md_docs_2CHANGELOG.html#autotoc_md1226", [
        [ "autotoc_md1224", "md_docs_2CHANGELOG.html#autotoc_md1224", null ],
        [ "category: \"PROJ\"", "md_docs_2CHANGELOG.html#autotoc_md1225", null ],
        [ "[4.1.0] - Unreleased", "md_docs_2CHANGELOG.html#autotoc_md1228", [
          [ "Changed - Doxygen Modernization (Issue #581)", "md_docs_2CHANGELOG.html#autotoc_md1229", null ],
          [ "Added - Writer Builder for Fluent Decorator Composition (Issue #413, #415, #416)", "md_docs_2CHANGELOG.html#autotoc_md1230", [
            [ "New Components", "md_docs_2CHANGELOG.html#autotoc_md1231", null ],
            [ "Usage Examples", "md_docs_2CHANGELOG.html#autotoc_md1232", null ],
            [ "Benefits", "md_docs_2CHANGELOG.html#autotoc_md1233", null ],
            [ "Documentation", "md_docs_2CHANGELOG.html#autotoc_md1234", null ]
          ] ],
          [ "Deprecated - Legacy Writer Patterns (Issue #418)", "md_docs_2CHANGELOG.html#autotoc_md1235", [
            [ "Deprecated Classes and Patterns", "md_docs_2CHANGELOG.html#autotoc_md1236", null ],
            [ "Deprecation Timeline", "md_docs_2CHANGELOG.html#autotoc_md1237", null ],
            [ "Migration Support", "md_docs_2CHANGELOG.html#autotoc_md1238", null ]
          ] ]
        ] ],
        [ "[4.0.0] - Unreleased", "md_docs_2CHANGELOG.html#autotoc_md1240", [
          [ "Removed - Deprecated Context ID Convenience Methods (Issue #326)", "md_docs_2CHANGELOG.html#autotoc_md1241", [
            [ "Breaking Changes", "md_docs_2CHANGELOG.html#autotoc_md1242", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1243", null ],
            [ "Benefits", "md_docs_2CHANGELOG.html#autotoc_md1244", null ]
          ] ],
          [ "Added - Decorator Pattern Writer Architecture (Issue #356)", "md_docs_2CHANGELOG.html#autotoc_md1246", [
            [ "New Components", "md_docs_2CHANGELOG.html#autotoc_md1247", null ],
            [ "Usage Examples", "md_docs_2CHANGELOG.html#autotoc_md1248", null ],
            [ "Architecture Benefits", "md_docs_2CHANGELOG.html#autotoc_md1249", null ],
            [ "Custom Writer Migration", "md_docs_2CHANGELOG.html#autotoc_md1250", null ]
          ] ]
        ] ],
        [ "[3.0.0] - 2025-12-31", "md_docs_2CHANGELOG.html#autotoc_md1252", [
          [ "Removed - Deprecated log_level Types and Converters (Issue #339)", "md_docs_2CHANGELOG.html#autotoc_md1253", [
            [ "Breaking Changes", "md_docs_2CHANGELOG.html#autotoc_md1254", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1255", null ]
          ] ],
          [ "Removed - Deprecated API Cleanup (Issues #268, #324)", "md_docs_2CHANGELOG.html#autotoc_md1257", [
            [ "Breaking Changes", "md_docs_2CHANGELOG.html#autotoc_md1258", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1259", null ]
          ] ]
        ] ],
        [ "[Unreleased]", "md_docs_2CHANGELOG.html#autotoc_md1261", [
          [ "Real-time Log Analysis Integration (Issue #281)", "md_docs_2CHANGELOG.html#autotoc_md1262", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1263", null ],
            [ "Example", "md_docs_2CHANGELOG.html#autotoc_md1264", null ]
          ] ],
          [ "Log Sampling for High-Volume Scenarios (Issue #282)", "md_docs_2CHANGELOG.html#autotoc_md1266", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1267", null ],
            [ "Example", "md_docs_2CHANGELOG.html#autotoc_md1268", null ]
          ] ],
          [ "Phase 3.4: Structured Logging Integration (Issue #311) - 2026-01-11", "md_docs_2CHANGELOG.html#autotoc_md1270", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1271", null ],
            [ "Example", "md_docs_2CHANGELOG.html#autotoc_md1272", null ]
          ] ],
          [ "Phase 3.3: Structured Logging Formatters (Issue #310) - 2026-01-11", "md_docs_2CHANGELOG.html#autotoc_md1274", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1275", null ],
            [ "Example", "md_docs_2CHANGELOG.html#autotoc_md1276", null ]
          ] ],
          [ "Phase 3.1: Structured Logging API Design (Issue #308) - 2026-01-11", "md_docs_2CHANGELOG.html#autotoc_md1278", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1279", null ],
            [ "Example", "md_docs_2CHANGELOG.html#autotoc_md1280", null ]
          ] ],
          [ "Phase 3.2: Structured Logging Core Implementation (Issue #309) - 2026-01-11", "md_docs_2CHANGELOG.html#autotoc_md1282", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1283", null ],
            [ "Example", "md_docs_2CHANGELOG.html#autotoc_md1284", null ]
          ] ],
          [ "Coverage Build Fix (PR #291) - 2026-01-08", "md_docs_2CHANGELOG.html#autotoc_md1286", [
            [ "Fixed", "md_docs_2CHANGELOG.html#autotoc_md1287", null ]
          ] ],
          [ "CI Workflow Fix (PR #290) - 2026-01-08", "md_docs_2CHANGELOG.html#autotoc_md1289", [
            [ "Fixed", "md_docs_2CHANGELOG.html#autotoc_md1290", null ]
          ] ],
          [ "OpenTelemetry Integration Fix (Issue #283) - 2026-01-08", "md_docs_2CHANGELOG.html#autotoc_md1292", [
            [ "Fixed", "md_docs_2CHANGELOG.html#autotoc_md1293", null ]
          ] ],
          [ "C++20 Module Files (Issue #275) - 2026-01-03", "md_docs_2CHANGELOG.html#autotoc_md1295", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1296", null ],
            [ "Module Structure", "md_docs_2CHANGELOG.html#autotoc_md1297", null ],
            [ "CMake Usage", "md_docs_2CHANGELOG.html#autotoc_md1298", null ]
          ] ],
          [ "Fix Duplicate Writer Add Logic (Issue #270) - 2025-12-31", "md_docs_2CHANGELOG.html#autotoc_md1300", [
            [ "Fixed", "md_docs_2CHANGELOG.html#autotoc_md1301", null ],
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1302", null ],
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1303", null ]
          ] ],
          [ "Use KCENON Feature Detection (Issue #250) - 2025-12-22", "md_docs_2CHANGELOG.html#autotoc_md1305", [
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1306", null ],
            [ "Fixed", "md_docs_2CHANGELOG.html#autotoc_md1307", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1308", null ]
          ] ],
          [ "Migrate from Deprecated common_system APIs (Issue #248) - 2025-12-22", "md_docs_2CHANGELOG.html#autotoc_md1310", [
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1311", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1312", null ]
          ] ],
          [ "thread_system v3.0 Compatibility (Issue #244) - 2025-12-19", "md_docs_2CHANGELOG.html#autotoc_md1314", [
            [ "Breaking Changes", "md_docs_2CHANGELOG.html#autotoc_md1315", null ],
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1316", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1317", null ]
          ] ],
          [ "Fix broken example files after #226 API changes (Issue #228) - 2025-12-06", "md_docs_2CHANGELOG.html#autotoc_md1319", [
            [ "Removed", "md_docs_2CHANGELOG.html#autotoc_md1320", null ],
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1321", null ],
            [ "Disabled (awaiting feature implementation)", "md_docs_2CHANGELOG.html#autotoc_md1322", null ],
            [ "Related Issues", "md_docs_2CHANGELOG.html#autotoc_md1323", null ]
          ] ],
          [ "common::interfaces::ILogger Implementation - 2025-12-06", "md_docs_2CHANGELOG.html#autotoc_md1325", [
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1326", null ],
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1327", null ],
            [ "Deprecated", "md_docs_2CHANGELOG.html#autotoc_md1328", null ],
            [ "Backward Compatibility", "md_docs_2CHANGELOG.html#autotoc_md1329", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1330", null ],
            [ "Related Issues", "md_docs_2CHANGELOG.html#autotoc_md1331", null ]
          ] ],
          [ "Standalone async implementation (Issue #222) - 2025-12-06", "md_docs_2CHANGELOG.html#autotoc_md1333", [
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1334", null ],
            [ "Added", "md_docs_2CHANGELOG.html#autotoc_md1335", null ],
            [ "Benefits", "md_docs_2CHANGELOG.html#autotoc_md1336", null ],
            [ "Migration Guide", "md_docs_2CHANGELOG.html#autotoc_md1337", null ],
            [ "Related Issues", "md_docs_2CHANGELOG.html#autotoc_md1338", null ]
          ] ],
          [ "CMake fmt Fallback Removal - 2025-12-03", "md_docs_2CHANGELOG.html#autotoc_md1340", [
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1341", null ],
            [ "Removed", "md_docs_2CHANGELOG.html#autotoc_md1342", null ],
            [ "Benefits", "md_docs_2CHANGELOG.html#autotoc_md1343", null ],
            [ "Related Issues", "md_docs_2CHANGELOG.html#autotoc_md1344", null ]
          ] ],
          [ "thread_system Required Dependency - 2025-12-03", "md_docs_2CHANGELOG.html#autotoc_md1346", [
            [ "Changed", "md_docs_2CHANGELOG.html#autotoc_md1347", null ]
          ] ]
        ] ]
      ] ]
    ] ],
    [ "iso-27001", "md_docs_2compliance_2iso-27001.html", [
      [ "ISO/IEC 27001 Control Mapping", "md_docs_2compliance_2iso-27001.html#autotoc_md1350", [
        [ "autotoc_md1348", "md_docs_2compliance_2iso-27001.html#autotoc_md1348", null ],
        [ "category: \"Compliance\"", "md_docs_2compliance_2iso-27001.html#autotoc_md1349", null ],
        [ "Table of Contents", "md_docs_2compliance_2iso-27001.html#autotoc_md1351", null ],
        [ "Overview", "md_docs_2compliance_2iso-27001.html#autotoc_md1352", null ],
        [ "Applicability", "md_docs_2compliance_2iso-27001.html#autotoc_md1353", null ],
        [ "Control Mapping", "md_docs_2compliance_2iso-27001.html#autotoc_md1354", [
          [ "A.5 Organizational controls", "md_docs_2compliance_2iso-27001.html#autotoc_md1355", null ],
          [ "A.8 Technological controls", "md_docs_2compliance_2iso-27001.html#autotoc_md1356", null ]
        ] ],
        [ "Configuration Checklist", "md_docs_2compliance_2iso-27001.html#autotoc_md1357", null ],
        [ "Evidence Collection", "md_docs_2compliance_2iso-27001.html#autotoc_md1358", null ],
        [ "Related Standards", "md_docs_2compliance_2iso-27001.html#autotoc_md1359", null ],
        [ "References", "md_docs_2compliance_2iso-27001.html#autotoc_md1360", null ]
      ] ]
    ] ],
    [ "CONFIG_STRATEGIES_ADVANCED", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html", [
      [ "Configuration Strategies - Advanced", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1363", [
        [ "autotoc_md1361", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1361", null ],
        [ "category: \"GUID\"", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1362", null ],
        [ "Table of Contents", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1365", null ],
        [ "Composite Strategy", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1367", [
          [ "How It Works", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1368", null ],
          [ "API", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1369", null ],
          [ "Method Details", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1370", [
            [ "add(std::unique_ptr<config_strategy_interface> strategy)", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1371", null ],
            [ "add<Strategy, Args...>(Args&&... args)", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1372", null ]
          ] ],
          [ "Priority-Based Application", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1373", null ],
          [ "Explicit Composite Strategy Example", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1374", null ]
        ] ],
        [ "Custom Strategy Implementation", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1376", [
          [ "Basic Custom Strategy", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1377", null ],
          [ "Conditional Strategy (is_applicable)", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1378", null ]
        ] ],
        [ "Strategy Priority and Conflict Resolution", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1380", [
          [ "Priority Values", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1381", null ],
          [ "Conflict Resolution Rules", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1382", null ],
          [ "Best Practice: Environment Variables as Final Override", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1383", null ]
        ] ],
        [ "Best Practices", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1385", [
          [ "Start with Defaults, Override as Needed", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1386", null ],
          [ "Use Environment Variables for Runtime Configuration", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1387", null ],
          [ "Combine Strategies for Complex Requirements", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1388", null ],
          [ "Test Strategies in Isolation", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1389", null ],
          [ "Document Custom Strategies", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1390", null ]
        ] ],
        [ "Summary", "md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1392", null ]
      ] ]
    ] ],
    [ "CONFIG_STRATEGIES_BASIC", "md_docs_2CONFIG__STRATEGIES__BASIC.html", [
      [ "Configuration Strategies - Getting Started and Common Patterns", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1396", [
        [ "autotoc_md1394", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1394", null ],
        [ "category: \"GUID\"", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1395", null ],
        [ "Table of Contents", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1398", null ],
        [ "Overview", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1400", [
          [ "What are Configuration Strategies?", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1401", null ],
          [ "Architecture", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1402", null ]
        ] ],
        [ "Strategy Pattern Benefits", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1404", [
          [ "Why Use Strategies?", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1405", null ],
          [ "Example: Multi-Environment Deployment", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1406", null ]
        ] ],
        [ "Strategy Interface", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1408", [
          [ "Base Interface", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1409", null ],
          [ "Strategy Lifecycle", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1410", null ],
          [ "Method Details", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1411", [
            [ "get_name()", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1412", null ],
            [ "apply(logger_config& config)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1413", null ],
            [ "is_applicable()", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1414", null ],
            [ "priority()", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1415", null ]
          ] ]
        ] ],
        [ "Built-in Strategies", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1417", [
          [ "Deployment Strategy", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1418", [
            [ "Supported Environments", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1419", null ],
            [ "Environment Profiles", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1420", [
              [ "Development (deployment_env::development)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1421", null ],
              [ "Staging (deployment_env::staging)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1422", null ],
              [ "Production (deployment_env::production)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1423", null ],
              [ "Testing (deployment_env::testing)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1424", null ]
            ] ],
            [ "API", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1425", null ]
          ] ],
          [ "Environment Strategy", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1427", [
            [ "Supported Environment Variables", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1428", null ],
            [ "API", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1429", null ],
            [ "Docker/Kubernetes Example", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1430", null ]
          ] ],
          [ "Performance Strategy", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1432", [
            [ "Performance Levels", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1433", null ],
            [ "Performance Profiles", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1434", [
              [ "Low Latency (performance_level::low_latency)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1435", null ],
              [ "Balanced (performance_level::balanced)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1436", null ],
              [ "High Throughput (performance_level::high_throughput)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1437", null ],
              [ "Minimal Overhead (performance_level::minimal_overhead)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1438", null ]
            ] ],
            [ "API", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1439", null ]
          ] ]
        ] ],
        [ "Usage Examples", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1441", [
          [ "Example 1: Simple Deployment Strategy", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1442", null ],
          [ "Example 2: Combined Deployment + Performance", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1443", null ],
          [ "Example 3: Environment Variables + Deployment", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1444", null ],
          [ "Example 4: Conditional Strategy (Docker)", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1445", null ],
          [ "Example 5: Multi-Logger Configuration", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1446", null ]
        ] ],
        [ "Related Documentation", "md_docs_2CONFIG__STRATEGIES__BASIC.html#autotoc_md1448", null ]
      ] ]
    ] ],
    [ "CONFIGURATION_STRATEGIES", "md_docs_2CONFIGURATION__STRATEGIES.html", [
      [ "Configuration Strategies Guide", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1452", [
        [ "autotoc_md1450", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1450", null ],
        [ "category: \"GUID\"", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1451", null ],
        [ "Sub-Documents", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1453", null ],
        [ "Quick Links", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1454", [
          [ "Getting Started", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1455", null ],
          [ "Built-in Strategies", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1456", null ],
          [ "Advanced Topics", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1457", null ]
        ] ],
        [ "Related Documentation", "md_docs_2CONFIGURATION__STRATEGIES.html#autotoc_md1458", null ]
      ] ]
    ] ],
    [ "CONTRIBUTING.kr", "md_docs_2contributing_2CONTRIBUTING_8kr.html", [
      [ "Logger System 기여하기", "md_docs_2contributing_2CONTRIBUTING_8kr.html#autotoc_md1462", null ]
    ] ],
    [ "CONTRIBUTING", "md_docs_2contributing_2CONTRIBUTING.html", [
      [ "Contributing to Logger System", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1467", [
        [ "autotoc_md1465", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1465", null ],
        [ "category: \"PROJ\"", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1466", null ],
        [ "Table of Contents", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1468", null ],
        [ "Code of Conduct", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1469", null ],
        [ "Getting Started", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1470", null ],
        [ "Development Process", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1471", [
          [ "Before You Start", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1472", null ],
          [ "Making Changes", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1473", null ],
          [ "Commit Message Format", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1474", null ]
        ] ],
        [ "Code Style", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1475", [
          [ "C++ Guidelines", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1476", null ],
          [ "Code Formatting", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1477", null ],
          [ "Naming Conventions", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1478", null ]
        ] ],
        [ "Testing", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1479", [
          [ "Unit Tests", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1480", null ],
          [ "Running Tests", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1481", null ],
          [ "Benchmarks", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1482", null ]
        ] ],
        [ "Documentation", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1483", [
          [ "Code Documentation", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1484", null ],
          [ "Documentation Updates", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1485", null ]
        ] ],
        [ "Submitting Changes", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1486", [
          [ "Pull Request Process", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1487", null ],
          [ "Review Process", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1488", null ]
        ] ],
        [ "Questions?", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1489", null ],
        [ "Thank you for contributing!", "md_docs_2contributing_2CONTRIBUTING.html#autotoc_md1490", null ]
      ] ]
    ] ],
    [ "README_POLICY", "md_docs_2contributing_2README__POLICY.html", [
      [ "README Editing Policy", "md_docs_2contributing_2README__POLICY.html#autotoc_md1493", [
        [ "autotoc_md1491", "md_docs_2contributing_2README__POLICY.html#autotoc_md1491", null ],
        [ "category: \"GUID\"", "md_docs_2contributing_2README__POLICY.html#autotoc_md1492", null ],
        [ "Local checks", "md_docs_2contributing_2README__POLICY.html#autotoc_md1494", null ],
        [ "Landing-page rules", "md_docs_2contributing_2README__POLICY.html#autotoc_md1495", null ],
        [ "Evidence and review", "md_docs_2contributing_2README__POLICY.html#autotoc_md1496", null ]
      ] ]
    ] ],
    [ "TESTING_GUIDE", "md_docs_2contributing_2TESTING__GUIDE.html", null ],
    [ "TRANSLATION_SUMMARY", "md_docs_2contributing_2TRANSLATION__SUMMARY.html", [
      [ "Korean Translation Summary", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1502", [
        [ "autotoc_md1500", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1500", null ],
        [ "category: \"PROJ\"", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1501", null ],
        [ "Completion Status", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1503", null ],
        [ "Statistics", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1504", null ],
        [ "Files Created", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1505", [
          [ "Root Directory (19 files)", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1506", null ],
          [ "advanced/ Directory (2 files)", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1507", null ],
          [ "guides/ Directory (4 files)", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1508", null ]
        ] ],
        [ "Language Switcher Format", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1509", [
          [ "English Files", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1510", null ],
          [ "Korean Files", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1511", null ]
        ] ],
        [ "Translation Approach", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1512", null ],
        [ "File Structure", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1513", null ],
        [ "Verification", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1514", null ],
        [ "Notes", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1515", null ],
        [ "Next Steps (Optional)", "md_docs_2contributing_2TRANSLATION__SUMMARY.html#autotoc_md1516", null ]
      ] ]
    ] ],
    [ "CRASH_SAFETY_GUIDE", "md_docs_2CRASH__SAFETY__GUIDE.html", [
      [ "Crash-Safe Logger Guide", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1520", [
        [ "autotoc_md1518", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1518", null ],
        [ "category: \"GUID\"", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1519", null ],
        [ "Table of Contents", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1521", null ],
        [ "Overview", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1523", null ],
        [ "Crash Safety Mechanism", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1525", [
          [ "How It Works", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1526", null ],
          [ "Signal Handlers", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1527", null ],
          [ "Async-Signal-Safe Constraints", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1528", null ],
          [ "Recovery Procedure", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1529", null ]
        ] ],
        [ "Configuration", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1531", [
          [ "Basic Setup", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1532", null ],
          [ "Advanced Configuration", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1533", null ]
        ] ],
        [ "API Reference", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1535", [
          [ "crash_safe_logger Class", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1536", null ],
          [ "Method Details", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1537", [
            [ "create()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1538", null ],
            [ "install_crash_handlers()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1539", null ],
            [ "uninstall_crash_handlers()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1540", null ],
            [ "flush_with_timeout()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1541", null ],
            [ "emergency_flush()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1542", null ],
            [ "set_auto_flush_interval()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1543", null ],
            [ "set_min_level() / get_min_level()", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1544", null ]
          ] ]
        ] ],
        [ "Performance Overhead", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1546", [
          [ "Benchmarks", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1547", null ],
          [ "Overhead Sources", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1548", null ],
          [ "Optimization Tips", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1549", null ]
        ] ],
        [ "When to Use", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1551", [
          [ "Use Crash-Safe Logger When:", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1552", null ],
          [ "Do NOT Use When:", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1553", null ]
        ] ],
        [ "Combined Usage", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1555", [
          [ "Local Crash Safety + Network Forwarding", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1556", null ],
          [ "Server-Side Crash Safety", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1557", null ],
          [ "Complete Production Topology", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1558", null ]
        ] ],
        [ "Best Practices", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1560", [
          [ "Choose Appropriate Auto-Flush Interval", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1561", null ],
          [ "Test Signal Handlers", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1562", null ],
          [ "Avoid Signal Handler Conflicts", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1563", null ],
          [ "Graceful Shutdown", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1564", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1566", [
          [ "Problem: Emergency flush not working", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1567", null ],
          [ "Problem: High CPU usage from auto-flush", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1568", null ],
          [ "Problem: Signal handler conflicts", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1569", null ]
        ] ],
        [ "Related Documentation", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1571", [
          [ "Header Files", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1572", null ],
          [ "External Resources", "md_docs_2CRASH__SAFETY__GUIDE.html#autotoc_md1573", null ]
        ] ]
      ] ]
    ] ],
    [ "DEPENDENCY_ARCHITECTURE", "md_docs_2DEPENDENCY__ARCHITECTURE.html", [
      [ "Dependency Architecture", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1577", [
        [ "autotoc_md1575", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1575", null ],
        [ "category: \"ARCH\"", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1576", null ],
        [ "Overview", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1578", null ],
        [ "Dependency Tiers", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1579", null ],
        [ "Abstraction Interfaces", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1580", null ],
        [ "Resolved: Bidirectional Dependency (Issue #252)", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1581", [
          [ "Previous State", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1582", null ],
          [ "Current State (Resolved)", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1583", null ],
          [ "CMake Guard", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1584", null ]
        ] ],
        [ "Configuration", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1585", [
          [ "Recommended (Default)", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1586", null ],
          [ "With thread_pool Backend", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1587", null ],
          [ "Deprecated (Avoid)", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1588", null ]
        ] ],
        [ "Migration Guide", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1589", null ],
        [ "Timeline", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1590", null ],
        [ "Related", "md_docs_2DEPENDENCY__ARCHITECTURE.html#autotoc_md1591", null ]
      ] ]
    ] ],
    [ "Ecosystem Integration", "md_docs_2ECOSYSTEM.html", [
      [ "Position in kcenon Ecosystem", "md_docs_2ECOSYSTEM.html#autotoc_md1593", null ],
      [ "Dependencies", "md_docs_2ECOSYSTEM.html#autotoc_md1594", null ],
      [ "Dependent Systems", "md_docs_2ECOSYSTEM.html#autotoc_md1595", null ],
      [ "All Ecosystem Systems", "md_docs_2ECOSYSTEM.html#autotoc_md1596", null ],
      [ "Ecosystem Overview", "md_docs_2ECOSYSTEM.html#autotoc_md1597", null ]
    ] ],
    [ "Frequently Asked Questions", "faq.html", [
      [ "How do I configure log rotation?", "faq.html#faq_rotation", null ],
      [ "What are the tradeoffs between async and sync logging?", "faq.html#faq_async_vs_sync", null ],
      [ "How do I add a custom writer?", "faq.html#faq_custom_writer", null ],
      [ "How does logger_system integrate with monitoring_system?", "faq.html#faq_monitoring", null ],
      [ "Is logger_system thread-safe?", "faq.html#faq_thread_safety", null ],
      [ "How do I tune logger_system for maximum performance?", "faq.html#faq_perf", null ],
      [ "How do I set up OpenTelemetry (OTLP) export?", "faq.html#faq_otlp", null ],
      [ "Is decorator order important, and what is the recommended order?", "faq.html#faq_decorator_order", null ],
      [ "What naming conventions should I use for structured fields?", "faq.html#faq_field_conventions", null ],
      [ "How do I encrypt log files or protect sensitive data?", "faq.html#faq_security", null ],
      [ "More Questions?", "faq.html#faq_more", null ]
    ] ],
    [ "FEATURE_MATRIX", "md_docs_2FEATURE__MATRIX.html", [
      [ "Logger System Production Feature Matrix", "md_docs_2FEATURE__MATRIX.html#autotoc_md1600", [
        [ "autotoc_md1598", "md_docs_2FEATURE__MATRIX.html#autotoc_md1598", null ],
        [ "category: \"FEAT\"", "md_docs_2FEATURE__MATRIX.html#autotoc_md1599", null ],
        [ "How to Read This Matrix", "md_docs_2FEATURE__MATRIX.html#autotoc_md1602", null ],
        [ "Default-Value Authority", "md_docs_2FEATURE__MATRIX.html#autotoc_md1604", null ],
        [ "Feature Matrix", "md_docs_2FEATURE__MATRIX.html#autotoc_md1606", null ],
        [ "", "md_docs_2FEATURE__MATRIX.html#autotoc_md1607", null ],
        [ "Default Build Profile", "md_docs_2FEATURE__MATRIX.html#autotoc_md1608", null ],
        [ "OpenSSL / Encryption Default Behavior", "md_docs_2FEATURE__MATRIX.html#autotoc_md1610", null ],
        [ "Optional Integration Details", "md_docs_2FEATURE__MATRIX.html#autotoc_md1612", [
          [ "thread_system integration (LOGGER_USE_THREAD_SYSTEM, default OFF)", "md_docs_2FEATURE__MATRIX.html#autotoc_md1613", null ],
          [ "OTLP export (LOGGER_ENABLE_OTLP, default OFF)", "md_docs_2FEATURE__MATRIX.html#autotoc_md1614", null ],
          [ "Network writer (LOGGER_ENABLE_NETWORK_WRITER, default OFF)", "md_docs_2FEATURE__MATRIX.html#autotoc_md1615", null ],
          [ "Log compression (LOGGER_USE_COMPRESSION, default OFF)", "md_docs_2FEATURE__MATRIX.html#autotoc_md1616", null ]
        ] ],
        [ "Verification Summary", "md_docs_2FEATURE__MATRIX.html#autotoc_md1618", null ],
        [ "Related Documentation", "md_docs_2FEATURE__MATRIX.html#autotoc_md1620", null ]
      ] ]
    ] ],
    [ "FEATURES.kr", "md_docs_2FEATURES_8kr.html", [
      [ "Logger System - 상세 기능", "md_docs_2FEATURES_8kr.html#autotoc_md1623", [
        [ "autotoc_md1621", "md_docs_2FEATURES_8kr.html#autotoc_md1621", null ],
        [ "category: \"FEAT\"", "md_docs_2FEATURES_8kr.html#autotoc_md1622", null ],
        [ "목차", "md_docs_2FEATURES_8kr.html#autotoc_md1625", null ],
        [ "핵심 기능", "md_docs_2FEATURES_8kr.html#autotoc_md1627", [
          [ "설계 원칙", "md_docs_2FEATURES_8kr.html#autotoc_md1628", null ],
          [ "주요 기능", "md_docs_2FEATURES_8kr.html#autotoc_md1629", null ]
        ] ],
        [ "로그 레벨", "md_docs_2FEATURES_8kr.html#autotoc_md1631", [
          [ "레벨 정의", "md_docs_2FEATURES_8kr.html#autotoc_md1632", null ],
          [ "레벨별 사용 지침", "md_docs_2FEATURES_8kr.html#autotoc_md1633", null ],
          [ "사용 예시", "md_docs_2FEATURES_8kr.html#autotoc_md1634", null ]
        ] ],
        [ "로그 작성자", "md_docs_2FEATURES_8kr.html#autotoc_md1636", [
          [ "콘솔 작성자", "md_docs_2FEATURES_8kr.html#autotoc_md1637", null ],
          [ "파일 작성자", "md_docs_2FEATURES_8kr.html#autotoc_md1638", null ],
          [ "회전 파일 작성자", "md_docs_2FEATURES_8kr.html#autotoc_md1639", null ],
          [ "원격 작성자", "md_docs_2FEATURES_8kr.html#autotoc_md1640", null ],
          [ "커스텀 작성자", "md_docs_2FEATURES_8kr.html#autotoc_md1641", null ]
        ] ],
        [ "포맷팅", "md_docs_2FEATURES_8kr.html#autotoc_md1643", [
          [ "기본 포맷", "md_docs_2FEATURES_8kr.html#autotoc_md1644", null ],
          [ "JSON 포맷", "md_docs_2FEATURES_8kr.html#autotoc_md1645", null ],
          [ "커스텀 포맷터", "md_docs_2FEATURES_8kr.html#autotoc_md1646", null ]
        ] ],
        [ "필터링", "md_docs_2FEATURES_8kr.html#autotoc_md1648", [
          [ "레벨 필터링", "md_docs_2FEATURES_8kr.html#autotoc_md1649", null ],
          [ "패턴 필터링", "md_docs_2FEATURES_8kr.html#autotoc_md1650", null ],
          [ "조건부 필터링", "md_docs_2FEATURES_8kr.html#autotoc_md1651", null ]
        ] ],
        [ "비동기 로깅", "md_docs_2FEATURES_8kr.html#autotoc_md1653", [
          [ "비동기 모드 활성화", "md_docs_2FEATURES_8kr.html#autotoc_md1654", null ],
          [ "성능 비교", "md_docs_2FEATURES_8kr.html#autotoc_md1655", null ]
        ] ],
        [ "성능 특성", "md_docs_2FEATURES_8kr.html#autotoc_md1657", [
          [ "벤치마크 결과", "md_docs_2FEATURES_8kr.html#autotoc_md1658", null ],
          [ "최적화 팁", "md_docs_2FEATURES_8kr.html#autotoc_md1659", null ]
        ] ],
        [ "통합 기능", "md_docs_2FEATURES_8kr.html#autotoc_md1661", [
          [ "thread_system 통합", "md_docs_2FEATURES_8kr.html#autotoc_md1662", null ],
          [ "monitoring_system 통합", "md_docs_2FEATURES_8kr.html#autotoc_md1663", null ],
          [ "common_system 통합", "md_docs_2FEATURES_8kr.html#autotoc_md1664", null ]
        ] ],
        [ "구성 예시", "md_docs_2FEATURES_8kr.html#autotoc_md1666", [
          [ "프로덕션 설정", "md_docs_2FEATURES_8kr.html#autotoc_md1667", null ],
          [ "개발 설정", "md_docs_2FEATURES_8kr.html#autotoc_md1668", null ]
        ] ],
        [ "OTLP 통합", "md_docs_2FEATURES_8kr.html#autotoc_md1670", [
          [ "개요", "md_docs_2FEATURES_8kr.html#autotoc_md1671", null ],
          [ "OTLP Writer 설정", "md_docs_2FEATURES_8kr.html#autotoc_md1672", null ],
          [ "Trace Context 전파", "md_docs_2FEATURES_8kr.html#autotoc_md1673", null ],
          [ "프로토콜 지원", "md_docs_2FEATURES_8kr.html#autotoc_md1674", null ],
          [ "기능", "md_docs_2FEATURES_8kr.html#autotoc_md1675", null ]
        ] ],
        [ "로그 샘플링", "md_docs_2FEATURES_8kr.html#autotoc_md1677", [
          [ "샘플링 전략", "md_docs_2FEATURES_8kr.html#autotoc_md1678", null ],
          [ "빠른 설정", "md_docs_2FEATURES_8kr.html#autotoc_md1679", null ],
          [ "설정", "md_docs_2FEATURES_8kr.html#autotoc_md1680", null ],
          [ "기능", "md_docs_2FEATURES_8kr.html#autotoc_md1681", null ]
        ] ],
        [ "실시간 로그 분석", "md_docs_2FEATURES_8kr.html#autotoc_md1683", [
          [ "이상 유형", "md_docs_2FEATURES_8kr.html#autotoc_md1684", null ],
          [ "사용법", "md_docs_2FEATURES_8kr.html#autotoc_md1685", null ]
        ] ],
        [ "참고사항", "md_docs_2FEATURES_8kr.html#autotoc_md1687", [
          [ "스레드 안전성", "md_docs_2FEATURES_8kr.html#autotoc_md1688", null ],
          [ "주의사항", "md_docs_2FEATURES_8kr.html#autotoc_md1689", null ]
        ] ]
      ] ]
    ] ],
    [ "FEATURES", "md_docs_2FEATURES.html", [
      [ "Logger System Features", "md_docs_2FEATURES.html#autotoc_md1694", [
        [ "autotoc_md1692", "md_docs_2FEATURES.html#autotoc_md1692", null ],
        [ "category: \"FEAT\"", "md_docs_2FEATURES.html#autotoc_md1693", null ],
        [ "Table of Contents", "md_docs_2FEATURES.html#autotoc_md1696", null ],
        [ "Core Features", "md_docs_2FEATURES.html#autotoc_md1698", [
          [ "🎯 High-Performance Logging", "md_docs_2FEATURES.html#autotoc_md1699", [
            [ "Asynchronous Processing", "md_docs_2FEATURES.html#autotoc_md1700", null ],
            [ "Thread-Safe Operations", "md_docs_2FEATURES.html#autotoc_md1701", null ],
            [ "Configuration Validation", "md_docs_2FEATURES.html#autotoc_md1702", null ]
          ] ],
          [ "🔧 Advanced Capabilities", "md_docs_2FEATURES.html#autotoc_md1703", [
            [ "Result-Based Error Handling", "md_docs_2FEATURES.html#autotoc_md1704", null ],
            [ "Builder Pattern API", "md_docs_2FEATURES.html#autotoc_md1705", null ],
            [ "Configuration Strategies", "md_docs_2FEATURES.html#autotoc_md1706", null ],
            [ "Monitoring Integration", "md_docs_2FEATURES.html#autotoc_md1707", null ]
          ] ]
        ] ],
        [ "Writer Types", "md_docs_2FEATURES.html#autotoc_md1709", [
          [ "Console Writer", "md_docs_2FEATURES.html#autotoc_md1710", null ],
          [ "File Writer", "md_docs_2FEATURES.html#autotoc_md1711", null ],
          [ "Rotating File Writer", "md_docs_2FEATURES.html#autotoc_md1712", null ],
          [ "Network Writer", "md_docs_2FEATURES.html#autotoc_md1713", null ],
          [ "Critical Writer", "md_docs_2FEATURES.html#autotoc_md1714", null ],
          [ "Hybrid Writer", "md_docs_2FEATURES.html#autotoc_md1715", null ]
        ] ],
        [ "Formatting Options", "md_docs_2FEATURES.html#autotoc_md1717", [
          [ "Plain Text Formatter", "md_docs_2FEATURES.html#autotoc_md1718", null ],
          [ "JSON Formatter", "md_docs_2FEATURES.html#autotoc_md1719", null ],
          [ "Logfmt Formatter", "md_docs_2FEATURES.html#autotoc_md1720", null ],
          [ "Custom Formatter", "md_docs_2FEATURES.html#autotoc_md1721", null ]
        ] ],
        [ "Filtering Capabilities", "md_docs_2FEATURES.html#autotoc_md1723", [
          [ "Level-Based Filtering", "md_docs_2FEATURES.html#autotoc_md1724", null ],
          [ "Regex-Based Filtering", "md_docs_2FEATURES.html#autotoc_md1725", null ],
          [ "Function-Based Filtering", "md_docs_2FEATURES.html#autotoc_md1726", null ],
          [ "Composite Filtering", "md_docs_2FEATURES.html#autotoc_md1727", null ]
        ] ],
        [ "Rotation Policies", "md_docs_2FEATURES.html#autotoc_md1729", [
          [ "Size-Based Rotation", "md_docs_2FEATURES.html#autotoc_md1730", null ],
          [ "Time-Based Rotation", "md_docs_2FEATURES.html#autotoc_md1731", null ],
          [ "Hybrid Rotation", "md_docs_2FEATURES.html#autotoc_md1732", null ],
          [ "Compression Support", "md_docs_2FEATURES.html#autotoc_md1733", null ]
        ] ],
        [ "Security Features", "md_docs_2FEATURES.html#autotoc_md1735", [
          [ "Secure Key Storage", "md_docs_2FEATURES.html#autotoc_md1736", null ],
          [ "Path Validation", "md_docs_2FEATURES.html#autotoc_md1737", null ],
          [ "Signal Handler Safety", "md_docs_2FEATURES.html#autotoc_md1738", null ],
          [ "Security Audit Logging", "md_docs_2FEATURES.html#autotoc_md1739", null ],
          [ "Sensitive Data Sanitization", "md_docs_2FEATURES.html#autotoc_md1740", null ],
          [ "Access Control", "md_docs_2FEATURES.html#autotoc_md1741", null ],
          [ "Compliance Support", "md_docs_2FEATURES.html#autotoc_md1742", null ]
        ] ],
        [ "Advanced Capabilities", "md_docs_2FEATURES.html#autotoc_md1744", [
          [ "Structured Logging", "md_docs_2FEATURES.html#autotoc_md1745", null ],
          [ "Log Routing", "md_docs_2FEATURES.html#autotoc_md1746", null ],
          [ "Performance Metrics Collection", "md_docs_2FEATURES.html#autotoc_md1747", null ],
          [ "Real-time Log Analysis", "md_docs_2FEATURES.html#autotoc_md1748", [
            [ "Post-hoc Analysis (log_analyzer)", "md_docs_2FEATURES.html#autotoc_md1749", null ],
            [ "Real-time Anomaly Detection (realtime_log_analyzer)", "md_docs_2FEATURES.html#autotoc_md1750", null ]
          ] ],
          [ "Distributed Logging", "md_docs_2FEATURES.html#autotoc_md1751", null ]
        ] ],
        [ "OTLP Integration", "md_docs_2FEATURES.html#autotoc_md1753", [
          [ "Overview", "md_docs_2FEATURES.html#autotoc_md1754", null ],
          [ "OTLP Writer Configuration", "md_docs_2FEATURES.html#autotoc_md1755", null ],
          [ "Trace Context Propagation", "md_docs_2FEATURES.html#autotoc_md1756", null ],
          [ "Protocol Support", "md_docs_2FEATURES.html#autotoc_md1757", null ],
          [ "Export Statistics", "md_docs_2FEATURES.html#autotoc_md1758", null ],
          [ "Features", "md_docs_2FEATURES.html#autotoc_md1759", null ]
        ] ],
        [ "Log Sampling", "md_docs_2FEATURES.html#autotoc_md1761", [
          [ "Overview", "md_docs_2FEATURES.html#autotoc_md1762", null ],
          [ "Sampling Strategies", "md_docs_2FEATURES.html#autotoc_md1763", null ],
          [ "Quick Setup", "md_docs_2FEATURES.html#autotoc_md1764", null ],
          [ "Configuration", "md_docs_2FEATURES.html#autotoc_md1765", null ],
          [ "Runtime Control", "md_docs_2FEATURES.html#autotoc_md1766", null ],
          [ "Features", "md_docs_2FEATURES.html#autotoc_md1767", null ]
        ] ],
        [ "See Also", "md_docs_2FEATURES.html#autotoc_md1769", null ]
      ] ]
    ] ],
    [ "GETTING_STARTED", "md_docs_2GETTING__STARTED.html", [
      [ "Getting Started with logger_system", "md_docs_2GETTING__STARTED.html#autotoc_md1772", [
        [ "autotoc_md1770", "md_docs_2GETTING__STARTED.html#autotoc_md1770", null ],
        [ "category: \"GUID\"", "md_docs_2GETTING__STARTED.html#autotoc_md1771", null ],
        [ "Prerequisites", "md_docs_2GETTING__STARTED.html#autotoc_md1773", null ],
        [ "Installation", "md_docs_2GETTING__STARTED.html#autotoc_md1774", [
          [ "Option A: CMake FetchContent", "md_docs_2GETTING__STARTED.html#autotoc_md1775", null ],
          [ "Option B: Build from source", "md_docs_2GETTING__STARTED.html#autotoc_md1776", null ],
          [ "Option C: vcpkg preset", "md_docs_2GETTING__STARTED.html#autotoc_md1777", null ]
        ] ],
        [ "First Logger", "md_docs_2GETTING__STARTED.html#autotoc_md1778", null ],
        [ "Writer Composition (Decorator Pattern)", "md_docs_2GETTING__STARTED.html#autotoc_md1779", [
          [ "Console with level filtering", "md_docs_2GETTING__STARTED.html#autotoc_md1780", null ],
          [ "Buffered + async file writer", "md_docs_2GETTING__STARTED.html#autotoc_md1781", null ],
          [ "Production multi-writer setup", "md_docs_2GETTING__STARTED.html#autotoc_md1782", null ]
        ] ],
        [ "Backends", "md_docs_2GETTING__STARTED.html#autotoc_md1783", [
          [ "Custom writers", "md_docs_2GETTING__STARTED.html#autotoc_md1784", null ]
        ] ],
        [ "Structured Logging", "md_docs_2GETTING__STARTED.html#autotoc_md1785", [
          [ "Context propagation", "md_docs_2GETTING__STARTED.html#autotoc_md1786", null ],
          [ "RAII context scopes", "md_docs_2GETTING__STARTED.html#autotoc_md1787", null ],
          [ "Formatters", "md_docs_2GETTING__STARTED.html#autotoc_md1788", null ]
        ] ],
        [ "OpenTelemetry Integration", "md_docs_2GETTING__STARTED.html#autotoc_md1789", null ],
        [ "Configuration Builder", "md_docs_2GETTING__STARTED.html#autotoc_md1790", null ],
        [ "Next Steps", "md_docs_2GETTING__STARTED.html#autotoc_md1791", null ]
      ] ]
    ] ],
    [ "BEST_PRACTICES.kr", "md_docs_2guides_2BEST__PRACTICES_8kr.html", [
      [ "Logger System 모범 사례 가이드", "md_docs_2guides_2BEST__PRACTICES_8kr.html#autotoc_md1794", null ]
    ] ],
    [ "BEST_PRACTICES", "md_docs_2guides_2BEST__PRACTICES.html", [
      [ "Logger System Best Practices Guide", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1799", [
        [ "autotoc_md1797", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1797", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1798", null ],
        [ "Table of Contents", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1800", null ],
        [ "Design Principles", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1801", [
          [ "Single Responsibility", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1802", null ],
          [ "Dependency Injection", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1803", null ],
          [ "Interface Segregation", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1804", null ]
        ] ],
        [ "Configuration Best Practices", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1805", [
          [ "Environment-Specific Configuration", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1806", null ],
          [ "Configuration Validation", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1807", null ],
          [ "Dynamic Reconfiguration", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1808", null ]
        ] ],
        [ "Performance Guidelines", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1809", [
          [ "Minimize Allocations", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1810", null ],
          [ "Lazy Evaluation", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1811", null ],
          [ "Batch Operations", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1812", null ],
          [ "Async Logging Pattern", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1813", null ]
        ] ],
        [ "Error Handling", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1814", [
          [ "Graceful Degradation", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1815", null ],
          [ "Error Recovery", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1816", null ],
          [ "Circuit Breaker Pattern", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1817", null ]
        ] ],
        [ "Security Considerations", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1818", [
          [ "Sanitize Sensitive Data", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1819", null ],
          [ "Access Control", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1820", null ],
          [ "Log Injection Prevention", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1821", null ]
        ] ],
        [ "Testing Strategies", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1822", [
          [ "Mock Logger for Testing", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1823", null ],
          [ "Performance Testing", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1824", null ],
          [ "Stress Testing", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1825", null ]
        ] ],
        [ "Production Deployment", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1826", [
          [ "Monitoring Integration", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1827", null ],
          [ "Log Rotation Strategy", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1828", null ],
          [ "Graceful Shutdown", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1829", null ]
        ] ],
        [ "Common Pitfalls", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1830", [
          [ "Memory Leaks", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1831", null ],
          [ "Deadlocks", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1832", null ],
          [ "Performance Bottlenecks", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1833", null ]
        ] ],
        [ "Summary", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1834", null ],
        [ "Remember: Good logging is invisible when everything works but invaluable when things go wrong.", "md_docs_2guides_2BEST__PRACTICES.html#autotoc_md1835", null ]
      ] ]
    ] ],
    [ "BUILD", "md_docs_2guides_2BUILD.html", [
      [ "Logger System Build Guide", "md_docs_2guides_2BUILD.html#autotoc_md1838", [
        [ "autotoc_md1836", "md_docs_2guides_2BUILD.html#autotoc_md1836", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2BUILD.html#autotoc_md1837", null ],
        [ "Table of Contents", "md_docs_2guides_2BUILD.html#autotoc_md1840", null ],
        [ "Prerequisites", "md_docs_2guides_2BUILD.html#autotoc_md1842", null ],
        [ "Source Layout", "md_docs_2guides_2BUILD.html#autotoc_md1844", null ],
        [ "Standard Build", "md_docs_2guides_2BUILD.html#autotoc_md1846", null ],
        [ "CMake Presets", "md_docs_2guides_2BUILD.html#autotoc_md1848", null ],
        [ "CMake Options", "md_docs_2guides_2BUILD.html#autotoc_md1850", [
          [ "Core Features", "md_docs_2guides_2BUILD.html#autotoc_md1851", null ],
          [ "Advanced Features", "md_docs_2guides_2BUILD.html#autotoc_md1852", null ],
          [ "Performance Tuning", "md_docs_2guides_2BUILD.html#autotoc_md1853", null ],
          [ "Quality Assurance", "md_docs_2guides_2BUILD.html#autotoc_md1854", null ]
        ] ],
        [ "Optional Features", "md_docs_2guides_2BUILD.html#autotoc_md1856", [
          [ "Encryption (OpenSSL)", "md_docs_2guides_2BUILD.html#autotoc_md1857", null ],
          [ "thread_system Integration", "md_docs_2guides_2BUILD.html#autotoc_md1858", null ],
          [ "OpenTelemetry Export", "md_docs_2guides_2BUILD.html#autotoc_md1859", null ],
          [ "C++20 Modules (Experimental)", "md_docs_2guides_2BUILD.html#autotoc_md1860", null ]
        ] ],
        [ "Installing", "md_docs_2guides_2BUILD.html#autotoc_md1862", null ],
        [ "Consuming from Another Project", "md_docs_2guides_2BUILD.html#autotoc_md1864", [
          [ "With find_package", "md_docs_2guides_2BUILD.html#autotoc_md1865", null ],
          [ "With FetchContent", "md_docs_2guides_2BUILD.html#autotoc_md1866", null ]
        ] ],
        [ "Platform Notes", "md_docs_2guides_2BUILD.html#autotoc_md1868", null ],
        [ "Next Steps", "md_docs_2guides_2BUILD.html#autotoc_md1870", null ]
      ] ]
    ] ],
    [ "DECORATOR_MIGRATION", "md_docs_2guides_2DECORATOR__MIGRATION.html", [
      [ "Decorator Pattern Writer Migration Guide", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1873", [
        [ "autotoc_md1871", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1871", null ],
        [ "category: \"MIGR\"", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1872", null ],
        [ "Table of Contents", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1874", null ],
        [ "Overview", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1876", [
          [ "Why Decorator Pattern?", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1877", null ],
          [ "Key Components", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1878", null ]
        ] ],
        [ "New Architecture", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1880", [
          [ "Base Classes", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1881", [
            [ "log_writer_interface", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1882", null ],
            [ "decorator_writer_base", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1883", null ]
          ] ]
        ] ],
        [ "Built-in Decorators", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1885", [
          [ "filtered_writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1886", null ],
          [ "buffered_writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1887", null ],
          [ "formatted_writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1888", null ]
        ] ],
        [ "Migrating Custom Writers", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1890", [
          [ "Before (v3.x): Monolithic Writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1891", null ],
          [ "After (v4.0): Focused Leaf Writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1892", null ],
          [ "Creating a Custom Decorator", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1893", null ]
        ] ],
        [ "Composing Decorators", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1895", [
          [ "Order Matters", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1896", null ],
          [ "Recommended Order", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1897", null ],
          [ "Using writer_builder (Recommended)", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1898", null ],
          [ "Using logger_builder", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1899", null ]
        ] ],
        [ "Deprecation Timeline and Legacy Patterns", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1901", [
          [ "Deprecated Writer Patterns", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1902", null ],
          [ "Timeline", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1903", null ],
          [ "Migration Paths", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1904", [
            [ "Scenario 1: Simple File Writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1905", null ],
            [ "Scenario 2: Rotating File Writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1906", null ],
            [ "Scenario 3: Async + Encrypted Writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1907", null ],
            [ "Scenario 4: Buffered + Filtered Writer", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1908", null ],
            [ "Scenario 5: Multiple Decorators (Production Setup)", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1909", null ],
            [ "Scenario 6: Custom Writer Integration", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1910", null ]
          ] ],
          [ "Support Policy", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1911", null ]
        ] ],
        [ "Best Practices", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1913", [
          [ "Keep Leaf Writers Simple", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1914", null ],
          [ "Use Category Tags", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1915", null ],
          [ "Handle Errors Gracefully", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1916", null ],
          [ "Ensure Thread Safety", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1917", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1919", [
          [ "Common Issues", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1920", [
            [ "\"Writer not receiving entries\"", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1921", null ],
            [ "\"Entries not being formatted\"", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1922", null ],
            [ "\"Flush not working\"", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1923", null ],
            [ "\"Compilation errors with custom writers\"", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1924", null ],
            [ "\"Performance regression after migration\"", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1925", null ]
          ] ],
          [ "Migration Checklist", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1926", null ],
          [ "Getting Help", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1927", null ]
        ] ],
        [ "Related Documentation", "md_docs_2guides_2DECORATOR__MIGRATION.html#autotoc_md1929", null ]
      ] ]
    ] ],
    [ "FAQ", "md_docs_2guides_2FAQ.html", [
      [ "Logger System - Frequently Asked Questions", "md_docs_2guides_2FAQ.html#autotoc_md1933", [
        [ "autotoc_md1931", "md_docs_2guides_2FAQ.html#autotoc_md1931", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2FAQ.html#autotoc_md1932", null ],
        [ "Table of Contents", "md_docs_2guides_2FAQ.html#autotoc_md1935", null ],
        [ "General Questions", "md_docs_2guides_2FAQ.html#autotoc_md1937", [
          [ "What is the logger_system?", "md_docs_2guides_2FAQ.html#autotoc_md1938", null ],
          [ "What C++ standard is required?", "md_docs_2guides_2FAQ.html#autotoc_md1940", null ]
        ] ],
        [ "Logging Basics", "md_docs_2guides_2FAQ.html#autotoc_md1942", [
          [ "How do I create a logger?", "md_docs_2guides_2FAQ.html#autotoc_md1943", null ],
          [ "How do I log messages?", "md_docs_2guides_2FAQ.html#autotoc_md1945", null ]
        ] ],
        [ "Log Levels", "md_docs_2guides_2FAQ.html#autotoc_md1947", [
          [ "What log levels are available?", "md_docs_2guides_2FAQ.html#autotoc_md1948", null ],
          [ "How do I set the log level?", "md_docs_2guides_2FAQ.html#autotoc_md1950", null ],
          [ "Can I change log level at runtime?", "md_docs_2guides_2FAQ.html#autotoc_md1952", null ]
        ] ],
        [ "Writers", "md_docs_2guides_2FAQ.html#autotoc_md1954", [
          [ "What writers are available?", "md_docs_2guides_2FAQ.html#autotoc_md1955", null ],
          [ "How do I use multiple writers?", "md_docs_2guides_2FAQ.html#autotoc_md1957", null ],
          [ "How does log rotation work?", "md_docs_2guides_2FAQ.html#autotoc_md1959", null ]
        ] ],
        [ "Performance", "md_docs_2guides_2FAQ.html#autotoc_md1961", [
          [ "What is the performance?", "md_docs_2guides_2FAQ.html#autotoc_md1962", null ],
          [ "How do I enable asynchronous logging?", "md_docs_2guides_2FAQ.html#autotoc_md1964", null ],
          [ "How do I optimize performance?", "md_docs_2guides_2FAQ.html#autotoc_md1966", null ]
        ] ],
        [ "Integration", "md_docs_2guides_2FAQ.html#autotoc_md1968", [
          [ "How do I integrate with monitoring_system?", "md_docs_2guides_2FAQ.html#autotoc_md1969", null ],
          [ "How do I integrate with thread_system?", "md_docs_2guides_2FAQ.html#autotoc_md1971", null ]
        ] ],
        [ "Advanced Topics", "md_docs_2guides_2FAQ.html#autotoc_md1973", [
          [ "Is it thread-safe?", "md_docs_2guides_2FAQ.html#autotoc_md1974", null ],
          [ "How do I create custom log formats?", "md_docs_2guides_2FAQ.html#autotoc_md1976", null ],
          [ "How do I filter logs?", "md_docs_2guides_2FAQ.html#autotoc_md1978", null ],
          [ "How do I handle critical logs?", "md_docs_2guides_2FAQ.html#autotoc_md1980", null ],
          [ "Where can I find more information?", "md_docs_2guides_2FAQ.html#autotoc_md1982", null ]
        ] ]
      ] ]
    ] ],
    [ "GETTING_STARTED.kr", "md_docs_2guides_2GETTING__STARTED_8kr.html", [
      [ "Logger System 시작하기", "md_docs_2guides_2GETTING__STARTED_8kr.html#autotoc_md1986", null ]
    ] ],
    [ "GETTING_STARTED", "md_docs_2guides_2GETTING__STARTED.html", [
      [ "Getting Started with Logger System", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1991", [
        [ "autotoc_md1989", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1989", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1990", null ],
        [ "Table of Contents", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1992", null ],
        [ "Requirements", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1993", null ],
        [ "Installation", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1994", [
          [ "Using CMake FetchContent (Recommended)", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1995", null ],
          [ "Building from Source", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1996", null ],
          [ "Using as Installed Package", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1997", null ]
        ] ],
        [ "Basic Usage", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1998", [
          [ "Simple Console Logging", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md1999", null ],
          [ "Logging with Source Location", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2000", null ],
          [ "Structured JSON Output", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2001", null ],
          [ "Log Levels", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2002", null ],
          [ "Filtering by Level", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2003", null ]
        ] ],
        [ "Configuration", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2004", [
          [ "Synchronous vs Asynchronous Logging", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2005", null ],
          [ "Multiple Writers", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2006", null ],
          [ "Windows Notes (Networking)", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2007", null ],
          [ "Console Writer Options", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2008", null ]
        ] ],
        [ "Integration with Thread System", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2009", [
          [ "Using Service Container", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2010", null ],
          [ "Direct Integration", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2011", null ]
        ] ],
        [ "Next Steps", "md_docs_2guides_2GETTING__STARTED.html#autotoc_md2012", null ]
      ] ]
    ] ],
    [ "INTEGRATION", "md_docs_2guides_2INTEGRATION.html", [
      [ "Logger System Integration Guide", "md_docs_2guides_2INTEGRATION.html#autotoc_md2016", [
        [ "autotoc_md2014", "md_docs_2guides_2INTEGRATION.html#autotoc_md2014", null ],
        [ "category: \"INTR\"", "md_docs_2guides_2INTEGRATION.html#autotoc_md2015", null ],
        [ "Table of Contents", "md_docs_2guides_2INTEGRATION.html#autotoc_md2018", null ],
        [ "Overview", "md_docs_2guides_2INTEGRATION.html#autotoc_md2019", null ],
        [ "System Dependencies", "md_docs_2guides_2INTEGRATION.html#autotoc_md2020", [
          [ "Required Dependencies", "md_docs_2guides_2INTEGRATION.html#autotoc_md2021", [
            [ "common_system (Header-only)", "md_docs_2guides_2INTEGRATION.html#autotoc_md2022", null ]
          ] ],
          [ "Optional Dependencies", "md_docs_2guides_2INTEGRATION.html#autotoc_md2023", [
            [ "thread_system", "md_docs_2guides_2INTEGRATION.html#autotoc_md2024", null ],
            [ "monitoring_system", "md_docs_2guides_2INTEGRATION.html#autotoc_md2025", null ]
          ] ]
        ] ],
        [ "Integration with common_system", "md_docs_2guides_2INTEGRATION.html#autotoc_md2026", [
          [ "ILogger Interface Implementation", "md_docs_2guides_2INTEGRATION.html#autotoc_md2027", null ],
          [ "Result<T> Pattern Usage", "md_docs_2guides_2INTEGRATION.html#autotoc_md2028", null ],
          [ "Adapter Pattern", "md_docs_2guides_2INTEGRATION.html#autotoc_md2029", null ]
        ] ],
        [ "Integration with thread_system", "md_docs_2guides_2INTEGRATION.html#autotoc_md2030", [
          [ "Asynchronous Logging with IExecutor", "md_docs_2guides_2INTEGRATION.html#autotoc_md2031", null ],
          [ "Cross-System Integration", "md_docs_2guides_2INTEGRATION.html#autotoc_md2032", null ]
        ] ],
        [ "Integration with monitoring_system", "md_docs_2guides_2INTEGRATION.html#autotoc_md2033", [
          [ "IMonitor Interface Injection", "md_docs_2guides_2INTEGRATION.html#autotoc_md2034", null ],
          [ "Performance Metrics Collection", "md_docs_2guides_2INTEGRATION.html#autotoc_md2035", null ],
          [ "Health Monitoring Integration", "md_docs_2guides_2INTEGRATION.html#autotoc_md2036", null ]
        ] ],
        [ "Build Configuration", "md_docs_2guides_2INTEGRATION.html#autotoc_md2037", [
          [ "CMake Integration Examples", "md_docs_2guides_2INTEGRATION.html#autotoc_md2038", [
            [ "Minimal Configuration (common_system only)", "md_docs_2guides_2INTEGRATION.html#autotoc_md2039", null ],
            [ "Full Ecosystem Integration", "md_docs_2guides_2INTEGRATION.html#autotoc_md2040", null ]
          ] ],
          [ "Build Configuration Flags", "md_docs_2guides_2INTEGRATION.html#autotoc_md2041", null ],
          [ "vcpkg Integration", "md_docs_2guides_2INTEGRATION.html#autotoc_md2042", null ]
        ] ],
        [ "Code Examples", "md_docs_2guides_2INTEGRATION.html#autotoc_md2043", [
          [ "Example 1: Basic Integration with common_system", "md_docs_2guides_2INTEGRATION.html#autotoc_md2044", null ],
          [ "Example 2: Full Stack Integration", "md_docs_2guides_2INTEGRATION.html#autotoc_md2045", null ],
          [ "Example 3: Error Handling with Result<T>", "md_docs_2guides_2INTEGRATION.html#autotoc_md2046", null ]
        ] ],
        [ "Result Handling Cheatsheet", "md_docs_2guides_2INTEGRATION.html#autotoc_md2047", null ],
        [ "Error Code Registry", "md_docs_2guides_2INTEGRATION.html#autotoc_md2048", [
          [ "Allocated Error Code Range", "md_docs_2guides_2INTEGRATION.html#autotoc_md2049", null ],
          [ "Error Message Mapping", "md_docs_2guides_2INTEGRATION.html#autotoc_md2050", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2guides_2INTEGRATION.html#autotoc_md2051", [
          [ "Build Fails with \"common_system not found\"", "md_docs_2guides_2INTEGRATION.html#autotoc_md2052", null ],
          [ "Linker Errors: Undefined References", "md_docs_2guides_2INTEGRATION.html#autotoc_md2053", null ],
          [ "Runtime: Logger Not Outputting", "md_docs_2guides_2INTEGRATION.html#autotoc_md2054", null ],
          [ "Integration: IMonitor Not Injecting", "md_docs_2guides_2INTEGRATION.html#autotoc_md2055", null ],
          [ "Performance: High Latency", "md_docs_2guides_2INTEGRATION.html#autotoc_md2056", null ]
        ] ],
        [ "Best Practices", "md_docs_2guides_2INTEGRATION.html#autotoc_md2057", [
          [ "Use Result<T> for Error Handling", "md_docs_2guides_2INTEGRATION.html#autotoc_md2058", null ],
          [ "Prefer Interface-Based Design", "md_docs_2guides_2INTEGRATION.html#autotoc_md2059", null ],
          [ "Leverage DI for Testing", "md_docs_2guides_2INTEGRATION.html#autotoc_md2060", null ],
          [ "Monitor Performance in Production", "md_docs_2guides_2INTEGRATION.html#autotoc_md2061", null ]
        ] ],
        [ "References", "md_docs_2guides_2INTEGRATION.html#autotoc_md2062", null ]
      ] ]
    ] ],
    [ "MIGRATION_GUIDE.kr", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html", [
      [ "로거 시스템 마이그레이션 가이드", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2065", [
        [ "autotoc_md2063", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2063", null ],
        [ "category: \"MIGR\"", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2064", null ],
        [ "목차", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2066", null ],
        [ "개요", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2067", null ],
        [ "CMake 구성 변경", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2068", [
          [ "v2.x (이전)", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2069", null ],
          [ "v3.0 (현재)", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2070", null ],
          [ "CMake 플래그 변경 요약", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2071", null ],
          [ "타겟명 변경", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2072", null ],
          [ "의존성 변경", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2073", null ]
        ] ],
        [ "v2.x에서 v3.0으로 마이그레이션", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2074", [
          [ "주요 변경사항 요약", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2075", null ],
          [ "네임스페이스 마이그레이션", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2076", null ],
          [ "인터페이스 마이그레이션", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2077", null ],
          [ "Result 타입 마이그레이션", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2078", null ],
          [ "thread_system 의존성 변경", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2079", null ],
          [ "백엔드 선택 (v3.0 신규)", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2080", null ],
          [ "C++20 source_location (v3.0 신규)", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2081", null ]
        ] ],
        [ "마이그레이션 체크리스트", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2082", [
          [ "v2.x → v3.0 마이그레이션", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2083", null ]
        ] ],
        [ "일반적인 문제와 해결책", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2084", [
          [ "문제 1: 네임스페이스를 찾을 수 없음", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2085", null ],
          [ "문제 2: 인터페이스 타입 불일치", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2086", null ],
          [ "문제 3: C++20 미활성화", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2087", null ]
        ] ],
        [ "지원 및 리소스", "md_docs_2guides_2MIGRATION__GUIDE_8kr.html#autotoc_md2088", null ]
      ] ]
    ] ],
    [ "MIGRATION_GUIDE", "md_docs_2guides_2MIGRATION__GUIDE.html", [
      [ "Logger System Migration Guide", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2093", [
        [ "autotoc_md2091", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2091", null ],
        [ "category: \"MIGR\"", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2092", null ],
        [ "Table of Contents", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2094", null ],
        [ "Overview", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2095", [
          [ "Breaking Changes Summary", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2096", null ]
        ] ],
        [ "From v3.x to v4.0", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2098", [
          [ "What Changed", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2099", null ],
          [ "Migration for Standard Users", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2100", null ],
          [ "Migration for Custom Writer Authors", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2101", null ],
          [ "Context ID API Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2102", null ],
          [ "Unified Context API (New in v4.0)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2103", [
            [ "Why This Change?", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2104", null ],
            [ "Migration Table", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2105", null ],
            [ "Context Categories", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2106", null ],
            [ "Code Examples", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2107", null ],
            [ "Thread Safety", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2108", null ],
            [ "Migration Script", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2109", null ],
            [ "Deprecation Timeline", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2110", null ]
          ] ]
        ] ],
        [ "CMake Configuration Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2112", [
          [ "v2.x (Previous)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2113", null ],
          [ "v3.0 (Current)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2114", null ],
          [ "CMake Flag Changes Summary", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2115", null ],
          [ "Target Name Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2116", null ],
          [ "Dependency Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2117", null ]
        ] ],
        [ "Version Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2118", [
          [ "From v2.x to v3.0", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2119", [
            [ "Summary of Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2120", null ],
            [ "Namespace Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2121", null ],
            [ "Interface Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2122", null ],
            [ "Dual API Support", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2123", null ],
            [ "Result Type Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2124", null ],
            [ "thread_system Dependency Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2125", null ],
            [ "Backend Selection (New in v3.0)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2126", null ],
            [ "C++20 Source Location", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2127", null ],
            [ "Configuration Strategies (Enhanced in v3.0)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2128", null ],
            [ "Monitoring Integration (New in v3.0)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2129", null ],
            [ "Migration Script", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2130", null ]
          ] ],
          [ "From v1.x to v2.x", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2132", [
            [ "Error Handling Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2133", null ],
            [ "Memory Management Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2134", null ],
            [ "Configuration Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2135", null ],
            [ "Logging API Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2136", null ]
          ] ]
        ] ],
        [ "API Changes", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2137", [
          [ "v3.0 API Changes Summary", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2138", null ],
          [ "Deprecated Native log_level API (Planned for Removal in v3.0.0)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2139", null ],
          [ "Core Logger API", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2140", null ]
        ] ],
        [ "Configuration Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2141", [
          [ "From INI/XML Configuration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2142", null ],
          [ "Environment-based Configuration (v3.0)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2143", null ]
        ] ],
        [ "Migration from Other Libraries", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2144", [
          [ "From spdlog", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2145", null ],
          [ "From Boost.Log", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2146", null ],
          [ "From Google glog", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2147", null ]
        ] ],
        [ "Compatibility Wrappers", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2148", [
          [ "v2.x to v3.0 Compatibility Header", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2149", null ],
          [ "Legacy API Wrapper (v1.x compatibility)", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2150", null ]
        ] ],
        [ "Step-by-Step Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2151", [
          [ "Phase 1: Preparation", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2152", null ],
          [ "Phase 2: Namespace Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2153", null ],
          [ "Phase 3: Interface Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2154", null ],
          [ "Phase 4: Validation", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2155", null ]
        ] ],
        [ "Common Issues and Solutions", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2156", [
          [ "Issue 1: Namespace Not Found", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2157", null ],
          [ "Issue 2: Interface Type Mismatch", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2158", null ],
          [ "Issue 3: Result Type Mismatch", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2159", null ],
          [ "Issue 4: Missing thread_system", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2160", null ],
          [ "Issue 5: C++20 Not Enabled", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2161", null ]
        ] ],
        [ "Migration Checklist", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2162", [
          [ "v2.x to v3.0 Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2163", null ],
          [ "v1.x to v2.x Migration", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2164", null ]
        ] ],
        [ "Support and Resources", "md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2165", null ]
      ] ]
    ] ],
    [ "OPENTELEMETRY", "md_docs_2guides_2OPENTELEMETRY.html", [
      [ "OpenTelemetry Integration Guide", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2169", [
        [ "autotoc_md2167", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2167", null ],
        [ "category: \"INTR\"", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2168", null ],
        [ "Table of Contents", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2170", null ],
        [ "Overview", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2171", null ],
        [ "Installation", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2172", [
          [ "With vcpkg", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2173", null ],
          [ "With CMake", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2174", null ],
          [ "Dependencies", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2175", null ]
        ] ],
        [ "Quick Start", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2176", [
          [ "Basic OTLP Export", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2177", null ],
          [ "With Trace Correlation", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2178", null ],
          [ "Using RAII Scope Guard", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2179", null ]
        ] ],
        [ "Configuration", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2180", [
          [ "OTLP Writer Configuration", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2181", null ],
          [ "Protocol Selection", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2182", null ]
        ] ],
        [ "Trace Context", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2183", [
          [ "otel_context Structure", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2184", null ],
          [ "Thread-Local Storage", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2185", null ],
          [ "Context in Log Entries", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2186", null ]
        ] ],
        [ "OTLP Writer", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2187", [
          [ "Statistics Monitoring", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2188", null ],
          [ "Health Checking", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2189", null ],
          [ "Force Flush", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2190", null ]
        ] ],
        [ "Integration Examples", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2191", [
          [ "With OpenTelemetry Collector", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2192", null ],
          [ "Docker Compose Setup", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2193", null ],
          [ "W3C Trace Context Parsing", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2194", null ]
        ] ],
        [ "Best Practices", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2195", [
          [ "Always Set Service Name", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2196", null ],
          [ "Use RAII Scope Guards", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2197", null ],
          [ "Configure Appropriate Batch Sizes", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2198", null ],
          [ "Handle Collector Unavailability", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2199", null ],
          [ "Include Meaningful Resource Attributes", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2200", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2201", [
          [ "Logs Not Appearing in Collector", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2202", null ],
          [ "High Log Drop Rate", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2203", null ],
          [ "Connection Timeouts", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2204", null ],
          [ "Missing Trace Context", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2205", null ]
        ] ],
        [ "Related Documentation", "md_docs_2guides_2OPENTELEMETRY.html#autotoc_md2206", null ]
      ] ]
    ] ],
    [ "PERFORMANCE.kr", "md_docs_2guides_2PERFORMANCE_8kr.html", [
      [ "Logger System 성능 가이드", "md_docs_2guides_2PERFORMANCE_8kr.html#autotoc_md2209", null ]
    ] ],
    [ "PERFORMANCE", "md_docs_2guides_2PERFORMANCE.html", [
      [ "Logger System Performance Guide", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2214", [
        [ "autotoc_md2212", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2212", null ],
        [ "category: \"PERF\"", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2213", null ],
        [ "Overview", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2215", null ],
        [ "Performance Characteristics", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2216", [
          [ "Synchronous Mode", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2217", null ],
          [ "Asynchronous Mode", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2218", null ]
        ] ],
        [ "Benchmarks", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2219", [
          [ "Test Environment", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2220", null ],
          [ "Single Thread Performance", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2221", null ],
          [ "Multi-threaded Performance", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2222", null ],
          [ "Memory Usage", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2223", null ]
        ] ],
        [ "Optimization Strategies", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2224", [
          [ "Choose the Right Mode", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2225", null ],
          [ "Buffer Size Tuning", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2226", null ],
          [ "2.1 Batch Size Considerations", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2227", null ],
          [ "Level Filtering", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2228", null ],
          [ "Message Construction", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2229", null ],
          [ "Writer Optimization", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2230", [
            [ "Console Writer", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2231", null ],
            [ "Custom High-Performance Writer", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2232", null ]
          ] ],
          [ "Batch Processing", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2233", null ]
        ] ],
        [ "Performance Anti-patterns", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2234", [
          [ "Synchronous I/O in Hot Paths", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2235", null ],
          [ "Excessive String Formatting", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2236", null ],
          [ "Logging in Tight Loops", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2237", null ]
        ] ],
        [ "Profiling and Monitoring", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2238", [
          [ "Built-in Metrics", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2239", null ],
          [ "External Profiling", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2240", null ]
        ] ],
        [ "Best Practices Summary", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2241", null ],
        [ "Platform-Specific Optimizations", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2242", [
          [ "Linux", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2243", null ],
          [ "Windows", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2244", null ],
          [ "macOS", "md_docs_2guides_2PERFORMANCE.html#autotoc_md2245", null ]
        ] ]
      ] ]
    ] ],
    [ "QUICK_START.kr", "md_docs_2guides_2QUICK__START_8kr.html", [
      [ "빠른 시작 가이드", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2249", [
        [ "autotoc_md2247", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2247", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2248", null ],
        [ "사전 요구사항", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2251", null ],
        [ "설치", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2252", [
          [ "저장소 클론", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2253", null ],
          [ "의존성 설치", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2254", null ],
          [ "빌드", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2255", null ],
          [ "설치 확인", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2256", null ]
        ] ],
        [ "첫 번째 로거 만들기", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2258", [
          [ "애플리케이션 빌드", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2259", null ]
        ] ],
        [ "핵심 개념", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2261", [
          [ "로거 빌더", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2262", null ],
          [ "라이터", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2263", null ],
          [ "로그 레벨", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2264", null ]
        ] ],
        [ "구성 템플릿", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2266", [
          [ "Production (프로덕션)", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2267", null ],
          [ "Debug (디버그)", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2268", null ],
          [ "High Performance (고성능)", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2269", null ]
        ] ],
        [ "CMake 구성", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2271", [
          [ "핵심 빌드 옵션", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2272", null ],
          [ "기능 플래그", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2273", null ]
        ] ],
        [ "thread_system 통합 (선택 사항)", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2275", [
          [ "빌드 시 활성화", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2276", null ],
          [ "런타임 활성화", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2277", null ]
        ] ],
        [ "일반적인 패턴", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2279", [
          [ "오류 처리", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2280", null ],
          [ "여러 라이터 사용", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2281", null ],
          [ "정상 종료", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2282", null ]
        ] ],
        [ "다음 단계", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2284", null ],
        [ "문제 해결", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2286", [
          [ "일반적인 문제", "md_docs_2guides_2QUICK__START_8kr.html#autotoc_md2287", null ]
        ] ]
      ] ]
    ] ],
    [ "QUICK_START", "md_docs_2guides_2QUICK__START.html", [
      [ "Quick Start Guide", "md_docs_2guides_2QUICK__START.html#autotoc_md2291", [
        [ "autotoc_md2289", "md_docs_2guides_2QUICK__START.html#autotoc_md2289", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2QUICK__START.html#autotoc_md2290", null ],
        [ "Prerequisites", "md_docs_2guides_2QUICK__START.html#autotoc_md2293", null ],
        [ "Installation", "md_docs_2guides_2QUICK__START.html#autotoc_md2294", [
          [ "Clone the Repositories", "md_docs_2guides_2QUICK__START.html#autotoc_md2295", null ],
          [ "Install Dependencies", "md_docs_2guides_2QUICK__START.html#autotoc_md2296", null ],
          [ "Build", "md_docs_2guides_2QUICK__START.html#autotoc_md2297", null ],
          [ "Verify Installation", "md_docs_2guides_2QUICK__START.html#autotoc_md2298", null ]
        ] ],
        [ "Your First Logger", "md_docs_2guides_2QUICK__START.html#autotoc_md2300", [
          [ "Building Your Application", "md_docs_2guides_2QUICK__START.html#autotoc_md2301", null ]
        ] ],
        [ "Key Concepts", "md_docs_2guides_2QUICK__START.html#autotoc_md2303", [
          [ "Logger Builder", "md_docs_2guides_2QUICK__START.html#autotoc_md2304", null ],
          [ "Writers", "md_docs_2guides_2QUICK__START.html#autotoc_md2305", null ],
          [ "Log Levels", "md_docs_2guides_2QUICK__START.html#autotoc_md2306", null ]
        ] ],
        [ "Configuration Templates", "md_docs_2guides_2QUICK__START.html#autotoc_md2308", [
          [ "Production", "md_docs_2guides_2QUICK__START.html#autotoc_md2309", null ],
          [ "Debug", "md_docs_2guides_2QUICK__START.html#autotoc_md2310", null ],
          [ "High Performance", "md_docs_2guides_2QUICK__START.html#autotoc_md2311", null ]
        ] ],
        [ "CMake Configuration", "md_docs_2guides_2QUICK__START.html#autotoc_md2313", [
          [ "Core Build Options", "md_docs_2guides_2QUICK__START.html#autotoc_md2314", null ],
          [ "Feature Flags", "md_docs_2guides_2QUICK__START.html#autotoc_md2315", null ]
        ] ],
        [ "thread_system Integration (Optional)", "md_docs_2guides_2QUICK__START.html#autotoc_md2317", [
          [ "Enable at Build Time", "md_docs_2guides_2QUICK__START.html#autotoc_md2318", null ],
          [ "Enable at Runtime", "md_docs_2guides_2QUICK__START.html#autotoc_md2319", null ]
        ] ],
        [ "Common Patterns", "md_docs_2guides_2QUICK__START.html#autotoc_md2321", [
          [ "Error Handling", "md_docs_2guides_2QUICK__START.html#autotoc_md2322", null ],
          [ "Multiple Writers", "md_docs_2guides_2QUICK__START.html#autotoc_md2323", null ],
          [ "Graceful Shutdown", "md_docs_2guides_2QUICK__START.html#autotoc_md2324", null ]
        ] ],
        [ "Next Steps", "md_docs_2guides_2QUICK__START.html#autotoc_md2326", null ],
        [ "Troubleshooting", "md_docs_2guides_2QUICK__START.html#autotoc_md2328", [
          [ "Common Issues", "md_docs_2guides_2QUICK__START.html#autotoc_md2329", null ]
        ] ]
      ] ]
    ] ],
    [ "SECURITY.kr", "md_docs_2guides_2SECURITY_8kr.html", [
      [ "보안 가이드", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2333", [
        [ "autotoc_md2331", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2331", null ],
        [ "category: \"SECU\"", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2332", null ],
        [ "위협 모델 (범위)", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2334", null ],
        [ "현재 기능", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2335", null ],
        [ "중요한 제한사항", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2336", null ],
        [ "권장사항 (프로덕션)", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2337", null ],
        [ "안전한 구성 체크리스트", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2338", null ],
        [ "로드맵", "md_docs_2guides_2SECURITY_8kr.html#autotoc_md2339", null ]
      ] ]
    ] ],
    [ "SECURITY", "md_docs_2guides_2SECURITY.html", [
      [ "Security Guide", "md_docs_2guides_2SECURITY.html#autotoc_md2343", [
        [ "autotoc_md2341", "md_docs_2guides_2SECURITY.html#autotoc_md2341", null ],
        [ "category: \"SECU\"", "md_docs_2guides_2SECURITY.html#autotoc_md2342", null ],
        [ "Threat Model (Scope)", "md_docs_2guides_2SECURITY.html#autotoc_md2344", null ],
        [ "Current Capabilities", "md_docs_2guides_2SECURITY.html#autotoc_md2345", null ],
        [ "Important Limitations", "md_docs_2guides_2SECURITY.html#autotoc_md2346", null ],
        [ "Recommendations (Production)", "md_docs_2guides_2SECURITY.html#autotoc_md2347", null ],
        [ "Secure Configuration Checklist", "md_docs_2guides_2SECURITY.html#autotoc_md2348", null ],
        [ "Roadmap", "md_docs_2guides_2SECURITY.html#autotoc_md2349", null ]
      ] ]
    ] ],
    [ "TROUBLESHOOTING", "md_docs_2guides_2TROUBLESHOOTING.html", [
      [ "Logger System Troubleshooting Guide", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2353", [
        [ "autotoc_md2351", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2351", null ],
        [ "category: \"GUID\"", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2352", null ],
        [ "Table of Contents", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2355", null ],
        [ "Build Errors", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2357", [
          [ "common_system not found", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2358", null ],
          [ "C++20 feature not available", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2359", null ],
          [ "OpenSSL headers missing", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2360", null ],
          [ "opentelemetry-cpp not found", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2361", null ],
          [ "C++20 modules build fails", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2362", null ]
        ] ],
        [ "Linker Errors", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2364", [
          [ "Undefined references to kcenon::logger::logger_builder", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2365", null ],
          [ "Multiple definitions when mixing static and shared builds", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2366", null ],
          [ "Missing OpenSSL symbols at link time", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2367", null ]
        ] ],
        [ "Runtime Issues", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2369", [
          [ "logger_builder::build() returns an error", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2370", null ],
          [ "No output appears in the console", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2371", null ],
          [ "File writer produces an empty or truncated file", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2372", null ],
          [ "Messages are lost under high load", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2373", null ],
          [ "Crash or deadlock on program exit", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2374", null ]
        ] ],
        [ "Performance Issues", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2376", null ],
        [ "Integration Issues", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2378", [
          [ "thread_system pool not used", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2379", null ],
          [ "OTLP exporter fails with connection refused", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2380", null ]
        ] ],
        [ "Platform-Specific Issues", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2382", [
          [ "MinGW", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2383", null ],
          [ "macOS: std::format unavailable", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2384", null ],
          [ "Windows: dll not found at runtime", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2385", null ]
        ] ],
        [ "Getting More Help", "md_docs_2guides_2TROUBLESHOOTING.html#autotoc_md2387", null ]
      ] ]
    ] ],
    [ "README", "md_docs_2integration_2README.html", [
      [ "Logger System Integration Guide", "md_docs_2integration_2README.html#autotoc_md2390", [
        [ "autotoc_md2388", "md_docs_2integration_2README.html#autotoc_md2388", null ],
        [ "category: \"GUID\"", "md_docs_2integration_2README.html#autotoc_md2389", null ],
        [ "Overview", "md_docs_2integration_2README.html#autotoc_md2391", null ],
        [ "Integration Guides", "md_docs_2integration_2README.html#autotoc_md2392", null ],
        [ "Quick Start", "md_docs_2integration_2README.html#autotoc_md2393", [
          [ "Basic Logging", "md_docs_2integration_2README.html#autotoc_md2394", null ],
          [ "Structured Logging", "md_docs_2integration_2README.html#autotoc_md2395", null ],
          [ "Async Logging for High Performance", "md_docs_2integration_2README.html#autotoc_md2396", null ]
        ] ],
        [ "Integration Patterns", "md_docs_2integration_2README.html#autotoc_md2397", [
          [ "Dependency Injection", "md_docs_2integration_2README.html#autotoc_md2398", null ],
          [ "Multiple Loggers", "md_docs_2integration_2README.html#autotoc_md2399", null ]
        ] ],
        [ "Common Use Cases", "md_docs_2integration_2README.html#autotoc_md2400", [
          [ "Request/Response Logging", "md_docs_2integration_2README.html#autotoc_md2401", null ],
          [ "Log Rotation", "md_docs_2integration_2README.html#autotoc_md2402", null ],
          [ "Contextual Logging", "md_docs_2integration_2README.html#autotoc_md2403", null ]
        ] ],
        [ "Best Practices", "md_docs_2integration_2README.html#autotoc_md2404", null ],
        [ "Additional Resources", "md_docs_2integration_2README.html#autotoc_md2405", null ]
      ] ]
    ] ],
    [ "THREAD_SYSTEM.kr", "md_docs_2integration_2THREAD__SYSTEM_8kr.html", [
      [ "thread_system 통합 가이드", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2408", [
        [ "autotoc_md2406", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2406", null ],
        [ "category: \"GUID\"", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2407", null ],
        [ "개요", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2409", null ],
        [ "빠른 시작", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2410", [
          [ "빌드 시 활성화", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2411", null ],
          [ "런타임에 활성화", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2412", null ]
        ] ],
        [ "설정", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2413", [
          [ "CMake 옵션", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2414", null ],
          [ "컴파일 정의", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2415", null ]
        ] ],
        [ "의존성 구성", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2416", [
          [ "양방향 의존성 위험 (Issue #252)", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2417", null ],
          [ "권장 구성 매트릭스", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2418", null ],
          [ "안전한 구성 예제", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2419", null ],
          [ "CMake 충돌 감지", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2420", null ]
        ] ],
        [ "API 레퍼런스", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2421", [
          [ "thread_system_integration", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2422", [
            [ "메서드", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2423", null ]
          ] ],
          [ "async_backend_type", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2424", null ],
          [ "컴파일 타임 감지", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2425", null ]
        ] ],
        [ "사용 패턴", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2426", [
          [ "패턴 1: 애플리케이션 전체 공유 풀", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2427", null ],
          [ "패턴 2: 사용자 정의 풀 설정", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2428", null ],
          [ "패턴 3: 조건부 통합", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2429", null ]
        ] ],
        [ "스레드 안전성", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2430", null ],
        [ "성능 고려사항", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2431", [
          [ "thread_system 통합 사용 시기", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2432", null ],
          [ "오버헤드 비교", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2433", null ]
        ] ],
        [ "문제 해결", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2434", [
          [ "thread_system 미발견", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2435", null ],
          [ "런타임 감지 미작동", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2436", null ]
        ] ],
        [ "관련 문서", "md_docs_2integration_2THREAD__SYSTEM_8kr.html#autotoc_md2437", null ]
      ] ]
    ] ],
    [ "THREAD_SYSTEM", "md_docs_2integration_2THREAD__SYSTEM.html", [
      [ "Async Integration Guide", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2441", [
        [ "autotoc_md2439", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2439", null ],
        [ "category: \"GUID\"", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2440", null ],
        [ "Overview", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2442", null ],
        [ "Integration Approaches", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2443", [
          [ "Recommended: IExecutor Interface (v1.5.0+)", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2444", null ],
          [ "Legacy: Direct thread_system Integration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2445", null ]
        ] ],
        [ "Quick Start", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2446", [
          [ "Enable at Build Time", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2447", null ],
          [ "Enable at Runtime", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2448", null ]
        ] ],
        [ "Configuration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2449", [
          [ "CMake Options", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2450", null ],
          [ "Compile Definitions", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2451", null ]
        ] ],
        [ "Dependency Configuration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2452", [
          [ "Bidirectional Dependency Risk (Issue #252 — Resolved)", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2453", null ],
          [ "Recommended Configuration Matrix", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2454", null ],
          [ "Safe Configuration Examples", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2455", null ],
          [ "CMake Conflict Detection", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2456", null ]
        ] ],
        [ "API Reference", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2457", [
          [ "thread_system_integration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2458", [
            [ "Methods", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2459", null ]
          ] ],
          [ "async_backend_type", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2460", null ],
          [ "Compile-time Detection", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2461", null ]
        ] ],
        [ "Usage Patterns", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2462", [
          [ "Pattern 1: Application-wide Shared Pool", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2463", null ],
          [ "Pattern 2: Custom Pool Configuration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2464", null ],
          [ "Pattern 3: Conditional Integration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2465", null ]
        ] ],
        [ "Thread Safety", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2466", null ],
        [ "Performance Considerations", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2467", [
          [ "When to Use thread_system Integration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2468", null ],
          [ "Overhead Comparison", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2469", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2470", [
          [ "thread_system not found", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2471", null ],
          [ "Runtime detection not working", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2472", null ]
        ] ],
        [ "IExecutor Integration API (v1.5.0+)", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2473", [
          [ "executor_integration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2474", null ],
          [ "executor_type", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2475", null ],
          [ "standalone_executor", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2476", null ],
          [ "Compile-time Detection", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2477", null ]
        ] ],
        [ "Migration from thread_system_integration", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2478", null ],
        [ "Related Documentation", "md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2479", null ]
      ] ]
    ] ],
    [ "LOG_SERVER_AND_CRASH_SAFETY", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html", [
      [ "Log Server and Crash-Safe Logger", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2483", [
        [ "autotoc_md2481", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2481", null ],
        [ "category: \"GUID\"", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2482", null ],
        [ "Sub-Documents", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2484", null ],
        [ "Overview", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2485", null ],
        [ "Quick Links", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2486", [
          [ "Log Server", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2487", null ],
          [ "Crash-Safe Logger", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2488", null ],
          [ "Combined Usage", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2489", null ]
        ] ],
        [ "Related Documentation", "md_docs_2LOG__SERVER__AND__CRASH__SAFETY.html#autotoc_md2490", null ]
      ] ]
    ] ],
    [ "LOG_SERVER_GUIDE", "md_docs_2LOG__SERVER__GUIDE.html", [
      [ "Log Server Guide", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2494", [
        [ "autotoc_md2492", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2492", null ],
        [ "category: \"GUID\"", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2493", null ],
        [ "Table of Contents", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2495", null ],
        [ "Overview", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2497", null ],
        [ "Architecture", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2499", [
          [ "Components", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2500", null ],
          [ "Role in Distributed Logging", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2501", null ],
          [ "Protocol", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2502", null ]
        ] ],
        [ "Configuration", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2504", [
          [ "server_config Structure", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2505", null ],
          [ "Configuration Examples", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2506", null ]
        ] ],
        [ "API Reference", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2508", [
          [ "log_server Class", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2509", null ],
          [ "log_server_factory Class", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2510", null ],
          [ "Method Details", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2511", [
            [ "start()", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2512", null ],
            [ "stop()", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2513", null ],
            [ "is_running()", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2514", null ]
          ] ]
        ] ],
        [ "Deployment Patterns", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2516", [
          [ "Pattern 1: Single Server with Multiple Clients", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2517", null ],
          [ "Pattern 2: Log Aggregation for ELK Stack", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2518", null ],
          [ "Pattern 3: Multi-Region Deployment", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2519", null ]
        ] ],
        [ "Integration Examples", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2521", [
          [ "Example 1: Basic Server Setup", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2522", null ],
          [ "Example 2: Programmatic Control", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2523", null ],
          [ "Example 3: Docker Deployment", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2524", null ]
        ] ],
        [ "Best Practices", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2526", [
          [ "Capacity Planning", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2527", null ],
          [ "Network Security", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2528", null ],
          [ "Storage Management", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2529", null ],
          [ "Monitoring", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2530", null ]
        ] ],
        [ "Troubleshooting", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2532", [
          [ "Problem: Server fails to start", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2533", null ],
          [ "Problem: Clients cannot connect", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2534", null ]
        ] ],
        [ "Related Documentation", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2536", [
          [ "Header Files", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2537", null ],
          [ "External Resources", "md_docs_2LOG__SERVER__GUIDE.html#autotoc_md2538", null ]
        ] ]
      ] ]
    ] ],
    [ "BASELINE.kr", "md_docs_2performance_2BASELINE_8kr.html", [
      [ "Logger System - 성능 기준 메트릭", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2542", [
        [ "autotoc_md2540", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2540", null ],
        [ "category: \"PERF\"", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2541", null ],
        [ "시스템 정보", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2545", [
          [ "하드웨어 구성", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2546", null ],
          [ "소프트웨어 구성", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2547", null ]
        ] ],
        [ "성능 메트릭", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2549", [
          [ "로깅 Throughput", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2550", null ],
          [ "Latency (Async Mode)", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2551", null ],
          [ "메모리 성능", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2552", null ]
        ] ],
        [ "벤치마크 결과", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2554", null ],
        [ "주요 특징", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2556", null ],
        [ "Baseline 검증", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2558", [
          [ "Phase 0 요구사항", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2559", null ],
          [ "수락 기준", "md_docs_2performance_2BASELINE_8kr.html#autotoc_md2560", null ]
        ] ]
      ] ]
    ] ],
    [ "BASELINE", "md_docs_2performance_2BASELINE.html", [
      [ "Logger System - Performance Baseline Metrics", "md_docs_2performance_2BASELINE.html#autotoc_md2564", [
        [ "autotoc_md2562", "md_docs_2performance_2BASELINE.html#autotoc_md2562", null ],
        [ "category: \"PERF\"", "md_docs_2performance_2BASELINE.html#autotoc_md2563", null ],
        [ "System Information", "md_docs_2performance_2BASELINE.html#autotoc_md2567", [
          [ "Hardware Configuration", "md_docs_2performance_2BASELINE.html#autotoc_md2568", null ],
          [ "Software Configuration", "md_docs_2performance_2BASELINE.html#autotoc_md2569", null ]
        ] ],
        [ "Performance Metrics", "md_docs_2performance_2BASELINE.html#autotoc_md2571", [
          [ "Logging Throughput", "md_docs_2performance_2BASELINE.html#autotoc_md2572", null ],
          [ "Latency (Async Mode)", "md_docs_2performance_2BASELINE.html#autotoc_md2573", null ],
          [ "Memory Performance", "md_docs_2performance_2BASELINE.html#autotoc_md2574", null ]
        ] ],
        [ "Benchmark Results", "md_docs_2performance_2BASELINE.html#autotoc_md2576", null ],
        [ "Key Features", "md_docs_2performance_2BASELINE.html#autotoc_md2578", null ],
        [ "Baseline Validation", "md_docs_2performance_2BASELINE.html#autotoc_md2580", [
          [ "Phase 0 Requirements", "md_docs_2performance_2BASELINE.html#autotoc_md2581", null ],
          [ "Acceptance Criteria", "md_docs_2performance_2BASELINE.html#autotoc_md2582", null ]
        ] ]
      ] ]
    ] ],
    [ "CI_CD_PERFORMANCE_PROPOSAL", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html", [
      [ "CI/CD 성능 지표 자동화 제안서", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2586", [
        [ "autotoc_md2584", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2584", null ],
        [ "category: \"PERF\"", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2585", null ],
        [ "📊 Executive Summary", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2588", null ],
        [ "🔍 현재 상태 분석", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2590", [
          [ "✅ 장점", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2591", null ],
          [ "❌ 개선 필요 사항", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2592", null ]
        ] ],
        [ "🎯 제안 솔루션 아키텍처", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2594", [
          [ "전체 워크플로우", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2595", null ]
        ] ],
        [ "📁 제안 디렉토리 구조", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2597", null ],
        [ "🛠️ 구현 상세 (4단계)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2599", [
          [ "Phase 1: 벤치마크 재활성화 및 JSON 출력 설정", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2600", [
            [ "1.1 GitHub Actions 워크플로우 수정", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2601", null ],
            [ "1.2 벤치마크 실행 및 JSON 저장", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2602", null ],
            [ "1.3 API 변경에 따른 벤치마크 코드 수정", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2603", null ]
          ] ],
          [ "Phase 2: 결과 파싱 및 기준선 비교", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2605", [
            [ "2.1 벤치마크 결과 파싱 스크립트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2606", null ],
            [ "2.2 기준선 비교 스크립트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2607", null ]
          ] ],
          [ "Phase 3: 배지 및 차트 생성", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2609", [
            [ "3.1 성능 배지 생성 스크립트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2610", null ],
            [ "3.2 트렌드 차트 생성 스크립트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2611", null ]
          ] ],
          [ "Phase 4: README.md 자동 업데이트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2613", [
            [ "4.1 README 업데이트 스크립트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2614", null ],
            [ "4.2 GitHub Actions에서 자동 커밋", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2615", null ]
          ] ]
        ] ],
        [ "🎨 README.md 성능 섹션 디자인", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2617", [
          [ "제안 1: 배지 중심 디자인", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2618", null ],
          [ "제안 2: 테이블 중심 디자인", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2619", null ],
          [ "제안 3: 카드 스타일 디자인", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2620", null ]
        ] ],
        [ "🔄 CI/CD 워크플로우 전체 예시", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2622", null ],
        [ "📈 예상 결과물", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2624", [
          [ "GitHub Actions 실행 결과", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2625", null ],
          [ "PR 자동 코멘트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2626", null ],
          [ "업데이트된 README.md", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2627", null ]
        ] ],
        [ "✅ 구현 체크리스트", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2629", [
          [ "Phase 1: 인프라 구축 (예상 소요: 2시간)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2630", null ],
          [ "Phase 2: 배지 및 차트 (예상 소요: 1.5시간)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2631", null ],
          [ "Phase 3: README 자동 업데이트 (예상 소요: 1시간)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2632", null ],
          [ "Phase 4: CI/CD 통합 (예상 소요: 2시간)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2633", null ],
          [ "Phase 5: 테스트 및 검증 (예상 소요: 1.5시간)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2634", null ],
          [ "Phase 6: 문서화 (예상 소요: 1시간)", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2635", null ]
        ] ],
        [ "🔧 트러블슈팅 가이드", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2637", [
          [ "문제 1: 벤치마크 빌드 실패", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2638", null ],
          [ "문제 2: Python 스크립트 실행 오류", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2639", null ],
          [ "문제 3: Git 자동 커밋 권한 오류", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2640", null ],
          [ "문제 4: 배지가 README에 표시되지 않음", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2641", null ]
        ] ],
        [ "📚 참고 자료", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2643", [
          [ "도구 및 라이브러리", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2644", null ],
          [ "관련 프로젝트 예시", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2645", null ],
          [ "내부 문서", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2646", null ]
        ] ],
        [ "🎯 성공 지표", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2648", null ],
        [ "📝 다음 단계", "md_docs_2performance_2CI__CD__PERFORMANCE__PROPOSAL.html#autotoc_md2650", null ]
      ] ]
    ] ],
    [ "DECORATOR_PERFORMANCE", "md_docs_2performance_2DECORATOR__PERFORMANCE.html", [
      [ "Decorator Pattern Performance Characteristics", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2654", [
        [ "autotoc_md2652", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2652", null ],
        [ "category: \"PERF\"", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2653", null ],
        [ "Overview", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2655", null ],
        [ "Executive Summary", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2656", null ],
        [ "Benchmark Methodology", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2657", [
          [ "Test Environment", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2658", null ],
          [ "Measured Configurations", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2659", null ],
          [ "Metrics", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2660", null ]
        ] ],
        [ "Performance Results", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2661", [
          [ "Throughput Comparison", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2662", null ],
          [ "Latency Analysis", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2663", null ],
          [ "Memory Overhead", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2664", null ]
        ] ],
        [ "Detailed Benchmark Results", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2665", [
          [ "Baseline: Direct File Writer", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2666", null ],
          [ "Single Decorator: Async", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2667", null ],
          [ "Double Decorator: Buffered + Async", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2668", null ],
          [ "Message Size Impact", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2669", null ]
        ] ],
        [ "Performance Recommendations", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2670", [
          [ "Production Guidelines", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2671", null ],
          [ "Decorator Ordering", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2672", null ],
          [ "Configuration Tuning", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2673", null ]
        ] ],
        [ "Running Benchmarks", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2674", [
          [ "Build and Execute", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2675", null ],
          [ "Using CMake Targets", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2676", null ],
          [ "Comparing Results", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2677", null ]
        ] ],
        [ "Regression Testing", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2678", [
          [ "CI Integration (Optional)", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2679", null ],
          [ "Regression Criteria", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2680", null ]
        ] ],
        [ "Known Limitations", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2681", [
          [ "Benchmark Accuracy", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2682", null ],
          [ "Excluded Scenarios", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2683", null ]
        ] ],
        [ "Conclusions", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2684", null ],
        [ "Related Documentation", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2685", null ],
        [ "Version History", "md_docs_2performance_2DECORATOR__PERFORMANCE.html#autotoc_md2686", null ]
      ] ]
    ] ],
    [ "PRODUCTION_QUALITY.kr", "md_docs_2PRODUCTION__QUALITY_8kr.html", [
      [ "Logger System 프로덕션 품질", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2689", [
        [ "autotoc_md2687", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2687", null ],
        [ "category: \"QUAL\"", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2688", null ],
        [ "요약", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2691", [
          [ "개발 상태: ✅ 개발 중", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2692", null ]
        ] ],
        [ "빌드 & 테스팅 인프라", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2694", [
          [ "지속적 통합 파이프라인", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2695", [
            [ "메인 CI 파이프라인", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2696", null ],
            [ "새니타이저 파이프라인", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2697", null ],
            [ "성능 벤치마크 파이프라인", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2698", null ],
            [ "코드 커버리지 파이프라인", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2699", null ],
            [ "정적 분석 파이프라인", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2700", null ]
          ] ]
        ] ],
        [ "스레드 안전성 & 동시성", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2702", [
          [ "스레드 안전성 등급: A+", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2703", null ],
          [ "Writer 스레드 안전성", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2704", null ],
          [ "비동기 처리 아키텍처", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2705", null ]
        ] ],
        [ "리소스 관리 (RAII)", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2707", [
          [ "RAII 준수 등급: A", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2708", null ],
          [ "스마트 포인터 사용", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2709", null ],
          [ "메모리 누수 탐지", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2710", null ],
          [ "예외 안전성", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2711", null ]
        ] ],
        [ "오류 처리 전략", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2713", [
          [ "오류 처리 등급: A (90% 완료)", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2714", null ],
          [ "Result<T> 패턴", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2715", null ],
          [ "오류 코드 레지스트리", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2716", null ]
        ] ],
        [ "성능 특성", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2718", [
          [ "기준선 메트릭", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2719", null ]
        ] ],
        [ "보안 기능", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2721", [
          [ "보안 등급: A (v3.0.0)", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2722", null ],
          [ "보안 키 저장소", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2723", null ],
          [ "경로 검증", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2724", null ],
          [ "시그널 핸들러 안전성", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2725", null ],
          [ "보안 감사 로깅", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2726", null ],
          [ "컴플라이언스 지원", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2727", null ]
        ] ],
        [ "플랫폼 지원", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2729", [
          [ "공식 지원 플랫폼", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2730", null ],
          [ "최소 요구사항", "md_docs_2PRODUCTION__QUALITY_8kr.html#autotoc_md2731", null ]
        ] ]
      ] ]
    ] ],
    [ "PRODUCTION_QUALITY", "md_docs_2PRODUCTION__QUALITY.html", [
      [ "Logger System Production Quality", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2737", [
        [ "autotoc_md2735", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2735", null ],
        [ "category: \"QUAL\"", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2736", null ],
        [ "Table of Contents", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2739", null ],
        [ "Executive Summary", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2741", [
          [ "Quality Status", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2742", null ]
        ] ],
        [ "Build & Testing Infrastructure", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2744", [
          [ "Continuous Integration Pipelines", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2745", [
            [ "Main CI Pipeline", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2746", null ],
            [ "Sanitizer Pipeline", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2748", null ],
            [ "Performance Benchmark Pipeline", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2750", null ],
            [ "Code Coverage Pipeline", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2752", null ],
            [ "Static Analysis Pipeline", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2754", null ]
          ] ],
          [ "Test Organization", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2756", [
            [ "Unit Tests", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2757", null ],
            [ "Integration Tests", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2759", null ],
            [ "Benchmarks", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2761", null ]
          ] ]
        ] ],
        [ "Thread Safety & Concurrency", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2763", [
          [ "Thread Safety Grade: A+", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2764", null ],
          [ "Writer Thread Safety", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2765", null ],
          [ "Asynchronous Processing Architecture", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2767", null ],
          [ "Concurrency Patterns", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2769", null ]
        ] ],
        [ "Resource Management (RAII)", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2771", [
          [ "RAII Compliance Grade: A", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2772", null ],
          [ "Smart Pointer Usage", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2773", null ],
          [ "Memory Leak Detection", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2775", null ],
          [ "Exception Safety", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2777", null ]
        ] ],
        [ "Error Handling Strategy", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2779", [
          [ "Error Handling Grade: A (90% Complete)", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2780", null ],
          [ "Result<T> Pattern", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2781", null ],
          [ "Error Code Registry", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2783", null ],
          [ "Hot Path Optimization", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2785", null ]
        ] ],
        [ "Performance Characteristics", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2787", [
          [ "Baseline Metrics", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2788", null ],
          [ "Performance Baselines (CI/CD)", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2790", null ]
        ] ],
        [ "Security Features", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2792", [
          [ "Security Grade: A (v3.0.0)", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2793", null ],
          [ "Secure Key Storage", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2794", null ],
          [ "Path Validation", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2795", null ],
          [ "Signal Handler Safety", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2796", null ],
          [ "Security Audit Logging", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2797", null ],
          [ "Compliance Support", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2798", null ],
          [ "OWASP Top 10 Mitigations", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2799", null ]
        ] ],
        [ "Operational Metrics", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2801", [
          [ "Built-in Metrics Collection", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2802", null ],
          [ "Health Checks", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2804", null ]
        ] ],
        [ "Platform Support", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2806", [
          [ "Officially Supported Platforms", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2807", null ],
          [ "Minimum Requirements", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2808", null ],
          [ "Cross-Platform Compatibility", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2810", null ]
        ] ],
        [ "Remaining Work & Future Enhancements", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2812", [
          [ "Current Status: 90% Production Ready", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2813", null ]
        ] ],
        [ "See Also", "md_docs_2PRODUCTION__QUALITY.html#autotoc_md2815", null ]
      ] ]
    ] ],
    [ "PROJECT_STRUCTURE.kr", "md_docs_2PROJECT__STRUCTURE_8kr.html", [
      [ "Logger System 프로젝트 구조", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2818", [
        [ "autotoc_md2816", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2816", null ],
        [ "category: \"PROJ\"", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2817", null ],
        [ "목차", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2820", null ],
        [ "디렉토리 개요", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2822", null ],
        [ "코어 모듈 파일", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2824", [
          [ "logger.h / logger.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2825", null ],
          [ "logger_builder.h / logger_builder.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2827", null ],
          [ "log_entry.h", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2829", null ],
          [ "result_types.h", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2831", null ]
        ] ],
        [ "Writer 구현", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2833", [
          [ "console_writer.h / console_writer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2834", null ],
          [ "file_writer.h / file_writer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2836", null ],
          [ "rotating_file_writer.h / rotating_file_writer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2838", null ],
          [ "network_writer.h / network_writer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2840", null ],
          [ "critical_writer.h / critical_writer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2842", null ],
          [ "hybrid_writer.h / hybrid_writer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2844", null ]
        ] ],
        [ "Filter 구현", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2846", [
          [ "level_filter.h / level_filter.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2847", null ],
          [ "regex_filter.h / regex_filter.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2849", null ],
          [ "function_filter.h / function_filter.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2851", null ]
        ] ],
        [ "Formatter 구현", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2853", [
          [ "plain_formatter.h / plain_formatter.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2854", null ],
          [ "json_formatter.h / json_formatter.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2856", null ],
          [ "custom_formatter.h / custom_formatter.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2858", null ]
        ] ],
        [ "설정 시스템", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2860", [
          [ "config_templates.h / config_templates.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2861", null ],
          [ "config_validator.h / config_validator.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2863", null ]
        ] ],
        [ "보안 컴포넌트", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2865", [
          [ "secure_key_storage.h / secure_key_storage.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2866", null ],
          [ "path_validator.h / path_validator.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2868", null ],
          [ "log_sanitizer.h / log_sanitizer.cpp", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2870", null ]
        ] ],
        [ "테스팅 구성", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2872", [
          [ "유닛 테스트", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2873", null ],
          [ "통합 테스트", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2875", null ],
          [ "벤치마크", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2877", null ]
        ] ],
        [ "빌드 시스템", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2879", [
          [ "CMakeLists.txt (루트)", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2880", null ]
        ] ],
        [ "모듈 의존성", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2882", [
          [ "의존성 그래프", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2883", null ],
          [ "외부 의존성", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2884", null ]
        ] ],
        [ "파일 명명 규칙", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2886", [
          [ "헤더 파일", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2887", null ],
          [ "소스 파일", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2888", null ],
          [ "문서 파일", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2889", null ]
        ] ],
        [ "참고 문서", "md_docs_2PROJECT__STRUCTURE_8kr.html#autotoc_md2891", null ]
      ] ]
    ] ],
    [ "PROJECT_STRUCTURE", "md_docs_2PROJECT__STRUCTURE.html", [
      [ "Logger System Project Structure", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2896", [
        [ "autotoc_md2894", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2894", null ],
        [ "category: \"PROJ\"", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2895", null ],
        [ "Table of Contents", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2898", null ],
        [ "Directory Overview", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2900", null ],
        [ "Core Module Files", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2902", [
          [ "Header Files (include/kcenon/logger/core/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2903", null ],
          [ "Core Subdirectories", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2904", null ],
          [ "Source Files (src/core/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2905", null ],
          [ "Interfaces (include/kcenon/logger/interfaces/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2906", null ],
          [ "Root-Level Headers (include/kcenon/logger/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2907", null ]
        ] ],
        [ "Builder Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2909", [
          [ "writer_builder.h / writer_builder.cpp", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2910", null ]
        ] ],
        [ "Writer Implementations", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2912", [
          [ "Header Files (include/kcenon/logger/writers/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2913", null ],
          [ "Source Files (src/impl/writers/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2914", null ],
          [ "Async Processing (src/impl/async/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2915", null ]
        ] ],
        [ "Filter Implementations", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2917", [
          [ "log_filter.h", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2918", null ]
        ] ],
        [ "Formatter Implementations", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2920", [
          [ "Header Files (include/kcenon/logger/formatters/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2921", null ]
        ] ],
        [ "Factory Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2923", [
          [ "Header Files (include/kcenon/logger/factories/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2924", null ]
        ] ],
        [ "Adapter Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2926", [
          [ "Header Files (include/kcenon/logger/adapters/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2927", null ]
        ] ],
        [ "Backend Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2929", [
          [ "Header Files (include/kcenon/logger/backends/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2930", null ]
        ] ],
        [ "Sink Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2932", [
          [ "Header Files (include/kcenon/logger/sinks/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2933", null ]
        ] ],
        [ "Integration Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2935", [
          [ "Header Files (include/kcenon/logger/integration/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2936", null ],
          [ "Source Files (src/integration/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2937", null ]
        ] ],
        [ "Sampling Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2939", [
          [ "Header Files (include/kcenon/logger/sampling/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2940", null ],
          [ "Source Files (src/sampling/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2941", null ]
        ] ],
        [ "Utility Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2943", [
          [ "Header Files (include/kcenon/logger/utils/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2944", null ]
        ] ],
        [ "Security Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2946", [
          [ "Header Files (include/kcenon/logger/security/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2947", null ],
          [ "Source Files (src/security/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2948", null ]
        ] ],
        [ "Additional Components", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2950", [
          [ "Dependency Injection (include/kcenon/logger/di/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2951", null ],
          [ "OpenTelemetry (include/kcenon/logger/otlp/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2952", null ],
          [ "Routing (include/kcenon/logger/routing/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2953", null ],
          [ "Safety (include/kcenon/logger/safety/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2954", null ],
          [ "Analysis (include/kcenon/logger/analysis/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2955", null ],
          [ "Structured Logging (include/kcenon/logger/structured/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2956", null ],
          [ "Server (include/kcenon/logger/server/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2957", null ],
          [ "Internal Implementation Details (src/impl/)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2958", null ]
        ] ],
        [ "Testing Organization", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2960", [
          [ "Unit Tests", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2961", null ],
          [ "Integration Tests", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2963", null ],
          [ "Benchmarks", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2965", null ]
        ] ],
        [ "Build System", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2967", [
          [ "CMakeLists.txt (Root)", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2968", null ],
          [ "CMake Modules", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2970", null ]
        ] ],
        [ "Module Dependencies", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2972", [
          [ "Dependency Graph", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2973", null ],
          [ "External Dependencies", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2974", null ]
        ] ],
        [ "File Naming Conventions", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2976", [
          [ "Header Files", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2977", null ],
          [ "Source Files", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2978", null ],
          [ "Documentation Files", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2979", null ]
        ] ],
        [ "See Also", "md_docs_2PROJECT__STRUCTURE.html#autotoc_md2981", null ]
      ] ]
    ] ],
    [ "README.kr", "md_docs_2README_8kr.html", [
      [ "Logger System 문서", "md_docs_2README_8kr.html#autotoc_md2984", [
        [ "autotoc_md2982", "md_docs_2README_8kr.html#autotoc_md2982", null ],
        [ "category: \"GUID\"", "md_docs_2README_8kr.html#autotoc_md2983", null ],
        [ "📚 문서 구조", "md_docs_2README_8kr.html#autotoc_md2985", [
          [ "핵심 문서", "md_docs_2README_8kr.html#autotoc_md2986", null ],
          [ "가이드 (docs/guides/)", "md_docs_2README_8kr.html#autotoc_md2987", null ],
          [ "고급 주제 (docs/advanced/)", "md_docs_2README_8kr.html#autotoc_md2988", null ]
        ] ],
        [ "🚀 빠른 탐색", "md_docs_2README_8kr.html#autotoc_md2989", [
          [ "신규 사용자", "md_docs_2README_8kr.html#autotoc_md2990", null ],
          [ "기존 사용자", "md_docs_2README_8kr.html#autotoc_md2991", null ],
          [ "기여자", "md_docs_2README_8kr.html#autotoc_md2992", null ],
          [ "성능 엔지니어", "md_docs_2README_8kr.html#autotoc_md2993", null ]
        ] ],
        [ "🔧 문서 유지관리", "md_docs_2README_8kr.html#autotoc_md2994", [
          [ "최근 변경사항", "md_docs_2README_8kr.html#autotoc_md2995", null ]
        ] ],
        [ "📖 외부 리소스", "md_docs_2README_8kr.html#autotoc_md2996", null ],
        [ "🤝 도움 및 지원", "md_docs_2README_8kr.html#autotoc_md2997", null ]
      ] ]
    ] ],
    [ "README", "md_docs_2README.html", [
      [ "Logger System — Documentation Registry", "md_docs_2README.html#autotoc_md3002", [
        [ "autotoc_md3000", "md_docs_2README.html#autotoc_md3000", null ],
        [ "category: \"GUID\"", "md_docs_2README.html#autotoc_md3001", null ],
        [ "Document Index", "md_docs_2README.html#autotoc_md3003", null ],
        [ "Documents by Category", "md_docs_2README.html#autotoc_md3004", [
          [ "Architecture (9)", "md_docs_2README.html#autotoc_md3005", null ],
          [ "API Reference (2)", "md_docs_2README.html#autotoc_md3006", null ],
          [ "Features (2)", "md_docs_2README.html#autotoc_md3007", null ],
          [ "Guides (28)", "md_docs_2README.html#autotoc_md3008", null ],
          [ "Performance (8)", "md_docs_2README.html#autotoc_md3009", null ],
          [ "Migration (4)", "md_docs_2README.html#autotoc_md3010", null ],
          [ "Integration (2)", "md_docs_2README.html#autotoc_md3011", null ],
          [ "Quality (4)", "md_docs_2README.html#autotoc_md3012", null ],
          [ "Security (3)", "md_docs_2README.html#autotoc_md3013", null ],
          [ "Architecture Decision Records (2)", "md_docs_2README.html#autotoc_md3014", null ],
          [ "Project (10)", "md_docs_2README.html#autotoc_md3015", null ]
        ] ]
      ] ]
    ] ],
    [ "SECURITY_GUIDE", "md_docs_2SECURITY__GUIDE.html", [
      [ "Security Module Guide", "md_docs_2SECURITY__GUIDE.html#autotoc_md3019", [
        [ "autotoc_md3017", "md_docs_2SECURITY__GUIDE.html#autotoc_md3017", null ],
        [ "category: \"SECU\"", "md_docs_2SECURITY__GUIDE.html#autotoc_md3018", null ],
        [ "Table of Contents", "md_docs_2SECURITY__GUIDE.html#autotoc_md3021", null ],
        [ "Overview", "md_docs_2SECURITY__GUIDE.html#autotoc_md3023", [
          [ "Purpose", "md_docs_2SECURITY__GUIDE.html#autotoc_md3024", null ],
          [ "Components", "md_docs_2SECURITY__GUIDE.html#autotoc_md3025", null ]
        ] ],
        [ "Threat Model", "md_docs_2SECURITY__GUIDE.html#autotoc_md3027", [
          [ "Threats Defended Against", "md_docs_2SECURITY__GUIDE.html#autotoc_md3028", null ],
          [ "Security Assumptions", "md_docs_2SECURITY__GUIDE.html#autotoc_md3029", null ],
          [ "Out of Scope", "md_docs_2SECURITY__GUIDE.html#autotoc_md3030", null ]
        ] ],
        [ "Architecture", "md_docs_2SECURITY__GUIDE.html#autotoc_md3032", [
          [ "Component Integration", "md_docs_2SECURITY__GUIDE.html#autotoc_md3033", null ],
          [ "Dependency Graph", "md_docs_2SECURITY__GUIDE.html#autotoc_md3034", null ]
        ] ],
        [ "Audit Logger", "md_docs_2SECURITY__GUIDE.html#autotoc_md3036", [
          [ "Purpose", "md_docs_2SECURITY__GUIDE.html#autotoc_md3037", null ],
          [ "Key Features", "md_docs_2SECURITY__GUIDE.html#autotoc_md3038", null ],
          [ "Audit Event Types", "md_docs_2SECURITY__GUIDE.html#autotoc_md3039", null ],
          [ "API", "md_docs_2SECURITY__GUIDE.html#autotoc_md3040", [
            [ "Initialize Audit Logger", "md_docs_2SECURITY__GUIDE.html#autotoc_md3041", null ],
            [ "Log an Audit Event", "md_docs_2SECURITY__GUIDE.html#autotoc_md3042", null ],
            [ "Verify Entry Integrity", "md_docs_2SECURITY__GUIDE.html#autotoc_md3043", null ]
          ] ],
          [ "Example Usage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3044", null ],
          [ "Compliance Considerations", "md_docs_2SECURITY__GUIDE.html#autotoc_md3045", null ]
        ] ],
        [ "Log Sanitizer", "md_docs_2SECURITY__GUIDE.html#autotoc_md3047", [
          [ "Purpose", "md_docs_2SECURITY__GUIDE.html#autotoc_md3048", null ],
          [ "Key Features", "md_docs_2SECURITY__GUIDE.html#autotoc_md3049", null ],
          [ "Sensitive Data Types", "md_docs_2SECURITY__GUIDE.html#autotoc_md3050", null ],
          [ "API", "md_docs_2SECURITY__GUIDE.html#autotoc_md3051", [
            [ "Add Built-in Pattern", "md_docs_2SECURITY__GUIDE.html#autotoc_md3052", null ],
            [ "Add Custom Pattern", "md_docs_2SECURITY__GUIDE.html#autotoc_md3053", null ],
            [ "Remove Pattern", "md_docs_2SECURITY__GUIDE.html#autotoc_md3054", null ],
            [ "Sanitize a String", "md_docs_2SECURITY__GUIDE.html#autotoc_md3055", null ],
            [ "Check for Sensitive Data", "md_docs_2SECURITY__GUIDE.html#autotoc_md3056", null ],
            [ "Get Active Patterns", "md_docs_2SECURITY__GUIDE.html#autotoc_md3057", null ],
            [ "Add All Common Patterns", "md_docs_2SECURITY__GUIDE.html#autotoc_md3058", null ]
          ] ],
          [ "Example Usage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3059", null ],
          [ "Performance Impact", "md_docs_2SECURITY__GUIDE.html#autotoc_md3060", null ],
          [ "Integration with Logger", "md_docs_2SECURITY__GUIDE.html#autotoc_md3061", null ]
        ] ],
        [ "Path Validator", "md_docs_2SECURITY__GUIDE.html#autotoc_md3063", [
          [ "Purpose", "md_docs_2SECURITY__GUIDE.html#autotoc_md3064", null ],
          [ "Key Features", "md_docs_2SECURITY__GUIDE.html#autotoc_md3065", null ],
          [ "Security Checks", "md_docs_2SECURITY__GUIDE.html#autotoc_md3066", null ],
          [ "API", "md_docs_2SECURITY__GUIDE.html#autotoc_md3067", [
            [ "Constructor", "md_docs_2SECURITY__GUIDE.html#autotoc_md3068", null ],
            [ "Validate Path", "md_docs_2SECURITY__GUIDE.html#autotoc_md3069", null ],
            [ "Static: Check Filename Safety", "md_docs_2SECURITY__GUIDE.html#autotoc_md3070", null ],
            [ "Static: Sanitize Filename", "md_docs_2SECURITY__GUIDE.html#autotoc_md3071", null ],
            [ "Static: Safe Path Join", "md_docs_2SECURITY__GUIDE.html#autotoc_md3072", null ]
          ] ],
          [ "Example Usage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3073", null ],
          [ "Integration with Writers", "md_docs_2SECURITY__GUIDE.html#autotoc_md3074", null ]
        ] ],
        [ "Secure Key Storage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3076", [
          [ "Purpose", "md_docs_2SECURITY__GUIDE.html#autotoc_md3077", null ],
          [ "Key Features", "md_docs_2SECURITY__GUIDE.html#autotoc_md3078", null ],
          [ "Classes", "md_docs_2SECURITY__GUIDE.html#autotoc_md3079", [
            [ "secure_key", "md_docs_2SECURITY__GUIDE.html#autotoc_md3080", null ],
            [ "secure_key_storage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3081", null ]
          ] ],
          [ "API", "md_docs_2SECURITY__GUIDE.html#autotoc_md3082", [
            [ "Generate Secure Random Key", "md_docs_2SECURITY__GUIDE.html#autotoc_md3083", null ],
            [ "Save Key to File", "md_docs_2SECURITY__GUIDE.html#autotoc_md3084", null ],
            [ "Load Key from File", "md_docs_2SECURITY__GUIDE.html#autotoc_md3085", null ]
          ] ],
          [ "Example Usage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3086", null ],
          [ "Key Rotation", "md_docs_2SECURITY__GUIDE.html#autotoc_md3087", null ],
          [ "Platform-Specific Considerations", "md_docs_2SECURITY__GUIDE.html#autotoc_md3088", [
            [ "Linux/macOS", "md_docs_2SECURITY__GUIDE.html#autotoc_md3089", null ],
            [ "Windows", "md_docs_2SECURITY__GUIDE.html#autotoc_md3090", null ]
          ] ]
        ] ],
        [ "Signal Manager", "md_docs_2SECURITY__GUIDE.html#autotoc_md3092", [
          [ "Purpose", "md_docs_2SECURITY__GUIDE.html#autotoc_md3093", null ],
          [ "Key Features", "md_docs_2SECURITY__GUIDE.html#autotoc_md3094", null ],
          [ "Handled Signals", "md_docs_2SECURITY__GUIDE.html#autotoc_md3095", null ],
          [ "Signal-Safe Guarantees", "md_docs_2SECURITY__GUIDE.html#autotoc_md3096", null ],
          [ "API", "md_docs_2SECURITY__GUIDE.html#autotoc_md3097", [
            [ "Register Logger", "md_docs_2SECURITY__GUIDE.html#autotoc_md3098", null ],
            [ "Unregister Logger", "md_docs_2SECURITY__GUIDE.html#autotoc_md3099", null ],
            [ "Check Handler Installation", "md_docs_2SECURITY__GUIDE.html#autotoc_md3100", null ],
            [ "Get Logger Count", "md_docs_2SECURITY__GUIDE.html#autotoc_md3101", null ]
          ] ],
          [ "Critical Logger Interface", "md_docs_2SECURITY__GUIDE.html#autotoc_md3102", null ],
          [ "Example Usage", "md_docs_2SECURITY__GUIDE.html#autotoc_md3103", null ],
          [ "Emergency Flush Implementation", "md_docs_2SECURITY__GUIDE.html#autotoc_md3104", null ],
          [ "Testing Considerations", "md_docs_2SECURITY__GUIDE.html#autotoc_md3105", null ]
        ] ],
        [ "Configuration Examples", "md_docs_2SECURITY__GUIDE.html#autotoc_md3107", [
          [ "Minimal Security Setup", "md_docs_2SECURITY__GUIDE.html#autotoc_md3108", null ],
          [ "High-Security Setup (Compliance)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3109", null ],
          [ "Custom Security Layer", "md_docs_2SECURITY__GUIDE.html#autotoc_md3110", null ]
        ] ],
        [ "Compliance Considerations", "md_docs_2SECURITY__GUIDE.html#autotoc_md3112", [
          [ "SOX (Sarbanes-Oxley)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3113", null ],
          [ "HIPAA (Health Insurance Portability and Accountability Act)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3114", null ],
          [ "GDPR (General Data Protection Regulation)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3115", null ],
          [ "PCI-DSS (Payment Card Industry Data Security Standard)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3116", null ],
          [ "ISO 27001 (Information Security Management)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3117", [
            [ "Writer Integrity Policy (Issue #612)", "md_docs_2SECURITY__GUIDE.html#autotoc_md3118", null ]
          ] ]
        ] ],
        [ "Frequently Asked Questions", "md_docs_2SECURITY__GUIDE.html#autotoc_md3120", [
          [ "Q: Can I use the security module without OpenSSL?", "md_docs_2SECURITY__GUIDE.html#autotoc_md3121", null ],
          [ "Q: How do I rotate encryption keys?", "md_docs_2SECURITY__GUIDE.html#autotoc_md3122", null ],
          [ "Q: What's the performance overhead of log sanitization?", "md_docs_2SECURITY__GUIDE.html#autotoc_md3123", null ],
          [ "Q: How do I verify audit log integrity?", "md_docs_2SECURITY__GUIDE.html#autotoc_md3124", null ],
          [ "Q: Can I use multiple loggers with one signal manager?", "md_docs_2SECURITY__GUIDE.html#autotoc_md3125", null ],
          [ "Q: How do I handle signal manager cleanup?", "md_docs_2SECURITY__GUIDE.html#autotoc_md3126", null ]
        ] ],
        [ "Summary", "md_docs_2SECURITY__GUIDE.html#autotoc_md3128", null ]
      ] ]
    ] ],
    [ "SOUP", "md_docs_2SOUP.html", [
      [ "SOUP List — logger_system", "md_docs_2SOUP.html#autotoc_md3132", [
        [ "autotoc_md3130", "md_docs_2SOUP.html#autotoc_md3130", null ],
        [ "category: \"PROJ\"", "md_docs_2SOUP.html#autotoc_md3131", null ],
        [ "Production SOUP", "md_docs_2SOUP.html#autotoc_md3134", null ],
        [ "Optional SOUP", "md_docs_2SOUP.html#autotoc_md3136", null ],
        [ "Development/Test SOUP (Not Deployed)", "md_docs_2SOUP.html#autotoc_md3138", null ],
        [ "Safety Classification Key", "md_docs_2SOUP.html#autotoc_md3140", null ],
        [ "Version Pinning (IEC 62304 Compliance)", "md_docs_2SOUP.html#autotoc_md3142", null ],
        [ "Version Update Process", "md_docs_2SOUP.html#autotoc_md3144", null ],
        [ "License Compliance Summary", "md_docs_2SOUP.html#autotoc_md3146", null ]
      ] ]
    ] ],
    [ "Test & CI Inventory", "md_docs_2TEST__INVENTORY.html", [
      [ "Test build wiring", "md_docs_2TEST__INVENTORY.html#autotoc_md3148", null ],
      [ "Test sources (tracked counts)", "md_docs_2TEST__INVENTORY.html#autotoc_md3149", [
        [ "tests/ layout", "md_docs_2TEST__INVENTORY.html#autotoc_md3150", null ],
        [ "integration_tests/ layout", "md_docs_2TEST__INVENTORY.html#autotoc_md3151", null ]
      ] ],
      [ "CI workflows (.github/workflows/)", "md_docs_2TEST__INVENTORY.html#autotoc_md3152", null ],
      [ "Coverage observations (factual)", "md_docs_2TEST__INVENTORY.html#autotoc_md3153", null ],
      [ "Added by this change (issue #641)", "md_docs_2TEST__INVENTORY.html#autotoc_md3154", null ],
      [ "Scope note", "md_docs_2TEST__INVENTORY.html#autotoc_md3155", null ]
    ] ],
    [ "TRACEABILITY", "md_docs_2TRACEABILITY.html", [
      [ "Traceability Matrix", "md_docs_2TRACEABILITY.html#autotoc_md3158", [
        [ "autotoc_md3156", "md_docs_2TRACEABILITY.html#autotoc_md3156", null ],
        [ "category: \"QUAL\"", "md_docs_2TRACEABILITY.html#autotoc_md3157", null ],
        [ "Feature -> Test -> Module Mapping", "md_docs_2TRACEABILITY.html#autotoc_md3159", [
          [ "Core Logger", "md_docs_2TRACEABILITY.html#autotoc_md3160", null ],
          [ "Writer Types", "md_docs_2TRACEABILITY.html#autotoc_md3161", null ],
          [ "Formatting & Filtering", "md_docs_2TRACEABILITY.html#autotoc_md3162", null ],
          [ "Security Features", "md_docs_2TRACEABILITY.html#autotoc_md3163", null ],
          [ "Advanced Capabilities", "md_docs_2TRACEABILITY.html#autotoc_md3164", null ],
          [ "OTLP Integration", "md_docs_2TRACEABILITY.html#autotoc_md3165", null ],
          [ "Log Sampling", "md_docs_2TRACEABILITY.html#autotoc_md3166", null ],
          [ "Monitoring & Health", "md_docs_2TRACEABILITY.html#autotoc_md3167", null ],
          [ "Integration & DI", "md_docs_2TRACEABILITY.html#autotoc_md3168", null ],
          [ "Utilities", "md_docs_2TRACEABILITY.html#autotoc_md3169", null ],
          [ "Production Quality", "md_docs_2TRACEABILITY.html#autotoc_md3170", null ]
        ] ],
        [ "Coverage Summary", "md_docs_2TRACEABILITY.html#autotoc_md3171", null ],
        [ "See Also", "md_docs_2TRACEABILITY.html#autotoc_md3172", null ]
      ] ]
    ] ],
    [ "Troubleshooting Guide", "troubleshooting.html", [
      [ "Lost log messages", "troubleshooting.html#ts_lost_messages", [
        [ "Symptoms", "troubleshooting.html#ts_lost_symptoms", null ],
        [ "Causes", "troubleshooting.html#ts_lost_causes", null ],
        [ "Fix", "troubleshooting.html#ts_lost_fix", null ]
      ] ],
      [ "File permission errors", "troubleshooting.html#ts_file_perm", [
        [ "Symptoms", "troubleshooting.html#ts_perm_symptoms", null ],
        [ "Causes", "troubleshooting.html#ts_perm_causes", null ],
        [ "Fix", "troubleshooting.html#ts_perm_fix", null ]
      ] ],
      [ "Async queue overflow", "troubleshooting.html#ts_queue_overflow", [
        [ "Symptoms", "troubleshooting.html#ts_overflow_symptoms", null ],
        [ "Causes", "troubleshooting.html#ts_overflow_causes", null ],
        [ "Fix", "troubleshooting.html#ts_overflow_fix", null ]
      ] ],
      [ "Performance degradation under load", "troubleshooting.html#ts_perf", [
        [ "Symptoms", "troubleshooting.html#ts_perf_symptoms", null ],
        [ "Causes", "troubleshooting.html#ts_perf_causes", null ],
        [ "Fix", "troubleshooting.html#ts_perf_fix", null ]
      ] ],
      [ "Decorator composition issues", "troubleshooting.html#ts_decorator_compose", [
        [ "Symptoms", "troubleshooting.html#ts_decocomp_symptoms", null ],
        [ "Causes", "troubleshooting.html#ts_decocomp_causes", null ],
        [ "Fix", "troubleshooting.html#ts_decocomp_fix", null ]
      ] ],
      [ "More Help", "troubleshooting.html#ts_more", null ]
    ] ],
    [ "Tutorial: Basic Logging", "tutorial_basic_logging.html", [
      [ "Prerequisites", "tutorial_basic_logging.html#basic_prereq", null ],
      [ "Step 1: Create a Logger", "tutorial_basic_logging.html#basic_step1", null ],
      [ "Step 2: Combine Console and File Writers", "tutorial_basic_logging.html#basic_step2", null ],
      [ "Step 3: Choose a Log Level", "tutorial_basic_logging.html#basic_step3", null ],
      [ "Step 4: Emit Structured Logs", "tutorial_basic_logging.html#basic_step4", null ],
      [ "Three Complete Examples", "tutorial_basic_logging.html#basic_examples", [
        [ "Example 1: Hello, Logger", "tutorial_basic_logging.html#basic_example_minimal", null ],
        [ "Example 2: Console + Rotating File", "tutorial_basic_logging.html#basic_example_file", null ],
        [ "Example 3: Structured Login Audit", "tutorial_basic_logging.html#basic_example_struct", null ]
      ] ],
      [ "Next Steps", "tutorial_basic_logging.html#basic_next", null ]
    ] ],
    [ "Tutorial: Decorator Composition", "tutorial_decorators.html", [
      [ "Conceptual Model", "tutorial_decorators.html#deco_concept", null ],
      [ "Ordering Rules", "tutorial_decorators.html#deco_ordering", null ],
      [ "Using writer_builder", "tutorial_decorators.html#deco_builder", null ],
      [ "Three Composition Examples", "tutorial_decorators.html#deco_examples", [
        [ "Example 1: Encrypted Audit Trail", "tutorial_decorators.html#deco_example_audit", null ],
        [ "Example 2: Filtered Console + Persistent File", "tutorial_decorators.html#deco_example_console", null ],
        [ "Example 3: Custom Decorator", "tutorial_decorators.html#deco_example_custom", null ]
      ] ],
      [ "Common Pitfalls", "tutorial_decorators.html#deco_pitfalls", null ],
      [ "Next Steps", "tutorial_decorators.html#deco_next", null ]
    ] ],
    [ "Tutorial: Production Configuration", "tutorial_production.html", [
      [ "Production Goals", "tutorial_production.html#prod_goals", null ],
      [ "High-Throughput Configuration", "tutorial_production.html#prod_throughput", null ],
      [ "Async Logging", "tutorial_production.html#prod_async", null ],
      [ "Log Rotation", "tutorial_production.html#prod_rotation", null ],
      [ "OpenTelemetry Export", "tutorial_production.html#prod_otlp", null ],
      [ "Three Production Examples", "tutorial_production.html#prod_examples", [
        [ "Example 1: Stateless Web Service", "tutorial_production.html#prod_example_web", null ],
        [ "Example 2: Compliance / Audit Pipeline", "tutorial_production.html#prod_example_audit", null ],
        [ "Example 3: Batch Job with Bulk Throughput", "tutorial_production.html#prod_example_batch", null ]
      ] ],
      [ "Metrics and Self-Observability", "tutorial_production.html#prod_metrics", null ],
      [ "Next Steps", "tutorial_production.html#prod_next", null ]
    ] ],
    [ "WRITER_GUIDE", "md_docs_2WRITER__GUIDE.html", [
      [ "Writer Composition and Decorator Guide", "md_docs_2WRITER__GUIDE.html#autotoc_md3175", [
        [ "autotoc_md3173", "md_docs_2WRITER__GUIDE.html#autotoc_md3173", null ],
        [ "category: \"GUID\"", "md_docs_2WRITER__GUIDE.html#autotoc_md3174", null ],
        [ "Table of Contents", "md_docs_2WRITER__GUIDE.html#autotoc_md3177", null ],
        [ "Architecture Overview", "md_docs_2WRITER__GUIDE.html#autotoc_md3179", [
          [ "Decorator Pattern", "md_docs_2WRITER__GUIDE.html#autotoc_md3180", null ],
          [ "Inheritance Chain", "md_docs_2WRITER__GUIDE.html#autotoc_md3181", null ],
          [ "Stack Visualization", "md_docs_2WRITER__GUIDE.html#autotoc_md3182", null ]
        ] ],
        [ "Writer Catalog", "md_docs_2WRITER__GUIDE.html#autotoc_md3184", [
          [ "Base Writers", "md_docs_2WRITER__GUIDE.html#autotoc_md3185", [
            [ "console_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3186", null ],
            [ "file_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3188", null ],
            [ "rotating_file_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3190", null ],
            [ "network_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3192", null ],
            [ "otlp_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3194", null ]
          ] ],
          [ "Decorator Writers", "md_docs_2WRITER__GUIDE.html#autotoc_md3196", [
            [ "async_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3197", null ],
            [ "batch_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3199", null ],
            [ "buffered_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3201", null ],
            [ "filtered_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3203", null ],
            [ "formatted_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3205", null ],
            [ "thread_safe_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3207", null ],
            [ "encrypted_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3209", null ],
            [ "critical_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3211", null ],
            [ "composite_writer", "md_docs_2WRITER__GUIDE.html#autotoc_md3213", null ],
            [ "queued_writer_base", "md_docs_2WRITER__GUIDE.html#autotoc_md3215", null ],
            [ "legacy_writer_adapter", "md_docs_2WRITER__GUIDE.html#autotoc_md3217", null ]
          ] ]
        ] ],
        [ "Composition Patterns", "md_docs_2WRITER__GUIDE.html#autotoc_md3219", [
          [ "Pattern 1: Simple Console (Development)", "md_docs_2WRITER__GUIDE.html#autotoc_md3220", null ],
          [ "Pattern 2: Async Console (Development + Performance)", "md_docs_2WRITER__GUIDE.html#autotoc_md3222", null ],
          [ "Pattern 3: Filtered Formatted File (Production)", "md_docs_2WRITER__GUIDE.html#autotoc_md3224", null ],
          [ "Pattern 4: High-Throughput Production", "md_docs_2WRITER__GUIDE.html#autotoc_md3226", null ],
          [ "Pattern 5: Encrypted Compliance Logging", "md_docs_2WRITER__GUIDE.html#autotoc_md3228", null ],
          [ "Pattern 6: Multi-Destination (File + Network)", "md_docs_2WRITER__GUIDE.html#autotoc_md3230", null ]
        ] ],
        [ "Recommended Stacks", "md_docs_2WRITER__GUIDE.html#autotoc_md3232", [
          [ "Development", "md_docs_2WRITER__GUIDE.html#autotoc_md3233", null ],
          [ "Production File Logging", "md_docs_2WRITER__GUIDE.html#autotoc_md3234", null ],
          [ "Compliance & Security", "md_docs_2WRITER__GUIDE.html#autotoc_md3235", null ],
          [ "Distributed Systems", "md_docs_2WRITER__GUIDE.html#autotoc_md3236", null ],
          [ "Resource-Constrained", "md_docs_2WRITER__GUIDE.html#autotoc_md3237", null ]
        ] ],
        [ "Code Examples", "md_docs_2WRITER__GUIDE.html#autotoc_md3239", [
          [ "Example 1: Development Setup (3 lines)", "md_docs_2WRITER__GUIDE.html#autotoc_md3240", null ],
          [ "Example 2: Production File Logging", "md_docs_2WRITER__GUIDE.html#autotoc_md3242", null ],
          [ "Example 3: Encrypted Compliance Logging", "md_docs_2WRITER__GUIDE.html#autotoc_md3244", null ],
          [ "Example 4: Multi-Destination Setup", "md_docs_2WRITER__GUIDE.html#autotoc_md3246", null ],
          [ "Example 5: Custom Stack Order", "md_docs_2WRITER__GUIDE.html#autotoc_md3248", null ]
        ] ],
        [ "Performance Impact", "md_docs_2WRITER__GUIDE.html#autotoc_md3250", [
          [ "Throughput per Configuration", "md_docs_2WRITER__GUIDE.html#autotoc_md3251", null ],
          [ "Latency per Decorator", "md_docs_2WRITER__GUIDE.html#autotoc_md3252", null ],
          [ "Memory Usage per Decorator", "md_docs_2WRITER__GUIDE.html#autotoc_md3253", null ]
        ] ],
        [ "Best Practices", "md_docs_2WRITER__GUIDE.html#autotoc_md3255", [
          [ "Filter Early, Format Late", "md_docs_2WRITER__GUIDE.html#autotoc_md3256", null ],
          [ "Use Async for I/O-Heavy Writers", "md_docs_2WRITER__GUIDE.html#autotoc_md3258", null ],
          [ "Batch + Buffer for Maximum Throughput", "md_docs_2WRITER__GUIDE.html#autotoc_md3260", null ],
          [ "Encrypt Only What's Necessary", "md_docs_2WRITER__GUIDE.html#autotoc_md3262", null ],
          [ "Use composite_writer for Multi-Destination", "md_docs_2WRITER__GUIDE.html#autotoc_md3264", null ],
          [ "Flush on Critical Logs", "md_docs_2WRITER__GUIDE.html#autotoc_md3266", null ],
          [ "Thread-Safety Only When Needed", "md_docs_2WRITER__GUIDE.html#autotoc_md3268", null ],
          [ "Start Async Writers Explicitly", "md_docs_2WRITER__GUIDE.html#autotoc_md3270", null ]
        ] ],
        [ "Summary", "md_docs_2WRITER__GUIDE.html#autotoc_md3272", null ]
      ] ]
    ] ],
    [ "Modules", "modules.html", [
      [ "Modules List", "modules.html", "modules_dup" ]
    ] ],
    [ "Namespaces", "namespaces.html", [
      [ "Namespace List", "namespaces.html", "namespaces_dup" ],
      [ "Namespace Members", "namespacemembers.html", [
        [ "All", "namespacemembers.html", null ],
        [ "Functions", "namespacemembers_func.html", null ],
        [ "Variables", "namespacemembers_vars.html", null ],
        [ "Typedefs", "namespacemembers_type.html", null ],
        [ "Enumerations", "namespacemembers_enum.html", null ]
      ] ]
    ] ],
    [ "Concepts", "concepts.html", "concepts" ],
    [ "Classes", "annotated.html", [
      [ "Class List", "annotated.html", "annotated_dup" ],
      [ "Class Index", "classes.html", null ],
      [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
      [ "Class Members", "functions.html", [
        [ "All", "functions.html", "functions_dup" ],
        [ "Functions", "functions_func.html", "functions_func" ],
        [ "Variables", "functions_vars.html", "functions_vars" ],
        [ "Typedefs", "functions_type.html", null ],
        [ "Enumerations", "functions_enum.html", null ]
      ] ]
    ] ],
    [ "Files", "files.html", [
      [ "File List", "files.html", "files_dup" ],
      [ "File Members", "globals.html", [
        [ "All", "globals.html", null ],
        [ "Functions", "globals_func.html", null ],
        [ "Variables", "globals_vars.html", null ],
        [ "Typedefs", "globals_type.html", null ],
        [ "Enumerations", "globals_enum.html", null ],
        [ "Macros", "globals_defs.html", null ]
      ] ]
    ] ],
    [ "Examples", "examples.html", "examples" ]
  ] ]
];

var NAVTREEINDEX =
[
"01-example.html",
"classkcenon_1_1logger_1_1adapters_1_1logger__adapter.html#a5a20e6b539a493efbc1c2f6ccedeea1a",
"classkcenon_1_1logger_1_1async_1_1async__worker.html#a345c26aa8fe977c79b6c6ef6926d2e05",
"classkcenon_1_1logger_1_1async_1_1lockfree__spsc__queue.html#afb5593aa1a281823523c5e6c93a42ebf",
"classkcenon_1_1logger_1_1batch__writer.html#ade402b458a1ddd63cbfb4d9fee97a49d",
"classkcenon_1_1logger_1_1core_1_1logger__registry.html#a59d0fdccc528658bc6db40e0253a63bf",
"classkcenon_1_1logger_1_1file__writer.html#ac339c57861822580dce95c6010599cc8",
"classkcenon_1_1logger_1_1formatter__factory.html#a8e4be22abcb1f64e5f7e6915616935d1",
"classkcenon_1_1logger_1_1log__decryptor.html",
"classkcenon_1_1logger_1_1logger__builder.html#a2fecaf5a25a8d7b57bea5ce88df59294",
"classkcenon_1_1logger_1_1monitoring__interface.html#ae8130fba6273760ec2e1923c80b50e2c",
"classkcenon_1_1logger_1_1queued__writer__base.html#a12b4957537f1160d758bd6ab83627118",
"classkcenon_1_1logger_1_1sampling_1_1log__sampler.html#a2f1f7976b7f287a2abb9188d67190cb0",
"classkcenon_1_1logger_1_1security_1_1log__sanitizer.html#a4802dd13d994db563c4d9a15b7d2f6b8",
"classkcenon_1_1logger_1_1structured_1_1basic__structured__logger.html#aba9d0c8874894b9550a8c1dcc087a77a",
"classkcenon_1_1logger_1_1utils_1_1time__utils.html#a0f69693908176cf9cf2e523745088b02",
"dir_ee927c292ccf595b9c3063decb25ecf2.html",
"high__performance__async__writer_8cpp_source.html",
"md_docs_2API__REFERENCE__CORE.html#autotoc_md781",
"md_docs_2BENCHMARKS.html#autotoc_md1099",
"md_docs_2CONFIG__STRATEGIES__ADVANCED.html#autotoc_md1374",
"md_docs_2FEATURES_8kr.html#autotoc_md1681",
"md_docs_2PROJECT__STRUCTURE.html#autotoc_md2977",
"md_docs_2WRITER__GUIDE.html#autotoc_md3217",
"md_docs_2advanced_2CONDITIONAL__COMPILATION__REFACTORING.html#autotoc_md279",
"md_docs_2advanced_2MIGRATION.html#autotoc_md573",
"md_docs_2guides_2BUILD.html#autotoc_md1844",
"md_docs_2guides_2MIGRATION__GUIDE.html#autotoc_md2165",
"md_docs_2integration_2THREAD__SYSTEM.html#autotoc_md2447",
"module__kcenon_8logger.html#ae3766003c8285b1cba6e1d4ee4475a19",
"namespacekcenon_1_1logger_1_1async.html#a9ad9637ce68ae0f72ffea8d6e1c2ccc7",
"structkcenon_1_1logger_1_1analysis_1_1analyzed__log__entry.html#a1a7fa7a69474afba09a45675fc569ea6",
"structkcenon_1_1logger_1_1batch__writer_1_1batch__stats.html#ab0c75d49f309549a986a4311bdb730ef",
"structkcenon_1_1logger_1_1logger__config.html#a971dde1202782e2f5ebee4f1096de0e5a08777f30b7b02f6d4f0c61db90d04dce",
"structkcenon_1_1logger_1_1otlp__writer_1_1export__stats.html#afcc21c4f3ef9de375040b526e3e53a10",
"troubleshooting.html#ts_more"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';