import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'material',
  title: 'Materials',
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
      ],
    }),

    defineField({
      name: 'materialGuideSection',
      title: 'Material Guide Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Guide Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Guide Headline',
          type: 'string',
        }),

        defineField({
          name: 'materials',
          title: 'Materials',
          type: 'array',

          of: [
            {
              type: 'object',

              fields: [
                defineField({
                  name: 'materialNumber',
                  title: 'Material Number',
                  type: 'string',
                }),

                defineField({
                  name: 'materialName',
                  title: 'Material Name',
                  type: 'string',
                }),

                defineField({
                  name: 'whatItIs',
                  title: 'What It Is',
                  type: 'text',
                }),

                defineField({
                  name: 'durability',
                  title: 'Durability Bullets',
                  type: 'array',
                  of: [{type: 'string'}],
                }),

                defineField({
                  name: 'maintenance',
                  title: 'Maintenance Bullets',
                  type: 'array',
                  of: [{type: 'string'}],
                }),

                defineField({
                  name: 'specialNote',
                  title: 'Special Note',
                  type: 'text',
                }),

                defineField({
                  name: 'showPoulticeButton',
                  title: 'Show Poultice Download Button',
                  type: 'boolean',
                  initialValue: false,
                }),

                defineField({
                  name: 'poulticeButtonText',
                  title: 'Poultice Button Text',
                  type: 'string',
                }),

                defineField({
                  name: 'poulticePdf',
                  title: 'Poultice PDF',
                  type: 'file',
                }),
              ],

              preview: {
                select: {
                  title: 'materialName',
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
        title: 'Materials Page Content',
      }
    },
  },
})