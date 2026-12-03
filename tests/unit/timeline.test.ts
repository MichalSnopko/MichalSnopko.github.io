import { describe, expect, test } from 'vitest';
import { COMPANIES } from '../../src/data/companies';
import { jobs } from '../../src/data/experience';
import type { Job } from '../../src/data/types';
import { assetImage } from '../../src/lib/images';
import { groupJobsByCompany, initials } from '../../src/lib/timeline';

describe('groupJobsByCompany', () => {
  test('real data: PSS then CoreTEQ with three roles', () => {
    const g = groupJobsByCompany(jobs);
    expect(g).toHaveLength(2);
    expect(g[0]).toMatchObject({ companyId: 'pss', to: 'present' });
    expect(g[0].jobs).toHaveLength(1);
    expect(g[1]).toMatchObject({ companyId: 'coreteq', from: 2017, to: 2026 });
    expect(g[1].jobs).toHaveLength(3);
  });

  test('a company that appears again later is a separate group', () => {
    const j = (companyId: Job['companyId'], from: number, to: number | 'present'): Job =>
      ({ companyId, period: { from, to }, role: { en: 'x' }, bullets: [], tech: [] });
    const g = groupJobsByCompany([j('coreteq', 2025, 'present'), j('pss', 2022, 2025), j('coreteq', 2018, 2022)]);
    expect(g.map((x) => x.companyId)).toEqual(['coreteq', 'pss', 'coreteq']);
    expect(g[0].to).toBe('present');
  });
});

describe('initials', () => {
  test('first letters of the first two words', () => {
    expect(initials('CoreTEQ Technology s.r.o.')).toBe('CT');
    expect(initials('Prvá stavebná sporiteľňa')).toBe('PS');
  });
});

test('every company logo resolves through the image pipeline', () => {
  for (const c of Object.values(COMPANIES)) if (c.logo) expect(() => assetImage(c.logo!)).not.toThrow();
});
