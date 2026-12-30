import type { SpeciesStory } from '../../lib/species-story';
import { belugaWhaleStory } from './beluga-whale';
import { vancouverIslandMarmotStory } from './vancouver-island-marmot';

const stories: Record<string, SpeciesStory> = {
  [vancouverIslandMarmotStory.slug]: vancouverIslandMarmotStory,
  [belugaWhaleStory.slug]: belugaWhaleStory,
};

export function getSpeciesStory(slug: string): SpeciesStory | undefined {
  return stories[slug];
}
