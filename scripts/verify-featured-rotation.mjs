import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const LANGS = ['en', 'nl', 'es', 'fr'];
const COUNT = 6;
const DAYS_TO_CHECK = 40;

function utcDayIndex(date) {
  return Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86_400_000,
  );
}

function selectDailyFeatured(items, date, count = COUNT) {
  const sorted = [...items].sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  const poolSize = sorted.length;
  const take = Math.min(count, poolSize);
  const start = (utcDayIndex(date) * take) % poolSize;
  const selected = [];
  for (let i = 0; i < take; i += 1) {
    selected.push(sorted[(start + i) % poolSize]);
  }
  return selected;
}

function parseSlug(markdown) {
  const match = markdown.match(/^slug:\s*(.+)$/m);
  if (!match) throw new Error('Missing slug in animal markdown');
  return match[1].trim();
}

async function loadPool(lang) {
  const dir = path.join(ROOT, 'src/content/animals', lang);
  const files = (await readdir(dir)).filter((file) => file.endsWith('.md'));
  const slugs = [];
  for (const file of files) {
    const markdown = await readFile(path.join(dir, file), 'utf8');
    slugs.push({ slug: parseSlug(markdown) });
  }
  return slugs;
}

function setKey(items) {
  return items.map((item) => item.slug).sort().join(',');
}

function addUtcDays(date, days) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days));
}

const start = new Date(Date.UTC(2026, 11, 22));
let failures = 0;

for (const lang of LANGS) {
  const pool = await loadPool(lang);
  if (pool.length < COUNT) {
    console.error(`${lang}: pool has only ${pool.length} species`);
    failures += 1;
    continue;
  }

  const uniqueSlugs = new Set(pool.map((item) => item.slug));
  if (uniqueSlugs.size !== pool.length) {
    console.error(`${lang}: duplicate slugs in pool`);
    failures += 1;
  }

  let previous = null;
  for (let offset = 0; offset < DAYS_TO_CHECK; offset += 1) {
    const date = addUtcDays(start, offset);
    const selected = selectDailyFeatured(pool, date);
    const slugs = selected.map((item) => item.slug);
    const unique = new Set(slugs);

    if (selected.length !== COUNT) {
      console.error(`${lang} ${date.toISOString().slice(0, 10)}: expected ${COUNT} species, got ${selected.length}`);
      failures += 1;
    }
    if (unique.size !== COUNT) {
      console.error(`${lang} ${date.toISOString().slice(0, 10)}: selection is not distinct: ${slugs.join(', ')}`);
      failures += 1;
    }
    if (previous && setKey(previous) === setKey(selected)) {
      console.error(`${lang} ${date.toISOString().slice(0, 10)}: same set as previous day`);
      failures += 1;
    }
    previous = selected;
  }

  const today = selectDailyFeatured(pool, start).map((item) => item.slug);
  console.log(`${lang}: pool=${pool.length}; ${start.toISOString().slice(0, 10)} => ${today.join(', ')}`);
}

const pools = {};
for (const lang of LANGS) {
  pools[lang] = (await loadPool(lang)).map((item) => item.slug).sort().join(',');
}
for (const lang of LANGS.slice(1)) {
  if (pools[lang] !== pools.en) {
    console.error(`${lang}: slug pool differs from English`);
    failures += 1;
  }
}

if (failures > 0) {
  console.error(`Featured rotation verification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(`Verified ${DAYS_TO_CHECK} consecutive UTC days across ${LANGS.join(', ')}: 6 distinct species, new set each day.`);
