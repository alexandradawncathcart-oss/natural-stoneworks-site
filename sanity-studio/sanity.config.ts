import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structureTool} from 'sanity/structure'
import {structure} from './structure'

export default defineConfig({
  name: 'naturalStoneworksStudio',
  title: 'Natural Stoneworks CMS',

  projectId: 'o8atq5pg',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool({
      structure,
    }),
    visionTool(),
  ],
})