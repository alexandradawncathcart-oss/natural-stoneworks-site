import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'serviceArea',
  title: 'Service Area',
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
      name: 'whereWeWorkSection',
      title: 'Where We Work Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Section Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Section Headline',
          type: 'string',
        }),

        defineField({
          name: 'serviceAreas',
          title: 'Service Areas',
          type: 'array',

          of: [
            {
              type: 'object',

              fields: [
                defineField({
                  name: 'cityName',
                  title: 'City Name',
                  type: 'string',
                }),

                defineField({
                  name: 'cityLink',
                  title: 'City Link',
                  type: 'string',
                }),
              ],

              preview: {
                select: {
                  title: 'cityName',
                },
              },
            },
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Service Area Page Content',
      }
    },
  },
})