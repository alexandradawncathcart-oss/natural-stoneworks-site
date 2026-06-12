import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'review',
  title: 'Reviews',
  type: 'document',
  fields: [
    defineField({name: 'reviewerName', title: 'Reviewer Name', type: 'string'}),
    defineField({name: 'reviewText', title: 'Review Text', type: 'text'}),
    defineField({name: 'stars', title: 'Star Rating', type: 'number', initialValue: 5}),
    defineField({name: 'displayOrder', title: 'Display Order', type: 'number'}),
  ],
})