# {{PROJECT_NAME}}: working principles

Tags: #game-framework #jue-go

**Read this at the start of every session.** It holds only rules that something enforces: a
test, a hook, the gate, or a standing rule in {{OWNER}}'s own words. Advice lives in
`docs/process/`. Change this file only by a PR that {{OWNER}} reviews. It is capped at 150 lines
(`tools/check-budgets.sh`): to add a line, remove one.

## 1. What this project is

{{ONE_PARAGRAPH: what it is, who it's for, the hardware it must run well on.}}

**Standing constraint:** {{e.g. "must stay smooth on an iPad"}}.

## 2. Stack

| Concern | Choice |
|---|---|
| Language | TypeScript |
| Tests | vitest (`npm test`) |
| Build | {{Vite / other}} (`npm run build`) |
| Hosting | {{e.g. Cloudflare Workers, static assets}} |
| Node | pinned in `.nvmrc` |

A new dependency, or any change to this table, is {{OWNER}}'s call.

## 3. Environment

- Set up with `npm ci`. Use `npm install` only to add or upgrade a package, and commit the lockfile.
- Never install anything globally. A needed tool becomes a dev dependency.
- If the session's Node version differs from `.nvmrc`, stop and say so.

## 4. Architecture boundary

{{Delete this section if there is no core worth isolating. For a game, jue-go's
`tools/new-project.sh --game` replaces it with the simulation boundary and its tests.}}

## 5. How work flows

1. **Search issues first, then open one** with Goal, Scope, Out of scope, Done criteria
   (`.github/ISSUE_TEMPLATE/task.md`). A typo needs no issue.
2. **Design in the issue** for anything touching the section 4 boundary: options plus a recommendation.
3. **Branch from `dev`** as `claude/issue-<n>-<slug>`. Open a draft PR into `dev` early.
4. **Atomic commits:** one logical change each, and each one passes the gate on its own.
5. **Green means `bash tools/gate.sh dev` prints `GATE PASS`.** Nothing else counts. Never merge red.
6. **Merge into `dev` as a merge commit**, never a squash. The session that opened the PR may merge it once green.
7. **`main` moves only when {{OWNER}} has played the `dev` preview** and said so. Every merge into `main` is theirs.

## 6. State and records

Sessions forget. State lives in these, never in chat:

| Record | Holds |
|---|---|
| `.kit-version` | The jue-go kit version this started from. `bash tools/kit-update.sh` shows what changed since. |
| `docs/STATE.md` | Where things are now. Printed at session start (`.claude/settings.json`). Max 2 KB. |
| Decision log (issue #{{N}}) | One dated comment per decision: who, what, which issue or PR. |
| Board ({{BOARD_URL}}) | Every task and every question for {{OWNER}}. Page: `board/board.html`; rules: `docs/process/triage.md`. |
| Each issue's first comment | "**Current state**": done, left, exact next action. |

- If a decision is not in the decision log, it was not made.
- **Every question for {{OWNER}} is a board card**, written in the same turn it is asked.
- **Session end:** commit, push, update the issue's Current state and `docs/STATE.md`. Do it
  before context runs low, not after.

## 7. Decisions

{{OWNER}}'s standing rule: **a decision with a recommendation is not a question.** Take the
recommended option, log it, and list it under "Decisions for the reviewer" on the PR.

**Red tier, which always goes to {{OWNER}} with an explicit yes:**
- Legal: licences, terms, privacy, trademarks, store agreements.
- Money: any spend, price or revenue model.
- Public or hard to undo: store submissions, domains, making anything public, announcements.
- Security and users' data.

Also stop and ask for: questions with no recommendation, and anything needing human hands
(playtests, device checks, multiplayer tests). Card shape: `docs/process/decisions.md`.

## 8. Testing

- Every behaviour change carries a test. Never weaken, skip or quarantine a test to get green.
- {{Game: the determinism test is a standing requirement. If it fails, fix it before anything else.}}

## 9. Git

- Never commit directly to `main` or `dev`. Never force-push.
- Say "issue #3" or "PR #17", never a bare `#3` (except `Closes #3`).
- PR descriptions lead with the result, then "Decisions for the reviewer", then detail.

## 10. Deployment

- `main` is production: {{PROD_URL}}.
- `dev` is the playtest build: {{DEV_URL}}.
- Every other branch gets a preview: {{PREVIEW_URL_PATTERN}}.

## 11. Writing

Write like a release note: the takeaway first, decisions as a list, detail after. Plain names
and comments that explain why. Detail: `docs/process/workflow.md`.
