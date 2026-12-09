// The whole simulation state. Parallel typed arrays, integers only.
// Positions are fixed-point: 1 tile = 1000 units, so no floats ever enter the state.

export const MAX_UNITS = 256;
export const UNITS_PER_TILE = 1000;

export interface World {
  tick: number;
  rng: Uint32Array; // one word of PRNG state
  unitCount: number;
  x: Int32Array;
  y: Int32Array;
  vx: Int32Array;
  vy: Int32Array;
}

export type ReadonlyWorld = Readonly<{ [K in keyof World]: World[K] extends Int32Array ? Readonly<Int32Array> : World[K] }>;

export function createWorld(seed: number): World {
  const rng = new Uint32Array([seed >>> 0]);
  return {
    tick: 0,
    rng,
    unitCount: 0,
    x: new Int32Array(MAX_UNITS),
    y: new Int32Array(MAX_UNITS),
    vx: new Int32Array(MAX_UNITS),
    vy: new Int32Array(MAX_UNITS),
  };
}
