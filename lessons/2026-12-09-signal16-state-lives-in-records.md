---
title: State lives in records, never in chat
project: signal_16
date: 2026-12-09
tags: [process, records]
core: true
---

# State lives in records, never in chat

Sessions end without warning and forget everything at compaction. What survived was written
down: a decision log, a "Current state" comment on each issue, and one board. **So:** if a
decision is not in the decision log, it was not made. Every session ends by updating state.
