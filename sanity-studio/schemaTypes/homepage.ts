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
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string'}),
    defineField({name: 'heroHeadline', title: 'Hero Headline', type: 'string'}),
    defineField({name: 'heroText', title: 'Hero Text', type: 'text'}),

    defineField({
      name: 'heroImages',
      title: 'Hero Images',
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

    defineField({name: 'introHeadline', title: 'Intro Headline', type: 'string'}),
    defineField({name: 'introText', title: 'Intro Text', type: 'text'}),
    defineField({name: 'instagramTitle', title: 'Instagram Section Title', type: 'string'}),
  ],
})