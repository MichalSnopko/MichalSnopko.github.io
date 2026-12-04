import { describe, expect, test } from 'vitest';
import { filterProjects, parseTechParam, techsInUse } from '../../src/lib/filter';
import type { TechId } from '../../src/lib/tech';

describe('parseTechParam', () => {
  test('reads a known tech', () => {
    expect(parseTechParam('?tech=angular')).toBe('angular');
  });
  test('ignores unknown tech', () => {
    expect(parseTechParam('?tech=foo')).toBeNull();
  });
  test('ignores empty value and empty search', () => {
    expect(parseTechParam('?tech=')).toBeNull();
    expect(parseTechParam('')).toBeNull();
  });
  test('ignores prototype keys', () => {
    expect(parseTechParam('?tech=constructor')).toBeNull();
  });
});

describe('filterProjects', () => {
  const items: { tech: TechId[] }[] = [{ tech: ['angular'] }, { tech: ['java', 'angular'] }, { tech: ['java'] }];
  test('keeps only projects using the tech', () => {
    expect(filterProjects(items, 'java')).toHaveLength(2);
  });
  test('null returns the same list', () => {
    expect(filterProjects(items, null)).toBe(items);
  });
});

describe('techsInUse', () => {
  test('sorted by frequency, then name', () => {
    const items: { tech: TechId[] }[] = [{ tech: ['java', 'angular'] }, { tech: ['angular', 'kafka'] }, { tech: ['java'] }];
    expect(techsInUse(items)).toEqual(['angular', 'java', 'kafka']);
  });
});

import { projects } from '../../src/data/projects';

describe('project focus', () => {
  test('every project has the agreed focus', () => {
    const by = (f: string) => projects.filter((p) => p.focus === f).map((p) => p.name);
    expect(by('frontend')).toEqual([
      'ms-uikit', 'DacoSiDe Assessment', 'EduQ', 'DocuArt Signer', 'Central Integration Platform',
      'Digital Coalition', 'Central Economic System of Social Security', 'Internal Attendance and Tracking System',
    ]);
    expect(by('fullstack')).toEqual([
      'HomeTogether', 'Banking Platform', 'Pyjamas Academy', 'Military Social Security System',
      'Business Register Demo', 'Register of Records of Guaranteed Conversion', 'Healthcare provider portal',
    ]);
    expect(by('backend')).toEqual(['Personal Data Management']);
  });
});
