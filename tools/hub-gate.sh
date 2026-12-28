#!/usr/bin/env bash
# The hub's definition of green.  #game-framework
# 1. every entry file is well formed; 2. a fresh project from template/ passes its own gate;
# 3. a fresh project with every installable add-on passes its gate, determinism included.
# One result line at the end: HUB PASS or HUB FAIL at <step>.
set -u
hub=$(cd "$(dirname "$0")/.." && pwd)
log=$(mktemp -t hub-gate.XXXXXX)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

node "$hub/tools/check-entries.mjs" >>"$log" 2>&1 || { tail -5 "$log"; echo "HUB FAIL at entries: see $log"; exit 1; }

try_project() { # try_project <name> <new-project options...>
  local dir="$tmp/$1"; shift
  { bash "$hub/tools/new-project.sh" "$dir" "$@" && cd "$dir" && npm install --no-audit --no-fund \
      && git init -q && git add -A && git -c user.name=gate -c user.email=gate@local commit -qm init \
      && bash tools/gate.sh; } >>"$log" 2>&1
}
try_project plain || { echo "HUB FAIL at template: see $log"; exit 1; }
try_project game --game --go-to-market --creative-language || { echo "HUB FAIL at add-ons: see $log"; exit 1; }
grep -q 'determinism' <(grep 'GATE PASS' "$log" | tail -1) || { echo "HUB FAIL at game add-on: determinism did not run; see $log"; exit 1; }

echo "HUB PASS $(git -C "$hub" rev-parse --short HEAD 2>/dev/null) ($(grep -c 'GATE PASS' "$log") template gates; $(grep -o 'ENTRIES OK: [0-9]* entries' "$log"))"
