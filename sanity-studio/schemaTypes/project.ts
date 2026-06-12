import {defineField, defineType} from 'sanity'

const cropPositionOptions = [
  {title: 'Center', value: 'center'},
  {title: 'Top', value: 'top'},
  {title: 'Bottom', value: 'bottom'},
  {title: 'Left', value: 'left'},
  {title: 'Right', value: 'right'},
]

const imageFields = [
  defineField({
    name: 'image',
    title: 'Project Image',
    type: 'image',
  }),

  defineField({
    name: 'altText',
    title: 'Alt Text',
    type: 'string',
  }),

  defineField({
    name: 'cropPosition',
    title: 'Crop Position',
    type: 'string',
    options: {
      list: cropPositionOptions,
    },
    initialValue: 'center',
  }),
]

export default defineType({
  name: 'project',
  title: 'Our Work',
  type: 'document',

  fields: [
    defineField({
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
        }),

        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
        }),
      ],
    }),

    defineField({
      name: 'portfolioProjects',
      title: 'Portfolio Projects',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            ...imageFields,

            defineField({
              name: 'projectTitle',
              title: 'Project Title',
              type: 'string',
            }),

            defineField({
              name: 'attributionName',
              title: 'Builder / Partner Name',
              type: 'string',
            }),

            defineField({
              name: 'attributionUrl',
              title: 'Builder / Partner URL',
              type: 'url',
            }),

            defineField({
              name: 'photographerName',
              title: 'Photographer Name',
              type: 'string',
            }),

            defineField({
              name: 'photographerUrl',
              title: 'Photographer URL',
              type: 'url',
            }),
          ],

          preview: {
            select: {
              title: 'projectTitle',
              media: 'image',
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Our Work Page Content',
      }
    },
  },
})