import { t, type Lang } from './i18n';

/** Whole years of experience since `since` (calendar year), minimum 1. */
export function yearsSince(since: number, now = new Date()): number {
  return Math.max(1, now.getFullYear() - since);
}

export type Period = { from: number; to: number | 'present' };

/** Total years across active periods; each period counts at least 1 year (e.g. 2017–2021 + 2026–now = 5 in 2026). */
export function yearsInPeriods(periods: Period[], now = new Date()): number {
  const year = now.getFullYear();
  return periods.reduce((sum, p) => sum + Math.max(1, (p.to === 'present' ? year : p.to) - p.from), 0);
}

/** "2021 – 2026", "2026 – present" / "2026 – súčasnosť", or a single year "2025". */
export function periodLabel(p: Period, lang: Lang): string {
  if (p.to === p.from) return String(p.from);
  return `${p.from} – ${p.to === 'present' ? t(lang, 'experience.present') : p.to}`;
}

/** "9 years" / "9 rokov" with correct Slovak plural (1 rok, 2–4 roky, 5+ rokov). */
export function yearsLabel(n: number, lang: Lang): string {
  const key = n === 1 ? 'stack.years.one' : n >= 2 && n <= 4 ? 'stack.years.few' : 'stack.years.many';
  return `${n} ${t(lang, key)}`;
}

/** Fills every `{years}` token in a template with an already localized label. */
export function fillYears(template: string, label: string): string {
  return template.replaceAll('{years}', label);
}

/**
 * Career length: every calendar year worked, including the first. English "10+ years"; Slovak is the
 * instrumental "10+ rokmi", because the Slovak templates use it after "s" ("s 10+ rokmi skúseností").
 */
export function careerYearsLabel(since: number, lang: Lang, now = new Date()): string {
  const n = now.getFullYear() - since + 1;
  return lang === 'sk' ? `${n}+ rokmi` : `${n}+ ${yearsLabel(n, lang).split(' ')[1]}`;
}
