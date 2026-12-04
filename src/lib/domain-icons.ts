import type { ProjectDomain } from '../data/types';

/** Simple 24×24 stroke icons per project domain. */
export const DOMAIN_ICONS: Record<ProjectDomain, string> = {
  fintech: 'M3 10 12 4l9 6M5 10v8m4.67-8v8m4.66-8v8M19 10v8M3 20h18',
  egov: 'M4 21V10l8-6 8 6v11M9 21v-6h6v6M4 21h16',
  education: 'M2 9l10-5 10 5-10 5L2 9Zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6',
  healthcare: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z',
  documents: 'M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h6m-6 4h6',
  internal: 'M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z',
  devtools: 'M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  'personal-finance': 'M3 7h15a3 3 0 0 1 3 3v8H3V7Zm0 0 12-3v3m2 7h.01',
};
