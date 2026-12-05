import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { createExcerpt } from "../utils/excerpt";

export async function GET(context: APIContext) {
  const posts = await getCollection("posts");

  const sortedPosts = [...posts]
    .filter((post) => !post.data.draft)
    .sort((a, b) => {
      const dateA = new Date(a.data.updatedDate ?? a.data.pubDate).valueOf();
      const dateB = new Date(b.data.updatedDate ?? b.data.pubDate).valueOf();
      return dateB - dateA;
    });

  const siteUrl = context.site ?? new URL("https://www.officepress.net");
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");

  return rss({
    title: "OfficePress",
    description: "表計算ソフトや関数リファレンスの記事一覧",
    site: siteUrl,
    items: sortedPosts.map((post) => {
      const slug = post.data.slug ?? post.id;
      const rawPath = post.data.permalink ?? `/${slug}/`;
      const normalizedPath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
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
      };
    }),
  });
}
