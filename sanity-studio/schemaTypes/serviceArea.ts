import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'serviceArea',
  title: 'Service Areas',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'City / Area Name', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'displayOrder', title: 'Display Order', type: 'number'}),
  ],
})