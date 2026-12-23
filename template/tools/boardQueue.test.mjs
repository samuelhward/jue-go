// Tests tools/boardQueue.mjs: the bundle queue, run from the board page's own packQueue block.  #game-framework
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { firstDifference, loadPackQueue, loadPackTools } from './boardQueue.mjs';
import { FIXTURE, NOW, card } from './boardQueue.fixture.mjs';

const CLI = resolve(import.meta.dirname, 'boardQueue.mjs');
const packQueue = loadPackQueue();
// The fixture's areas are the project's own list, passed the way the page passes meta/project.areas.
const AREAS = ['app', 'api', 'data', 'docs', 'rules', 'help', 'infra', 'web', 'core'];
const THEMES = [{ name: 'App work', area: 'app' }, { name: 'Rules', area: 'rules', sim: true }];
const pack = (cards, n = 3, extra = {}) => packQueue(cards, { n, now: NOW, areas: AREAS, themes: THEMES, ...extra });
const idsOf = (queue) => queue.bundles.map((b) => b.ids);

describe('grouping', () => {
  it('makes one cluster per area, and splits an area by the sim flag', () => {
    const queue = pack([
      card('T1'),
      card('T2', { sim: true }),
      card('T3', { area: 'api' }),
      card('T4', { area: 'app', created: '2026-12-02' }),
    ]);
    const keys = queue.bundles.map((b) => b.key).sort();
    expect(keys).toEqual(['api', 'app', 'app-sim']);
    expect(queue.bundles.find((b) => b.key === 'app').ids).toEqual(['T1', 'T4']);
    expect(queue.bundles.find((b) => b.key === 'app-sim')).toMatchObject({ area: 'app', sim: true, theme: 'App work' });
  });

  it('orders by priority, then the owner before Claude, then oldest (none last), then id', () => {
    const queue = pack([
      card('T5', { priority: 'low' }),
      card('T4', { addedBy: 'sam', created: '2026-12-09' }),
      card('T3', { created: '2026-12-01' }),
      card('T2', { created: undefined }),
      card('T7'),
      card('T6'),
      card('T1', { priority: true }),
    ]);
    // T1 High; then the owner's T4; then the oldest (T3, T6, T7 share a date, so by id); then no date (T2); then Low T5.
    expect(idsOf(queue)).toEqual([['T1', 'T4', 'T3', 'T6', 'T7'], ['T2', 'T5']]);
  });

  it('reads the old priority true and the two tags as High', () => {
    const queue = pack([card('T1', { priority: undefined, tags: ['#critical-path'] }), card('T2', { priority: 'medium' })]);
    expect(idsOf(queue)).toEqual([['T1', 'T2']]);
    expect(queue.bundles[0].top).toBe('high');
  });

  it('puts at most 5 cards in a bundle', () => {
    const cards = [1, 2, 3, 4, 5, 6, 7].map((n) => card(`T${n}`));
    expect(idsOf(pack(cards))).toEqual([['T1', 'T2', 'T3', 'T4', 'T5'], ['T6', 'T7']]);
  });

  it('puts a large card in a bundle on its own, without closing the bundle being filled', () => {
    const cards = [card('T1'), card('T2', { size: 'l' }), card('T3'), card('T4')];
    expect(idsOf(pack(cards, 8))).toEqual([['T1', 'T3', 'T4'], ['T2']]);
  });

  it('keeps two small cards together across a run of large ones', () => {
    const cards = [
      card('T1', { priority: 'high', size: 'l' }),
      card('T2', { priority: 'high' }),
      card('T3', { size: 'l' }),
      card('T4', { size: 'l' }),
      card('T5'),
    ];
    expect(idsOf(pack(cards, 8))).toEqual([['T1'], ['T2', 'T5'], ['T3'], ['T4']]);
  });
});

describe('the area list', () => {
  it('uses the default areas when meta/project sets none, and only a card on the list is mapped', () => {
    const queue = packQueue([card('T1', { area: 'ui' }), card('T2', { area: 'app' }), card('T3', { area: 'release' })], { n: 3, now: NOW });
    expect(queue.bundles.map((b) => b.key).sort()).toEqual(['release', 'ui']);
    expect(queue.counts.unmapped).toBe(1);
  });

  it('takes the project areas, drops blanks and repeats, and falls back to the default for an empty list', () => {
    const own = packQueue([card('T1', { area: 'app' })], { n: 3, now: NOW, areas: ['app', '', 'app', 7] });
    expect(own.bundles.map((b) => b.key)).toEqual(['app']);
    const empty = packQueue([card('T1', { area: 'app' })], { n: 3, now: NOW, areas: [] });
    expect(empty.counts.unmapped).toBe(1);
  });

  it('names a bundle by the first theme that maps to its area, else by the area', () => {
    const queue = pack([card('T1', { area: 'app' }), card('T2', { area: 'api' })]);
    expect(queue.bundles.map((b) => [b.key, b.theme]).sort()).toEqual([['api', 'api'], ['app', 'App work']]);
  });

  it('packs an unmapped High card by its theme, or into the first area when the theme is unknown', () => {
    const cards = [
      card('T1', { area: undefined, sim: undefined, priority: 'high', theme: 'Rules' }),
      card('T2', { area: undefined, sim: undefined, priority: 'high', theme: 'Nowhere' }),
    ];
    expect(pack(cards).bundles.map((b) => b.key).sort()).toEqual(['app', 'rules-sim']);
    expect(packQueue(cards, { n: 3, now: NOW, themes: ['Nowhere'] }).bundles.map((b) => b.key)).toEqual(['ui']);
  });

  it('gives the same queue whatever order the areas are listed in', () => {
    const want = JSON.stringify(pack(FIXTURE));
    expect(JSON.stringify(pack(FIXTURE, 3, { areas: AREAS.slice().reverse() }))).toBe(want);
  });
});

describe('dependencies', () => {
  it('a same-area dependency rides one bundle, after its blocker, and takes its waiter priority', () => {
    const queue = pack([card('T1', { priority: 'low' }), card('T2', { priority: 'high', blockedBy: ['T1'] }), card('T3')]);
    expect(idsOf(queue)).toEqual([['T1', 'T2', 'T3']]);
    expect(queue.counts.waiting).toBe(0);
  });

  it('a blocker that is not packed keeps the waiter out; an archived or unknown blocker does not', () => {
    const queue = pack([card('T1', { blockedBy: ['T900'] }), card('T2', { blockedBy: ['T3'] }), card('T3', { section: 'done' })]);
    expect(idsOf(queue)).toEqual([['T1', 'T2']]);
  });

  it('a cross-area waiter stays out, lends High to its blocker, and the blocker bundle says it unlocks 1', () => {
    const queue = pack([
      card('T1', { area: 'data', created: '2026-11-01' }),
      card('T2', { area: 'app', priority: 'low' }),
      card('T3', { area: 'api', priority: 'high', blockedBy: ['T2'] }),
    ]);
    expect(queue.counts).toMatchObject({ waiting: 1, queued: 2 });
    expect(queue.bundles.map((b) => b.ids)).toEqual([['T2'], ['T1']]);
    expect(queue.bundles[0]).toMatchObject({ top: 'high', unlocks: 1 });
    expect(queue.bundles[1].top).toBe('medium');
  });

  it('waits when the blocker is being built, and is not trapped by a loop of two', () => {
    const queue = pack([
      card('T1', { section: 'doing', claimedBy: 'session_x', area: 'api' }),
      card('T2', { blockedBy: ['T1'] }),
      card('T3', { area: 'data', blockedBy: ['T4'] }),
      card('T4', { area: 'data', blockedBy: ['T3'] }),
    ]);
    expect(queue.bundles).toEqual([]);
    expect(queue.counts).toMatchObject({ waiting: 3, building: 1 });
  });
});

describe('starting', () => {
  const cards = [
    card('T1', { section: 'doing', claimedBy: 'session_x', statusAt: NOW - 3_600_000 }),
    card('T2', { created: '2026-12-01' }),
    card('T3', { sim: true, created: '2026-12-02' }),
    card('T4', { area: 'api', created: '2026-12-03' }),
    card('T5', { area: 'data', created: '2026-12-04' }),
    card('T6', { area: 'docs', created: '2026-12-05' }),
  ];

  it('skips an area with a live lead and an area an earlier bundle already took, and starts the first n of the rest', () => {
    const queue = pack(cards, 2);
    expect(queue.bundles.map((b) => [b.key, b.start])).toEqual([
      ['app', 'busy'],
      ['app-sim', 'busy'],
      ['api', 'next'],
      ['data', 'next'],
      ['docs', 'queued'],
    ]);
    expect(queue.counts.queued).toBe(5);
  });

  it('two bundles of one area: the first starts, the second is skipped', () => {
    const queue = pack([1, 2, 3, 4, 5, 6].map((n) => card(`T${n}`)), 8);
    expect(queue.bundles.map((b) => [b.key, b.ids.length, b.start])).toEqual([
      ['app', 5, 'next'],
      ['app', 1, 'busy'],
    ]);
  });

  it('a claim no longer holds its area once its card has had no status for 8 hours, or when it waits for the merge session', () => {
    const others = cards.slice(1);
    const stale = pack([card('T1', { section: 'doing', claimedBy: 'session_x', statusAt: NOW - 9 * 3_600_000 }), ...others], 8);
    const noStatus = pack([card('T1', { section: 'doing', claimedBy: 'session_x' }), ...others], 8);
    const merging = pack([card('T1', { section: 'doing', claimedBy: 'session_x', statusAt: NOW - 60_000, mergeQueue: '2026-12-15T10:00:00Z' }), ...others], 8);
    const fresh = pack([card('T1', { section: 'doing', claimedBy: 'session_x', statusAt: NOW - 7 * 3_600_000 }), ...others], 8);
    const app = (q) => q.bundles.find((b) => b.key === 'app');
    expect([stale, noStatus, merging, fresh].map((q) => app(q).start)).toEqual(['next', 'next', 'next', 'busy']);
    expect(app(fresh).why).toBe('lead');
  });

  it('n of 0 starts nothing', () => {
    expect(pack(cards, 0).bundles.every((b) => b.start !== 'next')).toBe(true);
  });
});

describe('what is left out', () => {
  it('leaves an unmapped Low card out and packs an unmapped High card by its theme', () => {
    const queue = pack([
      card('T1', { area: undefined, sim: undefined, priority: 'low' }),
      card('T2', { area: undefined, sim: undefined, priority: 'high', theme: 'Rules' }),
      card('T3', { area: undefined, sim: undefined, priority: 'high' }),
      card('T4', { area: 'app', sim: undefined }),
    ]);
    expect(queue.counts.unmapped).toBe(2);
    expect(queue.bundles.map((b) => [b.key, b.ids])).toEqual([
      ['app', ['T3']],
      ['rules-sim', ['T2']],
    ]);
  });

  it('never packs a card with a claim, one waiting on the owner, or a playtest, human-only or red-tier card', () => {
    const queue = pack([
      card('T1', { claimedBy: 'session_x' }),
      card('T2', { blockedBySam: true }),
      card('T3', { kind: 'playtest' }),
      card('T4', { area: 'release', tags: ['#human-only'] }),
      card('T5', { redTier: true }),
      card('T6'),
    ]);
    expect(idsOf(queue)).toEqual([['T6']]);
  });
});

describe('the phases', () => {
  const queue = pack(FIXTURE);
  it('counts every card once', () => {
    expect(queue.counts).toEqual({ needs: 3, unmapped: 1, queued: 8, waiting: 2, building: 1, merging: 1, live: 1, hold: 1 });
  });
  it('lists the bundles in queue order with starts and unlocks', () => {
    expect(queue.bundles.map((b) => [b.place, b.key, b.start, b.top, b.unlocks, b.ids.join(',')])).toEqual([
      // app has a card being built, so its bundle is skipped; rules' card is in the merge queue, whose lead has ended, so rules is free.
      // T17 is High because T16 waits on it.
      [1, 'infra', 'next', 'high', 1, 'T17'],
      [2, 'rules-sim', 'next', 'high', 0, 'T19'],
      [3, 'app', 'busy', 'high', 0, 'T10'],
      [4, 'docs', 'next', 'high', 0, 'T15'],
      [5, 'api', 'queued', 'medium', 0, 'T13,T12,T11'],
      [6, 'data', 'queued', 'medium', 0, 'T14'],
    ]);
  });
});

describe('determinism', () => {
  it('gives the same queue for any order of the same cards', () => {
    const want = JSON.stringify(pack(FIXTURE));
    let seed = 7;
    for (let round = 0; round < 25; round += 1) {
      const shuffled = FIXTURE.slice();
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        const j = seed % (i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      expect(JSON.stringify(pack(shuffled))).toBe(want);
    }
  });

  it('does not change its input', () => {
    const before = JSON.stringify(FIXTURE);
    pack(FIXTURE);
    expect(JSON.stringify(FIXTURE)).toBe(before);
  });
});

describe('the loader', () => {
  it('reads the block from the page file and nothing else', () => {
    const dir = mkdtempSync(join(tmpdir(), 'kit-boardqueue-page-'));
    try {
      const page = join(dir, 'page.html');
      writeFileSync(page, '<script>\n// BEGIN packQueue\nfunction packQueue(c){return {bundles:[],counts:{},n:c.length}}\nfunction packSig(){return "x"}\n// END packQueue\n</script>');
      expect(loadPackQueue(page)([{}, {}], {})).toEqual({ bundles: [], counts: {}, n: 2 });
      writeFileSync(page, '<script>no block</script>');
      expect(() => loadPackQueue(page)).toThrow('no packQueue block');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('signs a queue with a short text that changes when the queue does', () => {
    const { packSig } = loadPackTools();
    const a = pack(FIXTURE);
    expect(packSig(a)).toBe(packSig(pack(FIXTURE)));
    expect(packSig(a)).not.toBe(packSig(pack(FIXTURE, 1)));
  });
});

describe('the command line', () => {
  let dir;
  let queueFile;
  let metaFile;
  const run = (...args) => spawnSync(process.execPath, [CLI, ...args, '--meta', metaFile], { encoding: 'utf8' });
  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), 'kit-boardqueue-'));
    mkdirSync(join(dir, 'items'));
    mkdirSync(join(dir, 'meta'));
    for (const { id, ...fields } of FIXTURE) writeFileSync(join(dir, 'items', `${id}.json`), JSON.stringify(fields));
    metaFile = join(dir, 'meta', 'project.json');
    writeFileSync(metaFile, JSON.stringify({ boardSessionAt: 5, areas: AREAS, themes: THEMES }));
    const queue = pack(FIXTURE);
    queueFile = join(dir, 'queue.json');
    writeFileSync(queueFile, JSON.stringify({ packedAt: NOW, n: 3, bundles: queue.bundles, counts: queue.counts, sig: 'x' }));
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it('prints one line per bundle and a counts line, the same as the page block gives', () => {
    const result = run(dir, '--now', String(NOW));
    expect(result.status).toBe(0);
    expect(result.stdout.trim().split('\n')).toEqual([
      '1 infra next T17',
      '2 rules-sim next T19',
      '3 app busy T10',
      '4 docs next T15',
      '5 api queued T13,T12,T11',
      '6 data queued T14',
      'COUNTS needs=3 unmapped=1 queued=8 waiting=2 building=1 merging=1 live=1 hold=1 n=3',
    ]);
  });

  it('--n changes how many start', () => {
    expect(run(dir, '--now', String(NOW), '--n', '1').stdout).toContain('1 infra next T17\n2 rules-sim queued T19\n3 app busy T10\n4 docs queued T15');
  });

  it('--check exits 0 when the saved queue is equal, taking n and the time from it', () => {
    const result = run(dir, '--check', queueFile);
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('QUEUE MATCHES');
  });

  it('--check exits 1 and names the first difference when it differs', () => {
    const saved = pack(FIXTURE);
    saved.bundles[0].start = 'queued'; // bundle 1 is the first one that starts
    const file = join(dir, 'queue-old.json');
    writeFileSync(file, JSON.stringify({ data: { packedAt: NOW, n: 3, bundles: saved.bundles, counts: saved.counts } }));
    const result = run(dir, '--check', file);
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('QUEUE DIFFERS: bundles[0].start: saved "queued", packed "next"');
  });

  it('exits 2 on a usage error or an unreadable directory', () => {
    expect(run().status).toBe(2);
    expect(run(dir, '--n', 'x').status).toBe(2);
    expect(run(join(dir, 'nowhere')).status).toBe(2);
    expect(run(dir, '--check', join(dir, 'nofile.json')).status).toBe(2);
  });
});

describe('firstDifference', () => {
  it('is empty for equal values and names a path otherwise', () => {
    expect(firstDifference({ a: [1, 2] }, { a: [1, 2] })).toBe('');
    expect(firstDifference({ a: [1, 2] }, { a: [1, 3] }, 'x')).toBe('x.a[1]: saved 2, packed 3');
    expect(firstDifference([1], [1, 2], 'b')).toBe('b: saved 1 entries, packed 2');
  });
});
