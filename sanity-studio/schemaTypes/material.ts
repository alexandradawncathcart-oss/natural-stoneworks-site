import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'material',
  title: 'Materials',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Material Name', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'image', title: 'Image', type: 'image'}),
    defineField({name: 'displayOrder', title: 'Display Order', type: 'number'}),
  ],
})