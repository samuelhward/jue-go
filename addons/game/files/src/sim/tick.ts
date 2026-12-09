// Advances the world by one fixed tick. Owns only the order systems run in.
import type { World } from './world';
import { MAX_UNITS } from './world';
import { randomInt } from './prng';

export type Command =
  | { kind: 'spawn'; x: number; y: number }
  | { kind: 'push'; unit: number; vx: number; vy: number };

function applyCommand(world: World, cmd: Command): void {
  switch (cmd.kind) {
    case 'spawn': {
      if (world.unitCount >= MAX_UNITS) return;
      const i = world.unitCount++;
      world.x[i] = cmd.x;
      world.y[i] = cmd.y;
      // A little seeded drift so the PRNG is exercised by the determinism test.
      world.vx[i] = randomInt(world.rng, 21) - 10;
      world.vy[i] = randomInt(world.rng, 21) - 10;
      return;
    }
    case 'push': {
      if (cmd.unit < 0 || cmd.unit >= world.unitCount) return;
      world.vx[cmd.unit] = cmd.vx;
      world.vy[cmd.unit] = cmd.vy;
      return;
    }
    default: {
      const unreachable: never = cmd;
      return unreachable;
    }
  }
}

function moveSystem(world: World): void {
  for (let i = 0; i < world.unitCount; i++) {
    world.x[i] += world.vx[i];
    world.y[i] += world.vy[i];
  }
}

export function tick(world: World, commands: readonly Command[]): void {
  for (const cmd of commands) applyCommand(world, cmd);
  moveSystem(world);
  world.tick++;
}
