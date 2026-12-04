import type { Hobby, Localized } from './types';

export const family: Localized = {
  en: "Outside of work I'm a family man. When I'm not coding, you'll find me on a run, on a hiking trail or in the kitchen — and I never stop learning new things.",
  sk: 'Mimo práce som rodinný typ. Keď neprogramujem, nájdete ma na behu, na turistickom chodníku alebo v kuchyni — a nové veci sa učím stále.',
  skDraft: true,
};

/** Personal headline that opens the Beyond code section. */
export const beyondHeadline: Localized = {
  en: 'Family first. Then trails, kitchen and a lot of curiosity.',
  sk: 'Na prvom mieste rodina. Potom chodníky, kuchyňa a veľa zvedavosti.',
  skDraft: true,
};

/** Hobbies shown as photo tiles (first one is the tall tile). Tiles without a photo show a gradient + icon. */
export const beyondMosaic: Hobby['id'][] = ['running', 'hiking', 'cooking'];

export const hobbies: Hobby[] = [
  {
    id: 'running',
    title: { en: 'Running', sk: 'Beh' },
    text: { en: 'My way to clear my head — and the occasional race.', sk: 'Môj spôsob, ako si vyčistiť hlavu — a občas aj preteky.', skDraft: true },
    photo: 'hobbies/running-placeholder.svg', // TODO(michal): replace with a real running photo
  },
  {
    id: 'swimming',
    title: { en: 'Swimming', sk: 'Plávanie' },
    text: { en: 'Laps in the pool to reset after a long day.', sk: 'Bazén na reset po dlhom dni.', skDraft: true },
  },
  {
    id: 'cycling',
    title: { en: 'Cycling', sk: 'Bicykel' },
    text: { en: 'Road and trail rides, the longer the better.', sk: 'Na ceste aj v teréne — čím dlhšie, tým lepšie.', skDraft: true },
  },
  {
    id: 'nordic-walking',
    title: { en: 'Nordic walking', sk: 'Nordic walking' },
    text: { en: 'Poles, fresh air and a steady pace.', sk: 'Paličky, čerstvý vzduch a pokojné tempo.', skDraft: true },
  },
  {
    id: 'hiking',
    // TODO(michal): add a hiking photo (src/assets/hobbies/hiking.jpg → photo: 'hobbies/hiking.jpg')
    title: { en: 'Hiking', sk: 'Turistika' },
    text: { en: 'Mountains, trails and long days outside.', sk: 'Hory, chodníky a dlhé dni vonku.', skDraft: true },
  },
  {
    id: 'cooking',
    // TODO(michal): add a cooking/baking photo (src/assets/hobbies/cooking.jpg → photo: 'hobbies/cooking.jpg')
    title: { en: 'Cooking & baking', sk: 'Varenie a pečenie' },
    text: { en: 'Trying new recipes — the kitchen is my other playground.', sk: 'Skúšam nové recepty — kuchyňa je moje druhé ihrisko.', skDraft: true },
  },
  {
    id: 'learning',
    title: { en: 'Learning', sk: 'Učenie sa' },
    text: { en: 'New areas of programming and AI, always something on the go.', sk: 'Nové oblasti programovania a AI — vždy niečo rozrobené.', skDraft: true },
  },
];
