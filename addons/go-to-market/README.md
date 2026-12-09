# Go-to-market add-on: channels, pricing, store, launch

Tags: #game-framework #jue-go #go-to-market

For when the project should reach people. `tools/new-project.sh --go-to-market` copies the templates into `docs/go-to-market/`. Put `notebook.md` in a GitHub issue titled
"Business and legal notebook" and work from it. Nearly everything here is red tier (money,
legal, public), so a session prepares it and the owner decides.

Source: signal_16's release track (its issue #653) and business notebook (its issue #750).
**Social media and marketing work from other projects is not in here yet** (see "Gaps").

## The channel ladder

One file per channel in `channels/`, ordered by its `step:`. Each step costs little more than
the last and reuses it. Climb only when the step below works.
Social, marketing and community notes go in `notes/`.

## Default positions (signal_16's, change freely)

- **Free web demo plus a paid full version.** The demo feeds the store. Keep the demo small
  ("the tutorial and one fun scenario").
- **Pay once.** No ads, no subscriptions, no in-app purchases unless the design needs them.
- **Price above the shovelware line** ($3.99, not $0.99, for a small paid game).
- **Cookieless analytics and a no-PII crash endpoint**, so no consent banner and no account system.
- **No spending until the owner says so.** Domains, developer accounts and paid tools all wait.

## Launch readiness checklist

- [ ] A name, checked against the stores and the trademark register (red)
- [ ] `main` is production, `dev` is staging
- [ ] Version tag on `main`, version on the title screen, `CHANGELOG.md`
- [ ] A stale installed copy is told an update is ready
- [ ] Privacy, terms and credits pages, reachable in the app (red)
- [ ] Analytics and crash reports arriving
- [ ] Landing page with screenshots and a 30-second clip
- [ ] Store listing drafted (`store-listing.md`), with every red field marked
- [ ] Store screenshots at the sizes each store needs (automate them with a browser script)

## Gaps for the owner to fill (add each as a file in `notes/`)

- Social media approach: which platforms, cadence, voice, what gets posted.
- Marketing: audience, positioning, the one-line pitch, the "built by a team of AI agents" story.
- Distribution beyond stores: communities, press, creators, Next Fest-style events.
