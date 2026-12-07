import { isTechId, type TechId } from './tech';

/** Reads `?tech=<id>` from a search string; unknown or empty → null. */
export function parseTechParam(search: string): TechId | null {
  const value = new URLSearchParams(search).get('tech')?.trim() ?? '';
  return value && isTechId(value) ? value : null;
}

/** Projects that use `tech`; `null` returns the input unchanged. */
export function filterProjects<T extends { tech: readonly TechId[] }>(items: T[], tech: TechId | null): T[] {
  return tech ? items.filter((p) => p.tech.includes(tech)) : items;
}
