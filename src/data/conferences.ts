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
    },
  },
  {
    name: 'Angular Architecture Workshop',
    year: 2024,
    kind: 'workshop',
    place: 'Rome, Italy',
    takeaway: {
      en: 'Hands-on workshop on scalable Angular architecture: feature structure, state patterns, dependency boundaries and maintainability.',
      sk: 'Praktický workshop o škálovateľnej architektúre Angular aplikácií: štruktúra feature modulov, state patterny, hranice závislostí a udržiavateľnosť.',
    },
  },
  {
    name: 'JSDays 26',
    year: 2026,
    kind: 'conference',
    place: 'Online',
    takeaway: {
      en: 'Talks covering practical AI tool usage in development and techniques for preventing XSS attacks.',
      sk: 'Prednášky o praktickom využití AI nástrojov pri vývoji a technikách prevencie XSS útokov.',
    },
  },
  {
    name: 'AI workshop',
    year: 2026,
    kind: 'workshop',
    place: 'Prague, Czechia',
    takeaway: {
      en: '5-day workshop on AI development in agentic mode, focused on Specification-Driven Development.',
      sk: '5-dňový workshop o vývoji s AI v agentickom režime so zameraním na Specification-Driven Development.',
    },
  },
];
