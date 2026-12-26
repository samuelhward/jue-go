# Launching a new project, step by step

Tags: #game-framework #jue-go #launch

A new game or app goes through three kinds of Claude project. Each one talks to the others
only through shared records (the brief, GitHub issues, the board, jue-go lessons), never by
sessions messaging each other.

| Phase | Claude project | Repos attached | Ends with |
|---|---|---|---|
| 0. Concept | "Concept: <title>" | jue-go | A brief that passes its exit check, or a kill |
| 1. Launch and build | "<Title>" | the new repo + jue-go | A first playable on the dev preview, then ongoing |
| 2. Go-to-market | "<Title>: go-to-market" | the new repo (read) + jue-go | Store page, pitch, launch |
| Always | This hub | jue-go | Lessons in, kit updates out |

## 0. Concept (own project, about a week)

1. Create a Claude project named "Concept: <working title>" and attach `samuelhward/jue-go`.
2. Say: **"Start a game concept: <one paragraph idea>"** (jue-go-start-concept skill). Without the
   skill, say: "Start a concept round for <idea>. Follow jue-go's `addons/concept/`. Don't build
   a second version until I've played the first."
3. Play the sketches it publishes and give a verdict on each card.
4. When the brief passes the exit check in `addons/concept/README.md`, say "ready to launch".
   If it fails or the timebox runs out, kill it or reseed. Either way, say "harvest a lesson".

## 1. Launch the build project

1. Ask any session to create a private repo for the game (or make it on GitHub yourself).
2. Create a Claude project named after the game. Attach the new repo and `samuelhward/jue-go`.
3. Paste or attach the concept brief, and say **"launch project"** (launch-project skill). It:
   - runs `bash tools/new-project.sh <dir> [--game] [--go-to-market]` with the brief's kit choices;
   - copies the brief to `docs/concept-brief.md` and fills `CLAUDE.md` section 1 from it;
   - sets up `dev`, previews, the "Decision log" issue and the board;
   - turns "First playable" and "Risks" into the first issues;
   - gets `GATE PASS` and registers `projects/<name>.md` in jue-go.
4. Turn on per-branch previews on the host yourself if the session can't (it will say).

## 2. Build

- Start at **scale level 0**: one session per task. Move up only when
  `template/docs/process/scaling.md` says so. signal_16's audits found its level 3 too heavy.
- Questions for you arrive as board cards; decisions with a recommendation are taken and logged.
- Test every design choice against the brief's fun pillars. If playing shows the loop isn't
  fun, stop building and run another concept round in the concept project.

## 3. Go-to-market (own project, once the first playable is fun)

1. Create "<Title>: go-to-market". Attach the game repo and jue-go.
2. Say: **"Work the go-to-market notebook from jue-go's `addons/go-to-market/`."** It starts
   from the brief's audience and comparables and the "Business and legal notebook" issue.
3. Nearly everything here is red tier: names, prices, store pages and posts all need your yes.
4. New channel or marketing notes go back to jue-go as files in `addons/go-to-market/notes/`.

## Always: feed the kit

- In any project, say **"harvest a lesson"** when something worked or hurt. It becomes a new
  file in jue-go's `lessons/`.
- In a project, `bash tools/kit-update.sh` shows what changed in the template since launch.
- A lesson becomes a template rule only through a PR you review (jue-go `CLAUDE.md` section 4).
