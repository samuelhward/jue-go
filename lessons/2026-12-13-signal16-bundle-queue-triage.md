---
title: Triage by mapping each card once and letting one deterministic function pack the queue
project: signal_16
date: 2026-12-13
tags: [process, triage, board]
core: false
---

# Triage by mapping each card once and letting one deterministic function pack the queue

Tags: #game-framework

## What happened
Agent sessions bundled cards by code area on every board check, each re-reading the backlog
and re-deciding. Bundles came out small (21 of 28 open bundles were a single card) and nobody
could see the order. The redesign split triage in two. A session maps each new card once to a
fixed list of areas (plus a flag for the risky core), and never again. The board page then
packs mapped cards by itself: grouped by area, sorted by priority, up to five a bundle (a large
card alone), flattened into one queue ranked by each bundle's top card, saved back to the
board. A "check the board" session reads that saved queue, starts the top N bundles (the owner
sets N, one per area), then maps any unmapped cards while those run.

## Why it worked
- Mapping is the only judgement call, and it is paid for once per card. Packing is arithmetic,
  so it is free, repeatable and the same everywhere.
- One saved queue is the single source of truth: the owner sees exactly what will start next,
  and sessions cannot disagree with the page.
- A fixed label list means the owner never has to know the codebase. They pick a plain theme
  when adding a card, and the theme maps to an area.

## Try it
1. Fix a short list of areas. Give cards an `area` field, set once by a session.
2. Write one pure packing function (group, sort, cap, flatten) that runs on the board page and
   saves its result. Sessions read the result and never re-derive it.
3. Dependencies: a chain in one area rides in one bundle, blocker first. A card waiting on
   another area stays out of the queue, and its blocker inherits its priority.

## Watch out
No age boost was a deliberate choice: low-priority work can wait forever while better work
exists. If starvation is a problem for you, add it to the packing function, not to sessions.
