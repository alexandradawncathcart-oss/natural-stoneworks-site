import {defineField, defineType} from 'sanity'

const processStepFields = [
  defineField({
    name: 'number',
    title: 'Step Number',
    type: 'string',
  }),

  defineField({
    name: 'title',
    title: 'Step Title',
    type: 'string',
  }),

  defineField({
    name: 'description',
    title: 'Description',
    type: 'text',
  }),

  defineField({
    name: 'timingNote',
    title: 'Timing Note',
    type: 'string',
  }),
]

const infoCardFields = [
  defineField({
    name: 'title',
    title: 'Card Title',
    type: 'string',
  }),

  defineField({
    name: 'description',
    title: 'Card Description',
    type: 'text',
  }),
]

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
  name: 'process',
  title: 'Process',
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
      name: 'howItWorksSection',
      title: 'How It Works Section',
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

        defineField({
          name: 'step1',
          title: 'Step 1',
          type: 'object',
          fields: processStepFields,
        }),

        defineField({
          name: 'step2',
          title: 'Step 2',
          type: 'object',
          fields: processStepFields,
        }),

        defineField({
          name: 'step3',
          title: 'Step 3',
          type: 'object',
          fields: processStepFields,
        }),

        defineField({
          name: 'step4',
          title: 'Step 4',
          type: 'object',
          fields: processStepFields,
        }),

        defineField({
          name: 'step5',
          title: 'Step 5',
          type: 'object',
          fields: processStepFields,
        }),
      ],
    }),

    defineField({
      name: 'beforeTemplatingSection',
      title: 'Before Templating Section',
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

        defineField({
          name: 'card1',
          title: 'Card 1 - Finalize Layout Details',
          type: 'object',
          fields: infoCardFields,
        }),

        defineField({
          name: 'card2',
          title: 'Card 2 - Prepare the Site',
          type: 'object',
          fields: infoCardFields,
        }),

        defineField({
          name: 'card3',
          title: 'Card 3 - Share Photos or Plans',
          type: 'object',
          fields: infoCardFields,
        }),

        defineField({
          name: 'card4',
          title: 'Card 4 - Review the Prep Guide',
          type: 'object',
          fields: [
            ...infoCardFields,

            defineField({
              name: 'buttonText',
              title: 'Button Text',
              type: 'string',
            }),

            defineField({
              name: 'prepGuidePdf',
              title: 'Prep Guide PDF',
              type: 'file',
            }),
          ],
        }),
      ],
    }),

    defineField({
      name: 'faqSection',
      title: 'FAQ Section',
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
          name: 'faq1',
          title: 'FAQ 1',
          type: 'object',
          fields: faqFields,
        }),

        defineField({
          name: 'faq2',
          title: 'FAQ 2',
          type: 'object',
          fields: faqFields,
        }),

        defineField({
          name: 'faq3',
          title: 'FAQ 3',
          type: 'object',
          fields: faqFields,
        }),

        defineField({
          name: 'ctaButtonText',
          title: 'CTA Button Text',
          type: 'string',
        }),

        defineField({
          name: 'ctaButtonLink',
          title: 'CTA Button Link',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Process Page Content',
      }
    },
  },
})