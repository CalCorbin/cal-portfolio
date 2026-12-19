#!/usr/bin/env bash
# Run one journey in ego-browser and write evidence.
# usage: drive.sh <journey> [baseUrl]   (default http://localhost:3000)
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"
J="${1:?journey: landing|landing-mobile|rite-order|contact|chicago-art|cat-chat|tictactoe|minesweeper|hexclock}"
BASE="${2:-http://localhost:3000}"
[ -f "$S/journeys/$J.js" ] || { echo "no journey $J" >&2; exit 2; }
OUT="$S/evidence/$(date -u +%Y%m%dT%H%M%SZ)-$J"
mkdir -p "$OUT"
export PATH="$HOME/.local/bin:$PATH"
{ cat "$S/journeys/_lib.js"; echo "try {"; cat "$S/journeys/$J.js"
  echo "} catch (e) { check(false, 'exception: ' + String(e.message).split('\\n')[0]); }"; echo "await finish();"; } \
  | sed -e "s|__BASE__|$BASE|g" -e "s|__OUT__|$OUT|g" -e "s|__JOURNEY__|$J|g" \
  | ego-browser nodejs 2>&1 | tee "$OUT/run.log"
grep -q '^PASS' "$OUT/run.log" && rc=0 || rc=1
echo "evidence: $OUT"
exit $rc
