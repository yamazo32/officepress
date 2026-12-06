// src/utils/url.ts
export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || "/";
  return base.endsWith("/") ? base : `${base}/`;
}

export function withBase(urlPath: string): string {
  if (!urlPath) return getBasePath();
  if (/^(https?:)?\/\//i.test(urlPath)) return urlPath;

  const basePath = getBasePath();
  const cleanRelative = urlPath.replace(/^\/+/, "");

  if (cleanRelative === "") return basePath;
  if (
    basePath !== "/" &&
    (cleanRelative === basePath.slice(1) ||
      cleanRelative.startsWith(basePath.slice(1)))
  ) {
    return `/${cleanRelative}`;
  }

  return `${basePath}${cleanRelative}`;
}
