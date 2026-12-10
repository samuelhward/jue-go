---
title: Time each stage of a change from git history, so you can see where the waiting is
project: signal_16
date: 2026-12-10
tags: [process, throughput, measurement]
core: false
---

# Time each stage of a change from git history, so you can see where the waiting is

Tags: #game-framework

Refines `lessons/2026-12-09-signal16-human-review-is-the-bottleneck.md`: that lesson says review
is the bottleneck; this one is how to measure it, week by week.

## What happened
A short script split every merged change into three stages: issue opened to PR opened (design),
PR opened to merged on the integration branch (build), and merged to first release that contains
it (release wait). Building took a median of about 4 hours. Waiting for a release was about 63%
of the 37-hour total from issue to players. Before that, effort was going into making builds faster.

## Why it worked
Every timestamp is already in the forge and in git, so the measure costs nothing to collect and
cannot drift from what happened. Splitting by stage shows which wait to attack; a single
"cycle time" number hides it.

## Try it
1. Name branches after their issue, so a PR links back to when the work was asked for.
2. For each release merge on the main branch, run `git rev-list <previous release>..<this release>`
   once. That maps every commit to the first release that shipped it (one call per release, not
   one ancestry check per commit and release pair, which took over ten minutes).
3. Report weekly medians per stage, split by changes that touch the product and ones that do not.

## Watch out
The newest week reads low, because changes not yet released are left out. Medians of stages do
not add up to the median total. Branches with no issue have no design stage.
