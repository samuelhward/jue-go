# jue-go: the project kit hub

Tags: #game-framework #jue-go

**Read this at the start of every session in this repo.** jue-go holds the kit for starting
new games and software projects, and the lessons every project feeds back. Several projects'
sessions write here at the same time, so the rules below exist to keep their changes from
conflicting.

## 1. Add files, don't edit shared ones

| You want to | Do this | Who may merge |
|---|---|---|
| Record a lesson | New file in `lessons/` (`lessons/README.md`) | Any session, once the hub gate passes |
| Add a go-to-market channel or note | New file in `addons/go-to-market/channels/` or `notes/` | Any session, once green |
| Say what changed | New file in `changes/` | Any session, once green |
| Register or update your project | Your own file in `projects/` only | Any session, once green |
| Change `template/`, an add-on's code, `tools/` or this file | A PR the owner reviews | **The owner only** |

- Never hand-edit an index or a list of other people's entries. Catalogs are generated
  (`node tools/catalog.mjs`) and never committed.
- File names carry the date and project (`YYYY-MM-DD-<project>-<slug>.md`), so two projects never
  pick the same name.
- Never edit or delete another project's entry. Disagree in a new lesson that names the old file.

Enforced by: `tools/check-entries.mjs` in the hub gate (names, front matter, 3 KB cap).

## 2. Green

`bash tools/hub-gate.sh` prints `HUB PASS`. It checks every entry, then builds a fresh project
from `template/` (plain, then with both add-ons) and runs that project's own gate. Never merge red.

## 3. Branches and merging

- Branch from `main` as `<project>/<slug>` (for example `signal_16/lesson-gate-flakes`). One
  topic per branch, small and short-lived.
- Merge as a merge commit, never a squash, never a force-push.
- An entries-only branch whose gate passes may be merged by the session that opened it. Anything
  touching the owner-only paths in section 1 waits for the owner's review.
- If `main` moved, merge `main` into your branch and re-run the gate. New files never conflict;
  if you hit a conflict, you edited a shared file, so undo that edit.

## 4. Promoting a lesson into the template

A lesson becomes a rule in `template/` only by a PR the owner reviews. Before adding a rule,
name what will enforce it, and cut something if a budget is near (`template/tools/budgets.conf`).

## 5. Red tier

Legal, money, public or hard to undo, security and user data always need the owner's explicit
yes. Never put secrets, personal data or anything from a private project that shouldn't be shared
into this repo.

Say "issue #3" or "PR #17", never a bare `#3`.
