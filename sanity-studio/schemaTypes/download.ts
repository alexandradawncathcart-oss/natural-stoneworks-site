import {defineField, defineType} from 'sanity'

const faqFields = [
  defineField({
    name: 'question',
    title: 'Question',
    type: 'string',
  }),

  defineField({
    name: 'answer',
    title: 'Answer',
    type: 'text',
  }),
]

export default defineType({
  name: 'careSheets',
  title: 'Care Sheets',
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
      name: 'careGuidesSection',
      title: 'Care Guides Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'careGuides',
          title: 'Care Guides',
          type: 'array',

          of: [
            {
              type: 'object',

              fields: [
                defineField({
                  name: 'guideTitle',
                  title: 'Guide Title',
                  type: 'string',
                }),

                defineField({
                  name: 'guideDescription',
                  title: 'Guide Description',
                  type: 'text',
                }),

                defineField({
                  name: 'careTips',
                  title: 'Care Tips',
                  type: 'array',
                  of: [{type: 'string'}],
                }),

                defineField({
                  name: 'specialNote',
                  title: 'Special Note',
                  type: 'text',
                }),

                defineField({
                  name: 'downloadButtonText',
                  title: 'Download Button Text',
                  type: 'string',
                }),

                defineField({
                  name: 'careSheetPdf',
                  title: 'Care Sheet PDF',
                  type: 'file',
                }),
              ],

              preview: {
                select: {
                  title: 'guideTitle',
                },
              },
            },
          ],
        }),
      ],
    }),

    defineField({
      name: 'faqSection',
      title: 'Care FAQ Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'FAQ Eyebrow',
          type: 'string',
        }),
    
        defineField({
          name: 'headline',
          title: 'FAQ Headline',
          type: 'string',
        }),
    
        defineField({
          name: 'faqs',
          title: 'FAQs',
          type: 'array',
          of: [
            {
              type: 'object',
    
              fields: faqFields,
    
              preview: {
                select: {
                  title: 'question',
                },
              },
            },
          ],
        }),
      ],
    }),
  ],
})