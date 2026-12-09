import { expect, it } from 'vitest';
import { hello } from './index';

it('greets', () => {
  expect(hello('world')).toBe('Hello, world');
});
