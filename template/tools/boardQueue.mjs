#!/usr/bin/env node
/**
 * Packs a saved board into the bundle queue with the board page's own code.  #game-framework
 *
 *   node tools/boardQueue.mjs <dir> [--n 3] [--now <epoch ms>] [--meta <file>] [--check <meta-queue.json>]
 *   node tools/boardQueue.mjs --help
 *
 * The packing lives only in board/board.html, between `// BEGIN packQueue` and `// END packQueue`.
 * This tool reads that file when it runs, cuts out the block and evaluates it in a fresh `node:vm` context, so it can
 * never hold a copy that drifts from the page. `loadPackQueue(pagePath?)` is that loader.
 *
 * `<dir>` is a saved board in the layout `the board session's saved reads` reads (`<dir>/items/<id>.json`); a directory with no
 * `items/` folder is read whole, minus any `archive/` folder. Output, one line per bundle in queue order, then the counts:
 *
 *   1 campaign next T12,T14,T15
 *   2 sim-core-sim busy T40
 *   COUNTS needs=2 unmapped=3 queued=4 waiting=1 building=2 merging=0 live=5 hold=1 n=3
 *
 * `--n` is how many leads may start (default: the saved queue's n under --check, else 3). `--now` is the time the 7-day
 * "live" window counts from (default: the saved queue's packedAt under --check, else the clock). `--meta` is a saved
 * `meta/project`; it supplies `areas` and `themes` (the project's area list, see the page header) and `boardSessionAt`,
 * which the page uses to tell a card the owner has answered from one a board session has picked up (it moves a card
 * between the You and Moving counts only). Without `--meta` the page's default areas apply.
 *
 * `--check <file>` compares the packed queue with a saved `meta/queue` document (`packedAt`, `n`, `bundles`, `counts`,
 * `sig`): exit 0 and `QUEUE MATCHES` when its bundles and counts are equal, exit 1 and `QUEUE DIFFERS: <first difference>`
 * when not. Exit 2 on a usage error or an unreadable directory, file or page.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';


const USAGE =
  'usage: boardQueue.mjs <dir> [--n 3] [--now <epoch ms>] [--meta <file>] [--check <meta-queue.json>] | boardQueue.mjs --help';

const DEFAULT_PAGE = resolve(import.meta.dirname, '..', 'board', 'board.html');

/** Every `.json` file under a directory, sorted. */
function findJsonFiles(directory) {
  const found = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) found.push(...findJsonFiles(full));
    else if (entry.name.endsWith('.json')) found.push(full);
  }
  return found.sort();
}

/**
 * A saved board as a card list: each file's fields (unwrapped from `{ data }` when it has that shape) plus its id. Files under
 * `<directory>/archive/` are cards already archived, and are skipped. Throws when the directory is unreadable.
 */
export function readCards(directory) {
  if (!statSync(directory).isDirectory()) throw new Error('not a directory');
  const cards = [];
  for (const file of findJsonFiles(directory)) {
    if (relative(directory, file).split(sep)[0] === 'archive') continue;
    try {
      const value = JSON.parse(readFileSync(file, 'utf8'));
      if (value === null || typeof value !== 'object' || Array.isArray(value)) continue;
      const fields = value.data !== null && typeof value.data === 'object' && !Array.isArray(value.data) ? value.data : value;
      cards.push({ ...fields, id: String(value.id ?? value.doc_id ?? fields.id ?? basename(file, '.json')) });
    } catch {
      // Not JSON: skip it.
    }
  }
  return cards;
}

/** The text from `// BEGIN <name>` through `// END <name>`, markers included. Throws when either marker is missing. */
export function blockOf(text, name) {
  const begin = text.indexOf(`// BEGIN ${name}`);
  const endMarker = `// END ${name}`;
  const end = text.indexOf(endMarker);
  if (begin < 0 || end < begin) throw new Error(`no ${name} block`);
  return text.slice(begin, end + endMarker.length);
}

/**
 * The page's packQueue and packSig, evaluated from the page file in a fresh context. Cards go in and the queue comes out as
 * plain JSON copies, so nothing from the other context leaks into the caller's objects.
 * @param {string} [pagePath]
 */
export function loadPackTools(pagePath = DEFAULT_PAGE) {
  const block = blockOf(readFileSync(pagePath, 'utf8'), 'packQueue');
  const sandbox = vm.runInNewContext(`${block}\n({ packQueue: packQueue, packSig: packSig });`, Object.create(null));
  const copy = (value) => JSON.parse(JSON.stringify(value));
  return {
    packQueue: (cards, opts) => copy(sandbox.packQueue(copy(cards), copy(opts))),
    packSig: (queue) => sandbox.packSig(copy(queue)),
  };
}

/** The page's packQueue(cards, { n, now, boardSessionAt, areas, themes }) as a function. */
export function loadPackQueue(pagePath = DEFAULT_PAGE) {
  return loadPackTools(pagePath).packQueue;
}

/** The first way two JSON values differ, as `path: saved X, packed Y`, or '' when equal. */
export function firstDifference(saved, packed, path = '') {
  if (JSON.stringify(saved) === JSON.stringify(packed)) return '';
  const isObject = (v) => v !== null && typeof v === 'object';
  if (Array.isArray(saved) && Array.isArray(packed)) {
    if (saved.length !== packed.length) return `${path}: saved ${saved.length} entries, packed ${packed.length}`;
    for (let i = 0; i < saved.length; i += 1) {
      const d = firstDifference(saved[i], packed[i], `${path}[${i}]`);
      if (d) return d;
    }
  } else if (isObject(saved) && isObject(packed) && !Array.isArray(saved) && !Array.isArray(packed)) {
    const keys = [...new Set([...Object.keys(saved), ...Object.keys(packed)])].sort();
    for (const key of keys) {
      const d = firstDifference(saved[key], packed[key], path ? `${path}.${key}` : key);
      if (d) return d;
    }
  }
  return `${path}: saved ${JSON.stringify(saved)}, packed ${JSON.stringify(packed)}`;
}

/** The lines the CLI prints for a packed queue. */
export function queueLines(queue) {
  const lines = queue.bundles.map((b) => `${b.place} ${b.key} ${b.start} ${b.ids.join(',')}`);
  const names = ['needs', 'unmapped', 'queued', 'waiting', 'building', 'merging', 'live', 'hold'];
  lines.push(`COUNTS ${names.map((name) => `${name}=${queue.counts[name]}`).join(' ')} n=${queue.n}`);
  return lines;
}

/** A document from a saved file: the parsed JSON, unwrapped from `{ data }` when it has that shape. */
function readDocument(file) {
  const parsed = JSON.parse(readFileSync(file, 'utf8'));
  return parsed && typeof parsed.data === 'object' && parsed.data !== null ? parsed.data : parsed;
}

function usageError(message) {
  if (message) console.error(message);
  console.error(USAGE);
  return 2;
}

/** Runs the CLI. */
export function main(argv) {
  if (argv.includes('--help') || argv.includes('-h')) {
    console.log(USAGE);
    return 0;
  }
  let directory = '';
  let nText = '';
  let nowText = '';
  let metaFile = '';
  let checkFile = '';
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--n' || arg === '--now' || arg === '--meta' || arg === '--check') {
      const value = argv[index + 1];
      if (value === undefined) return usageError();
      index += 1;
      if (arg === '--n') nText = value;
      else if (arg === '--now') nowText = value;
      else if (arg === '--meta') metaFile = value;
      else checkFile = value;
    } else if (arg.startsWith('--') || directory !== '') {
      return usageError();
    } else {
      directory = arg;
    }
  }
  if (directory === '') return usageError();
  if (nText !== '' && !/^\d+$/.test(nText)) return usageError('--n must be a whole number');
  if (nowText !== '' && !/^\d+$/.test(nowText)) return usageError('--now must be epoch milliseconds');

  let cards;
  try {
    const itemsDirectory = join(directory, 'items');
    let hasItems = false;
    try {
      hasItems = statSync(itemsDirectory).isDirectory();
    } catch {
      hasItems = false;
    }
    cards = readCards(hasItems ? itemsDirectory : directory);
  } catch {
    console.error(`cannot read the board directory ${directory}`);
    return 2;
  }
  let saved = null;
  if (checkFile !== '') {
    try {
      saved = readDocument(checkFile);
    } catch {
      console.error(`cannot read the saved queue ${checkFile}`);
      return 2;
    }
  }
  let boardSessionAt = 0;
  let areas;
  let themes;
  if (metaFile !== '') {
    try {
      const meta = readDocument(metaFile);
      boardSessionAt = Number(meta.boardSessionAt) || 0;
      areas = meta.areas;
      themes = meta.themes;
    } catch {
      console.error(`cannot read the meta file ${metaFile}`);
      return 2;
    }
  }
  let packQueue;
  try {
    packQueue = loadPackQueue();
  } catch (error) {
    console.error(`cannot load packQueue from ${DEFAULT_PAGE}: ${error.message}`);
    return 2;
  }
  const n = nText !== '' ? Number(nText) : saved && Number.isInteger(saved.n) ? saved.n : 3;
  const now = nowText !== '' ? Number(nowText) : saved && typeof saved.packedAt === 'number' ? saved.packedAt : Date.now();
  const queue = packQueue(cards, { n, now, boardSessionAt, areas, themes });
  for (const line of queueLines(queue)) console.log(line);
  if (saved === null) return 0;
  const difference =
    firstDifference(saved.bundles, queue.bundles, 'bundles') || firstDifference(saved.counts, queue.counts, 'counts');
  if (difference) {
    console.log(`QUEUE DIFFERS: ${difference}`);
    return 1;
  }
  console.log('QUEUE MATCHES');
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
