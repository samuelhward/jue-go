---
title: The board page and triage system are now in the template
project: signal_16
date: 2026-12-13
---

#game-framework. New projects start with signal_16's board (v4.6): `board/board.html` (tabs
You, Queue, Moving, Shipped, + Add; the bundle queue), `tools/boardQueue.mjs` with tests, and
`docs/process/triage.md`. The area list, Add a task themes and per-lead cost are read from
`meta/project` (`areas`, `themes`, `leadCost`, `queueN`), with generic defaults, so no game
content is baked in. Why: every project was rebuilding the same triage; one packed queue that the
page and the board session both read stops them disagreeing.
