import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';
import { pageCount, REPORTS_PAGE_SIZE } from './pagination';

export type ReportEntry = CollectionEntry<'reports'>;

export async function getReportsForLang(lang: Lang): Promise<ReportEntry[]> {
  const reports = await getCollection('reports', ({ data }) => data.lang === lang);
  return reports.sort(
    (a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title, lang),
  );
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
