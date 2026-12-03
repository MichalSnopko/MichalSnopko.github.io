import { isTechId, techName, type TechId } from './tech';

/** Reads `?tech=<id>` from a search string; unknown or empty → null. */
export function parseTechParam(search: string): TechId | null {
  const value = new URLSearchParams(search).get('tech')?.trim() ?? '';
  return value && isTechId(value) ? value : null;
}

/** Projects that use `tech`; `null` returns the input unchanged. */
export function filterProjects<T extends { tech: readonly TechId[] }>(items: T[], tech: TechId | null): T[] {
  return tech ? items.filter((p) => p.tech.includes(tech)) : items;
}

/** Unique techs across items, most used first, ties by display name. */
export function techsInUse(items: { tech: readonly TechId[] }[]): TechId[] {
  const counts = new Map<TechId, number>();
  for (const p of items) for (const t of new Set(p.tech)) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || techName(a).localeCompare(techName(b)));
}
