import { getCollection, type CollectionEntry } from 'astro:content';
import type { AnimalCategory } from '../i18n/types';
import type { Lang } from './i18n';
import { ANIMALS_PAGE_SIZE, pageCount } from './pagination';

export const PAGE_SIZE = ANIMALS_PAGE_SIZE;

export const ANIMAL_CATEGORIES: AnimalCategory[] = [
  'Mammals',
  'Birds',
  'Reptiles',
  'Amphibians',
  'Marine Life',
  'Invertebrates',
];

export const CATEGORY_SLUGS: Record<AnimalCategory, string> = {
  Mammals: 'mammals',
  Birds: 'birds',
  Reptiles: 'reptiles',
  Amphibians: 'amphibians',
  'Marine Life': 'marine-life',
  Invertebrates: 'invertebrates',
};

export const CATEGORY_REPRESENTATIVE_SLUGS: Record<AnimalCategory, string> = {
  Mammals: 'african-elephant',
  Birds: 'harpy-eagle',
  Reptiles: 'komodo-dragon',
  Amphibians: 'golden-poison-frog',
  'Marine Life': 'blue-whale',
  Invertebrates: 'monarch-butterfly',
};

const SLUG_TO_CATEGORY = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([category, slug]) => [slug, category]),
) as Record<string, AnimalCategory>;

export type AnimalEntry = CollectionEntry<'animals'>;

export function isAnimalCategory(value: string): value is AnimalCategory {
  return ANIMAL_CATEGORIES.includes(value as AnimalCategory);
}

export function categoryFromSlug(slug: string | undefined): AnimalCategory | undefined {
  if (!slug) return undefined;
  return SLUG_TO_CATEGORY[slug];
}

export function categorySlug(category: AnimalCategory): string {
  return CATEGORY_SLUGS[category];
}

export function categoryPath(category: AnimalCategory, page = 1): string {
  const slug = categorySlug(category);
  if (page <= 1) return `/animals/category/${slug}/`;
  return `/animals/category/${slug}/${page}/`;
}

export function sortAnimalsByName(animals: AnimalEntry[], lang: Lang): AnimalEntry[] {
  return [...animals].sort((a, b) => a.data.name.localeCompare(b.data.name, lang));
}

export async function getAnimalsForLang(lang: Lang): Promise<AnimalEntry[]> {
  const animals = await getCollection('animals', ({ data }) => data.lang === lang);
  return sortAnimalsByName(animals, lang);
}

export function animalsInCategory(animals: AnimalEntry[], category: AnimalCategory): AnimalEntry[] {
  return animals.filter((animal) => animal.data.category === category);
}

export function representativeAnimal(
  animals: AnimalEntry[],
  category: AnimalCategory,
): AnimalEntry | undefined {
  const preferred = CATEGORY_REPRESENTATIVE_SLUGS[category];
  return (
    animals.find((animal) => animal.data.slug === preferred && animal.data.category === category) ??
    animals.find((animal) => animal.data.category === category)
  );
}

export async function categoryStaticPaths(
  lang: Lang,
  options: { firstPageOnly?: boolean; laterPagesOnly?: boolean } = {},
) {
  const animals = await getAnimalsForLang(lang);
  const paths: Array<{
    params: { category: string; page?: string };
    props: {
      lang: Lang;
      category: AnimalCategory;
      animals: AnimalEntry[];
      page: number;
    };
  }> = [];

  for (const category of ANIMAL_CATEGORIES) {
    const grouped = animalsInCategory(animals, category);
    if (grouped.length === 0) continue;
    const lastPage = pageCount(grouped.length, PAGE_SIZE);
    const slug = categorySlug(category);

    for (let page = 1; page <= lastPage; page += 1) {
      if (options.firstPageOnly && page !== 1) continue;
      if (options.laterPagesOnly && page === 1) continue;
      paths.push({
        params: page === 1 ? { category: slug } : { category: slug, page: String(page) },
        props: { lang, category, animals: grouped, page },
      });
    }
  }

  return paths;
}
