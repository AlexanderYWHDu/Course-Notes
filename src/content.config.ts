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
const category = z.enum(['Foundational', 'Upper-level', 'Humanities & social sciences'])
const guides = defineCollection({
  loader: glob({ base, pattern: '*/guide.md' }),
  schema: common.extend({
    code: z.string().regex(/^[A-Z]+ [0-9A-Z]+$/),
    summary: z.string(),
    notesHeading: z.string().optional(),
    category: z.union([category, z.array(category).min(1)]).transform(value => [value].flat()),
    term: z.string().regex(/^(Spring|Summer|Fall|Winter) \d{4}$/),
    art: z.enum(['network','bell','tree','cube','sets','scatter','brain','plato','mind','language','heap','matrix','numbers','intervals','market','cycle','scales']).default('network')
  })
})
const notes = defineCollection({
  loader: glob({ base, pattern: '*/notes/*.md' }),
  schema: common.extend({ section: z.string().default('Lecture notes') })
})
export const collections = { guides, notes }
