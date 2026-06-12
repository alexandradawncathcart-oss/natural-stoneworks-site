import {defineField, defineType} from 'sanity'

const storyChapterFields = [
  defineField({
    name: 'title',
    title: 'Chapter Title',
    type: 'string',
  }),

  defineField({
    name: 'paragraph1',
    title: 'Paragraph 1',
    type: 'text',
  }),

  defineField({
    name: 'paragraph2',
    title: 'Paragraph 2',
    type: 'text',
  }),
]

const statFields = [
  defineField({
    name: 'statNumber',
    title: 'Stat Number',
    type: 'string',
  }),

  defineField({
    name: 'statDescription',
    title: 'Stat Description',
    type: 'text',
  }),
]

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
  name: 'about',
  title: 'About',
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
      name: 'ourStorySection',
      title: 'Our Story Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Story Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Story Headline',
          type: 'string',
        }),

        defineField({
          name: 'description',
          title: 'Story Description',
          type: 'text',
        }),

        defineField({
          name: 'chapter1',
          title: 'Chapter 1 - From a Small Operation to a Full Fabrication Shop',
          type: 'object',
          fields: storyChapterFields,
        }),

        defineField({
          name: 'chapter2',
          title: 'Chapter 2 - Craftsmanship Backed by Real Capability',
          type: 'object',
          fields: storyChapterFields,
        }),

        defineField({
          name: 'chapter3',
          title: 'Chapter 3 - A Team That Stays',
          type: 'object',
          fields: storyChapterFields,
        }),

        defineField({
          name: 'chapter4',
          title: 'Chapter 4 - Stonework for Homeowners, Builders, and Designers',
          type: 'object',
          fields: storyChapterFields,
        }),
      ],
    }),

    defineField({
      name: 'capabilitiesSection',
      title: 'Capabilities Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Capabilities Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Capabilities Headline',
          type: 'string',
        }),

        defineField({
          name: 'description',
          title: 'Capabilities Description',
          type: 'text',
        }),

        defineField({
          name: 'stat1',
          title: 'Stat 1',
          type: 'object',
          fields: statFields,
        }),

        defineField({
          name: 'stat2',
          title: 'Stat 2',
          type: 'object',
          fields: statFields,
        }),

        defineField({
          name: 'stat3',
          title: 'Stat 3',
          type: 'object',
          fields: statFields,
        }),

        defineField({
          name: 'stat4',
          title: 'Stat 4',
          type: 'object',
          fields: statFields,
        }),
      ],
    }),

    defineField({
      name: 'showroomSection',
      title: 'Showroom Section',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'showroomImage',
          title: 'Showroom Image',
          type: 'object',
          fields: imageFields,
        }),

        defineField({
          name: 'eyebrow',
          title: 'Showroom Eyebrow',
          type: 'string',
        }),

        defineField({
          name: 'headline',
          title: 'Showroom Headline',
          type: 'string',
        }),

        defineField({
          name: 'description',
          title: 'Showroom Description',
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
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'About Page Content',
      }
    },
  },
})