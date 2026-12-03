import { t, type Lang } from './i18n';

/** Whole years of experience since `since` (calendar year), minimum 1. */
export function yearsSince(since: number, now = new Date()): number {
  return Math.max(1, now.getFullYear() - since);
}

/** "9 years" / "9 rokov" with correct Slovak plural (1 rok, 2–4 roky, 5+ rokov). */
export function yearsLabel(n: number, lang: Lang): string {
  const key = n === 1 ? 'stack.years.one' : n >= 2 && n <= 4 ? 'stack.years.few' : 'stack.years.many';
  return `${n} ${t(lang, key)}`;
}
