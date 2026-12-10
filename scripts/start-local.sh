#!/bin/sh
set -eu
cd "$(dirname "$0")/.."

if [ ! -f api/node_modules/@nestjs/core/package.json ] || [ ! -f web/node_modules/next/package.json ]; then
    npm --prefix api install
    npm --prefix web install
fi

(
    cd api
    exec env HOST=127.0.0.1 PORT=4000 ENABLE_FAQ=true node -r ts-node/register src/main.ts
) &
api_pid=$!
trap 'kill "$api_pid" 2>/dev/null || true' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

ENABLE_LOCAL_DOCUMENTS=true ENABLE_FAQ=true SITE_PUBLIC=false API_INTERNAL_URL=http://127.0.0.1:4000 \
    npm --prefix web run dev -- --hostname 127.0.0.1
