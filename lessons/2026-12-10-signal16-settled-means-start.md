---
title: When every decision is made and the feedback is cleared, start building that day
project: signal_16
date: 2026-12-10
tags: [process, throughput, decisions]
core: false
---

# When every decision is made and the feedback is cleared, start building that day

Tags: #game-framework

Builds on `2026-12-09-signal16-recommendation-is-not-a-question.md` (how to settle a decision
fast) and `2026-12-09-signal16-human-review-is-the-bottleneck.md` (keep review the limit).
This one is about the gap after settling: the time between "decided" and "building".

## What happened

The owner accepted a build card, and three days later nothing had started. Another time he
answered a card on the board and the session that asked kept waiting until he chased it. In
both cases nothing was missing: every question was answered and no feedback was open. The work
sat in a "ready" state that nobody owned, so it looked done to the owner and not-yet-started
to the agents.

## Why it helps

A settled feature is at its cheapest to build: the context is fresh, the decisions are written
down, and nothing blocks it. Every day it waits, the context goes stale, new work lands on the
same files, and the owner has to re-read what he already decided. Treating "settled" as a
trigger, not a state, removes a queue that adds only delay. It also keeps exploration honest:
a thread that knows settling means building finishes the settling properly instead of leaving
it half-open.

## Try it

1. Define "settled" in one checkable line: every open question answered, no unresolved
   feedback, acceptance criteria written.
2. When the last item clears, hand it to the builder in the same turn (write the card, open
   the issue, start the session). No separate "approve to start" step.
3. Whoever asked a question re-checks for the answer on every wake, so an answer given in a
   shared place (board, tracker) never waits for a nudge.

## Watch out

- It does not override the review limit: if unreviewed work is already piling up, a settled
  feature queues behind shipping, and the queue says why.
- Taste or style still in flux is not settled; building it early wastes long runs.
- Anything red tier (legal, money, public, security) still needs the owner's explicit yes.
