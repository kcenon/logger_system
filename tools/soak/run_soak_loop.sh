#!/usr/bin/env bash
# Continuous soak driver for logger_system (Tier A CI diagnostic & Tier B 24h Docker soak).
# Cycles logger_resilience_test, logger_thread_safety_test, and logger_queued_writer_base_test
# until SIGTERM/SIGINT.
set -euo pipefail
trap '' PIPE

BUILD_DIR="${1:-build-soak}"

BINS=(
  "${BUILD_DIR}/bin/logger_resilience_test"
  "${BUILD_DIR}/bin/logger_thread_safety_test"
  "${BUILD_DIR}/bin/logger_queued_writer_base_test"
)

for bin in "${BINS[@]}"; do
  if [[ ! -x "${bin}" ]]; then
    echo "Error: soak binary not found: ${bin}" >&2
    exit 2
  fi
done

STOP=0
CHILD_PID=""
handle_stop() {
  STOP=1
  if [[ -n "${CHILD_PID}" ]]; then
    kill -TERM "${CHILD_PID}" 2>/dev/null || true
  fi
}
trap handle_stop TERM INT

run_step() {
  "$@" > /dev/null &
  CHILD_PID=$!
  local rc=0
  wait "${CHILD_PID}" || rc=$?
  CHILD_PID=""
  if [[ "${STOP}" -ne 0 ]]; then
    return 0
  fi
  return "${rc}"
}

ITER=0
while [[ "${STOP}" -eq 0 ]]; do
  ITER=$((ITER + 1))
  for bin in "${BINS[@]}"; do
    run_step "${bin}"
    [[ "${STOP}" -ne 0 ]] && break
  done
  if (( ITER % 10 == 0 )); then
    echo "[soak] completed ${ITER} iterations"
  fi
done

echo "[soak] clean shutdown after ${ITER} iterations"
exit 0
