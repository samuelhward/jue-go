// Seeded PRNG for the simulation. Its state lives in World, so a saved world replays exactly.
// mulberry32: 32-bit integer maths only, so it ports to any language bit for bit.
// Uses Math.imul and >>> 0 to stay in unsigned 32-bit integers; do not "simplify" these away.

export function nextRandom(state: Uint32Array): number {
  let t = (state[0] = (state[0] + 0x6d2b79f5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (t ^ (t >>> 14)) >>> 0;
}

/** An integer in [0, n). */
export function randomInt(state: Uint32Array, n: number): number {
  return nextRandom(state) % n;
}
