# Triage: the bundle queue

Tags: #game-framework #jue-go

How open cards become bundles, and bundles become sessions. From signal_16 (board v4.6). The page packs the same way every time.

## The loop
1. **Add.** The owner adds a card on the board with a theme and a priority (High, Medium, Low).
2. **Map, once per card.** A card is mapped when `area` is on the area list and `sim` is a boolean
   (`sim: true` = it changes the simulation core; sim and non-sim cards never share a bundle; a
   project with no such split writes `false`). `size` is `s`, `m` or `l`; an `l` card goes alone, without closing the bundle being filled.
3. **Pack.** The page packs mapped cards into bundles of up to 5, one area each, and saves the
   flattened queue to `meta/queue`. It is the only copy of the order.
4. **Start.** The board session reads `meta/queue`, starts the bundles marked `next` (at most
   `queueN`, one per area, none where an area already has a live session), then maps unmapped
   cards while they run. "Map the board" runs the mapping alone.

## What the owner sets in `meta/project`
| Field | Meaning | Default |
|---|---|---|
| `areas` | The fixed area list. A card with any other `area` counts as unmapped. | `ui, gameplay, content, tooling, release` |
| `themes` | Theme choices in Add a task; `{name, area, sim}` says where a High unmapped card packs. | one per area |
| `queueN` | Bundles started at once (1 to 8). | 3 |
| `leadCost` | Dollars per session; shows `~$cost x N` by the N control. | unset: no cost shown |

## Mapping rules
- Grep for the text the card names, not the file it names; the area owns most hits.
- One card, one visible feature. Split a card across two areas or priorities; split a list of
  unrelated fixes into one card each.
- Write `blockedBy` for every card it waits on. A loop of two is split or merged now.

## Packing rules
- **Out of the queue:** unmapped cards that are not High (a High one packs by its theme,
  marked provisional); held cards; cards waiting on the owner; playtest, human-only and red-tier
  cards; cards waiting on an open card outside their cluster or one being built.
- **Priority** is the card's own, or the highest of any card waiting on it.
- **Cluster** = `area` plus the sim flag. Order inside: priority, the owner's cards before
  Claude's, oldest, id. A card follows a same-cluster card it waits on.
- **Queue order:** top priority, then how many High and Medium cards, then oldest. Nothing ages:
  Low waits while better work exists.
- **Start marks:** a bundle whose area has a live session (a claim not queued for merge, `statusAt`
  under 8 hours old), or already has a `next` bundle, is `busy` and says why; the first N others are `next`.
- `node tools/boardQueue.mjs <saved board> --meta <saved meta/project> --check <saved meta/queue>`
  runs the page's own block over a saved board to check a stale queue. Never pack by hand.

## The owner's tabs
You has three parts: **Do now** (waiting on the owner), **Blocking Claude** (the owner's answer
or the card it unblocks holds up other cards), **Sent to Claude** (answered, not yet picked up;
Undo is open). Queue, Moving and Shipped follow a card from queued to merged to live.
