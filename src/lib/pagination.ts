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

function windowedPaginationItems(
  current: number,
  last: number,
  options: { siblingCount: number; boundaryCount: number; showAllUpTo: number },
): PaginationItem[] {
  if (last <= options.showAllUpTo) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  const pages = new Set<number>();
  for (let page = 1; page <= Math.min(options.boundaryCount, last); page += 1) {
    pages.add(page);
  }
  for (let page = Math.max(1, last - options.boundaryCount + 1); page <= last; page += 1) {
    pages.add(page);
  }
  for (let page = current - options.siblingCount; page <= current + options.siblingCount; page += 1) {
    if (page >= 1 && page <= last) pages.add(page);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const items: PaginationItem[] = [];
  for (let index = 0; index < sorted.length; index += 1) {
    if (index > 0 && sorted[index] - sorted[index - 1] > 1) {
      items.push('ellipsis');
    }
    items.push(sorted[index]);
  }
  return items;
}

export function paginationItems(current: number, last: number): PaginationItem[] {
  return windowedPaginationItems(current, last, {
    siblingCount: 1,
    boundaryCount: 1,
    showAllUpTo: 7,
  });
}

/** Compact window for narrow screens: at most `1 … current … last`. */
export function compactPaginationItems(current: number, last: number): PaginationItem[] {
  if (last <= 4) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  if (current <= 2) {
    return [1, 2, 3, 'ellipsis', last];
  }
  if (current >= last - 1) {
    return [1, 'ellipsis', last - 2, last - 1, last];
  }
  return [1, 'ellipsis', current, 'ellipsis', last];
}

export function reportsPath(page = 1): string {
  if (page <= 1) return '/reports/';
  return `/reports/page/${page}/`;
}
