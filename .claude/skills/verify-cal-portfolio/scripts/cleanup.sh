#!/usr/bin/env bash
# Finish the ego-browser task space and stop only dev servers launch.sh started.
# Never touches evidence/ or a dev server the user started.
set -u
S="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$HOME/.local/bin:$PATH"
ego-browser nodejs <<'JS'
const NAME = "verify-cal-portfolio";
const entry = (await listTaskSpaces()).find((s) => s.name === NAME);
if (!entry) console.log("no task space " + NAME);
else if (entry.ownership === "user" || entry.ownership === "agentDelegatedToUser") console.log("task space " + NAME + " ownership=" + entry.ownership + "; left alone");
else { await (await useTaskSpace(NAME)).finish({ keep: [] }); console.log("task space " + NAME + " finished"); }
JS
kill_tree(){ local p; for p in $(pgrep -P "$1"); do kill_tree "$p"; done; kill "$1" 2>/dev/null; }
for f in "$S"/.run/dev-*.pid; do
  [ -f "$f" ] || continue
  pid=$(cat "$f")
  if kill -0 "$pid" 2>/dev/null; then kill_tree "$pid"; echo "stopped dev server pid $pid ($(basename "$f"))"; fi
  rm -f "$f"
done
echo "evidence kept in $S/evidence"
