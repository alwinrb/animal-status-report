import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LOCALES, localizePath, type Lang } from '../lib/i18n';
import {
  ANIMAL_CATEGORIES,
  animalsInCategory,
  categoryPath,
  PAGE_SIZE,
} from '../lib/encyclopedia';
import { pageCount, REPORTS_PAGE_SIZE, reportsPath } from '../lib/pagination';

export const GET: APIRoute = async () => {
  const site = 'https://www.animalstatusreport.com';
  const animals = await getCollection('animals');
  const reports = await getCollection('reports');

  const staticPaths = [
    '/',
    '/animals/',
    '/reports/',
    '/methodology/',
    '/about/',
    '/privacy/',
  ];

  const urls: { loc: string; lastmod: string; lang: Lang; bare: string }[] = [];

  for (const lang of LOCALES) {
    for (const p of staticPaths) {
      urls.push({ loc: site + localizePath(p, lang), lastmod: '2026-12-20', lang, bare: p });
    }

    const langAnimals = animals.filter((animal) => animal.data.lang === lang);
    for (const category of ANIMAL_CATEGORIES) {
      const grouped = animalsInCategory(langAnimals, category);
      if (grouped.length === 0) continue;
      const lastmod = grouped
        .map((animal) => animal.data.lastUpdated)
        .sort()
        .at(-1) ?? '2026-12-22';
      const lastPage = pageCount(grouped.length, PAGE_SIZE);
      for (let page = 1; page <= lastPage; page += 1) {
        const bare = categoryPath(category, page);
        urls.push({ loc: site + localizePath(bare, lang), lastmod, lang, bare });
      }
    }

    const langReports = reports.filter((report) => report.data.lang === lang);
    const reportsLastPage = pageCount(langReports.length, REPORTS_PAGE_SIZE);
    const reportsLastmod = langReports
      .map((report) => report.data.date)
      .sort()
      .at(-1) ?? '2026-12-22';
    for (let page = 2; page <= reportsLastPage; page += 1) {
      const bare = reportsPath(page);
      urls.push({ loc: site + localizePath(bare, lang), lastmod: reportsLastmod, lang, bare });
    }
  }

  for (const animal of animals) {
    const lang = animal.data.lang as Lang;
    const bare = `/animals/${animal.data.slug}/`;
    urls.push({
      loc: site + localizePath(bare, lang),
      lastmod: animal.data.lastUpdated,
      lang,
      bare,
    });
  }

  for (const report of reports) {
    const lang = report.data.lang as Lang;
    const bare = `/reports/${report.data.slug}/`;
    urls.push({
      loc: site + localizePath(bare, lang),
      lastmod: report.data.date,
      lang,
      bare,
    });
  }

  const body = urls
    .map((u) => {
      const alternates = LOCALES.map((code) => {
        const href = site + localizePath(u.bare, code);
        return `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`;
      }).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${site + localizePath(u.bare, 'en')}" />`;
      return `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n${alternates}\n${xDefault}\n  </url>`;
    })
    .join('\n');

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + body + '\n</urlset>\n';

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
