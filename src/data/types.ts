import type { CompanyId } from './companies';
import type { TechId } from '../lib/tech';

/** User-facing prose in both languages. `sk` falls back to `en`. `skDraft` = Slovak written by an agent, to be rewritten by Michal. */
export type Localized = { en: string; sk?: string; skDraft?: boolean };

export type Job = {
  period: { from: number; to: number | 'present' };
  role: Localized;
  companyId: CompanyId;
  bullets: Localized[];
  tech: TechId[];
};

export type ProjectTier = 'own' | 'selected' | 'more';
export type ProjectDomain =
  | 'fintech'
  | 'egov'
  | 'education'
  | 'healthcare'
  | 'documents'
  | 'internal'
  | 'devtools'
  | 'family';

/** What the project mainly was for Michal: frontend-only work, both sides, or backend-only. */
export type ProjectFocus = 'frontend' | 'fullstack' | 'backend';

export type Project = {
  id: string;
  tier: ProjectTier;
  name: string;
  period: { from: number; to: number | 'present' };
  domain: ProjectDomain;
  focus: ProjectFocus;
  summary: Localized;
  role?: Localized;
  bullets?: Localized[];
  tech: TechId[];
  links?: { github?: string; demo?: string; site?: string };
  /** Screenshot in src/assets, e.g. 'projects/ms-uikit.png' (optimized by Astro). */
  image?: string;
  /** Several screenshots shown as thumbnails that open in a large view. Takes the place of `image`. */
  gallery?: { image: string; caption: Localized }[];
};

export type Conference = { name: string; year: number; kind: 'conference' | 'workshop'; place: string; takeaway: Localized };
export type Article = { title: string; url: string; date: string; minutes: number };
export type Hobby = {
  id: 'running' | 'swimming' | 'cycling' | 'nordic-walking' | 'hiking' | 'cooking' | 'learning';
  title: Localized;
  text: Localized;
  /** Photo in src/assets, e.g. 'hobbies/running.jpg' (optimized by Astro). */
  photo?: string;
};
export type Education = {
  period: { from: number; to: number };
  kind: 'university' | 'school';
  /** Academic degree shown as a badge, e.g. 'Mgr.' */
  degree?: string;
  school: Localized;
  field: Localized;
  /** School logo in src/assets, e.g. 'schools/umb.png'; falls back to an icon. */
  logo?: string;
  /** Certificates earned during the studies, shown as chips with the issuer's logo. */
  certificates?: { name: string; issuer: 'cisco' }[];
};
/** Years are computed from the periods of active use (gaps don't count). */
export type CoreSkill = {
  tech: TechId;
  periods: { from: number; to: number | 'present' }[];
  /** Ecosystem shown inside the core tile (e.g. RxJS under Angular). */
  related?: TechId[];
};
export type SkillGroup = { id: string; title: Localized; tech: TechId[] };
export type SkillGroups = { core: CoreSkill[]; also: SkillGroup[]; learning: TechId[] };
export type AiTool = { name: string; tech: TechId; text: Localized };
