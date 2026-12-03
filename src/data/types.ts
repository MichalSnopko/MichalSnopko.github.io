/** User-facing prose in both languages. `sk` falls back to `en`. `skDraft` = Slovak written by an agent, to be rewritten by Michal. */
export type Localized = { en: string; sk?: string; skDraft?: boolean };
