import rss from '@astrojs/rss';
import { t } from '../i18n';
import type { Lang } from './i18n';
import { getReportsForLang } from './reports';
import { SITE_NAME, SITE_URL, absoluteUrl, localizedAbsoluteUrl } from './seo';

export function rssFeedPath(lang: Lang): string {
  return lang === 'en' ? '/rss.xml' : `/${lang}/rss.xml`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function reportsRssResponse(lang: Lang): Promise<Response> {
  const strings = t(lang);
  const reports = await getReportsForLang(lang);
  const feedUrl = absoluteUrl(rssFeedPath(lang));
  const channelLink = localizedAbsoluteUrl('/', lang);

  return rss({
    title: `${SITE_NAME} — ${strings.reportsTitle}`,
    description: strings.reportsDescription,
    site: SITE_URL,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData: [
      `<language>${lang}</language>`,
      `<link>${escapeXml(channelLink)}</link>`,
      `<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>`,
    ].join(''),
    items: reports.map((report) => ({
      title: report.data.title,
      description: report.data.summary,
      link: localizedAbsoluteUrl(`/reports/${report.data.slug}/`, lang),
      pubDate: new Date(report.data.publishedAt ?? `${report.data.date}T00:00:00.000Z`),
    })),
  });
}
