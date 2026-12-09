#!/usr/bin/env bash
# Prints the current state at session start and after compaction (CLAUDE.md section 6).  #game-framework
# Must never fail a session.
cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0
echo "=== docs/STATE.md (read CLAUDE.md next) ==="
head -c 2048 docs/STATE.md 2>/dev/null || echo "(no docs/STATE.md)"
exit 0
