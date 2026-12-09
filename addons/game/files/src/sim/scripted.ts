// A fixed seed and command script, shared by the determinism test and the headless check.
import { createWorld } from './world';
import { tick, type Command } from './tick';
import { hashWorld } from './hash';

export function runScripted(seed: number, ticks: number): string {
  const world = createWorld(seed);
  for (let t = 0; t < ticks; t++) {
    const commands: Command[] = [];
    if (t % 10 === 0) commands.push({ kind: 'spawn', x: t * 1000, y: 0 });
    if (t % 25 === 0 && world.unitCount > 0) commands.push({ kind: 'push', unit: 0, vx: 7, vy: -3 });
    tick(world, commands);
  }
  return hashWorld(world);
}
