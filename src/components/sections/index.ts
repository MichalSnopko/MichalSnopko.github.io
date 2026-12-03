import type { UiKey } from '../../lib/i18n';

export const SECTIONS = [
  'about', 'stack', 'ai', 'experience', 'projects', 'conferences', 'articles', 'beyond', 'contact',
] as const;
export type SectionId = (typeof SECTIONS)[number];

export const NAV_KEY: Record<SectionId, UiKey> = {
  about: 'nav.about', stack: 'nav.stack', ai: 'nav.ai', experience: 'nav.experience', projects: 'nav.projects',
  conferences: 'nav.conferences', articles: 'nav.articles', beyond: 'nav.beyond', contact: 'nav.contact',
};

export const TITLE_KEY: Record<SectionId, UiKey> = {
  about: 'section.about', stack: 'section.stack', ai: 'section.ai', experience: 'section.experience',
  projects: 'section.projects', conferences: 'section.conferences', articles: 'section.articles',
  beyond: 'section.beyond', contact: 'section.contact',
};

/** Sections whose content introduces itself; their heading is kept for screen readers only. */
export const HIDDEN_TITLE: ReadonlySet<SectionId> = new Set<SectionId>(['about', 'ai', 'contact']);
