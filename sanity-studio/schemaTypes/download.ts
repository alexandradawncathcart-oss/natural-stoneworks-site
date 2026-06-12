import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'download',
  title: 'Downloads / Care Sheets',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'file', title: 'PDF File', type: 'file'}),
    defineField({name: 'displayOrder', title: 'Display Order', type: 'number'}),
  ],
})