import { describe, expect, test } from 'vitest';
import { localePath, otherLang, pick, t } from '../../src/lib/i18n';
import { UI } from '../../src/lib/ui-strings';

describe('pick', () => {
  test('returns Slovak when present', () => {
    expect(pick({ en: 'Hello', sk: 'Ahoj' }, 'sk')).toBe('Ahoj');
  });
  test('falls back to English when Slovak is missing', () => {
    expect(pick({ en: 'Hello' }, 'sk')).toBe('Hello');
  });
  test('falls back to English when Slovak is blank', () => {
    expect(pick({ en: 'Hello', sk: '  ' }, 'sk')).toBe('Hello');
  });
  test('returns English for en', () => {
    expect(pick({ en: 'Hello', sk: 'Ahoj' }, 'en')).toBe('Hello');
  });
});

describe('locale paths', () => {
  test('default locale has no prefix', () => {
    expect(localePath('en')).toBe('/');
  });
  test('sk is prefixed', () => {
    expect(localePath('sk')).toBe('/sk/');
  });
  test('otherLang toggles', () => {
    expect(otherLang('en')).toBe('sk');
    expect(otherLang('sk')).toBe('en');
  });
});

describe('UI dictionary', () => {
  test('every EN key has a non-empty SK value', () => {
    for (const k of Object.keys(UI.en)) {
      expect((UI.sk as Record<string, string>)[k]?.trim(), k).toBeTruthy();
    }
  });
  test('t looks up per language', () => {
    expect(t('en', 'nav.about')).toBe('About');
    expect(t('sk', 'nav.about')).toBe('O mne');
  });
});
