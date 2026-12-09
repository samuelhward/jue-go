# Lessons

Tags: #game-framework #jue-go

One file per lesson, from any project. **Add a file; don't edit someone else's.** That's what
lets several projects contribute at once without merge conflicts.

## Add a lesson

File name: `YYYY-MM-DD-<project>-<slug>.md` (the date and project make it unique). Keep it
under 3 KB. `node tools/check-entries.mjs` checks the shape.

```markdown
---
title: One sentence, the lesson itself
project: signal_16
date: 2026-12-09
tags: [process, testing]
core: false
---

# One sentence, the lesson itself

What happened, with a number if you have one. **So:** what to do differently.
```

`core: true` marks the few lessons every new project should read. Only the owner sets it.

## Read them

`node tools/catalog.mjs` prints every lesson grouped by tag, core ones first. To add a lesson
to a project's own rules, open a PR against `template/`, which the owner reviews.
