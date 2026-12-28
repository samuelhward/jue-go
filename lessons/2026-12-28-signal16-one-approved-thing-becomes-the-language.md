---
title: Grow a creative style from one thing the owner already loves, then build it in as rules with dials
project: signal_16
date: 2026-12-28
tags: [design, process, decisions, enforcement]
core: false
---

# Grow a creative style from one thing the owner already loves, then build it in as rules with dials

Tags: #game-framework #creative-language

Builds on `2026-12-11-signal16-playable-labs.md` (how to show it) and
`2026-12-09-signal16-rules-need-enforcers.md` (how to keep it). The full method, with a guide
template and a checker, is the creative language add-on: `addons/creative-language/`.

## What happened

Effects were designed one at a time, so new ones looked dated beside the best one. The owner
asked for a style that any new effect could follow. The session took the one effect he had
already approved, worked out why it worked, and wrote nine rules. The main one: weight sets the
size, so a new event picks a size and what it is made of, never a new kind of drawing. A lab
showed the rules on the worst offender, beside today's look. He approved it that morning, and
seven old effects were rebuilt to match, in one pull request, by the next day. When three more
effects and a whole family of splashes followed, he approved them about two minutes after the
decision card went up.

## Why it worked

- **An approved example settles taste.** Nobody had to describe a style from nothing.
- **Dials make new things cheap.** "How heavy, how fast, made of what" answers most questions
  before anyone draws.
- **A worst-first list of mismatches** turned a style into work that could be finished.

## What it didn't fix

A guide alone doesn't stop drift. The same project had 926 colour values typed into its code,
619 of them different, and one ink colour typed in 11 files. The planned cure is named values in
one place, a gallery, and a test that refuses strays. It was designed but not yet built when
this was written.

## Try it

1. Pick the one thing the owner loves most. Write down why it works, as rules with two or three
   dials.
2. Prove the rules on the worst offender, and on the smallest and largest case, beside today's
   version.
3. Once approved, put the guide in the repo with the approved examples and a worst-first list of
   what doesn't match.

## Watch out

- With no approved example yet, run taste rounds first: whole directions, then narrow down.
- Some things must stay plain. Here, danger markings kept flat colours and true sizes.
- Sound and menu flow should work the same way, but this was proven on visual effects.
