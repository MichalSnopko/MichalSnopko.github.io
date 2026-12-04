import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { SITE } from '../../src/config';

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('no PDF is published and there is no CV download (contact is via LinkedIn or e-mail)', () => {
  expect(walk('public').filter((p) => p.toLowerCase().endsWith('.pdf'))).toEqual([]);
  expect('cv' in SITE).toBe(false);
});

test('favicon is the personal gradient "M", not the Astro starter logo', () => {
  const svg = readFileSync('public/favicon.svg', 'utf8');
  expect(svg).not.toContain('M50.4 78.5');
  expect(svg).toMatch(/#6366f1/i);
  expect(svg).toMatch(/#8b5cf6/i);
  const ico = readFileSync('public/favicon.ico');
  expect([...ico.subarray(0, 4)]).toEqual([0, 0, 1, 0]);
  expect(ico.includes(Buffer.from('PNG'))).toBe(true);
});

test('social preview image is generated with the full name', () => {
  expect(readFileSync('scripts/generate-og.mjs', 'utf8')).toContain('Michal Snopko');
});
