# Workflow

Tags: #game-framework #jue-go

The detail behind CLAUDE.md sections 5, 9 and 11.

## Design before building
For anything that touches the architecture boundary, write the options in the issue with a
recommendation and the reason, then build the recommended one. "Design" means a short comment,
not a document. If a change seems to need breaking the boundary, stop: that's a design
discussion, not a mid-task judgement.

## Two sizes of work
- **Surgical edit:** one issue, one small PR.
- **Wave:** one large branch for a theme (say, "onboarding"), played once by the owner. It
  starts the PR description with "Decisions for the reviewer" and runs the gate before the
  owner sees it. A wave never settles a boundary question by building it.

## Atomic commits
One commit, one logical change, and each one builds and passes on its own so `git bisect` works.
Never mix a refactor with a behaviour change, or reformatting with logic. Use the imperative
mood, say why when it isn't obvious, and end with how it was verified.

## Pull requests
1. Result in one sentence.
2. **Decisions for the reviewer:** each choice taken under standing acceptance, one line each.
3. How to try it (a playtest card, when it changes something a user sees): what to try, what to expect.
4. Detail, most important first.
5. A file in `changes/` describing the change (never a shared CHANGELOG).
6. `Closes #n`. Note that this only fires on merge into the default branch, so close by hand after promotion.

## Testing on `dev`
`dev` is where the owner plays. A bad merge into `dev` costs one revert and reaches no user.
Promotion `dev` → `main` happens only after the owner plays `dev` and says yes.

## Writing style
- Takeaway first, then decisions, then detail in descending importance.
- Say the thing, not the category of the thing ("fireships burn for 8 s", not "fireship changes").
- Number questions, split into "Waiting on you" and "In progress, not on you yet".
