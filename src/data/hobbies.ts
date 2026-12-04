import type { Hobby, Localized } from './types';

export const family: Localized = {
  en: "Outside of work I'm a family man. When I'm not coding, you'll find me on a run (I also enjoy races and other running events), on a hike or in the kitchen — and I never stop learning new things.",
  sk: 'Mimo práce som rodinný typ. Keď neprogramujem, nájdete ma pri behu (rád sa zúčastňujem aj pretekov a iných bežeckých podujatí), na túre alebo v kuchyni — a stále sa učím niečo nové.',
};

/** Personal headline that opens the Beyond code section. */
export const beyondHeadline: Localized = {
  en: 'Family first. Then trails, kitchen and a lot of curiosity.',
  sk: 'Na prvom mieste rodina. Potom hory, kuchyňa a veľa zvedavosti.',
};

/** Hobbies shown as photo tiles (first one is the tall tile). Tiles without a photo show a gradient + icon. */
export const beyondMosaic: Hobby['id'][] = ['hiking', 'cooking', 'running'];

export const hobbies: Hobby[] = [
  {
    id: 'running',
    title: { en: 'Running', sk: 'Beh' },
    text: { en: 'My way to clear my head — and the occasional race.', sk: 'Môj spôsob, ako si vyčistiť hlavu — a občas aj preteky.', skDraft: true },
    // TODO(michal): add a running photo (src/assets/hobbies/running.jpg → photo: 'hobbies/running.jpg')
  },
  {
    id: 'swimming',
    title: { en: 'Swimming', sk: 'Plávanie' },
    text: { en: 'Laps in the pool to reset after a long day.', sk: 'Pár dĺžok v bazéne ako reset po dlhom dni.' },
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
    title: { en: 'Hiking', sk: 'Turistika' },
    text: { en: 'Mountains, trails and long days outside.', sk: 'Hory, chodníky a dlhé dni vonku.', skDraft: true },
    photo: 'hobbies/hike.jpg',
  },
  {
    id: 'cooking',
    title: { en: 'Cooking & baking', sk: 'Varenie a pečenie' },
    text: { en: 'Trying new recipes — the kitchen is my other playground.', sk: 'Skúšam nové recepty — kuchyňa je moje druhé ihrisko.', skDraft: true },
    photo: 'hobbies/poke.jpg',
  },
  {
    id: 'learning',
    title: { en: 'Learning', sk: 'Učenie sa' },
    text: { en: 'New areas of programming and AI, always something on the go.', sk: 'Nové oblasti programovania a AI — vždy niečo rozrobené.', skDraft: true },
  },
];
