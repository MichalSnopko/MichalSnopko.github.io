import type { AiTool, Localized } from './types';

export const aiIntro: Localized = {
  en: 'AI tools are an integral part of my development workflow. I use them to work more efficiently, explore solutions and maintain high code quality.',
  sk: 'AI nástroje sú prirodzenou súčasťou môjho vývojového workflow. Pomáhajú mi pracovať efektívnejšie, hľadať vhodné riešenia a udržiavať vysokú kvalitu kódu.',
};

export const aiTools: AiTool[] = [
  {
    name: 'Claude Code',
    tech: 'claude-code',
    text: {
      en: 'Agentic development in the terminal — from planning and refactoring to specification-driven implementation.',
      sk: 'Agentický vývoj priamo v termináli — od plánovania a refaktoringu až po implementáciu podľa špecifikácie.',
    },
  },
  {
    name: 'Junie',
    tech: 'junie',
    text: {
      en: 'My daily AI coding assistant at PSS, integrated into JetBrains tools for Java and Angular development.',
      sk: 'Môj každodenný AI pomocník pri vývoji v PSS, integrovaný do nástrojov JetBrains na vývoj v Jave a Angulari.',
    },
  },
  {
    name: 'Codex',
    tech: 'codex',
    text: {
      en: 'Delegating well-defined tasks to AI and reviewing the results just like regular code.',
      sk: 'Zadávanie jasne definovaných úloh AI a kontrola výsledkov rovnako ako pri bežnom code review.',
    },
  },
  {
    name: 'Cursor',
    tech: 'cursor',
    text: {
      en: 'AI-assisted coding directly in the IDE, especially for everyday Angular and TypeScript development.',
      sk: 'Vývoj s podporou AI priamo v IDE, najmä pri každodennej práci s Angularom a TypeScriptom.',
    },
  },
];

export const aiWorkshop: Localized = {
  en: 'Completed a five-day workshop in Prague focused on agentic AI development and Specification-Driven Development (SDD).',
  sk: 'Absolvoval som päťdňový workshop v Prahe zameraný na agentický vývoj s AI a prístup Specification-Driven Development (SDD).',
};
