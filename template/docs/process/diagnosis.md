# Diagnose before designing

Tags: #game-framework #jue-go

Find the cause before designing the fix. Each line here cost signal_16 at least an hour to learn.

- **Tally causes, not symptoms.** Instrument the runs and count the cause of every bad event.
  The visible symptom is often not the main cause.
- **Trace one bad case end to end before classifying many.** One traced run beat an hour of heuristics.
- **Count only what the change can affect**, and count events, not the population.
- **For a screen bug, dump the state before reading render code.** It splits "logic is wrong"
  from "drawing is wrong" in one run.
- **Read the logic and the rendering for the same event** before designing from a "seems" report.
- **Measure before and after, and stop if the number doesn't move.** A fix with no movement
  means the diagnosis was wrong.
- **Remove one suspect in a scratch experiment** and see whether the bad event goes away.
- **Answer "it felt like X" with a probe of the user's own action**, not by reading the rule.
- **A mobile "crash" is memory first.** Measure GPU buffers and heap under the exact reported gesture.
- **Run a scratch feasibility check before fixing a constant** in a design.
