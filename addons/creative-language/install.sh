#!/usr/bin/env bash
# Adds the style guide template and the stray check to a project.  #creative-language
#   bash addons/creative-language/install.sh <project-dir>      (run from the jue-go checkout)
# Never overwrites a file, so it is safe to run again.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
target=$(cd "${1:?usage: install.sh <project-dir>}" && pwd)
cd "$here/files"
find . -type f | sed 's|^\./||' | while read -r file; do
  if [ -e "$target/$file" ]; then echo "kept existing $file"; continue; fi
  mkdir -p "$target/$(dirname "$file")"
  cp "$file" "$target/$file"
done
echo "creative language add-on installed in $target (next: copy docs/style/TEMPLATE.md for your first area)"
