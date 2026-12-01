import { defineCollection, z } from 'astro:content';

const casesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(['agents', 'rag', 'onprem', 'analytics']),
    categoryLabel: z.string(),
    summary: z.string(),
    clientType: z.string(),
    stack: z.array(z.string()),
    highlights: z.array(z.string()),
    order: z.number().default(0),
  }),
});

export const collections = {
  cases: casesCollection,
};
