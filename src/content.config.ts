import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    cover: image(),
    coverAlt: z.string(),
    chapter: z.number().optional(),
    // Anchors of the former Hostinger page, kept so that old links still land on the article.
    legacyAnchors: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
