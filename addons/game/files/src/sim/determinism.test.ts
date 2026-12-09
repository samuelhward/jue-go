import { describe, expect, it } from 'vitest';
import { runScripted } from './index';

describe('determinism (standing requirement)', () => {
  it('gives the same hash for the same seed and commands', () => {
    expect(runScripted(42, 2000)).toBe(runScripted(42, 2000));
  });
  it('gives a different hash for a different seed', () => {
    expect(runScripted(42, 2000)).not.toBe(runScripted(43, 2000));
  });
});
