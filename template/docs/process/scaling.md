# Scaling the process up and down

Tags: #game-framework #jue-go

Start at level 0. Move up only when the trigger is true. Move down when a bloat sign shows.
Record the current level in `docs/STATE.md`.

| Level | Setup | Move up when |
|---|---|---|
| **0. Solo** | One session per task. Issue, branch, PR, gate. | Tasks queue up behind each other. |
| **1. Board** | Publish `board/board.html` and add the decision log. The owner answers cards on their phone. | More than ~3 sessions a day, or questions get lost. |
| **2. Parallel** | "Check the board" session: starts the `next` bundles of the queue, one session per area (`docs/process/triage.md`). | Areas collide less than they wait. |
| **3. Lead and chunks** | Lead session on a top model designs and reviews; cheaper subagents write the code. | Lead cost is clearly the limit, and step 2 is smooth. |

signal_16 ran at level 3. Its audits found the lead mostly waiting (392 of 531 minutes) with
context growing from 97k to 364k tokens. Level 3 pays only for big, well-specified work.

## Signs of process bloat (move down a level, or delete something)
Check these monthly, or when it feels slow:
- **Process share:** more than 25% of merged lines are in `docs/`, `tools/`, `.claude/`.
- **Rubber stamp:** the owner accepts more than 95% of a card type. Delete that card type.
- **Unplayed pile:** more than ~15 merges on `dev` waiting for the owner. Stop starting work and ship.
- **Self-feeding backlog:** most new cards are follow-ups an agent wrote about its own work.
- **Boot cost:** a session reads more than ~20k tokens before doing work.
- **Budget pressure:** the docs hit their budget and someone splits files instead of cutting.

The rule: answer bloat by deleting, never by adding a rule about bloat.

## Feedback loops (task observer and the like)
Keep the habit of noting friction, but give it a cap: at most three notes per session, checked
against existing rules first, and reviewed in one batch a week. If the notes are mostly about
the process rather than the product, pause the loop.
