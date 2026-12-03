import type { Localized } from './types';

export type AboutPillarId = 'lasting' | 'lead' | 'e2e' | 'ai';
export type AboutPillar = { id: AboutPillarId; title: Localized; text: Localized };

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
  about: {
    /** Rendered as `before highlight after`; the component adds the spaces (pick() trims). */
    headline: {
      before: { en: 'Frontend developer who builds', sk: 'Frontend developer, ktorý stavia', skDraft: true },
      highlight: { en: 'large systems that stay maintainable', sk: 'veľké systémy, ktoré sa dajú dlhodobo udržiavať', skDraft: true },
      after: {
        en: '— {years} across e-government, education and lately fintech.',
        sk: '— {years} v e-governmente, vzdelávaní a naposledy vo fintechu.',
        skDraft: true,
      },
    },
    pillars: [
      {
        id: 'lasting',
        title: { en: 'Built to last', sk: 'Stavané na roky', skDraft: true },
        text: {
          en: 'Large Angular systems with clear architecture, reusable component libraries and upgrades that keep them healthy for years.',
          sk: 'Veľké Angular systémy s jasnou architektúrou, znovupoužiteľnými knižnicami komponentov a upgradmi, vďaka ktorým vydržia roky.',
          skDraft: true,
        },
      },
      {
        id: 'lead',
        title: { en: 'Mentor & team lead', sk: 'Mentor a team lead', skDraft: true },
        text: {
          en: 'Led frontend teams: mentoring developers, code reviews and coordinating with UX and backend so the team ships together.',
          sk: 'Viedol som frontendové tímy: mentoring vývojárov, code review a koordinácia s UX a backendom, aby tím dodával spolu.',
          skDraft: true,
        },
      },
      {
        id: 'e2e',
        title: { en: 'End to end', sk: 'Od začiatku do konca', skDraft: true },
        text: {
          en: 'Java and Spring Boot backends, REST/OpenAPI contracts, DevOps for my own projects — I know how the whole app works, not just the UI.',
          sk: 'Java a Spring Boot backendy, REST/OpenAPI kontrakty, DevOps pre vlastné projekty — viem, ako funguje celá aplikácia, nielen UI.',
          skDraft: true,
        },
      },
      {
        id: 'ai',
        title: { en: 'AI as a teammate', sk: 'AI ako kolega', skDraft: true },
        text: {
          en: 'I work with AI agents like with a colleague: Claude Code and Junie pair with me daily, I set direction and review.',
          sk: 'S AI agentmi pracujem ako s kolegom: Claude Code a Junie so mnou denne pracujú v pároch, ja určujem smer a robím review.',
          skDraft: true,
        },
      },
    ] satisfies AboutPillar[],
  },
};
