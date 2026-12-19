# Concept add-on: find the fun before you build

Tags: #game-framework #jue-go #concept

A new project starts here, in its **own Claude project** ("Concept: <working title>"), before
any build repo exists. It ends with a one-page concept brief that the launch reads. signal_16
had no such phase: it began mid-build, settled "fun beats realism" two months in, and was still
running "fun pass" waves in month four (`lessons/2026-12-19-signal16-find-the-fun-first.md`).

## The project

- **Repos:** jue-go only (read the lessons, harvest new ones). No build repo yet.
- **Prototypes:** single-file HTML pages published as private artifacts, so the owner plays them
  on a phone or tablet in a minute (`lessons/2026-12-11-signal16-playable-labs.md`).
  They are throwaway: nothing here is copied into the build.
- **Records:** the brief (`concept-brief.md`, copied in at the start) and one board card per
  question for the owner. No gate, no branches, no tests.
- **Timebox:** about a week, or five sessions. If nothing passes the exit check by then,
  kill it or pick a new seed. Killing is a good result.

## Steps

1. **Seed.** The owner's idea in a paragraph, plus the device and audience if known.
2. **Diverge.** Three to five takes on it, each a one-line pitch, the core loop in one
   sentence ("you do X to get Y so you can Z") and why it might be fun. Push back; don't
   just agree (sparring-brainstorm skill). Check two or three comparable games for each.
3. **Sketch.** Build the core loop of the best two as playable sketches: one screen, no
   menus, no art beyond shapes. Two minutes of play must show whether the loop is fun.
4. **Play.** The owner plays each one and says what was fun, what was dull and what they
   wanted to do but couldn't. Record each verdict on its board card.
5. **Converge.** Iterate the winner, or go back to step 2. One change per sketch round.
6. **Write the brief** and run the exit check below.

## Exit check (all yes, or don't launch)

- [ ] The owner played a sketch of the core loop and wants to play it again.
- [ ] The one-line pitch and the three fun pillars fit on a phone screen.
- [ ] The first playable is scoped: what's in, and what's out on purpose.
- [ ] Device, audience and the one hard constraint (e.g. smooth on an iPad) are named.
- [ ] The riskiest unknowns are listed, each with how the build will test it.

## Red tier still applies

Ideas are free; names, domains, posts and spend are not. Don't register a name, post a sketch
publicly or pay for anything without the owner's explicit yes. A trademark check waits for the
go-to-market project.

## What it feeds

| Brief section | Goes to |
|---|---|
| Pitch, device, constraint | The new project's `CLAUDE.md` section 1 |
| Fun pillars | `CLAUDE.md` section 1, as the test for every design choice |
| First playable | The first issues on the build board |
| Risks | Design issues, settled before building |
| Audience, comparables | The go-to-market notebook |
| What the concept project learned | A lesson in jue-go (harvest-lesson skill) |
