import { withBase } from './url';

export interface CategorySlug {
  slug: string;
}

export function normalizeSlug(slug?: string): string | undefined {
  const normalized = slug?.trim().replace(/^\/+|\/+$/g, '');
  return normalized ? normalized : undefined;
}

/**
 * 親子カテゴリからURLを生成する。
 * どちらか欠けている場合は undefined を返す。
 */
export function getCategoryUrl(
  parentCategory?: CategorySlug,
  childCategory?: CategorySlug,
): string | undefined {
  const parentSlug = normalizeSlug(parentCategory?.slug);
  const childSlug = normalizeSlug(childCategory?.slug);

  if (!childSlug) {
    return undefined;
  }

  const path = parentSlug ? `/${parentSlug}/${childSlug}/` : `/${childSlug}/`;
  return withBase(path);
}
