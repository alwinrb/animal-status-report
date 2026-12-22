export const FEATURED_HOME_COUNT = 6;

export const FEATURED_CATEGORY_SLUGS = [
  'mammals',
  'birds',
  'reptiles',
  'amphibians',
  'marine-life',
  'invertebrates',
] as const;

export type FeaturedCategorySlug = (typeof FEATURED_CATEGORY_SLUGS)[number];

const CATEGORY_TO_SLUG: Record<string, FeaturedCategorySlug> = {
  Mammals: 'mammals',
  Birds: 'birds',
  Reptiles: 'reptiles',
  Amphibians: 'amphibians',
  'Marine Life': 'marine-life',
  Invertebrates: 'invertebrates',
  mammals: 'mammals',
  birds: 'birds',
  reptiles: 'reptiles',
  amphibians: 'amphibians',
  'marine-life': 'marine-life',
  invertebrates: 'invertebrates',
};

export interface FeaturedSpeciesRef {
  slug: string;
  category: string;
}

/** UTC calendar date `YYYY-MM-DD` so builds and browsers share the same daily set. */
export function utcDateKey(date: Date = new Date()): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function featuredCategorySlug(category: string): string {
  return CATEGORY_TO_SLUG[category] ?? category;
}

/** FNV-1a 32-bit hash; identical in TypeScript builds and the inline browser script. */
export function hashSeed(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function compareSlug<T extends FeaturedSpeciesRef>(a: T, b: T): number {
  return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
}

function pickBySeed<T>(items: T[], seed: string): T {
  return items[hashSeed(seed) % items.length];
}

function shuffleByDate<T extends FeaturedSpeciesRef>(items: T[], dateKey: string): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = hashSeed(`${dateKey}:order:${i}`) % (i + 1);
    const current = result[i];
    result[i] = result[j];
    result[j] = current;
  }
  return result;
}

/**
 * Pick `count` diverse species for a UTC calendar day: one from each taxonomic
 * category when possible, using a hash of `YYYY-MM-DD + category` against
 * slug-sorted species so every language selects the same set. Display order is
 * shuffled from the same date key. Empty categories fall back to the remaining
 * unused pool.
 */
export function selectDailyFeatured<T extends FeaturedSpeciesRef>(
  items: T[],
  date: Date = new Date(),
  count: number = FEATURED_HOME_COUNT,
): T[] {
  if (items.length === 0 || count <= 0) return [];

  const dateKey = utcDateKey(date);
  const take = Math.min(count, items.length);
  const byCategory = new Map<string, T[]>();

  for (const item of items) {
    const slug = featuredCategorySlug(item.category);
    const group = byCategory.get(slug);
    if (group) group.push(item);
    else byCategory.set(slug, [item]);
  }

  for (const group of byCategory.values()) {
    group.sort(compareSlug);
  }

  const selected: T[] = [];
  const selectedSlugs = new Set<string>();

  for (const category of FEATURED_CATEGORY_SLUGS) {
    if (selected.length >= take) break;
    const group = byCategory.get(category) ?? [];
    if (group.length === 0) continue;
    const pick = pickBySeed(group, `${dateKey}:${category}`);
    selected.push(pick);
    selectedSlugs.add(pick.slug);
  }

  if (selected.length < take) {
    const remaining = items
      .filter((item) => !selectedSlugs.has(item.slug))
      .sort(compareSlug);
    let fallbackIndex = 0;
    while (selected.length < take && remaining.length > 0) {
      const pickIndex = hashSeed(`${dateKey}:fallback:${fallbackIndex}`) % remaining.length;
      const [pick] = remaining.splice(pickIndex, 1);
      selected.push(pick);
      selectedSlugs.add(pick.slug);
      fallbackIndex += 1;
    }
  }

  return shuffleByDate(selected, dateKey);
}

export function serializeFeaturedJson(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}
