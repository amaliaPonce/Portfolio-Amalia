import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['web', 'visuales', 'automatizacion', 'ecommerce']),
    order: z.number(),
    featured: z.boolean().default(false),
    role: z.string(),
    status: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    video: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    tools: z.array(z.string()).default([]),
  }),
});

const services = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    color: z.enum(['lima', 'azul', 'lavanda', 'papel']),
    projects: z.array(z.string()),
    offerings: z.array(z.string()),
  }),
});

export const collections = { projects, services };
