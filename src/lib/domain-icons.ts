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
  // Lucide "house-heart" (ISC), same as the HomeTogether app icon.
  family: 'M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0zM3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
};
