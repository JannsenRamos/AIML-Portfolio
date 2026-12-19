import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    /** One outcome line shown on the home card, e.g. "Calibration error 0.314 → 0.003". */
    headline: z.string(),
    /** Who has the problem (FDE framing). */
    audience: z.string(),
    /** Real-world constraints the solution had to respect. */
    constraints: z.array(z.string()).default([]),
    problem: z.string(),
    stack: z.array(z.string()),
    role: z.string(),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    badges: z.array(z.string()).default([]),
    repo: z.url().optional(),
    liveUrl: z.url().optional(),
    /** YouTube video ID for the full demo (unlisted is fine). */
    youtubeId: z.string().optional(),
    /** External demo link used when no YouTube ID exists yet. */
    demoUrl: z.url().optional(),
    /** Short muted loop clip in /public/videos, e.g. "/videos/clearscore-loop.mp4" (H.264: Edge fails to decode our VP9 .webm files). */
    loopClip: z.string().optional(),
    /** Full demo video with sound in /public/videos, shown with player controls on the project page. */
    video: z.string().optional(),
    poster: z.string().optional(),
    /** The project's own world on its cover and case-study header. */
    cover: z.object({
      number: z.string(),
      name: z.string(),
      line: z.string(),
      sub: z.string(),
      emblem: z.enum(['diff', 'calibration', 'section', 'ledger']),
      bg: z.string(),
      fg: z.string(),
      accent: z.string(),
      muted: z.string(),
    }).optional(),
    featured: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, blog };
