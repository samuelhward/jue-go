---
title: Give sound its design system as a soundboard, mapped by event, where the owner swaps by ear
project: signal_16
date: 2026-12-28
tags: [design, process, decisions, playtest]
core: false
---

# Give sound its design system as a soundboard, mapped by event, where the owner swaps by ear

Tags: #game-framework #creative-language

Extends `2026-12-28-signal16-one-approved-thing-becomes-the-language.md` (jue-go PR #12) to audio:
that one grows the style, this one shows and changes it. Builds on
`2026-12-11-signal16-playable-labs.md`.

## What happened

Sound choices went to the owner as reels: one long clip, with timestamps in a message. Each reel
covered a few sounds, and nobody could see the whole set. He asked for a soundboard that works like
a visual design system. The page has a pad for each of the game's 31 sounds, the 37 events that
play them, and a swap button. A swap changes a sound everywhere, or for one event. The page saves
the picks, and a session builds them later. His verdict was "This is great", minutes after the
link. He had not yet made a swap when this was written.

## Why it worked

- **Events are the usage list.** A colour token says where it is used; a sound needs the same.
  Listing events showed one tap sound serving four different actions.
- **Silence shows up.** The map also lists events with no sound: seven gaps, including winning and
  losing, and three silent on purpose, with the reason beside each.
- **He hears the product, not the source file.** Clips were rendered through the game's own sound
  code, so its mixing and effects are in them.
- **Two sizes of swap** match how people think: "I hate this sound" and "not for this event".
- **Picks are data.** No timestamps to decode, and the next session reads them directly.

## Try it

1. List every event from the code that triggers sounds, then add the events that trigger nothing.
2. Render each sound through the real playback code. Put mock-ups beside the sound they would
   replace, never in a separate reel.
3. Offer two volumes: even, to judge character, and as in the product, to judge balance.
4. Save each pick with an optional note, and say plainly that the product hasn't changed yet.

## Watch out

- The page is a snapshot. Until a script rebuilds it from the code, it goes stale when sounds
  change. Date it and name the build.
- A sound judged alone can still fail in the mix. Play the picks in a real session before release.
- It shows a vocabulary; it doesn't write one. Rules such as "weight sets the depth" still need
  the method in the lesson above.
- Below about ten sounds, a short reel is cheaper.
