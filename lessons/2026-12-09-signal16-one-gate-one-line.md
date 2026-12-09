---
title: One gate, one result line, atomic commits
project: signal_16
date: 2026-12-09
tags: [testing, gate]
core: true
---

# One gate, one result line, atomic commits

One script ran typecheck, tests, build and a determinism check (two separate processes, same
seed, same hash) on a trial merge, and printed one line. Each commit built on its own. Result:
6 reverts in about 6,300 commits. **So:** `tools/gate.sh` is the only definition of "green".
