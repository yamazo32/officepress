import {
  siteRanking,
  categoryRankings,
  type RankingEntry,
} from "../data/rankings";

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
  childCategorySlug?: string;
  parentCategorySlug?: string;
  overrideViews?: Record<string, number>;
  sortByViews?: boolean;
}

const normalizeSlug = (value?: string) => value?.trim().replace(/^\/+|\/+$/g, "");

export function resolveRankingEntries(options?: {
  childCategorySlug?: string;
  parentCategorySlug?: string;
}): RankingEntry[] {
  const childSlug = normalizeSlug(options?.childCategorySlug);
  const parentSlug = normalizeSlug(options?.parentCategorySlug);

  if (childSlug && categoryRankings[childSlug]) {
    return categoryRankings[childSlug];
  }
  if (parentSlug && categoryRankings[parentSlug]) {
    return categoryRankings[parentSlug];
  }
  return siteRanking;
}

export function getRankingItems<T extends RankingCandidate>(
  candidates: T[],
  options?: ResolveRankingOptions,
): ResolvedRankingItem<T>[] {
  const entries = resolveRankingEntries(options);
  const candidateMap = new Map(
    candidates.map((candidate) => [normalizeSlug(candidate.slug) ?? candidate.slug, candidate]),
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
