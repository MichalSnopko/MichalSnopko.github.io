import type { Education, Localized } from './types';

export const education: Education[] = [
  {
    period: { from: 2014, to: 2019 },
    kind: 'university',
    degree: 'Mgr.',
    school: {
      en: 'Matej Bel University in Banská Bystrica · Faculty of Natural Sciences',
      sk: 'Univerzita Mateja Bela v Banskej Bystrici · Fakulta prírodných vied',
    },
    logo: 'schools/umb.png',
    field: { en: 'Applied Informatics', sk: 'Aplikovaná informatika' },
  },
  {
    period: { from: 2010, to: 2014 },
    kind: 'school',
    school: {
      en: 'Jozef Murgaš Secondary Technical School, Banská Bystrica',
      sk: 'Stredná priemyselná škola Jozefa Murgaša, Banská Bystrica',
    },
    logo: 'schools/spsjm.png',
    certificates: [
      { name: 'Cisco CCNA 1', issuer: 'cisco' },
      { name: 'Cisco IT Essentials', issuer: 'cisco' },
    ],
    field: { en: 'Information and Network Technologies', sk: 'Informačné a sieťové technológie' },
  },
];

export const languages: { code: string; name: Localized; level: Localized; levelShort: Localized }[] = [
  { code: 'SK', name: { en: 'Slovak', sk: 'Slovenčina' }, level: { en: 'Native', sk: 'Materinský jazyk' }, levelShort: { en: 'native', sk: 'materinský', skDraft: true } },
  { code: 'EN', name: { en: 'English', sk: 'Angličtina' }, level: { en: 'B2 · Upper-intermediate', sk: 'B2 · Pokročilý' }, levelShort: { en: 'B2', sk: 'B2' } },
];
