#!/usr/bin/env bash
# Fails when the docs outgrow their budgets (jue-go lessons/, "process needs a budget").  #game-framework
# Prints one line. Exit 0 = within budget, 1 = over.
set -u
root=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
cd "$root" || exit 1
# shellcheck source=/dev/null
. tools/budgets.conf

fail=()
lines=$(wc -l < CLAUDE.md)
[ "$lines" -le "$CLAUDE_MD_MAX_LINES" ] || fail+=("CLAUDE.md $lines/$CLAUDE_MD_MAX_LINES lines")
state=$(wc -c < docs/STATE.md)
[ "$state" -le "$STATE_MD_MAX_BYTES" ] || fail+=("docs/STATE.md $state/$STATE_MD_MAX_BYTES bytes")
procs=$(cat docs/process/*.md 2>/dev/null | wc -c)
[ "$procs" -le "$PROCESS_DOCS_MAX_BYTES" ] || fail+=("docs/process $procs/$PROCESS_DOCS_MAX_BYTES bytes")

# Process share of recent change: a warning, because a young repo is all process.
warn=""
since=$(git log --since=14.days --numstat --format= 2>/dev/null)
if [ -n "$since" ]; then
  total=$(echo "$since" | awk '{s+=$1+$2} END {print s+0}')
  proc=$(echo "$since" | awk '$3 ~ /^(docs\/|tools\/|\.claude\/|CLAUDE\.md)/ {s+=$1+$2} END {print s+0}')
  if [ "$total" -gt 500 ]; then
    pct=$(( proc * 100 / total ))
    [ "$pct" -le "$PROCESS_SHARE_WARN_PCT" ] || warn=" (warning: process files are ${pct}% of the last 14 days' changes; see docs/process/scaling.md)"
  fi
fi

if [ ${#fail[@]} -eq 0 ]; then
  echo "BUDGETS OK: CLAUDE.md ${lines}L, STATE ${state}B, process ${procs}B${warn}"
else
  echo "BUDGETS OVER: ${fail[*]}. Cut before adding.${warn}"
  exit 1
fi
