import type { Localized } from './types';

export type AboutPillarId = 'lasting' | 'lead' | 'e2e' | 'ai';
export type AboutPillar = { id: AboutPillarId; title: Localized; text: Localized };

export const profile = {
  degree: 'Mgr.',
  firstName: 'Michal',
  surname: 'Snopko',
  /** Photo in src/assets, e.g. 'profile/michal.jpg'. Until set, the hero shows the initial. */
  photo: undefined as string | undefined, // TODO(michal): add a profile photo
  title: { en: 'Senior Developer', sk: 'Senior Developer' } satisfies Localized,
  role: { en: 'Frontend-focused Fullstack Developer · Angular & Java', sk: 'Fullstack developer so zameraním na frontend · Angular a Java' } satisfies Localized,
  tagline: {
    en: 'I build scalable, accessible interfaces and the Java backends that power them.',
    sk: 'Vyvíjam škálovateľné a prístupné používateľské rozhrania aj Java backendy, ktoré ich poháňajú.',
  } satisfies Localized,
  about: {
    /** Rendered as `before highlight after`; the component adds the spaces (pick() trims). */
    headline: {
      before: { en: 'Frontend developer building', sk: 'Frontend developer, ktorý vyvíja' },
      highlight: { en: 'systems designed to scale and last', sk: 'systémy pripravené rásť a dlhodobo fungovať' },
      after: {
        en: '— with {years} of experience across e-government, education and fintech.',
        sk: '— s {years} skúseností v oblasti e-governmentu, vzdelávania a fintechu.',
      },
    },
    pillars: [
      {
        id: 'lasting',
        title: { en: 'Built to last', sk: 'Stavané na roky' },
        text: {
          en: 'Large Angular applications built on a solid architecture, reusable component libraries and regular upgrades that keep them maintainable for years.',
          sk: 'Rozsiahle Angular aplikácie s pevnými architektonickými základmi, znovupoužiteľnými knižnicami komponentov a pravidelnými aktualizáciami, ktoré zabezpečujú ich dlhodobú udržateľnosť.',
        },
      },
      {
        id: 'lead',
        title: { en: 'Mentoring & team leadership', sk: 'Mentoring a vedenie tímu' },
        text: {
          en: 'Led frontend teams: mentoring developers, code reviews and coordinating with UX and backend so the team ships together.',
          sk: 'Viedol som frontendové tímy: mentoring vývojárov, code review a koordinácia s UX a backendom, aby tím dodával ako celok.',
        },
      },
      {
        id: 'e2e',
        title: { en: 'End-to-end development', sk: 'Vývoj od frontendu po backend' },
        text: {
          en: 'Java and Spring Boot backends, REST/OpenAPI contracts and DevOps for personal projects. I understand how the pieces fit together beyond the user interface.',
          sk: 'Java a Spring Boot backendy, REST/OpenAPI kontrakty a DevOps pri vlastných projektoch. Rozumiem tomu, ako spolu jednotlivé časti aplikácie fungujú, nielen tomu, čo vidí používateľ.',
        },
      },
      {
        id: 'ai',
        title: { en: 'AI as a development partner', sk: 'AI ako partner pri vývoji' },
        text: {
          en: 'I use AI agents as part of my daily development workflow. Claude Code and Junie help me plan, implement and refine code, while I stay responsible for direction and quality.',
          sk: 'AI agentov využívam ako súčasť každodenného vývoja. Claude Code a Junie mi pomáhajú s plánovaním, implementáciou a zlepšovaním kódu, pričom za smerovanie a kvalitu riešení zodpovedám ja.',
        },
      },
    ] satisfies AboutPillar[],
  },
};
