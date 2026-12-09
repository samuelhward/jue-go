// Runs the headless game in two SEPARATE processes and compares hashes.  #game-framework
// The in-suite test shares one process, so it cannot see state fixed once per process.
import { execFileSync } from 'node:child_process';

const run = () => execFileSync('npx', ['tsx', 'src/headless/run.ts', '42', '5000'], { encoding: 'utf8' }).trim();
const a = run();
const b = run();
if (a !== b) {
  console.error(`DETERMINISM FAIL: ${a} != ${b}`);
  process.exit(1);
}
console.log(`DETERMINISM OK: ${a}`);
