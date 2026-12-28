# jue-go

Tags: #game-framework #jue-go

The kit for starting new games and software projects run with Claude Code, and the place every
project feeds its lessons back. Distilled from four months of signal_16.

## Start a project

Follow **`LAUNCH.md`**: a concept round in its own Claude project (`addons/concept/`), then the
launch, which in short is:

```
git clone https://github.com/samuelhward/jue-go && cd jue-go
bash tools/new-project.sh ../my-game --game --go-to-market --creative-language   # add-ons are optional
```

Then in the new folder: copy in the concept brief, fill the `{{...}}` placeholders it lists,
`npm install`, check that `bash tools/gate.sh` prints `GATE PASS`, and push it to the project's
own repo. Set up the board (project-todo skill) and a "Decision log" issue, and put both in
`docs/STATE.md`.

## What's here

| Path | What it is | Who changes it |
|---|---|---|
| `template/` | What every new project starts with: CLAUDE.md (100 lines, enforced rules only), STATE.md, process docs, gate, hooks, issue and PR templates | Owner's review |
| `addons/game/` | Deterministic simulation core with its purity and determinism tests | Owner's review |
| `addons/concept/` | The concept phase: steps, exit check, the brief template the launch reads | Owner's review |
| `addons/creative-language/` | One style for visuals, words, sound or menu flow: the method, a guide template and a check that stops drift | Owner's review |
| `addons/go-to-market/` | Channel ladder, pricing defaults, launch checklist, notebook and store-listing templates | Channels and notes: any project |
| `lessons/` | One file per lesson, from any project. Start with the `core: true` ones | Any project |
| `projects/` | One file per project using the kit | Each project, its own file |
| `changes/` | One file per change to the kit | Any project |
| `tools/` | Hub gate, entry checks, catalog, new-project script | Owner's review |

## Built for parallel updates

Several projects write here at once. Contributions are **new files** in a directory, named with
date and project so they can't collide. Nothing is a shared list or a hand-edited index. The few
shared files (`template/`, add-on code, `tools/`) change only by owner-reviewed PRs. The hub gate
enforces the entry format. See `CLAUDE.md`.

## Keeping projects up to date

Each project records its kit version in `.kit-version`. `bash tools/kit-update.sh` in the
project shows what changed in `template/` since, and applies nothing on its own.

## The core lessons, in one breath

Rules survive only if something enforces them. State lives in records, never in chat. A decision
with a recommendation isn't a question. Preview every branch. One gate, one line. The owner's
review is the bottleneck. Process grows itself unless it has a budget.
