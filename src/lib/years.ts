/** Whole years of experience since `since` (calendar year), minimum 1. */
export function yearsSince(since: number, now = new Date()): number {
  return Math.max(1, now.getFullYear() - since);
}
