---
title: Give the owner's board one way round it, and split their view by what each card needs from them
project: signal_16
date: 2026-12-13
tags: [process, board, triage]
core: false
---

# Give the owner's board one way round it, and split their view by what each card needs from them

Tags: #game-framework

## What happened
The project board grew a new overview (a count band and bottom tabs) on top of the old page,
which still had its lanes, a "next up" box, filter chips and eleven kinds of count pill. The
owner could not tell what they should do, what the agents were doing, or what they were
holding up, and agents' queued cards looked like the owner's because they carried "added by
you" and "You:" lines. The fix removed every older control in the same version: five tabs
(You, Queue, Moving, Shipped, + Add), with each tab's parts in one row of buttons just above
them. In the same redesign, triage moved into the board: each card is mapped once to a fixed
area list, the page packs cards into bundles by area and priority, and saves that one queue;
sessions only read it.

## Why it worked
- One navigation means one answer to "where is this card". Two stacked navigations double the
  places a card can appear and the labels to learn.
- The owner's tab is split by the action asked of them: **Do now** (only you can), **Blocking**
  (your answer unblocks agent work, with a count of what it unlocks), **Sent** (answered,
  waiting for an agent, with Undo). Agent work shows no owner prompts at all.
- One saved queue, computed by one deterministic function, means the page and every session
  agree on order without a second copy of the logic.

## Try it
1. List every control on the page. Each new view must retire the old one it overlaps, in the
   same version.
2. Give the owner's tab three parts: do now, blocking others, sent. Strip owner-facing text
   from rows in every other tab.
3. Put the packing order in one function on the page, save its result, and have sessions read
   the saved result rather than re-deriving it.

## Watch out
A tab bar suits a phone-first board with a handful of states. With one person and fewer than
about 20 open cards, a single list is simpler.
