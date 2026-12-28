// Runs the stray check with the project's tests, so the gate enforces it.  #creative-language
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { countStrays, findProblems, recordLimits } from './strays.mjs';

test('no file has more strays than its limit', () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  expect(findProblems(root, JSON.parse(readFileSync(join(root, 'tools/strays.json'), 'utf8')))).toEqual([]);
});

const colours = { name: 'colours', pattern: '#[0-9a-f]{6}\\b', look: ['src'], types: ['.ts'], home: ['src/style/'], fix: 'Name it.' };
let root;
const write = (file, text) => writeFileSync(join(root, file), text);

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'strays-'));
  mkdirSync(join(root, 'src/style'), { recursive: true });
  write('src/style/basics.ts', '#112233');
  write('src/old.ts', '#112233 #445566');
  write('src/old.test.ts', '#112233');
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

test('counts strays outside the home, and skips test files', () => {
  expect(countStrays(root, colours)).toEqual({ 'src/old.ts': 2 });
});

test('a new stray fails, in an old file or a new one', () => {
  const config = recordLimits(root, { checks: [colours] });
  expect(findProblems(root, config)).toEqual([]);
  write('src/old.ts', '#112233 #445566 #778899');
  write('src/new.ts', '#112233');
  expect(findProblems(root, config)).toHaveLength(2);
});

test('recording again lowers a limit but never raises one', () => {
  const first = recordLimits(root, { checks: [colours] });
  write('src/old.ts', '#112233');
  write('src/new.ts', '#112233');
  const second = recordLimits(root, first);
  expect(second.checks[0].limits).toEqual({ 'src/old.ts': 1 });
  write('src/old.ts', '#112233 #445566');
  expect(recordLimits(root, second).checks[0].limits).toEqual({ 'src/old.ts': 1 });
});

test('a path that does not exist is an error, not a pass', () => {
  expect(() => countStrays(root, { ...colours, look: ['scr'] })).toThrow('does not exist');
});
