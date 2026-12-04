import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });

test('second accent is violet', () => {
  expect(readFileSync('src/styles/global.css', 'utf8')).toMatch(/--color-accent-2:\s*#8b5cf6;/);
});

test('no hard-coded pink left in sources', () => {
  const text = [...files('src'), ...files('scripts')]
    .filter((f) => /\.(astro|ts|css|svg|mjs)$/.test(f))
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n');
  expect(text).not.toMatch(/ec4899|236[_ ,]+72[_ ,]+153/i);
});

test('components and layouts use design tokens, not hard-coded colours', () => {
  for (const f of [...files('src/components'), ...files('src/layouts')].filter((f) => f.endsWith('.astro'))) {
    const text = readFileSync(f, 'utf8');
    expect(text, f).not.toMatch(/#[0-9a-f]{6}\b|rgb\(\s*\d|rgb_\d/i);
  }
});

test('text on the always-white logo badges does not use the theme background colour', () => {
  expect(readFileSync('src/components/sections/Experience.astro', 'utf8')).not.toMatch(/data-initials[^>]*text-bg/);
});

test('theme-color values match the background token of each theme', async () => {
  const { THEME_COLOR } = await import('../../src/lib/theme');
  const css = readFileSync('src/styles/global.css', 'utf8');
  expect(css).toMatch(new RegExp(`@theme \\{[^}]*--color-bg: ${THEME_COLOR.dark};`));
  expect(css).toMatch(new RegExp(`html\\[data-theme='light'\\] \\{[^}]*--color-bg: ${THEME_COLOR.light};`));
});
