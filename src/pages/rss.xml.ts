import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { createExcerpt } from '../utils/excerpt';

const DEFAULT_OGP_PATH = '/images/ogp-default.png'; // 実際のサイト共通OGP画像パスに合わせて変更

function toAbsoluteUrl(pathOrUrl: string, origin: string, basePath: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  const withBasePath =
    basePath && !normalized.startsWith(`${basePath}/`) ? `${basePath}${normalized}` : normalized;
  return new URL(withBasePath, `${origin}/`).toString();
}

export async function GET(context: APIContext) {
  const posts = await getCollection('posts');

  const sortedPosts = [...posts]
    .filter((post) => !post.data.draft)
    .sort((a, b) => {
      const dateA = new Date(a.data.updatedDate ?? a.data.pubDate).valueOf();
      const dateB = new Date(b.data.updatedDate ?? b.data.pubDate).valueOf();
      return dateB - dateA;
    });

  const siteUrl = context.site ?? new URL('https://www.officepress.net');
  const origin = siteUrl.toString().replace(/\/+$/, '');
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const feedUrl = `${origin}${basePath}/rss.xml`;
  const thumbnailUrl = toAbsoluteUrl(DEFAULT_OGP_PATH, origin, basePath);

  return rss({
    title: 'OfficePress',
    description: '表計算ソフトや関数リファレンスの記事一覧',
    site: siteUrl,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      media: 'http://search.yahoo.com/mrss/',
    },
    customData: [
      '<language>ja</language>',
      `<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    ].join('\n'),
    items: sortedPosts.map((post) => {
      const slug = post.data.slug ?? post.id;
      const rawPath = post.data.permalink ?? `/${slug}/`;
      const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
      const fullPath =
        basePath && !normalizedPath.startsWith(`${basePath}/`)
          ? `${basePath}${normalizedPath}`
          : normalizedPath;

      const description =
        post.data.seo?.description?.trim() ||
        post.data.description?.trim() ||
        createExcerpt(post.body, 140);

      return {
        title: post.data.title,
        pubDate: new Date(post.data.pubDate),
        description,
        link: fullPath,
        customData: `<media:thumbnail url="${thumbnailUrl}" />`,
      };
    }),
  });
}
