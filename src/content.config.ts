import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    category: z.string().default('桌面软件'),
    platforms: z.array(z.string()).default(['Windows']),
    order: z.number().optional().default(100),
    overview: z.string(),
    capabilities: z.array(z.string()),
    usage: z.array(z.string()),
    changelog: z.array(
      z.object({
        version: z.string(),
        date: z.string(),
        notes: z.array(z.string()),
      })
    ),
  }),
});

export const collections = { tools };
