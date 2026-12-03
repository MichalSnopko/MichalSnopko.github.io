import { expect, test } from 'vitest';
import { conferences } from '../../src/data/conferences';
import { groupByYear } from '../../src/lib/conferences';

test('groupByYear: newest year first, items keep their order', () => {
  const items = [
    { year: 2024, n: 'a' },
    { year: 2026, n: 'b' },
    { year: 2024, n: 'c' },
    { year: 2026, n: 'd' },
  ];
  expect(groupByYear(items)).toEqual([
    { year: 2026, items: [{ year: 2026, n: 'b' }, { year: 2026, n: 'd' }] },
    { year: 2024, items: [{ year: 2024, n: 'a' }, { year: 2024, n: 'c' }] },
  ]);
});

test('every event has a kind and a place; JSDays is online, the AI workshop in Prague', () => {
  expect(conferences.map((c) => [c.name, c.kind])).toEqual([
    ['NgRome 24', 'conference'],
    ['Angular Architecture Workshop', 'workshop'],
    ['JSDays 26', 'conference'],
    ['AI workshop', 'workshop'],
  ]);
  expect(conferences.find((c) => c.name === 'JSDays 26')!.place).toBe('Online');
  expect(conferences.find((c) => c.name === 'AI workshop')!.place).toMatch(/Prague/);
});
