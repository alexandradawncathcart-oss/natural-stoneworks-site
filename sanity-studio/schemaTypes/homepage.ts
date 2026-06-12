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
    title: 'Image Crop Position',
    type: 'string',
    options: {list: cropPositionOptions},
    initialValue: 'center',
  }),
]

const reviewFields = [
  defineField({name: 'stars', title: 'Star Rating', type: 'number', initialValue: 5}),
  defineField({name: 'customerName', title: 'Customer Name', type: 'string'}),
  defineField({name: 'reviewText', title: 'Review Text', type: 'text'}),
]

const trustFields = [
  defineField({name: 'headline', title: 'Headline', type: 'string'}),
  defineField({name: 'subtext', title: 'Supporting Text', type: 'string'}),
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
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'eyebrow', title: 'Hero Eyebrow', type: 'string'}),
        defineField({name: 'headline', title: 'Hero Headline', type: 'string'}),
        defineField({name: 'text', title: 'Hero Text', type: 'text'}),
        defineField({name: 'image1', title: 'Hero Carousel Image 1', type: 'object', fields: imageFields}),
        defineField({name: 'image2', title: 'Hero Carousel Image 2', type: 'object', fields: imageFields}),
        defineField({name: 'image3', title: 'Hero Carousel Image 3', type: 'object', fields: imageFields}),
      ],
    }),

    defineField({
      name: 'trustStrip',
      title: 'Trust Strip',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'item1', title: 'Trust Strip Item 1', type: 'object', fields: trustFields}),
        defineField({name: 'item2', title: 'Trust Strip Item 2', type: 'object', fields: trustFields}),
        defineField({name: 'item3', title: 'Trust Strip Item 3', type: 'object', fields: trustFields}),
      ],
    }),

    defineField({
      name: 'quoteBand',
      title: 'Quote Band',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'text', title: 'Quote Band Text', type: 'string'}),
      ],
    }),

    defineField({
      name: 'featuredWorkSection',
      title: 'Featured Work Section',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'eyebrow', title: 'Featured Work Eyebrow', type: 'string'}),
        defineField({name: 'headline', title: 'Featured Work Headline', type: 'string'}),
      ],
    }),

    defineField({
      name: 'reviewsSection',
      title: 'Reviews Section',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'eyebrow', title: 'Reviews Eyebrow', type: 'string'}),
        defineField({name: 'headline', title: 'Reviews Headline', type: 'string'}),
        defineField({name: 'googleReviewsUrl', title: 'Google Reviews URL', type: 'url'}),
        defineField({name: 'review1', title: 'Review 1', type: 'object', fields: reviewFields}),
        defineField({name: 'review2', title: 'Review 2', type: 'object', fields: reviewFields}),
        defineField({name: 'review3', title: 'Review 3', type: 'object', fields: reviewFields}),
        defineField({name: 'review4', title: 'Review 4', type: 'object', fields: reviewFields}),
        defineField({name: 'review5', title: 'Review 5', type: 'object', fields: reviewFields}),
        defineField({name: 'review6', title: 'Review 6', type: 'object', fields: reviewFields}),
      ],
    }),

    defineField({
      name: 'processPreviewSection',
      title: 'Process Preview Section',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'eyebrow', title: 'Process Eyebrow', type: 'string'}),
        defineField({name: 'headline', title: 'Process Headline', type: 'string'}),
      ],
    }),

    defineField({
      name: 'quoteRequestSection',
      title: 'Quote Request Section',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'eyebrow', title: 'Quote Section Eyebrow', type: 'string'}),
        defineField({name: 'headline', title: 'Quote Section Headline', type: 'string'}),
        defineField({name: 'text', title: 'Quote Section Text', type: 'text'}),
      ],
    }),

    defineField({
      name: 'instagramSection',
      title: 'Instagram Section',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'eyebrow', title: 'Instagram Eyebrow', type: 'string'}),
        defineField({name: 'headline', title: 'Instagram Headline', type: 'string'}),
        defineField({name: 'buttonText', title: 'Instagram Button Text', type: 'string'}),
        defineField({name: 'url', title: 'Instagram URL', type: 'url'}),
      ],
    }),
  ],
})