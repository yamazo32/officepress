interface Category {
  slug: string;
}

export function getCategoryUrl(
  parentCategory?: { slug: string },
  childCategory?: { slug: string },
): string | undefined {
  if (!parentCategory?.slug || !childCategory?.slug) {
    return undefined;
  }

  const parentSlug = parentCategory.slug.trim().replace(/^\/+|\/+$/g, '');
  const childSlug = childCategory.slug.trim().replace(/^\/+|\/+$/g, '');

  if (!parentSlug || !childSlug) return undefined;

  return withBase(`/${parentSlug}/${childSlug}/`);
}

export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

export function withBase(urlPath: string): string {
  if (!urlPath) return getBasePath();
  if (/^(https?:)?\/\//i.test(urlPath)) return urlPath;

  const basePath = getBasePath();
  const cleanRelative = urlPath.replace(/^\/+/, '');

  if (cleanRelative === '') return basePath;
  if (
    basePath !== '/' &&
    (cleanRelative === basePath.slice(1) ||
      cleanRelative.startsWith(basePath.slice(1)))
  ) {
    return `/${cleanRelative}`;
  }

  return `${basePath}${cleanRelative}`;
}
