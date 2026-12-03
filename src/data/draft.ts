import type { Localized } from './types';

/** Localized text whose Slovak was drafted by an agent and should be rewritten by Michal. */
export const draft = (en: string, sk: string): Localized => ({ en, sk, skDraft: true });
