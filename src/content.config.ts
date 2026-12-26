import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod'

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    status: z.enum(['live', 'in-development']),
    icon: z.string().nullable().default(null),
    color: z.string().regex(/^#[0-9a-f]{6}$/i),
    order: z.number(),
    appStoreUrl: z.string().url().nullable().default(null),
  }).refine((product) => product.status !== 'live' || product.appStoreUrl, {
    message: 'A live product needs its appStoreUrl',
    path: ['appStoreUrl'],
  }),
});

export const collections = { products };
