import { describe, expect, test } from '@jest/globals';
import { add } from '../src/calculate.js';

describe('add', () => {
  test('returns the sum of predefined numbers', () => {
    expect(add()).toBe(8);
  });
});
