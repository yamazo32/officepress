// 呼び出し側（pagination.astro)
export const PAGE_SIZE = 10;

export type PaginationItem = { type: 'page'; page: number } | { type: 'dots'; key: string };

export function buildPaginationItems(
  currentPage: number,
  totalPages: number,
  options: { endSize?: number; midSize?: number } = {},
): PaginationItem[] {
  const endSize = options.endSize ?? 1;
  const midSize = options.midSize ?? 3;

  if (totalPages <= 1) return [];

  const visiblePages = new Set<number>();

  for (let p = 1; p <= Math.min(endSize, totalPages); p++) {
    visiblePages.add(p);
  }
  for (let p = Math.max(1, totalPages - endSize + 1); p <= totalPages; p++) {
    visiblePages.add(p);
  }
  for (
    let p = Math.max(1, currentPage - midSize);
    p <= Math.min(totalPages, currentPage + midSize);
    p++
  ) {
    visiblePages.add(p);
  }

  const sortedPages = Array.from(visiblePages).sort((a, b) => a - b);
  const items: PaginationItem[] = [];

  for (let i = 0; i < sortedPages.length; i++) {
    const page = sortedPages[i];
    if (i > 0) {
      const prevPage = sortedPages[i - 1];
      if (page - prevPage === 2) {
        items.push({ type: 'page', page: prevPage + 1 });
      } else if (page - prevPage > 2) {
        items.push({ type: 'dots', key: `dots-${prevPage}-${page}` });
      }
    }
    items.push({ type: 'page', page });
  }

  return items;
}
