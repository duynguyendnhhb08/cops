#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

echo "====================================================="
echo "  Stickman Story Studio — Starting Portable Server"
echo "====================================================="

if command -v node >/dev/null 2>&1; then
  node "$DIR/launcher/server.mjs"
elif command -v python3 >/dev/null 2>&1; then
  PORT=4173
  URL="http://127.0.0.1:$PORT/"
  echo "Node.js not found -> Running via Python3 at $URL"
  (sleep 1 && (open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null || true)) &
  python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$DIR/dist"
else
  echo "[ERROR] Please install Node.js (https://nodejs.org) or Python 3 to run the local server."
  exit 1
fi
