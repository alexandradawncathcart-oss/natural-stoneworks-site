import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'serviceRequest',
  title: 'Service Request',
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
      name: 'importantNoticeSection',
      title: 'Important Notice Section',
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
          name: 'warningText',
          title: 'Warning Box Text',
          type: 'text',
        }),

        defineField({
          name: 'poulticeDescription',
          title: 'Poultice Description',
          type: 'text',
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
    }),

    defineField({
      name: 'formContent',
      title: 'Service Request Form Content',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'submitButtonText',
          title: 'Submit Button Text',
          type: 'string',
        }),

        defineField({
          name: 'acceptedFileTypesText',
          title: 'Accepted File Types Text',
          type: 'string',
        }),

        defineField({
          name: 'successMessage',
          title: 'Success Message',
          type: 'text',
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Service Request Page Content',
      }
    },
  },
})