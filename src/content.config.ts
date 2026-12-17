import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    version: z.string(),
    updatedAt: z.coerce.date(),
    category: z.string().default('桌面软件'),
    platforms: z.array(z.string()).default(['Windows']),
    license: z.string().default('MIT'),
    status: z.enum(['stable', 'beta', 'template']).default('stable'),
    featured: z.boolean().default(false),
    icon: z.string().default('📦'),
    githubRepo: z.string().optional().default(''),
    downloads: z
      .array(
        z.object({
          label: z.string(),
          platform: z.string(),
          url: z.string(),
          size: z.string().optional(),
          sha256: z.string().optional(),
          primary: z.boolean().optional().default(false),
        })
      )
      .default([]),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { tools };
