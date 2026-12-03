import { expect, test } from 'vitest';
import { articleMeta } from '../../src/lib/articles';

const a = { title: 'T', url: 'https://medium.com/x', date: '2026-03-15', minutes: 5 };

test('English article meta has date, platform and reading time', () => {
  expect(articleMeta(a, 'en')).toBe('Medium · Mar 2026 · 5 min read');
});

test('Slovak article meta is localized', () => {
  const s = articleMeta(a, 'sk');
  expect(s).toMatch(/2026/);
  expect(s).toMatch(/5 min čítania$/);
  expect(s).not.toMatch(/read/);
});
