---
doc_id: "LOG-INTR-003"
doc_title: "Ecosystem Integration"
doc_version: "1.0.0"
doc_date: "2026-12-21"
doc_status: "Released"
project: "logger_system"
category: "INTR"
---

# Ecosystem Integration

## Position in kcenon Ecosystem

- **Tier:** 2 (Logging)
- **Lifecycle Status:** `active`
- **Role:** High-performance C++20 asynchronous logging framework with pluggable writers, filters, formatters, and encrypted/audit storage.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/ecosystem-self-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/diagrams/ecosystem-self.svg">
  <img src="assets/diagrams/ecosystem-self.svg" alt="kcenon 14-repository ecosystem topology highlighting logger_system">
</picture>

## Dependencies

| System | Requirement | Purpose |
|--------|-------------|---------|
| [common_system](https://github.com/kcenon/common_system) | Required | `ILogger` interface, `Result<T>` error handling, shared patterns |
| [thread_system](https://github.com/kcenon/thread_system) | Optional (`LOGGER_USE_THREAD_SYSTEM`) | Shared thread pool for async log processing (standalone `std::jthread` by default) |

## Dependent Systems

| System | Relationship | How It Uses `logger_system` |
|--------|--------------|-----------------------------|
| [monitoring_system](https://github.com/kcenon/monitoring_system) | Optional | Structured logging for metrics and alerts |
| [database_system](https://github.com/kcenon/database_system) | Optional | Query and connection lifecycle logging |
| [messaging_system](https://github.com/kcenon/messaging_system) | Optional | Broker, transport, and pipeline diagnostics |
| [file_trans_system](https://github.com/kcenon/file_trans_system) | Optional (default ON) | Transfer session and error logging |
| [pacs_system](https://github.com/kcenon/pacs_system) | Required | DICOM association, DIMSE, and storage audit logging |
| [pacs_bridge](https://github.com/kcenon/pacs_bridge) | Integrated mode | HL7/FHIR gateway and clinical audit logging |
| [dicom_viewer](https://github.com/kcenon/dicom_viewer) | Transitive (`pacs_system`) | Logging runtime via `pacs_system` |

## All Ecosystem Systems

| Tier | System | Status | Description | Repository |
|------|--------|--------|-------------|------------|
| 0 | common_system | `active` | Foundation interfaces, `Result<T>`, DI, resilience | [Repo](https://github.com/kcenon/common_system) |
| 1 | thread_system | `active` | Thread pools, DAG scheduling, lock-free queues | [Repo](https://github.com/kcenon/thread_system) |
| 1 | container_system | `active` | Type-safe containers and serialization | [Repo](https://github.com/kcenon/container_system) |
| 2 | **logger_system** *(Current)* | `active` | Async logging, pluggable writers, encryption | [Repo](https://github.com/kcenon/logger_system) |
| 3 | monitoring_system | `active` | Metrics, distributed tracing, health monitoring | [Repo](https://github.com/kcenon/monitoring_system) |
| 3 | database_system | `active` | Multi-backend DAL (PostgreSQL, MySQL, SQLite, MongoDB, Redis) | [Repo](https://github.com/kcenon/database_system) |
| 4 | network_system | `active` | Zero-Asio C++20 networking (TCP/TLS, UDP/DTLS, QUIC, HTTP/1-3, WebSocket, gRPC) | [Repo](https://github.com/kcenon/network_system) |
| 5 | messaging_system | `experimental` | Pub/sub, request/reply, event streaming, pipelines | [Repo](https://github.com/kcenon/messaging_system) |
| 5 | file_trans_system | `active` | Chunk-based streaming file transfer with LZ4 & AES-256-GCM | [Repo](https://github.com/kcenon/file_trans_system) |
| 5 | pacs_system | `active` | Native C++20 DICOM PACS (DIMSE, DICOMweb, codecs, IHE) | [Repo](https://github.com/kcenon/pacs_system) |
| 6 | pacs_bridge | `active` | HIS/RIS HL7 v2 / FHIR R4 gateway for PACS | [Repo](https://github.com/kcenon/pacs_bridge) |
| 6 | dicom_viewer | `active` | Headless DICOM server + web viewer (3D/MPR, PACS integration) | [Repo](https://github.com/kcenon/dicom_viewer) |
| Infra | vcpkg-registry | `active` | Public vcpkg custom registry for Core 8 packages | [Repo](https://github.com/kcenon/vcpkg-registry) |
| Infra | dcmtk-docker | `active` | Dockerized DCMTK PACS integration test environment | [Repo](https://github.com/kcenon/dcmtk-docker) |

## Ecosystem Overview

See [ECOSYSTEM_OVERVIEW.md](https://github.com/kcenon/common_system/blob/main/docs/ECOSYSTEM_OVERVIEW.md) for the complete dependency graph, version compatibility matrix, and vcpkg baseline guide.
