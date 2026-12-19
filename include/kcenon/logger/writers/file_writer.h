// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
// Copyright (c) 2025, 🍀☀🌕🌥 🌊
// See the LICENSE file in the project root for full license information.

/**
 * @file file_writer.h
 * @brief File writer for logging to files with optional buffering.
 *
 * @see rotating_file_writer.h For size/time-based rotation
 */

#pragma once

#include "../interfaces/log_writer_interface.h"
#include "../interfaces/log_formatter_interface.h"
#include "../interfaces/writer_category.h"

#include <kcenon/logger/logger_export.h>

#include <fstream>
#include <atomic>
#include <cstddef>
#include <memory>
#include <mutex>
#include <vector>

namespace kcenon::logger {

namespace security { class integrity_policy; }

/**
 * @class file_writer
 * @brief Core file writer for logging to files
 *
 * Pure file I/O implementation with direct mutex management.
 * Designed to serve as the base layer in Decorator pattern compositions.
 *
 * Thread-safe with internal mutex synchronization.
 *
 * Category: Synchronous (blocking I/O to file)
 *
 * @since 1.0.0
 * @since 1.3.0 Refactored to use thread_safe_writer base class
 * @since 1.4.0 Added sync_writer_tag for category classification
 * @since 4.0.0 Refactored for Decorator pattern with simplified inheritance
 * @since 4.1.0 Directly implements log_writer_interface as core writer
 */
class LOGGER_SYSTEM_API file_writer : public log_writer_interface, public sync_writer_tag {
public:
    /**
     * @brief Default stream buffer size (64 KiB)
     */
    static constexpr std::size_t DEFAULT_STREAM_BUFFER_SIZE = 65536;

    /**
     * @brief Constructor
     * @param filename Path to the log file
     * @param append Whether to append to existing file (default: true)
     * @param formatter Custom log formatter (default: timestamp formatter)
     * @param binary Whether to open the file in binary mode and skip the
     *        trailing newline that is otherwise appended after each record
     *        (default: false). Required when the caller writes pre-framed
     *        binary payloads such as those produced by encrypted_writer.
     */
    explicit file_writer(const std::string& filename,
                        bool append = true,
                        std::unique_ptr<log_formatter_interface> formatter = nullptr,
                        bool binary = false);

    /**
     * @brief Destructor
     */
    ~file_writer() override;

    // Non-copyable and non-movable
    file_writer(const file_writer&) = delete;
    file_writer& operator=(const file_writer&) = delete;
    file_writer(file_writer&&) = delete;
    file_writer& operator=(file_writer&&) = delete;

    /**
     * @brief Write a log entry to file
     * @param entry The log entry to write
     * @return common::VoidResult Success or error code
     */
    common::VoidResult write(const log_entry& entry) override;

    /**
     * @brief Flush file stream
     * @return common::VoidResult Success or error code
     */
    common::VoidResult flush() override;

    /**
     * @brief Close the file
     * @return common::VoidResult Success or error code
     */
    common::VoidResult close() override;

    /**
     * @brief Get writer name
     */
    std::string get_name() const override { return "file"; }

    /**
     * @brief Check if file is open
     */
    [[nodiscard]] bool is_open() const override { return is_open_; }

    /**
     * @brief Check if writer is healthy
     */
    bool is_healthy() const override;

    /**
     * @brief Get current file size
     */
    size_t get_file_size() const { return bytes_written_.load(); }

    /**
     * @brief Enable tamper-evident integrity signing for every record.
     * @param policy Signing policy (shared ownership); pass nullptr to disable.
     *
     * When a policy is installed, each written record is followed by a
     * SIGNATURE[<policy>]:<hex> suffix on the same line (Issue #612,
     * ISO/IEC 27001 A.12.4.2 / A.12.4.3). Existing log consumers that
     * already parse a single line per record continue to work; the
     * signature is simply appended at end-of-line before the newline.
     *
     * Must be called before the writer is handed off to a logger — it is
     * not safe to swap policies while concurrent writes are in flight.
     */
    void set_integrity_policy(std::shared_ptr<security::integrity_policy> policy);

protected:
    /**
     * @brief Format a log entry using the current formatter
     */
    std::string format_entry(const log_entry& entry) const;

    /**
     * @brief Attach the preallocated stream buffer before opening file_stream_
     */
    void prepare_stream_buffer();

    /**
     * @brief Open the file (internal, caller must hold mutex)
     */
    common::VoidResult open_internal();

    /**
     * @brief Close the file (internal, caller must hold mutex)
     */
    void close_internal();

    /**
     * @brief Access the writer mutex for extended operations
     * @return Reference to the internal mutex
     */
    std::mutex& get_mutex() const { return mutex_; }

protected:
    std::string filename_;
    bool append_mode_;
    bool binary_mode_ = false;

    // Declared before file_stream_ so the buffer outlives file_stream_ on destruction.
    std::vector<char> stream_buffer_;
    std::ofstream file_stream_;
    std::atomic<bool> is_open_{false};
    std::atomic<size_t> bytes_written_{0};

    std::unique_ptr<log_formatter_interface> formatter_;
    /// Integrity policy shared with derived writers (e.g. rotating_file_writer).
    std::shared_ptr<security::integrity_policy> integrity_policy_;
    mutable std::mutex mutex_;
};

} // namespace kcenon::logger
