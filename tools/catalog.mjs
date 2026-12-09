#!/usr/bin/env node
// Prints every lesson grouped by tag, core lessons first. Generated on demand and never
// committed, so no shared index file exists to conflict on.  #game-framework
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { frontMatter } from './check-entries.mjs';

const dir = new URL('../lessons/', import.meta.url).pathname;
const lessons = readdirSync(dir)
  .filter((f) => f.endsWith('.md') && f !== 'README.md')
  .map((f) => ({ file: f, ...frontMatter(readFileSync(join(dir, f), 'utf8')) }));

const core = lessons.filter((l) => l.core === 'true');
console.log(`# Core lessons (${core.length})`);
for (const l of core) console.log(`- ${l.title} (lessons/${l.file})`);

const byTag = new Map();
for (const l of lessons)
  for (const t of (l.tags ?? '').replace(/[[\]]/g, '').split(',').map((s) => s.trim()).filter(Boolean))
    byTag.set(t, [...(byTag.get(t) ?? []), l]);
for (const [tag, ls] of [...byTag].sort()) {
  console.log(`\n# ${tag}`);
  for (const l of ls) console.log(`- ${l.title} [${l.project}, ${l.date}]`);
}
