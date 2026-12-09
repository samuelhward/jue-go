#!/usr/bin/env bash
# The one definition of green (CLAUDE.md section 5).  #game-framework
#
#   bash tools/gate.sh            check the working tree as it is
#   bash tools/gate.sh dev        check a trial --no-ff merge of HEAD into origin/dev
#
# Runs, in order, stopping at the first failure: budgets, then each npm script that exists out
# of typecheck, test, build, determinism. Details go to a log; stdout ends with ONE line:
#   GATE PASS <tree> (<steps>)    or    GATE FAIL at <step>: see <log>
set -u
base=${1:-}
root=$(git rev-parse --show-toplevel) || exit 1
log=$(mktemp -t gate.XXXXXX)
dir=$root

if [ -n "$base" ]; then
  git -C "$root" fetch -q origin "$base" || { echo "GATE FAIL at fetch: cannot fetch origin/$base"; exit 1; }
  dir=$(mktemp -d -t gate-trial.XXXXXX)
  git -C "$root" worktree add -q --detach "$dir" "origin/$base" >>"$log" 2>&1
  trap 'git -C "$root" worktree remove --force "$dir" >/dev/null 2>&1' EXIT
  head=$(git -C "$root" rev-parse HEAD)
  if ! git -C "$dir" -c user.name=gate -c user.email=gate@local merge -q --no-ff --no-edit "$head" >>"$log" 2>&1; then
    echo "GATE FAIL at merge: HEAD does not merge cleanly into origin/$base"; exit 2
  fi
  # Reuse the checkout's installed packages in the throwaway worktree.
  [ -d "$root/node_modules" ] && ln -s "$root/node_modules" "$dir/node_modules"
fi
cd "$dir" || exit 1

steps=()
run() { # run <name> <command...>
  echo "== $1" >>"$log"
  if "${@:2}" >>"$log" 2>&1; then steps+=("$1"); else echo "GATE FAIL at $1: see $log"; exit 1; fi
}
has_script() { [ -f package.json ] && node -e "process.exit(require('./package.json').scripts?.['$1'] ? 0 : 1)"; }

run budgets bash tools/check-budgets.sh
for s in typecheck test build determinism; do
  has_script "$s" && run "$s" npm run -s "$s"
done

tree=$(git -C "$dir" rev-parse --short HEAD^{tree})
[ -z "$base" ] && [ -n "$(git -C "$dir" status --porcelain)" ] && tree="$tree+uncommitted"
echo "GATE PASS $tree (${steps[*]})${base:+ on trial merge into origin/$base}"
