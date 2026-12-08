import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every project is one Markdown file in src/content/projects/.
// The fields below are the "header" at the top of each file.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),                       // one line, shown on the card
    status: z.enum(['Built', 'In progress', 'Planned']),
    tags: z.array(z.string()),
    year: z.number(),
    order: z.number().default(99),             // lower = shown first
    featured: z.boolean().default(false),      // show on the home page
    award: z.string().optional(),
    role: z.string().optional(),               // your part, for team projects
    cover: z.string().optional(),              // e.g. /images/aeroguard/cover.jpg
    video: z.string().optional(),              // YouTube embed URL
    links: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .default([]),
    gallery: z.array(z.object({
      src: z.string(),
      alt: z.string().default('Project image'),
      caption: z.string().optional(),
    })).default([]),
  }),
});

export const collections = { projects };
