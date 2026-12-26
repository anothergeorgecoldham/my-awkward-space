#!/usr/bin/env bash
set -euo pipefail
npm run check
if [[ -f tests/check-publication.mjs ]]; then
  node --test tests/*.test.mjs
  node tests/check-publication.mjs
fi
NODE_OPTIONS="--import=./checks/offline.mjs" npm run build
grep -q 'From Demo to Trusted Agent' dist/speaker/index.html
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist >/dev/null 2>&1 &
server=$!
trap 'kill "$server" || true' EXIT
curl -fs --retry 4 --retry-connrefused http://127.0.0.1:4173/ -o /dev/null
node checks/browser.mjs
if [[ -z "${CHROME_PATH:-}" ]]; then
  CHROME_PATH=$(command -v google-chrome || node -p "require('playwright').chromium.executablePath()")
  export CHROME_PATH
fi
mkdir -p node_modules/.cache
node checks/performance.mjs
