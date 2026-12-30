import type { Lang } from './i18n';

export type LocalizedText = Record<Lang, string>;

export interface StorySource {
  title: string;
  url: string;
  publisher?: string;
  shortLabel?: string;
}

export interface FamilyTreeNode {
  id: string;
  name: LocalizedText;
  scientificName?: string;
  /** Encyclopedia slug. Linked only when that page exists in the current language. */
  slug?: string;
  current?: boolean;
  /** Approximate split from the parent branch, shown on this node. */
  divergence?: LocalizedText;
  children?: FamilyTreeNode[];
}

export interface FamilyTreeStory {
  insight: LocalizedText;
  note?: LocalizedText;
  root: FamilyTreeNode;
  sources: StorySource[];
}

export interface PopulationPoint {
  year: number;
  value: number;
  /** Short qualifier shown in the table, such as "about" or "mean count". */
  qualifier?: LocalizedText;
  source: StorySource;
}

export interface PopulationStory {
  heading: LocalizedText;
  counted: LocalizedText;
  note?: LocalizedText;
  unit: LocalizedText;
  points: PopulationPoint[];
}

export interface TimelineEvent {
  year: number;
  dateLabel?: LocalizedText;
  text: LocalizedText;
  reportSlug?: string;
  source?: StorySource;
}

export interface TimelineStory {
  events: TimelineEvent[];
}

export interface SpeciesStory {
  slug: string;
  lead?: LocalizedText;
  familyTree?: FamilyTreeStory;
  population?: PopulationStory;
  timeline?: TimelineStory;
}

export function storyText(text: LocalizedText, lang: Lang): string {
  return text[lang] || text.en;
}

export function hasStoryContent(story: SpeciesStory | undefined): story is SpeciesStory {
  if (!story) return false;
  return Boolean(
    story.familyTree
    || (story.population && story.population.points.length > 0)
    || (story.timeline && story.timeline.events.length > 0),
  );
}
