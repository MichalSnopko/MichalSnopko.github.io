import type { Education, Localized } from './types';

export const education: Education[] = [
  {
    period: { from: 2014, to: 2019 },
    kind: 'university',
    degree: 'Mgr.',
    school: { en: 'University · Faculty of Natural Sciences', sk: 'Univerzita · Fakulta prírodných vied', skDraft: true }, // TODO(michal): real university name
    field: { en: 'Applied Informatics', sk: 'Aplikovaná informatika' },
  },
  {
    period: { from: 2010, to: 2014 },
    kind: 'school',
    school: { en: 'Secondary Industrial School', sk: 'Stredná priemyselná škola', skDraft: true }, // TODO(michal): real school name
    field: { en: 'Information and Network Technologies', sk: 'Informačné a sieťové technológie' },
  },
];

export const languages: { code: string; name: Localized; level: Localized }[] = [
  { code: 'SK', name: { en: 'Slovak', sk: 'Slovenčina' }, level: { en: 'Native', sk: 'Materinský jazyk' } },
  { code: 'EN', name: { en: 'English', sk: 'Angličtina' }, level: { en: 'B2 · Upper-intermediate', sk: 'B2 · Pokročilý' } },
];
