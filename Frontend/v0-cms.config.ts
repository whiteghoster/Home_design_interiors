import { defineCollection, defineConfig, defaultSchema, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    guides: defineCollection({
      label: 'Design guides',
      schema: defaultSchema.extend({
        excerpt: fields.textarea().optional(),
        image: fields.image().optional(),
      }),
    }),
  },
})
