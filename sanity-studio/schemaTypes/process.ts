import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'process',
  title: 'Process',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'text',
      rows: 10,
    }),
  ],
})