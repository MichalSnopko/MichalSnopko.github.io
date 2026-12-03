import type { UiKey } from '../../lib/i18n';

export const SECTIONS = [
  'about', 'stack', 'ai', 'experience', 'projects', 'conferences', 'articles', 'beyond', 'education', 'contact',
] as const;
export type SectionId = (typeof SECTIONS)[number];

export const NAV_KEY: Record<SectionId, UiKey> = {
  about: 'nav.about', stack: 'nav.stack', ai: 'nav.ai', experience: 'nav.experience', projects: 'nav.projects',
  conferences: 'nav.conferences', articles: 'nav.articles', beyond: 'nav.beyond', education: 'nav.education', contact: 'nav.contact',
};

export const TITLE_KEY: Record<SectionId, UiKey> = {
  about: 'section.about', stack: 'section.stack', ai: 'section.ai', experience: 'section.experience',
  projects: 'section.projects', conferences: 'section.conferences', articles: 'section.articles',
  beyond: 'section.beyond', education: 'section.education', contact: 'section.contact',
};
