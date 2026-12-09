#!/usr/bin/env node
// Checks every one-file-per-entry directory: file names, front matter, size.  #game-framework
// These directories are how projects contribute in parallel without merge conflicts, so a
// malformed entry fails the hub gate rather than being fixed later by hand.
// Prints one line. Exit 0 = all good, 1 = problems (listed above the line).
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const MAX_BYTES = 3072;
const DATED = /^\d{4}-\d{2}-\d{2}-[a-z0-9_]+-[a-z0-9-]+\.md$/;
const SLUG = /^[a-z0-9_-]+\.md$/;

const dirs = [
  { dir: 'lessons', name: DATED, fields: ['title', 'project', 'date', 'tags'] },
  { dir: 'changes', name: DATED, fields: ['title', 'project', 'date'] },
  { dir: 'projects', name: SLUG, fields: ['name', 'repo', 'kit_version', 'status'] },
  { dir: 'addons/go-to-market/channels', name: SLUG, fields: ['title', 'step', 'project', 'tags'] },
  { dir: 'addons/go-to-market/notes', name: DATED, fields: ['title', 'project', 'date', 'tags'] },
];

export function frontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return out;
}

export function checkEntry(file, text, spec) {
  const problems = [];
  if (!spec.name.test(file)) problems.push(`${file}: name must match ${spec.name}`);
  if (Buffer.byteLength(text) > MAX_BYTES) problems.push(`${file}: over ${MAX_BYTES} bytes, split it or cut it`);
  const fm = frontMatter(text);
  if (!fm) return [...problems, `${file}: missing front matter`];
  for (const f of spec.fields) if (!fm[f]) problems.push(`${file}: missing "${f}"`);
  if (fm.date && spec.name === DATED && !file.startsWith(fm.date)) problems.push(`${file}: date ${fm.date} does not match the file name`);
  return problems;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const problems = [];
  let count = 0;
  for (const spec of dirs) {
    const d = join(root, spec.dir);
    if (!existsSync(d)) continue;
    for (const file of readdirSync(d)) {
      if (file === 'README.md' || file.startsWith('.') || statSync(join(d, file)).isDirectory()) continue;
      count++;
      for (const p of checkEntry(file, readFileSync(join(d, file), 'utf8'), spec)) problems.push(`${spec.dir}/${p}`);
    }
  }
  for (const p of problems) console.log(p);
  console.log(problems.length ? `ENTRIES FAIL: ${problems.length} problems in ${count} entries` : `ENTRIES OK: ${count} entries`);
  process.exit(problems.length ? 1 : 0);
}
