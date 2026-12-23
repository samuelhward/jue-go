---
title: A deterministic game can film its own social clips, so marketing footage costs no filming or editing
project: signal_16
date: 2026-12-23
tags: [marketing, social, tooling, determinism]
core: false
---

# A deterministic game can film its own social clips, so marketing footage costs no filming or editing

Tags: #game-framework

## What happened

The game's simulation is deterministic: the same seed always plays the same battle. A small
tool used that to make marketing clips with nobody holding a camera. It plays battles headless
with the AI on both sides, logs the dramatic events, ranks them, and films the best ones as
portrait videos for short-video platforms. Nine battles over ten seeds gave 914 ranked moments
in about two minutes, and ten finished 20-second clips took about two minutes each. No game
code changed. Whether the clips perform is not measured yet: this note is about the cost of
making them.

## Why it worked

- **Find first, film second.** The headless run is cheap, so you can play hundreds of games
  and keep only the best few seconds. Because the run is deterministic, the frame-by-frame
  filming rebuilds the same moment exactly from its seed and tick range.
- **Read events the game already knows.** Explosions, captures and fires were already
  counted for the end-of-battle screen. The finder compares the world state between ticks,
  so the game needed no new hooks.
- **Film on a stepped clock.** The page's clock moves one video frame per screenshot, so
  smoke and flashes stay in step however slowly a headless browser draws.
- **Captions are layered over the footage, not burned in.** One moment can carry several
  hook lines, which makes an A/B test of the pitch nearly free.

## Try it

1. Check that a battle or level replays exactly from a seed and a list of inputs. If it
   does not, this lesson is out of reach until it does.
2. Write a headless finder that plays many seeds and scores events by how they look on
   screen, then gives the start and end tick of each moment.
3. Build a viewer page that rebuilds the moment, steps its own clock one frame at a time,
   and pipes screenshots into ffmpeg at a phone's portrait size.

## Watch out

- The AI only shows off what it actually does. A move the AI rarely makes (here, a ship
  stalling into the wind) gives no footage, so pick the hook from what turns up.
- Write the frames to local disk. Encoding straight onto a network mount took over 30
  minutes for one clip, against 3 on local disk.
- A game whose sound is generated live gives silent frames. Plan a separate audio pass.
- Without determinism, record real play sessions instead and keep the same finder idea.
