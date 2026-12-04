import { expect, test } from 'vitest';
import { yearsSince } from '../../src/lib/years';

test('counts full calendar years since start', () => {
  expect(yearsSince(2017, new Date('2026-12-03'))).toBe(9);
});

test('is at least 1 in the starting year', () => {
  expect(yearsSince(2026, new Date('2026-01-01'))).toBe(1);
});

import { yearsLabel } from '../../src/lib/years';

test('English year labels', () => {
  expect(yearsLabel(1, 'en')).toBe('1 year');
  expect(yearsLabel(9, 'en')).toBe('9 years');
});

test('Slovak year labels use plural forms', () => {
  expect(yearsLabel(1, 'sk')).toBe('1 rok');
  expect(yearsLabel(3, 'sk')).toBe('3 roky');
  expect(yearsLabel(7, 'sk')).toBe('7 rokov');
});

import { yearsInPeriods } from '../../src/lib/years';

test('sums only the active periods', () => {
  const now = new Date('2026-12-03');
  expect(yearsInPeriods([{ from: 2017, to: 2021 }, { from: 2026, to: 'present' }], now)).toBe(5);
});

test('a single ongoing period equals yearsSince', () => {
  expect(yearsInPeriods([{ from: 2019, to: 'present' }], new Date('2026-12-03'))).toBe(7);
});

import { fillYears } from '../../src/lib/years';

test('fillYears replaces the {years} token', () => {
  expect(fillYears('— {years} across', '9 years')).toBe('— 9 years across');
  expect(fillYears('no token', '9 years')).toBe('no token');
});

import { careerYearsLabel } from '../../src/lib/years';

test('career years count every calendar year worked, shown as "N+" (Slovak in the instrumental case)', () => {
  expect(careerYearsLabel(2017, 'en', new Date('2026-12-04'))).toBe('10+ years');
  expect(careerYearsLabel(2017, 'sk', new Date('2026-12-04'))).toBe('10+ rokmi'); // instrumental, used after "s"
  expect(careerYearsLabel(2017, 'en', new Date('2027-01-01'))).toBe('11+ years');
});
