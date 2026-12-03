import { isTechId, techName, type TechId } from './tech';

/** Reads `?tech=<id>` from a search string; unknown or empty → null. */
export function parseTechParam(search: string): TechId | null {
  const value = new URLSearchParams(search).get('tech')?.trim() ?? '';
  return value && isTechId(value) ? value : null;
}

export type FocusFilter = 'frontend' | 'fullstack';

/** Reads `?focus=frontend|fullstack` from a search string; anything else → null. */
export function parseFocusParam(search: string): FocusFilter | null {
  const value = new URLSearchParams(search).get('focus')?.trim();
  return value === 'frontend' || value === 'fullstack' ? value : null;
}

/** Projects matching `tech` AND `focus`; a `null` filter is ignored. */
export function filterProjects<T extends { tech: readonly TechId[]; focus?: string }>(
  items: T[],
  tech: TechId | null,
  focus: FocusFilter | null = null,
): T[] {
  if (!tech && !focus) return items;
  return items.filter((p) => (!tech || p.tech.includes(tech)) && (!focus || p.focus === focus));
}

/** Unique techs across items, most used first, ties by display name. */
export function techsInUse(items: { tech: readonly TechId[] }[]): TechId[] {
  const counts = new Map<TechId, number>();
  for (const p of items) for (const t of new Set(p.tech)) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || techName(a).localeCompare(techName(b)));
}
