// A small saved board for tools/boardQueue.test.mjs: every phase of the overview, two areas with a live lead,
// a same-area dependency, a cross-area waiter, an unmapped High card and an unmapped Low one. Times are fixed.
export const NOW = 1_800_000_000_000;
const DAY = 86_400_000;

/** A Queue card in the app area, no sim change, medium priority, added by Claude on 2026-12-01; `extra` overrides. */
export function card(id, extra = {}) {
  return { id, title: `Card ${id}`, section: 'later', area: 'app', sim: false, created: '2026-12-01', addedBy: 'claude', ...extra };
}

export const FIXTURE = [
  // Needs you: a card in that lane, one the owner has answered and no session has picked up, and a Queue card waiting on the owner.
  card('T1', { section: 'needs-you' }),
  card('T2', { section: 'doing', response: { verb: 'accept', at: NOW - 1000, text: '' } }),
  card('T3', { blockedBySam: true }),
  // Moving: one being built (a lead holds the app area), one in the merge queue.
  card('T4', { section: 'doing', claimedBy: 'session_abc', area: 'app', statusAt: NOW - 3_600_000 }),
  card('T5', { section: 'doing', claimedBy: 'session_def', mergeQueue: true, area: 'rules', sim: true }),
  // Shipped within the week, and one shipped too long ago.
  card('T6', { section: 'done', doneAt: NOW - 2 * DAY }),
  card('T7', { section: 'done', doneAt: NOW - 9 * DAY }),
  // On hold.
  card('T8', { section: 'hold' }),
  // The queue: app is busy, api and data are free, docs has a High card.
  card('T10', { priority: 'high', created: '2026-12-03' }),
  card('T11', { area: 'api', created: '2026-12-02' }),
  card('T12', { area: 'api', blockedBy: ['T13'] }),
  card('T13', { area: 'api', priority: 'low' }),
  card('T14', { area: 'data', created: '2026-12-04', addedBy: 'sam' }),
  card('T15', { area: 'docs', priority: 'high', created: '2026-12-05' }),
  // Waits on a card in another area: stays out and lends its priority to T17.
  card('T16', { area: 'help', priority: 'high', blockedBy: ['T17'] }),
  card('T17', { area: 'infra', priority: 'low' }),
  // Unmapped: a Low one stays out, a High one is packed by its theme.
  card('T18', { area: undefined, sim: undefined, priority: 'low' }),
  card('T19', { area: undefined, sim: undefined, priority: 'high', theme: 'Rules' }),
  // Never bundled.
  card('T20', { kind: 'playtest' }),
];
