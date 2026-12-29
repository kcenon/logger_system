# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-26

### Changed

- Unify ecosystem baseline version to `2.0.0` across `VERSION`, `CMakeLists.txt`, `vcpkg.json`, and `Doxyfile`, add release workflow, and drop the legacy `openssl` `3.4.1` vcpkg override in favor of the pinned vcpkg baseline ([#721](https://github.com/kcenon/logger_system/pull/721)).
- Relicense `logger_system` to `Apache-2.0 WITH LLVM-exception` ([#692](https://github.com/kcenon/logger_system/pull/692)).
- Run macOS PR checks in isolated local runners (`local-macos.yml`, [#727](https://github.com/kcenon/logger_system/pull/727)) and align performance regression CI with Phase 1 standard ([#719](https://github.com/kcenon/logger_system/pull/719)).

### Fixed

- Guard encryption handling in `writer_builder` ([#729](https://github.com/kcenon/logger_system/pull/729)) and lower flaky async vs sync throughput ratio test floor ([#723](https://github.com/kcenon/logger_system/pull/723)).
- Clamp `template_formatter` width specifiers to prevent OOM ([#690](https://github.com/kcenon/logger_system/pull/690)).

### Performance

- Optimize logger hot path, queueing, and formatting ([#701](https://github.com/kcenon/logger_system/pull/701)) and adopt `make_callable_job` with refreshed `thread_system` P0-P3 baselines ([#703](https://github.com/kcenon/logger_system/pull/703)).

### Documentation

- Modernize ecosystem documentation across `README.{md,kr.md}`, `docs/ARCHITECTURE.{md,kr.md}`, `docs/API_REFERENCE.{md,kr.md}`, `docs/API_REFERENCE_CORE.md`, `docs/BENCHMARKS.{md,kr.md}`, `docs/performance/BASELINE.kr.md`, `docs/README.kr.md`, `CLAUDE.md`, and `Doxyfile` to align with version `1.0.0`, CMake targets, `context().set()`, and Tier 2 baseline measurements ([#707](https://github.com/kcenon/logger_system/issues/707))
- Migrate Mermaid and Tier-B ASCII diagrams to light/dark declarative SVG pairs under `docs/assets/diagrams/` (`ecosystem-self`, `async-logging-pipeline`, `writer-decorator-hierarchy`, `otlp-observability-pipeline`, `crash-safety-flush-sequence`, `writer-selection-flowchart`) ([#707](https://github.com/kcenon/logger_system/issues/707))
- Replace 8 stubbed Korean guides with full translations and bring `docs/ARCHITECTURE.kr.md` and `docs/performance/BASELINE.kr.md` to English parity ([#707](https://github.com/kcenon/logger_system/issues/707))
- Archive superseded point-in-time architecture, structure, changelog, proposal, migration, and translation summary docs into `docs/archive/` and synchronize the `docs/README.md` SSOT registry ([#707](https://github.com/kcenon/logger_system/issues/707))

## [1.0.0] - 2026-12-15

### Changed

- **BREAKING**: Remove 8 deprecated context methods from `logger` public API; use `context()` unified API instead ([#534](https://github.com/kcenon/logger_system/issues/534))
- Fix CMake exported target name from `logger_system::logger` to `logger_system::logger_system` in config template and align `find_package()` / `target_link_libraries()` documentation ([#606](https://github.com/kcenon/logger_system/issues/606))
- Align `README.md` / `README.kr.md` Quick Start and structured-logging snippets with `logger_builder` and `context().set()`, pin `aquasecurity/trivy-action` to full commit SHA (`v0.36.0`), and migrate `soak-config.json` to `schema_version: 1` ([#648](https://github.com/kcenon/logger_system/issues/648)).
- Synchronize ecosystem integration documentation and 14-repository dependency graph ([#687](https://github.com/kcenon/logger_system/pull/687)).
- Fix weekly fuzzing checkout and unschedule daily benchmarks ([#654](https://github.com/kcenon/logger_system/issues/654), [#679](https://github.com/kcenon/logger_system/pull/679)).
- Remove phantom Hybrid Writer and stale v3.x/v5.0.0 markers from README ([#656](https://github.com/kcenon/logger_system/issues/656), [#678](https://github.com/kcenon/logger_system/pull/678)).
- Unify cross-system integration test location under `integration_tests/`: relocate `monitoring_integration_test.cpp` to `integration_tests/scenarios/`, remove the superseded simulated `tests/integration/thread_system_integration_test.cpp`, and drop the now-empty `tests/integration/` directory ([#642](https://github.com/kcenon/logger_system/issues/642))
- Relocate the stray root `test_backend.cpp` smoke demo into `examples/backend_integration_example.cpp` and wire it into the samples build ([#642](https://github.com/kcenon/logger_system/issues/642))

### Added

- Add backpressure and sink-fault resilience tests and diagnostic soak CI workflow with blocking scheduled mode ([#677](https://github.com/kcenon/logger_system/pull/677), [#681](https://github.com/kcenon/logger_system/pull/681)).
- Fuzz real production JSON and logfmt formatters with ASan+UBSan and structural oracles, sanitize CR in logfmt keys, and serialize non-finite doubles as JSON `null` ([#680](https://github.com/kcenon/logger_system/pull/680), [#682](https://github.com/kcenon/logger_system/pull/682), [#683](https://github.com/kcenon/logger_system/pull/683)).
- Unit tests for `logger_registry`, `console_writer`, and `standalone_executor` (46 new test cases) ([#607](https://github.com/kcenon/logger_system/issues/607))

### Documentation

- Add "Project Layout" section to `README.md` and `README.kr.md` linking to the kcenon ecosystem layout standard ([#629](https://github.com/kcenon/logger_system/issues/629))
- Update `TEST_INVENTORY.md`, `TRACEABILITY.md`, `PROJECT_STRUCTURE.md`/`.kr.md`, and `PRODUCTION_QUALITY.md` to reference the unified integration-test location ([#642](https://github.com/kcenon/logger_system/issues/642))

### Performance

- Remove unused `sequence_` array from `lockfree_spsc_queue` ([#533](https://github.com/kcenon/logger_system/issues/533))
- Eliminate string copies in `high_performance_async_writer` hot path ([#532](https://github.com/kcenon/logger_system/issues/532))

## [0.1.3] - 2026-03-14

### Fixed
- CMake: add thread_system::ThreadSystem to unified target map

## [0.1.2] - 2026-03-14

### Fixed
- CMake: use configured GIT_TAG instead of hardcoded 'main' in find_package fallback (#492)
- Build: add DLL export macros, fix CMake install/export and include paths (#487)
- CMake: use lowercase thread_system as find_package name (#486)

### Documentation
- Replace GIT_TAG main with tagged versions in FetchContent examples (#491)
- Fix Doxyfile portability and improve comment coverage (#484)

## [0.1.1] - 2026-03-11

### Fixed
- CMake: use lowercase common_system as find_package name in UnifiedDependencies (#481)

## [0.1.0] - 2026-03-10

### Added
- High-performance async logging with 4.34M messages/second throughput
- Decorator pattern composition (console, file, rotating, encrypted writers)
- OpenTelemetry (OTLP) integration for observability
- AES-256-GCM encrypted log writer
- Structured logging with key-value pairs
- Sampling strategies (rate-based, priority-based)
- Security features (log signing, tamper detection)
- C++20 module support
- Dependabot and OSV-Scanner vulnerability monitoring (#472)
- SBOM generation and CVE scanning workflows (#466)
- IEC 62304 SOUP register (#467)

### Infrastructure
- GitHub Actions CI/CD with sanitizer testing
- Doxygen documentation workflow
- vcpkg manifest with optional features (encryption, otlp, benchmarks)
- Cross-platform support (Linux, macOS, Windows)
