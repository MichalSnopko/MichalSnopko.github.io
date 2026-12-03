import type { Article } from '../data/types';
import type { Lang } from './i18n';

/** "Medium · Mar 2026 · 5 min read" / "Medium · mar 2026 · 5 min čítania". */
export function articleMeta(a: Article, lang: Lang): string {
  const date = new Intl.DateTimeFormat(lang === 'sk' ? 'sk-SK' : 'en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${a.date}T00:00:00Z`));
  return `Medium · ${date} · ${a.minutes} min ${lang === 'sk' ? 'čítania' : 'read'}`;
}
