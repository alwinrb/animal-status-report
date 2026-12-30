# Adding a species story

The family tree, population chart, and timeline appear only on species pages that have a story file. Other species pages stay unchanged.

## Add a species

1. Create `src/data/species-stories/<slug>.ts` and export a `SpeciesStory` object. Use the same slug as the encyclopedia page.
2. Register it in `src/data/species-stories/index.ts`.
3. Fill only the parts you can source. Omit `familyTree`, `population`, or `timeline` when that part has no reliable data. The page then hides the missing part.
4. Write every reader-facing sentence in English, Dutch, Spanish, and French.
5. Run `npm run build`.

## What each part needs

**Family tree.** Base the branching on Open Tree of Life and/or a peer-reviewed study. Open Tree of Life data are CC0 and may be used on a site with ads. Do not copy divergence dates from TimeTree: its data are for personal research and teaching, and other uses need permission. The drawing is a timeline tree: time runs from the past on the left to Today on the right, and the axis adapts to the oldest split.

On each parent node, set `splitMya` when a published date exists, plus `splitLabel` and a plain `splitSummary` saying which animals separated. If a date was read from a figure rather than printed in the paper, say so in the note. If no reliable date exists, omit `splitMya`; the drawing then places the split without a measured age and labels it as unknown. Do not invent a date.

Each tip needs a common name, scientific name, and IUCN category in `iucnCode`. Use only the category, not other Red List data. Living tips reach Today and say they are alive. For an extinct species, set `extinct: true` and `extinctMya` if the extinction date is known; the branch then stops before Today and the tip is labelled Extinct. Set `slug` on a relative only when that species has an encyclopedia page. Set `current: true` on the page’s own species.

The drawing labels only the species at the tips, so internal group names are not shown. Write every label in English, Dutch, Spanish, and French, including longer translated names. Cite the paper.

**Population chart.** Use primary sources such as a recovery organisation, a government survey, or a paper. Do not build the series from IUCN Red List data. Lead with one plain sentence about the trend. Put method notes and the full table in the collapsed figures area. Say what was counted, and say when the chart is one population rather than the global total. Draw the chart from the numbers; do not reuse another organisation’s chart image. Mark a preliminary figure with `preliminary: true`. Mark a method change with `dashedBefore: true`. Gaps of four years or more are dashed automatically. If two published figures disagree, pick one series, name the source, and mention the other figure in the note.

**Timeline.** Use dated events from primary sources. Set `reportSlug` when we have a Status Report for that event, so the timeline links to our own report.

## Licences already checked for the pilot

- Open Tree of Life: CC0, commercial use allowed.
- TimeTree: not used. Personal research and teaching only, unless TimeTree gives written permission.
- NOAA Fisheries figures: U.S. government work, used as cited facts with attribution.
- Marmot Recovery Foundation reports: cited as the source of the counts. The chart is our own drawing.
- Peer-reviewed papers: cited for relationships and dates. We do not reproduce figures or tables from the papers.
