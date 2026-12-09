#!/usr/bin/env bash
# Adds the deterministic simulation core to a project.  #game-framework
#   bash addons/game/install.sh <project-dir>      (run from the jue-go checkout)
set -eu
here=$(cd "$(dirname "$0")" && pwd)
target=${1:?usage: install.sh <project-dir>}
cp -R "$here/files/." "$target/"
# Replace CLAUDE.md section 4 with the simulation boundary.
python3 - "$target/CLAUDE.md" "$here/CLAUDE-section.md" <<'PY'
import re, sys
claude, section = open(sys.argv[1]).read(), open(sys.argv[2]).read().rstrip() + "\n\n"
new = re.sub(r"## 4\..*?(?=## 5\.)", lambda m: section, claude, count=1, flags=re.S)
assert new != claude, "CLAUDE.md has no section 4 to replace"
open(sys.argv[1], "w").write(new)
PY
cd "$target"
npm pkg set scripts.sim="tsx src/headless/run.ts" scripts.determinism="node tools/determinism-twice.mjs"
npm pkg set devDependencies.tsx="^4.19.0"
echo "game add-on installed in $target (run npm install to fetch tsx)"
