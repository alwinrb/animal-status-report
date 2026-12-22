import type { AnimalCategory, PopulationTrend } from '../i18n/types';
import { t } from '../i18n';
import { localizePath, type Lang } from './i18n';
import { getIucnCategory, trendSymbol, type IucnCode } from './iucn';
import { ANIMAL_CATEGORIES, type AnimalEntry } from './encyclopedia';

export const POPULATION_TRENDS: PopulationTrend[] = [
  'Increasing',
  'Stable',
  'Decreasing',
  'Unknown',
];

export const FILTER_IUCN_CODES: IucnCode[] = ['CR', 'EN', 'VU', 'NT', 'LC'];

const HABITAT_HEADINGS: Record<Lang, string[]> = {
  en: ['Habitat & Distribution'],
  nl: ['Habitat en verspreiding'],
  es: ['Hábitat y distribución'],
  fr: ['Habitat et répartition'],
};

const THREAT_HEADINGS: Record<Lang, string[]> = {
  en: ['Threats'],
  nl: ['Bedreigingen'],
  es: ['Amenazas'],
  fr: ['Menaces'],
};

export interface EncyclopediaSearchItem {
  slug: string;
  name: string;
  scientific: string;
  summary: string;
  category: AnimalCategory;
  categoryLabel: string;
  region: string;
  regions: string[];
  habitat: string;
  iucnCode: IucnCode;
  iucnName: string;
  iucnBg: string;
  iucnColor: string;
  iucnBorder: string;
  severity: number;
  trend: PopulationTrend;
  trendLabel: string;
  lastUpdated: string;
  href: string;
  image: string;
  alt: string;
  searchText: string;
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

function extractSection(body: string, headings: string[]): string {
  const lines = body.split('\n');
  let collecting = false;
  const collected: string[] = [];

  for (const line of lines) {
    const heading = line.match(/^##\s+(.+)\s*$/);
    if (heading) {
      if (collecting) break;
      collecting = headings.some((candidate) => heading[1].trim() === candidate);
      continue;
    }
    if (collecting) collected.push(line);
  }

  return collected.join(' ').replace(/\s+/g, ' ').trim();
}

function habitatFromFacts(animal: AnimalEntry): string {
  const fact = animal.data.quickFacts.find((entry) => {
    const label = entry.label.toLowerCase();
    const isHabitat = label.includes('habitat') || label.includes('hábitat');
    const isDepth = /depth|diepte|profundidad|profondeur/.test(label);
    return isHabitat && !isDepth;
  });
  return fact?.value ?? '';
}

export function uniqueSorted(values: string[], lang: Lang): string[] {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, lang));
}

function animalRegions(animal: AnimalEntry): string[] {
  if (Array.isArray(animal.data.regions) && animal.data.regions.length > 0) {
    return animal.data.regions;
  }
  return animal.data.region ? [animal.data.region] : [];
}

export function regionsForAnimals(animals: AnimalEntry[], lang: Lang): string[] {
  return uniqueSorted(animals.flatMap((animal) => animalRegions(animal)), lang);
}

export function statusesForAnimals(animals: AnimalEntry[]): IucnCode[] {
  const present = new Set(animals.map((animal) => animal.data.iucnCode));
  return FILTER_IUCN_CODES.filter((code) => present.has(code));
}

export function categoriesForAnimals(animals: AnimalEntry[]): AnimalCategory[] {
  const present = new Set(animals.map((animal) => animal.data.category));
  return ANIMAL_CATEGORIES.filter((category) => present.has(category));
}

export function buildSearchIndex(
  animals: AnimalEntry[],
  lang: Lang,
  options: { includeThreats?: boolean } = {},
): EncyclopediaSearchItem[] {
  const strings = t(lang);

  return animals.map((animal) => {
    const data = animal.data;
    const habitatFact = habitatFromFacts(animal);
    const habitatSection = extractSection(animal.body ?? '', HABITAT_HEADINGS[lang]);
    const threats = options.includeThreats
      ? extractSection(animal.body ?? '', THREAT_HEADINGS[lang])
      : '';
    const habitat = [habitatFact, habitatSection].filter(Boolean).join(' ');
    const iucn = getIucnCategory(data.iucnCode, lang);
    const categoryLabel = strings.categories[data.category] ?? data.category;
    const searchText = fold([
      data.name,
      data.scientificName,
      data.region,
      animalRegions(animal).join(' '),
      habitat,
      data.oneLiner,
      threats,
    ].join(' '));

    return {
      slug: data.slug,
      name: data.name,
      scientific: data.scientificName,
      summary: data.oneLiner,
      category: data.category,
      categoryLabel,
      region: data.region,
      regions: animalRegions(animal),
      habitat,
      iucnCode: data.iucnCode,
      iucnName: iucn.name,
      iucnBg: iucn.bg,
      iucnColor: iucn.color,
      iucnBorder: iucn.border,
      severity: iucn.severityOrder,
      trend: data.populationTrend,
      trendLabel: trendSymbol(data.populationTrend, lang),
      lastUpdated: data.lastUpdated,
      href: localizePath(`/animals/${data.slug}/`, lang),
      image: data.heroPhoto.src,
      alt: data.heroPhoto.alt,
      searchText,
    };
  });
}

export function serializeSearchIndex(items: EncyclopediaSearchItem[]): string {
  return JSON.stringify(items).replace(/</g, '\\u003c');
}
