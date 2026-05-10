#!/usr/bin/env bash
# Railway / Railpack entry when root directory is `backend`.
set -euo pipefail
PORT="${PORT:-8000}"
exec uvicorn main:app --host 0.0.0.0 --port "$PORT"
