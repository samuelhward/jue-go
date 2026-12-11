---
title: Show the owner a playable lab with toggles, not still mock-ups, when the choice is about motion or feel
project: signal_16
date: 2026-12-11
tags: [process, decisions, playtest, game-design]
core: false
---

# Show the owner a playable lab with toggles, not still mock-ups, when the choice is about motion or feel

Tags: #game-framework

Builds on `2026-12-09-signal16-recommendation-is-not-a-question.md`: a lab is a fast way to put
a recommendation in front of the owner when words and pictures can't carry it.

## What happened

The owner wanted crew animation that felt less like "buzzing flies". Instead of still frames, the
session built one interactive page (a "lab"): today's look beside three options, a row of toggles
for what the scene is doing (cruising, battle, boarding, fire), buttons that fire the events in
question (a shot that throws men overboard), slow motion, and a frame-rate readout. It ran on the
tablet the game targets. The owner picked an option, and asked for a performance fallback, five
minutes after the link went up. An earlier lab for ship damage settled in two rounds the same day.

## Why it worked

- Motion, timing and feel don't survive a screenshot. The owner judged the real thing.
- Toggles turn "which option?" into a side-by-side test the owner runs himself, in any order.
- "Today" sits in the same switch, so every option is judged against the current game, not in
  the abstract.
- Event buttons show the rare moments (a hit, a death) on demand instead of waiting for them.
- A performance readout on the target device answers "will it run?" before anything is built,
  and invites the owner to ask for a fallback plan up front.
- Built as a throwaway page outside the codebase, it costs hours, not a branch and a review.

## Try it

1. Build one self-contained page from an earlier mock's renderer if there is one, so the lab
   looks like the game. Put today's look first in the option switch and mark the recommended one.
2. Add three control rows: options, scene states, and events. Add slow motion and a cost readout.
3. Ask for one pick on a decision card with a recommendation. Once picked, save a copy of the lab
   beside the build card as the target, and point the spec at the lab's source for timings.

## Watch out

- A lab is a mock, not a spec: the renderer and numbers in it may not match the game. Measure
  cost in the lab's own parts (here, crew drawing) separately from what the lab fakes.
- Don't build a lab for a choice that words settle. It's for motion, feel and layout.
- Keep the controls to what's being decided, or the owner tests everything and picks nothing.
