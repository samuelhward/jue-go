#!/usr/bin/env bash
# Starts a new project from template/, plus any add-ons.  #game-framework
#   bash tools/new-project.sh <new-dir> [--game] [--go-to-market] [--creative-language]
# Copies files only. Then: cd <new-dir>, fill the {{...}} placeholders, npm install,
# bash tools/gate.sh, git init and push to the project's own repo.
set -eu
hub=$(cd "$(dirname "$0")/.." && pwd)
target=${1:?usage: new-project.sh <new-dir> [--game] [--go-to-market] [--creative-language]}; shift
[ -e "$target" ] && [ -n "$(ls -A "$target" 2>/dev/null)" ] && { echo "$target is not empty"; exit 1; }
mkdir -p "$target"
cp -R "$hub/template/." "$target/"
rm -rf "$target/node_modules" "$target/dist"
for opt in "$@"; do
  case "$opt" in
    --game) bash "$hub/addons/game/install.sh" "$target" ;;
    --go-to-market)
      mkdir -p "$target/docs/go-to-market"
      cp "$hub/addons/go-to-market/notebook.md" "$hub/addons/go-to-market/store-listing.md" "$target/docs/go-to-market/" ;;
    --creative-language) bash "$hub/addons/creative-language/install.sh" "$target" ;;
    *) echo "unknown option $opt"; exit 1 ;;
  esac
done
# Record which kit version the project started from, for tools/kit-update.sh.
git -C "$hub" rev-parse HEAD > "$target/.kit-version" 2>/dev/null || echo unknown > "$target/.kit-version"
echo "New project in $target from jue-go $(cut -c1-7 "$target/.kit-version"). Placeholders left:"
grep -rln '{{' "$target" --include=*.md | sed "s|$target/|  |"
