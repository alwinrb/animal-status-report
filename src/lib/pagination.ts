export const ANIMALS_PAGE_SIZE = 12;
export const REPORTS_PAGE_SIZE = 8;

export type PaginationItem = number | 'ellipsis';

export function pageCount(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / pageSize));
}

export function parsePageParam(value: string | undefined): number | undefined {
  if (value === undefined || value === '') return 1;
  if (!/^[1-9]\d*$/.test(value)) return undefined;
  return Number(value);
}

export function paginateList<T>(
  items: T[],
  page: number,
  pageSize: number,
): { items: T[]; currentPage: number; lastPage: number; start: number; end: number; total: number } {
  const total = items.length;
  const lastPage = pageCount(total, pageSize);
  const currentPage = Math.min(Math.max(page, 1), lastPage);
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = items.slice(startIndex, startIndex + pageSize);
  return {
    items: pageItems,
    currentPage,
    lastPage,
    start: total === 0 ? 0 : startIndex + 1,
    end: startIndex + pageItems.length,
    total,
  };
}

export function paginationItems(current: number, last: number): PaginationItem[] {
  if (last <= 7) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, last, current]);
  for (let page = current - 1; page <= current + 1; page += 1) {
    if (page > 1 && page < last) pages.add(page);
  }
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }
  if (current >= last - 2) {
    pages.add(last - 1);
    pages.add(last - 2);
    pages.add(last - 3);
  }

  const sorted = [...pages].filter((page) => page >= 1 && page <= last).sort((a, b) => a - b);
  const items: PaginationItem[] = [];
  for (let index = 0; index < sorted.length; index += 1) {
    if (index > 0 && sorted[index] - sorted[index - 1] > 1) {
      items.push('ellipsis');
    }
    items.push(sorted[index]);
  }
  return items;
}

export function reportsPath(page = 1): string {
  if (page <= 1) return '/reports/';
  return `/reports/page/${page}/`;
}
