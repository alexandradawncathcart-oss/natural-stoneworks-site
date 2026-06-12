import {defineField, defineType} from 'sanity'

const imageFields = [
  defineField({
    name: 'image',
    title: 'Image',
    type: 'image',
  }),

  defineField({
    name: 'altText',
    title: 'Alt Text',
    type: 'string',
  }),
]

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',

  fields: [
    defineField({
      name: 'branding',
      title: 'Branding',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'headerLogo',
          title: 'Header Logo',
          type: 'object',
          fields: imageFields,
        }),

        defineField({
          name: 'footerLogo',
          title: 'Footer Logo',
          type: 'object',
          fields: imageFields,
        }),
      ],
    }),

    defineField({
      name: 'interiorPageHero',
      title: 'Interior Page Hero',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'backgroundImage',
          title: 'Background Image',
          type: 'image',
        }),

        defineField({
          name: 'altText',
          title: 'Alt Text',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'businessInformation',
      title: 'Business Information',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'address',
          title: 'Business Address',
          type: 'string',
        }),

        defineField({
          name: 'phone',
          title: 'Phone Number',
          type: 'string',
        }),

        defineField({
          name: 'email',
          title: 'Email Address',
          type: 'string',
        }),

        defineField({
          name: 'hours',
          title: 'Business Hours',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'socialMedia',
      title: 'Social Media',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'instagramUrl',
          title: 'Instagram URL',
          type: 'url',
        }),

        defineField({
          name: 'facebookUrl',
          title: 'Facebook URL',
          type: 'url',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
      }
    },
  },
}) 