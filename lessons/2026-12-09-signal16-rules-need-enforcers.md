---
title: A rule survives only if something enforces it
project: signal_16
date: 2026-12-09
tags: [process, enforcement]
core: true
---

# A rule survives only if something enforces it

The simulation boundary (no floats, no clock, no `Math.random` in the core) held for four
months because a test fails the build when it is broken. Rules that lived only in prose were
broken and re-learned again and again. **So:** every rule in `CLAUDE.md` names its enforcer
(a test, a hook, a script). A rule nothing enforces goes in `docs/process/` as advice, or nowhere.
