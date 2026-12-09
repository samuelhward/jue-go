// Runs the scripted game headless and prints its hash. Used by tools/determinism-twice.mjs.
import { runScripted } from '../sim';

const seed = Number(process.argv[2] ?? 42);
const ticks = Number(process.argv[3] ?? 5000);
console.log(runScripted(seed, ticks));
