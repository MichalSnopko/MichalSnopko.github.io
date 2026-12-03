import type { Conference } from './types';

export const conferences: Conference[] = [
  {
    name: 'NgRome 24',
    year: 2024,
    kind: 'conference',
    place: 'Rome, Italy',
    takeaway: {
      en: 'Talks and workshops on Angular, TypeScript, state management and performance; applied selected best practices in daily work.',
      sk: 'Prednášky a workshopy o Angulari, TypeScripte, state managemente a výkone; vybrané postupy som zaviedol do každodennej práce.',
      skDraft: true,
    },
  },
  {
    name: 'Angular Architecture Workshop',
    year: 2024,
    kind: 'workshop',
    place: 'Rome, Italy',
    takeaway: {
      en: 'Hands-on workshop on scalable Angular architecture: feature structure, state patterns, dependency boundaries and maintainability.',
      sk: 'Praktický workshop o škálovateľnej architektúre Angular aplikácií: štruktúra modulov, state patterny, hranice závislostí a udržiavateľnosť.',
      skDraft: true,
    },
  },
  {
    name: 'JSDays 26',
    year: 2026,
    kind: 'conference',
    place: 'Online',
    takeaway: {
      en: 'Talks on everyday use of AI tools and on preventing XSS attacks.',
      sk: 'Prednášky o každodennom používaní AI nástrojov a o prevencii XSS útokov.',
      skDraft: true,
    },
  },
  {
    name: 'AI workshop',
    year: 2026,
    kind: 'workshop',
    place: 'Prague, Czechia',
    takeaway: {
      en: '5-day workshop on AI development in agentic mode, focused on Specification-Driven Development.',
      sk: '5-dňový workshop o vývoji s AI v agentovom režime so zameraním na Specification-Driven Development.',
      skDraft: true,
    },
  },
];
