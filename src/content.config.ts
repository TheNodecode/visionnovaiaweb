import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    readTime: z.number().optional(),
    related: z.array(z.string()).default([]),
    readNext: z.array(z.string()).default([]),
    author: z.enum(['stiven']).optional(),
    answer: z.string().optional(),
    image: z.object({ src: z.string(), alt: z.string(), caption: z.string() }).optional(),
    cta: z.object({ title: z.string(), lead: z.string(), button: z.string() }).optional(),
  }),
});

export const collections = { blog };
