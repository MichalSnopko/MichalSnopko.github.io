import type { Education, Localized } from './types';

export const education: Education[] = [
  {
    period: '2014 – 2019',
    school: { en: 'University — Faculty of Natural Sciences', sk: 'Univerzita — Fakulta prírodných vied', skDraft: true },
    field: { en: 'Applied Informatics (Mgr.)', sk: 'Aplikovaná informatika (Mgr.)', skDraft: true },
  },
  {
    period: '2010 – 2014',
    school: { en: 'Secondary Industrial School', sk: 'Stredná priemyselná škola', skDraft: true },
    field: { en: 'Information and Network Technologies', sk: 'Informačné a sieťové technológie', skDraft: true },
  },
];

export const languages: { name: Localized; level: Localized }[] = [
  { name: { en: 'Slovak', sk: 'Slovenčina' }, level: { en: 'native', sk: 'materinský jazyk' } },
  { name: { en: 'English', sk: 'Angličtina' }, level: { en: 'B2', sk: 'B2' } },
];
