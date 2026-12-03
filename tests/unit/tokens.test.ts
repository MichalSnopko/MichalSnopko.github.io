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
