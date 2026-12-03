import type { AiTool, Localized } from './types';

export const aiIntro: Localized = {
  en: 'AI tools are part of my daily workflow — I use them to move faster while keeping code quality high, and I explore running models locally.',
  sk: 'AI nástroje sú súčasťou mojej každodennej práce — pomáhajú mi pracovať rýchlejšie bez straty kvality kódu. Popri tom skúšam lokálne modely.',
  skDraft: true,
};

export const aiTools: AiTool[] = [
  {
    name: 'Claude Code',
    tech: 'claude-code',
    text: {
      en: 'Agentic coding in the terminal: planning, refactoring and spec-driven feature work.',
      sk: 'Agentové programovanie v termináli: plánovanie, refaktoring a vývoj podľa špecifikácie.',
      skDraft: true,
    },
  },
  {
    name: 'Junie',
    tech: 'junie',
    text: {
      en: 'My everyday coding agent at PSS — working right inside IntelliJ IDEA and WebStorm on Java and Angular code.',
      sk: 'Môj každodenný coding agent v PSS — pracuje priamo v IntelliJ IDEA a WebStorme nad Java aj Angular kódom.',
      skDraft: true,
    },
  },
  {
    name: 'Codex',
    tech: 'codex',
    text: {
      en: 'Delegating well-scoped tasks and reviewing the results like a pull request.',
      sk: 'Delegovanie jasne vymedzených úloh a kontrola výsledku ako pri pull requeste.',
      skDraft: true,
    },
  },
  {
    name: 'Cursor',
    tech: 'cursor',
    text: {
      en: 'AI-assisted editing inside the IDE for day-to-day Angular and TypeScript work.',
      sk: 'Úpravy kódu s pomocou AI priamo v IDE pri každodennej práci s Angularom a TypeScriptom.',
      skDraft: true,
    },
  },
];

export const aiWorkshop: Localized = {
  en: 'Completed a 5-day workshop on agentic AI development with a focus on Specification-Driven Development (SDD).',
  sk: 'Absolvoval som 5-dňový workshop o agentovom vývoji s AI so zameraním na Specification-Driven Development (SDD).',
  skDraft: true,
};

export const aiExperiments: Localized = {
  en: 'Running local LLMs with Ollama and building small Java projects on top of them with Spring AI.',
  sk: 'Spúšťam lokálne LLM modely cez Ollamu a stavám nad nimi menšie Java projekty so Spring AI.',
  skDraft: true,
};

export const aiExperimentTech = ['ollama', 'spring-ai', 'java'] as const;
