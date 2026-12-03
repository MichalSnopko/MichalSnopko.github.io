import type { Localized } from './types';

export const profile = {
  degree: 'Mgr.',
  firstName: 'Michal',
  surname: 'Surname', // TODO(michal): real surname
  /** Photo in src/assets, e.g. 'profile/michal.jpg'. Until set, the hero shows the initial. */
  photo: undefined as string | undefined, // TODO(michal): add a profile photo
  title: { en: 'Senior Developer', sk: 'Senior Developer' } satisfies Localized,
  role: { en: 'Frontend-focused · Angular & Java', sk: 'Zameraný na frontend · Angular a Java', skDraft: true } satisfies Localized,
  tagline: {
    en: 'I build fast, accessible interfaces — and the Java backends behind them.',
    sk: 'Staviam rýchle a prístupné rozhrania — aj Java backendy, ktoré za nimi stoja.',
    skDraft: true,
  } satisfies Localized,
  about: [
    {
      en: "I'm a senior developer with 9 years of experience, focused on the frontend. Most of my work is large-scale Angular applications for fintech, e-government and education — built in agile teams, in close collaboration with UX designers and backend developers.",
      sk: 'Som senior developer s 9 rokmi praxe a so zameraním na frontend. Väčšinou robím na rozsiahlych Angular aplikáciách pre fintech, e-government a vzdelávanie — v agilných tímoch a v úzkej spolupráci s UX dizajnérmi a backend vývojármi.',
      skDraft: true,
    },
    {
      en: 'I started as a Java developer, so I am at home on both sides: Spring Boot services, REST/OpenAPI design and the integrations between frontend and backend. Lately I have been learning DevOps to ship my own side projects end-to-end.',
      sk: 'Začínal som ako Java developer, takže sa vyznám na oboch stranách: Spring Boot služby, návrh REST/OpenAPI a integrácie medzi frontendom a backendom. Posledné obdobie sa učím DevOps, aby som vlastné projekty dokázal dotiahnuť od kódu až po nasadenie.',
      skDraft: true,
    },
  ] satisfies Localized[],
  teamLead: {
    en: 'Team lead of small frontend teams — mentoring, code reviews and task coordination.',
    sk: 'Viedol som malé frontendové tímy — mentoring, code review a koordinácia úloh.',
    skDraft: true,
  } satisfies Localized,
};
