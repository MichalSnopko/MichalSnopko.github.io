/** Groups items by year, newest year first; items keep their original order within a year. */
export function groupByYear<T extends { year: number }>(items: T[]): { year: number; items: T[] }[] {
  const years = [...new Set(items.map((i) => i.year))].sort((a, b) => b - a);
  return years.map((year) => ({ year, items: items.filter((i) => i.year === year) }));
}
