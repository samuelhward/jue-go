# Decisions and cards

Tags: #game-framework #jue-go

## Standing acceptance
A decision with a recommendation is taken as recommended in the same turn, logged in the
decision log, and listed on the PR. It is never a card and never ends the session. The owner
overturns a line when they disagree.

## What goes to the owner
| Kind | Example | Card |
|---|---|---|
| Red tier | licence, price, store submission, user data | **red** |
| No recommendation | two good options and no way to tell | **question** |
| Human hands | playtest, iPad frame rate, two-player test | **check** |
| Release | `dev` is ready to promote | **release** |

That's all. Debriefs, observation reports and progress notes do not go to the owner: they go
in the PR or the decision log. (In signal_16 the owner accepted 217 of 217 debrief cards. That's
the sign a card type should not exist.)

## Card shape
Title of at most 10 plain words. Write for someone who hasn't read the code or the
issue: no ids or jargon without a plain explanation. Then:
1. **The ask**, in one sentence.
2. **Options** (two to four) and **the recommendation**, if there is one.
3. **Worst case, and whether it can be undone.**
4. **How to check** (for check and release cards): the URL, what to try, what to expect.
5. **Where the work is**: issue, branch, PR.

## Decision log entry
One comment per decision on the decision-log issue:
`YYYY-MM-DD · who decided · the decision in one sentence · issue or PR it affects`

## Ending on a question
A session that needs the owner writes the card, updates the issue's Current state and
`docs/STATE.md`, and ends. The next session starts from the card's answer.
