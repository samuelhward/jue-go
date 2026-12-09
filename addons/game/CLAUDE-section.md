## 4. The simulation boundary

The most important technical rule. Enforced by `src/sim/purity.test.ts`, `src/sim/determinism.test.ts`
and `npm run determinism` in the gate.

- `src/sim/` is pure and deterministic: no DOM, renderer, clock, `Math.random` or dependencies.
  Integers or fixed-point only in state. Fixed timestep, seeded PRNG held in state.
- `src/render/` and `src/app/` read sim state and never write it. Everything outside `src/sim/`
  imports only `src/sim/index.ts`.
- No reliance on object key order, and no clever idioms without an obvious Rust equivalent.
- A change that seems to need breaking this boundary is a design discussion in the issue, not
  a mid-task call.
- **The determinism test is a standing requirement.** If it fails, stop and fix it first.
