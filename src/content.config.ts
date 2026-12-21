import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        excerpt: z.string().optional().default(''),
        description: z.string().optional(),
        date: z.coerce.date().optional(),
        img: image().optional(),
        hidden: z.boolean().optional().default(false),
        categories: z.array(z.string()).optional().default([]),
        audio: z.string().optional(),
        draft: z.boolean().optional().default(false),
      })
      .passthrough(),
});

export const collections = { blog };
