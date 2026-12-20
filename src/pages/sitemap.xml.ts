import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const site = 'https://www.animalstatusreport.com';
  const animals = await getCollection('animals', ({ data }) => data.lang === 'en');
  const reports = await getCollection('reports', ({ data }) => data.lang === 'en');

  const staticPaths = [
    '/',
    '/animals/',
    '/reports/',
    '/methodology/',
    '/about/',
    '/privacy/',
  ];

  const urls = [
    ...staticPaths.map((p) => ({ loc: site + p, lastmod: '2026-12-20' })),
    ...animals.map((a) => ({ loc: site + '/animals/' + a.data.slug + '/', lastmod: a.data.lastUpdated })),
    ...reports.map((r) => ({ loc: site + '/reports/' + r.data.slug + '/', lastmod: r.data.date })),
  ];

  const body = urls
    .map((u) => '  <url>\n    <loc>' + u.loc + '</loc>\n    <lastmod>' + u.lastmod + '</lastmod>\n  </url>')
    .join('\n');

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '\n</urlset>\n';

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
