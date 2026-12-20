import { defineCollection, z } from "astro:content";

const articles = defineCollection({
  schema: z.object({
    title: z.string(),
    desc: z.string().optional(),
    date: z.string().optional(),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional()
  })
});

const series = defineCollection({
  schema: z.object({
    title: z.string(),
    desc: z.string(),
    date: z.string().optional(),
    status: z.enum(["ongoing", "completed", "paused"]).default("ongoing")
  })
});

export const collections = {
  articles,
  series
};
