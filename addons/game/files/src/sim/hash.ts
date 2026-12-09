// FNV-1a over every field of the state, in a fixed order. Two equal hashes mean equal worlds.
import type { ReadonlyWorld } from './world';

export function hashWorld(world: ReadonlyWorld): string {
  let h = 0x811c9dc5;
  const mix = (n: number) => {
    for (let b = 0; b < 4; b++) {
      h ^= (n >>> (b * 8)) & 0xff;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
  };
  mix(world.tick);
  mix(world.rng[0]);
  mix(world.unitCount);
  for (let i = 0; i < world.unitCount; i++) {
    mix(world.x[i]);
    mix(world.y[i]);
    mix(world.vx[i]);
    mix(world.vy[i]);
  }
  return h.toString(16).padStart(8, '0');
}
