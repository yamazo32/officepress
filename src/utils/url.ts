export function withBase(urlPath: string): string {
  if (!urlPath) return import.meta.env.BASE_URL || "/";
  if (/^(https?:)?\/\//i.test(urlPath)) {
    return urlPath;
  }

  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const cleanRelative = urlPath.replace(/^\/+/, "");

  if (cleanRelative === "") {
    return normalizedBase;
  }

  if (
    normalizedBase !== "/" &&
    (cleanRelative === normalizedBase.slice(1) ||
      cleanRelative.startsWith(normalizedBase.slice(1)))
  ) {
    return `/${cleanRelative}`;
  }

  return `${normalizedBase}${cleanRelative}`;
}
