#!/usr/bin/env bash
# Read-only: is this cal-portfolio instance worth driving?
# usage: doctor.sh [baseUrl]   (default http://localhost:3000; https://calcorbin.com for production)
set -u
S="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$S/../../.." && pwd)"
BASE="${1:-http://localhost:3000}"
fail=0
ok(){ echo "OK   $*"; }; warn(){ echo "WARN $*"; }; bad(){ echo "FAIL $*"; fail=1; }

body=$(curl -s -m 10 -w '\n%{http_code}' "$BASE/" || true)
code=$(printf '%s' "$body" | tail -1)
[ "$code" = 200 ] && ok "$BASE/ -> 200" || bad "$BASE/ -> ${code:-no response}"
printf '%s' "$body" | grep -q 'cal corbin' && ok "landing HTML contains 'cal corbin'" || bad "landing HTML missing 'cal corbin' (wrong app or broken render)"

if [[ "$BASE" =~ ^http://localhost:([0-9]+) ]]; then
  port="${BASH_REMATCH[1]}"
  pid=$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null | head -1)
  if [ -n "$pid" ]; then
    cwd=$(lsof -a -p "$pid" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')
    [ "$cwd" = "$REPO" ] && ok "port $port owned by cal-portfolio ($(ps -o command= -p "$pid"), pid $pid)" || bad "port $port pid $pid cwd=$cwd, not $REPO"
    [ -f "$S/.run/dev-$port.pid" ] && ok "instance started by launch.sh (cleanup will stop it)" || ok "instance not started by launch.sh (cleanup leaves it running)"
  else bad "nothing listening on $port (run scripts/launch.sh $port)"; fi
fi

ref="$BASE/"
for host in https://api.artic.edu/api/v1/artworks/search?limit=1 https://www.thecolorapi.com/id?hex=000000; do
  c=$(curl -s -o /dev/null -m 8 -w '%{http_code}' -H "Referer: $ref" "$host" || true)
  [ "$c" = 200 ] && ok "external API ${host%%\?*} -> 200" || warn "external API ${host%%\?*} -> ${c:-no response} with Referer $ref; dependent journey will fail (artic.edu 403s localhost: run chicago-art against https://calcorbin.com)"
done

export PATH="$HOME/.local/bin:$PATH"
command -v ego-browser >/dev/null && ok "ego-browser at $(command -v ego-browser)" || bad "ego-browser not installed (see DS9 .claude/skills/ego-browser/SKILL.md)"
exit $fail
