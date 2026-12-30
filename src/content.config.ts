import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const photoSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string(),
  credit: z.string(),
  license: z.string(),
  sourceUrl: z.string().url(),
});

const sourceSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  publisher: z.string().optional(),
});

const animals = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/animals',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    lang: z.enum(['en', 'nl', 'es', 'fr']).default('en'),
    slug: z.string(),
    name: z.string(),
    scientificName: z.string(),
    category: z.enum(['Mammals', 'Birds', 'Reptiles', 'Amphibians', 'Marine Life', 'Invertebrates']),
    region: z.string(),
    regions: z.array(z.string()),
    iucnCode: z.enum(['EX', 'EW', 'CR', 'EN', 'VU', 'NT', 'LC', 'DD', 'NE']),
    iucnStatus: z.string(),
    iucnCriteria: z.string().optional(),
    iucnAssessmentYear: z.number(),
    iucnPublishedYear: z.number().optional(),
    populationTrend: z.enum(['Increasing', 'Stable', 'Decreasing', 'Unknown']),
    populationEstimate: z.string(),
    statusNote: z.string().optional(),
    oneLiner: z.string(),
    quickFacts: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
    heroPhoto: photoSchema,
    galleryPhotos: z.array(photoSchema).max(2).default([]),
    didYouKnow: z.array(z.string()),
    relatedAnimals: z.array(z.string()),
    sources: z.array(sourceSchema),
    lastUpdated: z.string(),
    featured: z.boolean().default(false),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

const reports = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/reports',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    lang: z.enum(['en', 'nl', 'es', 'fr']).default('en'),
    slug: z.string(),
    title: z.string(),
    date: z.string(),
    publishedAt: z.string().optional(),
    summary: z.string(),
    relatedAnimalSlug: z.string(),
    conservationContext: z.string(),
    heroPhoto: photoSchema.optional(),
    sources: z.array(sourceSchema),
    region: z.string(),
    topic: z.string(),
  }),
});

export const collections = { animals, reports };
