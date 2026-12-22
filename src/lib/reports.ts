import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';
import { pageCount, REPORTS_PAGE_SIZE } from './pagination';

export type ReportEntry = CollectionEntry<'reports'>;

export const HOME_REPORT_COUNT = 4;

function reportSortInstant(data: ReportEntry['data']): string {
  return data.publishedAt ?? `${data.date}T00:00:00.000Z`;
}

/** Newest publication date first; same-day reports use publishedAt, then slug. */
export function compareReportsNewestFirst(a: ReportEntry, b: ReportEntry): number {
  const dateCmp = b.data.date.localeCompare(a.data.date);
  if (dateCmp !== 0) return dateCmp;

  const instantCmp = reportSortInstant(b.data).localeCompare(reportSortInstant(a.data));
  if (instantCmp !== 0) return instantCmp;

  return a.data.slug.localeCompare(b.data.slug);
}

export async function getReportsForLang(lang: Lang): Promise<ReportEntry[]> {
  const reports = await getCollection('reports', ({ data }) => data.lang === lang);
  return reports.sort(compareReportsNewestFirst);
}

export async function reportsLaterPagePaths(lang: Lang) {
  const reports = await getReportsForLang(lang);
  const lastPage = pageCount(reports.length, REPORTS_PAGE_SIZE);
  return Array.from({ length: Math.max(0, lastPage - 1) }, (_, index) => {
    const page = index + 2;
    return {
      params: { page: String(page) },
      props: { lang, page },
    };
  });
}
