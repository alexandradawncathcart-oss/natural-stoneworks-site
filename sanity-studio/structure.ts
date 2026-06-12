import {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site Settings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site Settings Content')
        ),

      S.listItem()
        .title('Homepage')
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage')
            .title('Homepage Content')
        ),

      S.listItem()
        .title('Our Work')
        .child(
          S.document()
            .schemaType('project')
            .documentId('project')
            .title('Our Work Page Content')
        ),

      S.listItem()
        .title('Materials')
        .child(
          S.document()
            .schemaType('material')
            .documentId('material')
            .title('Materials Page Content')
        ),

      S.listItem()
        .title('Process')
        .child(
          S.document()
            .schemaType('process')
            .documentId('process')
            .title('Process Page Content')
        ),

      S.listItem()
        .title('About')
        .child(
          S.document()
            .schemaType('about')
            .documentId('about')
            .title('About Page Content')
        ),

      S.listItem()
        .title('Service Area')
        .child(
          S.document()
            .schemaType('serviceArea')
            .documentId('serviceArea')
            .title('Service Area Page Content')
        ),

      S.listItem()
        .title('Care Sheets')
        .child(
          S.document()
            .schemaType('careSheets')
            .documentId('careSheets')
            .title('Care Sheets Page Content')
        ),
        S.listItem()
        .title('Service Request')
        .child(
          S.document()
            .schemaType('serviceRequest')
            .documentId('serviceRequest')
            .title('Service Request Page Content')
        ),
    ])