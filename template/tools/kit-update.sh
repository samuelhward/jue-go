#!/usr/bin/env bash
# Shows what changed in the kit's template since this project started from it.  #game-framework
#   bash tools/kit-update.sh          prints a diff summary; applies nothing
# Pull the changes you want by hand (or ask Claude to), then write the new sha to .kit-version.
set -eu
from=$(cat .kit-version 2>/dev/null || echo "")
[ -n "$from" ] && [ "$from" != unknown ] || { echo "no .kit-version: cannot tell which kit version this project has"; exit 1; }
tmp=$(mktemp -d)
git clone -q --filter=blob:none https://github.com/samuelhward/jue-go "$tmp/kit"
to=$(git -C "$tmp/kit" rev-parse HEAD)
echo "Kit changes in template/ from ${from:0:7} to ${to:0:7}:"
git -C "$tmp/kit" log --oneline "$from..$to" -- template/
git -C "$tmp/kit" diff --stat "$from..$to" -- template/
echo "Full diff: git -C $tmp/kit diff $from..$to -- template/"
