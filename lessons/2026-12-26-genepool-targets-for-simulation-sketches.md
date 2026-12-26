---
title: Give a simulation sketch pass/fail targets and check them across many worlds without the screen
project: genepool
date: 2026-12-26
tags: [concept, testing, game-design]
core: false
---

# Give a simulation sketch pass/fail targets and check them across many worlds without the screen

Tags: #game-framework

**What happened.** An evolution sandbox looked lively on screen, but the owner felt its species
were too alike. Headless runs of several seeded worlds showed why: variety was flat or falling,
and rivals died out. The next version was tuned against four yes/no targets over 8 worlds of 60
years. Its first run failed (founders starved). It shipped with no collapsed worlds.

**Why it worked.** When a game runs itself, one session on screen is one roll of the dice.
Several seeds show what usually happens, and fixed targets stop you from judging by the best run.

**Try it**
1. Keep the rules in one file with no screen code and a seeded random number generator.
2. Turn the owner's complaint into three or four yes/no targets before changing any rule.
3. Run about 8 seeds after each rule change and print one summary line.

**Watch out.** This is a small script, not a test suite: the concept phase still has no gate. Skip
it for sketches driven by the player's hands. It measures balance, not fun
(`2026-12-26-genepool-play-verdict-between-versions.md`).
