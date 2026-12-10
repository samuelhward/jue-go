---
title: A metrics dashboard can refresh itself weekly for pennies if scripts do the counting and a small model only fetches
project: signal_16
date: 2026-12-10
tags: [process, measurement, tokens]
core: false
---

# A metrics dashboard can refresh itself weekly for pennies if scripts do the counting and a small model only fetches

Tags: #game-framework

Refines `lessons/2026-12-10-signal16-dashboard-beside-the-board.md`, which said to refresh
agent-usage numbers at review points, not on a timer. A timer turned out to be cheap enough.

## What happened
The dashboard needed two kinds of data each week: speed (from git and the forge) and token use
per agent session (from the agent platform, one lookup per session). A weekly scheduled task now
does both. A script computes everything it can without a model. A small, cheap model does only the
per-session lookups (about 75 a week) and appends one line each to a running table. The main run
then rebuilds the data files and swaps them into the dashboard. Estimated cost is $1 to $2 a run at
list price, under half a percent of a normal week's agent spend.

## Why it worked
Cost in an agent session grows with the number of calls times the context each call re-reads. Put
the long, repetitive loop in a helper on the cheapest model, keep its output out of the main
session's context (it returns only a count), and let deterministic scripts do all the arithmetic.
The main run is then a handful of calls. Writing results to files beside the dashboard, never to the
agents' shared task store, keeps the refresh from making every other agent's reads more expensive.

## Try it
1. Write the refresh as one script that takes raw inputs and writes every data file the page reads.
2. Give the per-item fetching to a helper on the cheapest model, with a brief that says exactly which
   fields to keep and where to append them, and to reply with a count only.
3. Keep the scheduled prompt short and mechanical: step list, a call budget, and no optional skills,
   comments or status posts.

## Watch out
Dry-run every step by hand before the first scheduled run. Some schedulers cannot start a task
early, and this run found two faults only by doing it (an upload tool that refuses temp folders, and
a week boundary set to the wrong weekday). Usage for sessions still running is partial, so collect
the previous full week, not the current one.
