// Enforces the simulation boundary (CLAUDE.md section 4). Do not weaken this to get green.
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SRC = join(__dirname, '..');
const SIM = join(SRC, 'sim');

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(name) ? [p] : [];
  });
}
const code = (p: string) => readFileSync(p, 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
const imports = (src: string) => [...src.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);

const simFiles = files(SIM).filter((p) => !p.endsWith('.test.ts'));
const FORBIDDEN = ['Math.random', 'Date.now', 'performance.now', 'new Date', 'window.', 'document.', 'setTimeout', 'setInterval'];

describe('src/sim/ purity', () => {
  it.each(simFiles.map((p) => [relative(SRC, p), p]))('%s uses no clock, randomness or DOM', (_n, p) => {
    const src = code(p);
    for (const word of FORBIDDEN) expect(src.includes(word), `${word} in ${p}`).toBe(false);
  });
  it.each(simFiles.map((p) => [relative(SRC, p), p]))('%s imports only from src/sim/', (_n, p) => {
    for (const spec of imports(code(p))) expect(spec.startsWith('./') || spec.startsWith('../sim/'), `${spec} in ${p}`).toBe(true);
  });
});

describe('everything outside src/sim/ imports only src/sim/index.ts', () => {
  const outside = files(SRC).filter((p) => !p.startsWith(SIM + sep));
  it.each(outside.map((p) => [relative(SRC, p), p]))('%s', (_n, p) => {
    for (const spec of imports(code(p))) {
      if (!spec.includes('sim')) continue;
      expect(/(^|\/)sim(\/index)?$/.test(spec), `${spec} in ${p}`).toBe(true);
    }
  });
});
