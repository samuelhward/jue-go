---
title: Keep a progress dashboard beside the agents' board, fed from git, and check it against one known figure
project: signal_16
date: 2026-12-10
tags: [process, measurement, tokens]
core: false
---

# Keep a progress dashboard beside the agents' board, fed from git, and check it against one known figure

Tags: #game-framework

## What happened
The owner wanted to see whether development was getting faster and cheaper. Reading the shared
task board was already a known token cost, because every agent that opens it reads it whole. So
the dashboard got its own page, fed from small files made from git and the forge, and read
nothing from the board. One figure it produced (43 of 82 merges in a week with no product code)
matched an earlier audit's hand count exactly, which made the rest easy to trust.

## Why it worked
A page a person looks at costs no agent tokens. A page or card agents must read on every start
does. Keeping metrics out of the shared store keeps the board small. Reproducing one number that
someone already counted another way catches a wrong definition before anyone acts on it.

## Try it
1. Pick a baseline the project already wrote down, with its date.
2. Make the dashboard read only generated files (CSV or JSON), never the agents' working store.
3. Before sharing, reproduce one baseline figure exactly. If it does not match, fix the definition first.

## Watch out
Cost per session needs the agent platform's own usage numbers. Those still take an agent to
read, so refresh them at review points, not on a timer.
