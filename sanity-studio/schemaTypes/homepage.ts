import {defineField, defineType} from 'sanity'

const cropPositionOptions = [
  {title: 'Center', value: 'center'},
  {title: 'Top', value: 'top'},
  {title: 'Bottom', value: 'bottom'},
  {title: 'Left', value: 'left'},
  {title: 'Right', value: 'right'},
  {title: 'Top Left', value: 'top left'},
  {title: 'Top Right', value: 'top right'},
  {title: 'Bottom Left', value: 'bottom left'},
  {title: 'Bottom Right', value: 'bottom right'},
]

const imageFields = [
  defineField({name: 'image', title: 'Image', type: 'image'}),
  defineField({name: 'altText', title: 'Alt Text', type: 'string'}),
  defineField({
    name: 'cropPosition',
    title: 'Crop Position',
    type: 'string',
    options: {list: cropPositionOptions},
    initialValue: 'center',
  }),
]

const reviewFields = [
  defineField({
    name: 'stars',
    title: 'Star Rating',
    type: 'number',
    initialValue: 5,
  }),
  defineField({
    name: 'customerName',
    title: 'Customer Name',
    type: 'string',
  }),
  defineField({
    name: 'reviewText',
    title: 'Review Text',
    type: 'text',
  }),
]

const trustFields = [
  defineField({
    name: 'headline',
    title: 'Headline',
    type: 'string',
  }),
  defineField({
    name: 'subtext',
    title: 'Supporting Text',
    type: 'string',
  }),
]

const processStepFields = [
  defineField({
    name: 'stepNumber',
    title: 'Step Number',
    type: 'string',
  }),
  defineField({
    name: 'title',
    title: 'Title',
    type: 'string',
  }),
  defineField({
    name: 'description',
    title: 'Description',
    type: 'string',
  }),
]

const featuredProjectFields = [
  defineField({
    name: 'projectImage',
    title: 'Project Image',
    type: 'object',
    fields: imageFields,
  }),
  defineField({
    name: 'projectTitle',
    title: 'Project Title',
    type: 'string',
  }),
  defineField({
    name: 'builderName',
    title: 'Builder Name',
    type: 'string',
  }),
  defineField({
    name: 'builderUrl',
    title: 'Builder URL',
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
]

export default defineType({
  name: 'homepage',
  title: 'Homepage',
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
          title: 'Hero Eyebrow',
          type: 'string',
        }),
        defineField({
          name: 'headline',
          title: 'Hero Headline',
          type: 'string',
        }),
        defineField({
          name: 'description',
          title: 'Hero Description',
          type: 'text',
        }),

        defineField({
          name: 'primaryButtonText',
          title: 'Primary Button Text',
          type: 'string',
        }),
        defineField({
          name: 'primaryButtonLink',
          title: 'Primary Button Link',
          type: 'string',
        }),

        defineField({
          name: 'secondaryButtonText',
          title: 'Secondary Button Text',
          type: 'string',
        }),
        defineField({
          name: 'secondaryButtonLink',
          title: 'Secondary Button Link',
          type: 'string',
        }),

        defineField({
          name: 'heroImage1',
          title: 'Hero Carousel Image 1',
          type: 'object',
          fields: imageFields,
        }),
        defineField({
          name: 'heroImage2',
          title: 'Hero Carousel Image 2',
          type: 'object',
          fields: imageFields,
        }),
        defineField({
          name: 'heroImage3',
          title: 'Hero Carousel Image 3',
          type: 'object',
          fields: imageFields,
        }),
      ],
    }),

    defineField({
      name: 'trustStrip',
      title: 'Trust Strip',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'trustItem1',
          title: 'Trust Item 1',
          type: 'object',
          fields: trustFields,
        }),
        defineField({
          name: 'trustItem2',
          title: 'Trust Item 2',
          type: 'object',
          fields: trustFields,
        }),
        defineField({
          name: 'trustItem3',
          title: 'Trust Item 3',
          type: 'object',
          fields: trustFields,
        }),
      ],
    }),

    defineField({
      name: 'quoteBand',
      title: 'Quote Band',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'quoteText',
          title: 'Quote Text',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'featuredWorkSection',
      title: 'Featured Work Section',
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
          name: 'featuredProject1',
          title: 'Featured Project 1',
          type: 'object',
          fields: featuredProjectFields,
        }),

        defineField({
          name: 'featuredProject2',
          title: 'Featured Project 2',
          type: 'object',
          fields: featuredProjectFields,
        }),

        defineField({
          name: 'featuredProject3',
          title: 'Featured Project 3',
          type: 'object',
          fields: featuredProjectFields,
        }),

        defineField({
          name: 'buttonText',
          title: 'Portfolio Button Text',
          type: 'string',
        }),

        defineField({
          name: 'buttonLink',
          title: 'Portfolio Button Link',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'reviewsSection',
      title: 'Reviews Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Reviews Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Reviews Headline',
          type: 'string',
        }),

        defineField({
          name: 'googleReviewsButtonText',
          title: 'Google Reviews Button Text',
          type: 'string',
        }),

        defineField({
          name: 'googleReviewsUrl',
          title: 'Google Reviews URL',
          type: 'url',
        }),

        defineField({
          name: 'review1',
          title: 'Review 1',
          type: 'object',
          fields: reviewFields,
        }),

        defineField({
          name: 'review2',
          title: 'Review 2',
          type: 'object',
          fields: reviewFields,
        }),

        defineField({
          name: 'review3',
          title: 'Review 3',
          type: 'object',
          fields: reviewFields,
        }),

        defineField({
          name: 'review4',
          title: 'Review 4',
          type: 'object',
          fields: reviewFields,
        }),

        defineField({
          name: 'review5',
          title: 'Review 5',
          type: 'object',
          fields: reviewFields,
        }),

        defineField({
          name: 'review6',
          title: 'Review 6',
          type: 'object',
          fields: reviewFields,
        }),
      ],
    }),

    defineField({
      name: 'processSection',
      title: 'Process Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Process Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Process Headline',
          type: 'string',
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
          name: 'buttonText',
          title: 'Process Button Text',
          type: 'string',
        }),

        defineField({
          name: 'buttonLink',
          title: 'Process Button Link',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'quoteRequestSection',
      title: 'Quote Request Section',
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
          name: 'description',
          title: 'Section Description',
          type: 'text',
        }),

        defineField({
          name: 'nextStepsHeading',
          title: 'What Happens Next Heading',
          type: 'string',
        }),

        defineField({
          name: 'nextStep1',
          title: 'Next Step 1',
          type: 'string',
        }),

        defineField({
          name: 'nextStep2',
          title: 'Next Step 2',
          type: 'string',
        }),

        defineField({
          name: 'nextStep3',
          title: 'Next Step 3',
          type: 'string',
        }),

        defineField({
          name: 'submitButtonText',
          title: 'Submit Button Text',
          type: 'string',
        }),

        defineField({
          name: 'successMessage',
          title: 'Form Success Message',
          type: 'text',
        }),
      ],
    }),

    defineField({
      name: 'instagramSection',
      title: 'Instagram Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Instagram Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Instagram Headline',
          type: 'string',
        }),

        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
        }),

        defineField({
          name: 'instagramUrl',
          title: 'Instagram URL',
          type: 'url',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Homepage Content',
      }
    },
  },
})