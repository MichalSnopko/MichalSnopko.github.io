import { expect, test } from 'vitest';
import { yearsSince } from '../../src/lib/years';

test('counts full calendar years since start', () => {
  expect(yearsSince(2017, new Date('2026-12-03'))).toBe(9);
});

test('is at least 1 in the starting year', () => {
  expect(yearsSince(2026, new Date('2026-01-01'))).toBe(1);
});
