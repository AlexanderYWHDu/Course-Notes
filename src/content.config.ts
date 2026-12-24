import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const base = './src/content'
const common = z.object({
  title: z.string().min(1),
  order: z.number().default(100),
  sample: z.boolean().default(false),
  draft: z.boolean().default(false)
})
const guides = defineCollection({
  loader: glob({ base, pattern: '*/guide.md' }),
  schema: common.extend({
    code: z.string().regex(/^[A-Z]+ [0-9A-Z]+$/),
    summary: z.string(),
    category: z.enum(['Upper-level', 'Humanities & social sciences']),
    art: z.enum(['network','bell','tree','cube','sets','scatter','perception']).default('network')
  })
})
const notes = defineCollection({
  loader: glob({ base, pattern: '*/notes/*.md' }),
  schema: common
})
export const collections = { guides, notes }
