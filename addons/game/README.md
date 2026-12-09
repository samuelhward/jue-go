# Game add-on: a deterministic simulation core

Tags: #game-framework #jue-go

For games where the rules should run the same way everywhere: replays, headless AI
training, lockstep multiplayer, a later port to another language. signal_16 kept this boundary
for four months, with zero determinism escapes, because tests enforce it.

```
src/sim/       Pure rules. No DOM, no clock, no Math.random, no floats in state, no dependencies.
               Commands in, state out, one fixed tick at a time.
src/headless/  Runs the sim from the command line (tests, balance runs, AI training).
src/render/    Reads sim state, never writes it.   (yours to add)
src/app/       Browser shell: input, the loop, saving.   (yours to add)
```

## Install

From the jue-go checkout: `bash tools/new-project.sh <dir> --game` for a new project, or
`bash addons/game/install.sh <existing-project>`. It copies `files/`, replaces CLAUDE.md
section 4 with the simulation boundary, and adds `tsx` plus the `sim` and `determinism` scripts.

## What enforces it

| Rule | Enforced by |
|---|---|
| No `Math.random`, `Date.now`, `performance.now`, DOM or imports from outside `src/sim/` | `src/sim/purity.test.ts` |
| Nothing outside `src/sim/` imports anything but `src/sim/index.ts` | `src/sim/purity.test.ts` |
| Same seed and commands give the same hash | `src/sim/determinism.test.ts` |
| ...also across separate processes (catches state set once per process) | `npm run determinism` (in the gate) |

## Lessons that came with it

- Integers or fixed-point only in state. One float breaks replays and lockstep.
- Typed or parallel arrays over arrays of objects. Never rely on object key order.
- No classes or registries in the core: an exhaustive `switch` ports to a Rust `match`.
- One file per system under `src/sim/systems/`. `tick.ts` owns only the order they run in.
- **Fun beats realism.** The goofy rule still has to be deterministic, integer and tested.
- Balance by running thousands of headless battles, not by feel alone (`npm run sim -- --games 200`).
