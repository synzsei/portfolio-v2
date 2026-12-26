import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

export const collections = {
  blog: defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
    schema: z.object({
      title: z.string().trim().min(1),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
      category: z.string().trim().min(1),
      badge: z.string().default('Guide'),
      excerpt: z.string().min(1),
      cover: z.string().startsWith('/uploads/'),
      alt: z.string().min(1),
    }),
  }),
}
