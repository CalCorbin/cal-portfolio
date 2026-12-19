#!/usr/bin/env bash
# Start `next dev` for verification, or reuse one already running from this repo.
# usage: launch.sh [port]   (default 3000)
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$S/../../.." && pwd)"
PORT="${1:-3000}"
RUN="$S/.run"; mkdir -p "$RUN"

# Next 16 allows one `next dev` per checkout. Reuse it on whatever port it listens.
for p in $(lsof -nP -iTCP -sTCP:LISTEN -t 2>/dev/null | sort -u); do
  [ "$(lsof -a -p "$p" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')" = "$REPO" ] || continue
  port=$(lsof -a -nP -p "$p" -iTCP -sTCP:LISTEN -Fn 2>/dev/null | sed -n 's/^n.*:\([0-9]*\)$/\1/p' | head -1)
  echo "REUSE http://localhost:$port already served by this checkout (pid $p, not ours: cleanup leaves it running)"
  exit 0
done

pid=$(lsof -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | head -1 || true)
if [ -n "$pid" ]; then
  cwd=$(lsof -a -p "$pid" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')
  if [ "$cwd" = "$REPO" ]; then
    echo "REUSE port $PORT already served by cal-portfolio (pid $pid, not ours: cleanup will leave it running)"
    exit 0
  fi
  echo "FAIL port $PORT owned by pid $pid in $cwd; pick another port" >&2; exit 1
fi

[ -d "$REPO/node_modules" ] || (cd "$REPO" && npm install)
cd "$REPO"
nohup npm run dev -- -p "$PORT" >"$RUN/dev-$PORT.log" 2>&1 &
echo $! >"$RUN/dev-$PORT.pid"
echo "started npm run dev on $PORT (pid $(cat "$RUN/dev-$PORT.pid")), log $RUN/dev-$PORT.log"

for _ in $(seq 1 90); do
  if curl -s -m 5 "http://localhost:$PORT/" | grep -q 'cal corbin'; then
    echo "READY http://localhost:$PORT/ renders the landing page"; exit 0
  fi
  if grep -q 'Another next dev server is already running' "$RUN/dev-$PORT.log" 2>/dev/null; then
    rm -f "$RUN/dev-$PORT.pid"
    echo "FAIL another next dev already runs from this repo; drive that one instead" >&2; exit 1
  fi
  sleep 1
done
echo "FAIL not ready after 90s; see $RUN/dev-$PORT.log" >&2; exit 1
