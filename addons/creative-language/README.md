# Creative language add-on: one style, built into the project

Tags: #game-framework #jue-go #creative-language

For anything that needs taste and will be made more than once: visual effects, a soundtrack,
menu flow, the words on screen. It turns one thing the owner loves into rules, then builds the
rules into the project so the next new thing matches without another taste round.

Source: signal_16's effects style (`lessons/2026-12-28-signal16-one-approved-thing-becomes-the-language.md`).

## The parts

| Part | What it is | What a change to it reaches |
|---|---|---|
| **Guide** | One page: up to ten rules, the dials, what stays plain, what doesn't match yet | Every future decision |
| **Basics** | Named values, each set once | Everything that uses the value |
| **Families** | One maker for each kind of thing | Every member of the family |
| **Recipes** | One row of settings for each actual thing | That one thing |
| **Gallery** | Every recipe side by side, made by the product's own code | Nothing. It's where you judge |

**Dials** are the two or three settings a recipe chooses, such as how heavy, how fast and what
it's made of. They are the heart of the method: a new thing picks its settings and doesn't
invent a style.

## The method

1. **Settle structure before surface.** Decide what there is and what order it comes in before
   deciding how it looks or sounds. signal_16's menu styling had to stop and wait while the
   owner rethought which menus should exist.
2. **Find the anchor.** Pick one thing the owner already loves. If there isn't one, run taste
   rounds: show three or four whole directions, ask which is closest and which is furthest, then
   vary one quality at a time. Show examples; don't ask the owner to name references.
3. **Write the guide.** Say why the anchor works, as rules. Choose the dials. Name what must stay
   plain because it carries information. Use `docs/style/TEMPLATE.md`.
4. **List what doesn't match**, worst first.
5. **Prove it in a lab.** Show the rules on the worst offender, the smallest case and the largest,
   beside today's version (`lessons/2026-12-11-signal16-playable-labs.md`). The owner makes one
   pick on a decision card that has a recommendation. Record their words.
6. **Build it in** (next section).
7. **Grow it by rows.** A new thing is a new recipe. If no recipe fits, the owner approves a new
   family or a named exception, and the guide says so.

## Build it in

Do these in order. Each one is useful if you stop there.

1. **Put the guide in the repo**, with the approved examples beside it. Sessions that build can't
   see a chat, a memory or a private link.
2. **Point at it from `CLAUDE.md`**, in one line: "Before adding or changing {{area}}, read
   `docs/style/{{area}}.md`. Enforced by `tools/strays.test.mjs`."
3. **Name the basics in one place** and make existing code read the names. Nothing may look or
   sound different after this step, so any difference is a mistake. Restyle separately.
4. **Turn on the stray check** (below), so the scatter can only shrink.
5. **Make the gallery**, opened from the real product and usable on the target device.
6. **Move old things across**, worst first, one family at a time. Strike each row off the guide's
   list as it lands.

The master copy is the product's code. A copy in a design tool helps with mock-ups, but changing
it doesn't change the product, so copy one way only: code to tool.

## The same method in four areas

| | Visual effects | Words on screen | Soundtrack | Menu flow |
|---|---|---|---|---|
| **Anchor** | The best effect | The best-written screen | One track or cue the owner loves | The journey that feels right |
| **Basics** | Colours, gravity, timings | Sentence length, agreed terms | Key, tempo, instruments, loudness | The moves: pick, back, confirm |
| **Families** | Splash, fire, smoke | Instruction, tip, label, result | Theme, loop, alert, ambience | List, set-up, confirm, result |
| **Dials** | Weight, speed, material | Urgency, detail | Intensity, closeness, whose side | Stakes, how often it's used |
| **Stays plain** | Warnings, true sizes | Numbers, errors | Alerts, always audible | The way back, always in one place |
| **Lab** | Toggles beside today's look | Real screens, old and new | Soundboard, then in play | Click-through of real screens |
| **Gallery** | Every effect on one page | Every string on one sheet | Every cue, alone and together | A map of every screen |
| **Check** | Colours outside the basics | Word limits per screen | Sounds started outside the cue table | Every screen has a way back |
| **Tried?** | Guide, families and lab: yes. Basics, gallery and check: designed only | Guide and word limits: yes | No | Audit of today: yes. The rest: no |

Evidence worth copying:

- **Flow:** walking every screen and writing down each label found six different names for "back".
- **Words:** a word limit per screen, held by a test, let text shrink but never grow.
- **Sound:** settle loudness by ear, in play. Levels worked out from code were only a first guess.

## Install

From the jue-go checkout: `bash tools/new-project.sh <dir> --creative-language` for a new
project, or `bash addons/creative-language/install.sh <existing-project>`. It adds the guide
template and the stray check, and never overwrites a file.

## The stray check

It counts values typed outside their home, file by file. Today's count is each file's limit: it
can go down but not up. It runs with the project's vitest tests, so it is in the gate. It does
nothing until you add a check to `tools/strays.json`:

```json
{ "checks": [{
  "name": "colours",
  "pattern": "#[0-9a-fA-F]{6}\\b|0x[0-9a-fA-F]{6}\\b",
  "look": ["src", "index.html"],
  "types": [".ts", ".css", ".html"],
  "home": ["src/style/"],
  "fix": "Name the colour in src/style/ and use the name."
}] }
```

Then run `node tools/strays.mjs --record`. Run it again after a clean-up to lower the limits; it
never raises one. For sound, the pattern might be `new Audio\(|createOscillator\(` with the cue
player as its home. It counts text matches, comments included, and can't judge taste. That's
what the gallery is for.

## Exit check

- [ ] The owner approved the guide from a lab, and their words are recorded.
- [ ] Someone who wasn't there can add a new thing from the guide alone, and it matches.
- [ ] Changing one basic value changes everything that uses it.
- [ ] A value typed outside its home fails the gate.
- [ ] The list of what doesn't match is empty, or each row has a task.

## Watch out

- **Sameness.** A special moment can have its own maker. It still uses the shared basics.
- **Too early.** Don't build families for something made once. Two or three real examples show
  what the dials should be.
- **Cost.** One shared maker gets used many times at once. Measure it on the target device.
- **Red tier.** Fonts, samples and music need a licence the owner has approved.
