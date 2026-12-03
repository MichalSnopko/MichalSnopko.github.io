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
