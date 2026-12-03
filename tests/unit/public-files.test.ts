import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { expect, test } from 'vitest';
import { SITE } from '../../src/config';

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('only configured CV PDFs are published, never the source CV', () => {
  const pdfs = walk('public').filter((p) => p.toLowerCase().endsWith('.pdf'));
  const allowed = new Set(Object.values(SITE.cv).filter(Boolean));
  for (const p of pdfs) {
    const url = '/' + relative('public', p).split('\\').join('/');
    expect(allowed.has(url), `${url} is not referenced by SITE.cv`).toBe(true);
    expect(p, 'looks like the source CV').not.toMatch(/zivotopis|anonymi[sz]ed|kópia/i);
  }
});
