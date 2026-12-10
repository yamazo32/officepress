import {
  DEFAULT_RANKING_PERIOD,
  siteRankingsByPeriod,
  categoryRankingsByPeriod,
  type RankingEntry,
  type RankingPeriod,
} from '../data/rankings';

export interface RankingCandidate {
  slug: string;
  title: string;
  url: string;
}

export interface ResolvedRankingItem<T extends RankingCandidate> {
  item: T;
  slug: string;
  views?: number;
}

export interface ResolveRankingOptions {
  period?: RankingPeriod;
  childCategorySlug?: string;
  parentCategorySlug?: string;
  overrideViews?: Record<string, number>;
  sortByViews?: boolean;
}

const normalizeSlug = (value?: string) =>
  value?.trim().replace(/^\/+|\/+$/g, '');

function resolveRankingEntries(options?: {
  period?: RankingPeriod;
  childCategorySlug?: string;
  parentCategorySlug?: string;
}): RankingEntry[] {
  const period = options?.period ?? DEFAULT_RANKING_PERIOD;
  const childSlug = normalizeSlug(options?.childCategorySlug);
  const parentSlug = normalizeSlug(options?.parentCategorySlug);
  const periodCategories = categoryRankingsByPeriod[period];

  if (childSlug && periodCategories?.[childSlug]) {
    return periodCategories[childSlug];
  }
  if (parentSlug && periodCategories?.[parentSlug]) {
    return periodCategories[parentSlug];
  }
  return siteRankingsByPeriod[period] ?? [];
}

export function getRankingItems<T extends RankingCandidate>(
  candidates: T[],
  options?: ResolveRankingOptions,
): ResolvedRankingItem<T>[] {
  const entries = resolveRankingEntries(options);
  const candidateMap = new Map(
    candidates.map((candidate) => [
      normalizeSlug(candidate.slug) ?? candidate.slug,
      candidate,
    ]),
  );

  const resolved: ResolvedRankingItem<T>[] = [];

  for (const entry of entries) {
    const key = normalizeSlug(entry.slug) ?? entry.slug;
    const matched = candidateMap.get(key);
    if (!matched) continue;

    const views =
      options?.overrideViews && key in options.overrideViews
        ? options.overrideViews[key]
        : entry.views;

    resolved.push({
      item: matched,
      slug: key,
      views,
    });
  }

  if (options?.sortByViews) {
    return [...resolved].sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
  }

  return resolved;
}
