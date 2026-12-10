import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const isPlainObject = (val: unknown): val is Record<string, unknown> =>
  Boolean(val) && typeof val === 'object' && !Array.isArray(val);

const categoryItemSchema = z.object({
  name: z.coerce.string(),
  slug: z.coerce.string(),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.coerce.string(),
    slug: z.coerce.string(),
    permalink: z.coerce.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.preprocess(
      (val) => (val ? val : undefined),
      z.coerce.date().optional(),
    ),
    firstImage: z.preprocess(
      (val) => (val ? val : undefined),
      z.coerce.string().optional(),
    ),
    parentCategory: z.preprocess(
      (val) => (isPlainObject(val) ? val : undefined),
      categoryItemSchema.optional(),
    ),
    childCategory: z.preprocess(
      (val) => (isPlainObject(val) ? val : undefined),
      categoryItemSchema.optional(),
    ),
    tags: z
      .preprocess(
        (val) => (Array.isArray(val) ? val.filter(isPlainObject) : []),
        z.array(categoryItemSchema),
      )
      .default([]),
    seo: z.preprocess(
      (val) => (isPlainObject(val) ? val : undefined),
      z
        .object({
          title: z.preprocess(
            (v) => (v ? v : undefined),
            z.coerce.string().optional(),
          ),
          description: z.preprocess(
            (v) => (v ? v : undefined),
            z.coerce.string().optional(),
          ),
          keywords: z.preprocess(
            (v) => (v ? v : undefined),
            z.coerce.string().optional(),
          ),
        })
        .optional(),
    ),
    description: z.preprocess(
      (v) => (v ? v : undefined),
      z.coerce.string().optional(),
    ),
    recommend: z.preprocess(
      (val) => (val === '' || val === null ? undefined : val),
      z.union([z.number(), z.boolean()]).optional(),
    ),
  }),
});

export const collections = { posts };
