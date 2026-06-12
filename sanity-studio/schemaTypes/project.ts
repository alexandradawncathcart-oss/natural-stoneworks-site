import {defineField, defineType} from 'sanity'

const cropPositionOptions = [
  'center',
  'top',
  'bottom',
  'left',
  'right',
  'top left',
  'top right',
  'bottom left',
  'bottom right',
]

export default defineType({
  name: 'project',
  title: 'Portfolio Projects',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Project Title', type: 'string'}),
    defineField({name: 'clientOrBuilder', title: 'Client / Builder', type: 'string'}),
    defineField({name: 'location', title: 'Location', type: 'string'}),
    defineField({name: 'stoneType', title: 'Stone Type', type: 'string'}),
    defineField({
      name: 'categories',
      title: 'Categories / Tags',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'featured', title: 'Featured Project', type: 'boolean'}),

    defineField({
      name: 'images',
      title: 'Project Images',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'image', title: 'Image', type: 'image'},
            {name: 'altText', title: 'Alt Text', type: 'string'},
            {
              name: 'cropPosition',
              title: 'Crop Position',
              type: 'string',
              options: {
                list: cropPositionOptions.map((value) => ({title: value, value})),
              },
              initialValue: 'center',
            },
          ],
        },
      ],
    }),
  ],
})