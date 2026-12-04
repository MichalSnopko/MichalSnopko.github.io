import { expect, test } from 'vitest';
import { isTooDark, isTooLight } from '../../src/lib/color';

test('very dark brand colours are flagged (invisible on the dark theme)', () => {
  expect(isTooDark('#000000')).toBe(true);
  expect(isTooDark('#DD0031')).toBe(false);
});

test('very light brand colours are flagged (invisible on white surfaces)', () => {
  expect(isTooLight('#F7DF1E')).toBe(true); // JavaScript
  expect(isTooLight('#61DAFB')).toBe(true); // React
  expect(isTooLight('#DD0031')).toBe(false); // Angular
  expect(isTooLight('#6DB33F')).toBe(false); // Spring
});
