#!/usr/bin/env node
// Counts creative values (colours, sounds, timings) typed outside their home.  #creative-language
//   node tools/strays.mjs            fail if any file has more than its recorded limit
//   node tools/strays.mjs --record   save today's counts as the limits; never raises one
// Checks live in tools/strays.json. A file with no recorded limit is allowed none, so new files
// start clean.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKIP = new Set(['node_modules', 'dist']);

function filesUnder(root, path) {
  const full = join(root, path);
  // A misspelt path would count nothing and pass for ever, so it is an error.
  if (!existsSync(full)) throw new Error(`strays.json: "${path}" does not exist`);
  if (!statSync(full).isDirectory()) return [path];
  return readdirSync(full)
    .filter((name) => !SKIP.has(name) && !name.startsWith('.'))
    .flatMap((name) => filesUnder(root, `${path.replace(/\/$/, '')}/${name}`));
}

// A home ending in "/" is a folder; anything else is one exact file.
const isHome = (file, home) => (home.endsWith('/') ? file.startsWith(home) : file === home);

/** Strays per file for one check, leaving out its home and test files. */
export function countStrays(root, check) {
  const counts = {};
  for (const file of check.look.flatMap((path) => filesUnder(root, path)).sort()) {
    if (!check.types.some((type) => file.endsWith(type))) continue;
    if (/\.test\.[a-z]+$/.test(file) || check.home.some((home) => isHome(file, home))) continue;
    const found = readFileSync(join(root, file), 'utf8').match(new RegExp(check.pattern, 'g'));
    if (found) counts[file] = found.length;
  }
  return counts;
}

/** One line for each file over its limit. */
export function findProblems(root, config) {
  return config.checks.flatMap((check) =>
    Object.entries(countStrays(root, check))
      .filter(([file, count]) => count > (check.limits?.[file] ?? 0))
      .map(([file, count]) => `${file}: ${count} ${check.name}, limit ${check.limits?.[file] ?? 0}. ${check.fix}`));
}

/** The config with limits set to today's counts. An existing limit can only go down. */
export function recordLimits(root, config) {
  return {
    ...config,
    checks: config.checks.map((check) => {
      const limits = {};
      for (const [file, count] of Object.entries(countStrays(root, check))) {
        const limit = check.limits ? Math.min(count, check.limits[file] ?? 0) : count;
        if (limit > 0) limits[file] = limit;
      }
      return { ...check, limits };
    }),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const configPath = join(root, 'tools/strays.json');
  let config = JSON.parse(readFileSync(configPath, 'utf8'));
  if (process.argv.includes('--record')) {
    config = recordLimits(root, config);
    writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
  }
  const problems = findProblems(root, config);
  for (const problem of problems) console.log(problem);
  console.log(problems.length ? `STRAYS FAIL: ${problems.length} files over their limit` : `STRAYS OK: ${config.checks.length} checks`);
  process.exit(problems.length ? 1 : 0);
}
