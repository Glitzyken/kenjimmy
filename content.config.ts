import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    shelf: defineCollection({
      type: 'page',
      source: 'shelf/*.md',
      schema: z.object({
        title: z.string(),
        intro: z.string(),
        author: z.string().default('Kenneth Jimmy'),
        authorAvatar: z.string().optional(),
        date: z.string(),
        tags: z.array(z.string()).default([]),
        cover: z.string().optional(),
      }),
    }),
  },
})
