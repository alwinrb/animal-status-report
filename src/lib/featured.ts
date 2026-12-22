export const FEATURED_HOME_COUNT = 6;

export interface FeaturedSpeciesRef {
  slug: string;
}

/** UTC calendar-day index so builds and browsers share the same daily set. */
export function utcDayIndex(date: Date = new Date()): number {
  return Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86_400_000,
  );
}

/**
 * Pick `count` distinct species for a UTC calendar day by rotating through a
 * slug-sorted pool. Consecutive days advance by `count`, so the featured set
 * changes every day whenever the pool is larger than `count`.
 */
export function selectDailyFeatured<T extends FeaturedSpeciesRef>(
  items: T[],
  date: Date = new Date(),
  count: number = FEATURED_HOME_COUNT,
): T[] {
  if (items.length === 0 || count <= 0) return [];

  const sorted = [...items].sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const poolSize = sorted.length;
  const take = Math.min(count, poolSize);
  const start = (utcDayIndex(date) * take) % poolSize;
  const selected: T[] = [];

  for (let i = 0; i < take; i += 1) {
    selected.push(sorted[(start + i) % poolSize]);
  }

  return selected;
}

export function serializeFeaturedJson(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}
