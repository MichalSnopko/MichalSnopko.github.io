import type { Hobby, Localized } from './types';

export const family: Localized = {
  en: "Outside of work I'm a family man. When I'm not coding, you'll find me on a run, on a hiking trail or in the kitchen — and I never stop learning new things.",
  sk: 'Mimo práce som rodinný typ. Keď neprogramujem, nájdete ma na behu, na turistickom chodníku alebo v kuchyni — a nové veci sa učím stále.',
  skDraft: true,
};

export const hobbies: Hobby[] = [
  {
    id: 'running',
    title: { en: 'Running', sk: 'Beh' },
    text: { en: 'My way to clear my head — and the occasional race.', sk: 'Môj spôsob, ako si vyčistiť hlavu — a občas aj preteky.', skDraft: true },
    photo: '/images/hobbies/running-placeholder.svg', // TODO(michal): replace with a real running photo
  },
  {
    id: 'hiking',
    title: { en: 'Hiking', sk: 'Turistika' },
    text: { en: 'Mountains, trails and long days outside.', sk: 'Hory, chodníky a dlhé dni vonku.', skDraft: true },
  },
  {
    id: 'sport',
    title: { en: 'Sport', sk: 'Šport' },
    text: { en: 'Staying active in any form.', sk: 'Pohyb v akejkoľvek podobe.', skDraft: true },
  },
  {
    id: 'cooking',
    title: { en: 'Cooking & baking', sk: 'Varenie a pečenie' },
    text: { en: 'Trying new recipes — the kitchen is my other playground.', sk: 'Skúšam nové recepty — kuchyňa je moje druhé ihrisko.', skDraft: true },
  },
  {
    id: 'learning',
    title: { en: 'Learning', sk: 'Učenie sa' },
    text: { en: 'New areas of programming and AI, always something on the go.', sk: 'Nové oblasti programovania a AI — vždy niečo rozrobené.', skDraft: true },
  },
];
