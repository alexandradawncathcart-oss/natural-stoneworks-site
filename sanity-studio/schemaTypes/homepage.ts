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
      title: 'Hero Carousel Images',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'image', title: 'Image', type: 'image'}),
            defineField({name: 'altText', title: 'Alt Text', type: 'string'}),
            defineField({
              name: 'cropPosition',
              title: 'Crop Position',
              type: 'string',
              options: {list: cropPositionOptions},
              initialValue: 'center',
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),

    defineField({
      name: 'trustStrip',
      title: 'Trust Strip',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'headline', title: 'Headline', type: 'string'}),
            defineField({name: 'subtext', title: 'Subtext', type: 'string'}),
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),

    defineField({name: 'quoteBandText', title: 'Quote Band Text', type: 'string'}),

    defineField({name: 'featuredWorkEyebrow', title: 'Featured Work Eyebrow', type: 'string'}),
    defineField({name: 'featuredWorkHeadline', title: 'Featured Work Headline', type: 'string'}),

    defineField({name: 'reviewsEyebrow', title: 'Reviews Eyebrow', type: 'string'}),
    defineField({name: 'reviewsHeadline', title: 'Reviews Headline', type: 'string'}),
    defineField({name: 'googleReviewsUrl', title: 'Google Reviews URL', type: 'url'}),

    defineField({
      name: 'reviews',
      title: 'Homepage Reviews',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'reviewText', title: 'Review Text', type: 'text'}),
            defineField({name: 'reviewerName', title: 'Reviewer Name', type: 'string'}),
          ],
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),

    defineField({name: 'processEyebrow', title: 'Process Eyebrow', type: 'string'}),
    defineField({name: 'processHeadline', title: 'Process Headline', type: 'string'}),

    defineField({
      name: 'processSteps',
      title: 'Homepage Process Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({name: 'stepNumber', title: 'Step Number', type: 'string'}),
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'subtext', title: 'Subtext', type: 'string'}),
          ],
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),

    defineField({name: 'quoteEyebrow', title: 'Quote Section Eyebrow', type: 'string'}),
    defineField({name: 'quoteHeadline', title: 'Quote Section Headline', type: 'string'}),
    defineField({name: 'quoteText', title: 'Quote Section Text', type: 'text'}),
    defineField({name: 'nextStepsTitle', title: 'Next Steps Title', type: 'string'}),

    defineField({
      name: 'nextSteps',
      title: 'Next Steps',
      type: 'array',
      of: [{type: 'string'}],
    }),

    defineField({name: 'instagramEyebrow', title: 'Instagram Eyebrow', type: 'string'}),
    defineField({name: 'instagramHeadline', title: 'Instagram Headline', type: 'string'}),
    defineField({name: 'instagramButtonText', title: 'Instagram Button Text', type: 'string'}),
    defineField({name: 'instagramUrl', title: 'Instagram URL', type: 'url'}),
  ],
})