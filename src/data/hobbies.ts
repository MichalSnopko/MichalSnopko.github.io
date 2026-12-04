import type { Hobby, Localized } from './types';

export const family: Localized = {
  en: "Outside of work, family comes first. When I'm not coding, you'll usually find me running, taking part in races, hiking or experimenting in the kitchen. I'm also always curious to learn something new.",
  sk: 'Mimo práce je pre mňa na prvom mieste rodina. Keď práve neprogramujem, najčastejšie ma nájdete pri behu, na pretekoch, turistike alebo pri skúšaní nových receptov. Rád objavujem nové veci a neustále sa učím.',
};

/** Personal headline that opens the Beyond code section. */
export const beyondHeadline: Localized = {
  en: 'Family first. Then running and races, hiking, different sports, the kitchen and plenty of curiosity.',
  sk: 'Na prvom mieste rodina. Potom beh a preteky, turistika, rôzne športy, kuchyňa a stále veľa zvedavosti.',
};

/** Hobbies shown as photo tiles (first one is the tall tile). Tiles without a photo show a gradient + icon. */
export const beyondMosaic: Hobby['id'][] = ['hiking', 'cooking', 'running'];

export const hobbies: Hobby[] = [
  {
    id: 'running',
    title: { en: 'Running', sk: 'Beh' },
    text: { en: 'A way to clear my head, stay active and occasionally test myself in a race.', sk: 'Spôsob, ako si vyčistiť hlavu, zostať aktívny a občas si otestovať svoje schopnosti na pretekoch.' },
    // TODO(michal): add a running photo (src/assets/hobbies/running.jpg → photo: 'hobbies/running.jpg')
  },
  {
    id: 'swimming',
    title: { en: 'Swimming', sk: 'Plávanie' },
    text: { en: 'A few laps in the pool to recharge after a long day.', sk: 'Pár dĺžok v bazéne na načerpanie energie po dlhom dni.' },
  },
  {
    id: 'cycling',
    title: { en: 'Cycling', sk: 'Cyklistika' },
    text: { en: 'Exploring roads and trails on two wheels — the longer the ride, the better.', sk: 'Objavovanie ciest a trás v teréne na dvoch kolesách — čím dlhší výlet, tým lepšie.' },
  },
  {
    id: 'nordic-walking',
    title: { en: 'Nordic walking', sk: 'Nordic walking' },
    text: { en: 'Poles, fresh air and a steady pace.', sk: 'Paličky, čerstvý vzduch a pokojné tempo.' },
  },
  {
    id: 'hiking',
    title: { en: 'Hiking', sk: 'Turistika' },
    text: { en: 'Mountains, trails and long days spent outdoors.', sk: 'Hory, turistické chodníky a dlhé dni strávené v prírode.' },
    photo: 'hobbies/hike.jpg',
  },
  {
    id: 'cooking',
    title: { en: 'Cooking & baking', sk: 'Varenie a pečenie' },
    text: { en: 'Exploring new recipes and experimenting in the kitchen.', sk: 'Objavovanie nových receptov a experimentovanie v kuchyni.' },
    photo: 'hobbies/poke.jpg',
  },
  {
    id: 'learning',
    title: { en: 'Continuous learning', sk: 'Neustále vzdelávanie' },
    text: { en: "Exploring new areas of software development and AI — there's always something new to learn.", sk: 'Objavovanie nových oblastí vývoja softvéru a AI — stále je čo nové objavovať.' },
  },
];
