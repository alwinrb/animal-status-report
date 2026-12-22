import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const LANGS = ['en', 'nl', 'es', 'fr'];
const COUNT = 6;
const DAYS_TO_CHECK = 40;
const CATEGORIES = ['mammals', 'birds', 'reptiles', 'amphibians', 'marine-life', 'invertebrates'];
const CATEGORY_TO_SLUG = {
  Mammals: 'mammals',
  Birds: 'birds',
  Reptiles: 'reptiles',
  Amphibians: 'amphibians',
  'Marine Life': 'marine-life',
  Invertebrates: 'invertebrates',
};

function utcDateKey(date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function hashSeed(input) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function compareSlug(a, b) {
  return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
}

function selectDailyFeatured(items, date, count = COUNT) {
  if (items.length === 0 || count <= 0) return [];

  const dateKey = utcDateKey(date);
  const take = Math.min(count, items.length);
  const byCategory = new Map();

  for (const item of items) {
    const slug = CATEGORY_TO_SLUG[item.category] ?? item.category;
    const group = byCategory.get(slug);
    if (group) group.push(item);
    else byCategory.set(slug, [item]);
  }

  for (const group of byCategory.values()) {
    group.sort(compareSlug);
  }

  const selected = [];
  const selectedSlugs = new Set();

  for (const category of CATEGORIES) {
    if (selected.length >= take) break;
    const group = byCategory.get(category) ?? [];
    if (group.length === 0) continue;
    const pick = group[hashSeed(`${dateKey}:${category}`) % group.length];
    selected.push(pick);
    selectedSlugs.add(pick.slug);
  }

  if (selected.length < take) {
    const remaining = items.filter((item) => !selectedSlugs.has(item.slug)).sort(compareSlug);
    let fallbackIndex = 0;
    while (selected.length < take && remaining.length > 0) {
      const pickIndex = hashSeed(`${dateKey}:fallback:${fallbackIndex}`) % remaining.length;
      const [pick] = remaining.splice(pickIndex, 1);
      selected.push(pick);
      selectedSlugs.add(pick.slug);
      fallbackIndex += 1;
    }
  }

  for (let i = selected.length - 1; i > 0; i -= 1) {
    const j = hashSeed(`${dateKey}:order:${i}`) % (i + 1);
    const current = selected[i];
    selected[i] = selected[j];
    selected[j] = current;
  }

  return selected;
}

function parseField(markdown, field) {
  const match = markdown.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'));
  if (!match) throw new Error(`Missing ${field} in animal markdown`);
  return match[1].trim();
}

async function loadPool(lang) {
  const dir = path.join(ROOT, 'src/content/animals', lang);
  const files = (await readdir(dir)).filter((file) => file.endsWith('.md'));
  const items = [];
  for (const file of files) {
    const markdown = await readFile(path.join(dir, file), 'utf8');
    items.push({
      slug: parseField(markdown, 'slug'),
      category: parseField(markdown, 'category'),
    });
  }
  return items;
}

function addUtcDays(date, days) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days));
}

const start = new Date(Date.UTC(2026, 11, 22));
let failures = 0;
const todayByLang = {};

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

  const presentCategories = new Set(pool.map((item) => CATEGORY_TO_SLUG[item.category] ?? item.category));
  for (const category of CATEGORIES) {
    if (!presentCategories.has(category)) {
      console.error(`${lang}: missing category ${category}`);
      failures += 1;
    }
  }

  const firstSlotCategories = new Set();
  for (let offset = 0; offset < DAYS_TO_CHECK; offset += 1) {
    const date = addUtcDays(start, offset);
    const selected = selectDailyFeatured(pool, date);
    const slugs = selected.map((item) => item.slug);
    const unique = new Set(slugs);
    const selectedCategories = selected.map((item) => CATEGORY_TO_SLUG[item.category] ?? item.category);
    const uniqueCategories = new Set(selectedCategories);

    if (selected.length !== COUNT) {
      console.error(`${lang} ${utcDateKey(date)}: expected ${COUNT} species, got ${selected.length}`);
      failures += 1;
    }
    if (unique.size !== COUNT) {
      console.error(`${lang} ${utcDateKey(date)}: selection is not distinct: ${slugs.join(', ')}`);
      failures += 1;
    }
    if (uniqueCategories.size !== COUNT) {
      console.error(`${lang} ${utcDateKey(date)}: expected one species per category, got ${selectedCategories.join(', ')}`);
      failures += 1;
    }
    firstSlotCategories.add(selectedCategories[0]);
  }

  if (firstSlotCategories.size < 2) {
    console.error(`${lang}: first featured slot did not rotate across categories`);
    failures += 1;
  }

  const today = selectDailyFeatured(pool, start);
  todayByLang[lang] = today.map((item) => item.slug).join(',');
  console.log(`${lang}: pool=${pool.length}; ${utcDateKey(start)} => ${today.map((item) => `${item.slug} (${CATEGORY_TO_SLUG[item.category]})`).join(', ')}`);
}

const pools = {};
for (const lang of LANGS) {
  pools[lang] = (await loadPool(lang)).map((item) => `${item.slug}:${item.category}`).sort().join(',');
}
for (const lang of LANGS.slice(1)) {
  if (pools[lang] !== pools.en) {
    console.error(`${lang}: slug/category pool differs from English`);
    failures += 1;
  }
  if (todayByLang[lang] !== todayByLang.en) {
    console.error(`${lang}: featured selection differs from English`);
    failures += 1;
  }
}

if (failures > 0) {
  console.error(`Featured rotation verification failed with ${failures} error(s).`);
  process.exit(1);
}

console.log(`Verified ${DAYS_TO_CHECK} consecutive UTC days across ${LANGS.join(', ')}: 6 species, one from each category, identical across languages.`);
