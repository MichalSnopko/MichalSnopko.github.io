import type { Localized } from '../data/types';
import { UI } from './ui-strings';

export type Lang = 'en' | 'sk';
export const LANGS: readonly Lang[] = ['en', 'sk'];
export type UiKey = keyof typeof UI.en;

/** Text for `lang`; Slovak falls back to English when missing or blank. */
export function pick(text: Localized, lang: Lang): string {
  if (lang === 'sk') {
    const sk = text.sk?.trim();
    if (sk) return sk;
  }
  return text.en.trim();
}

/** UI dictionary lookup; Slovak falls back to English. */
export function t(lang: Lang, key: UiKey): string {
  const dict = UI[lang] as Partial<Record<UiKey, string>>;
  return dict[key]?.trim() || UI.en[key];
}

/** URL path for a language. English (default) has no prefix. */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === 'en' ? clean : `/${lang}${clean}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'sk' : 'en';
}
