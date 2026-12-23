import type { StructureResolver } from "sanity/structure";

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Website")
        .child(
          S.list()
            .title("Website")
            .items([
              singleton(S, "homePage", "Homepage"),
              S.documentTypeListItem("page").title("Pages"),
            ]),
        ),
      S.listItem()
        .title("Guides")
        .child(
          S.list()
            .title("Guides")
            .items([
              S.documentTypeListItem("article").title("Articles"),
              S.documentTypeListItem("author").title("Authors"),
              S.documentTypeListItem("category").title("Categories"),
            ]),
        ),
      S.documentTypeListItem("htmlTag").title("HTML Reference"),
      S.documentTypeListItem("htmlAttribute").title("HTML Attributes"),
      S.documentTypeListItem("cssProperty").title("CSS Reference"),
      S.documentTypeListItem("converter").title("Conversion Tools"),
      S.listItem()
        .title("Examples and Templates")
        .child(
          S.list()
            .title("Examples and Templates")
            .items([
              S.documentTypeListItem("tableExample").title("Examples"),
              S.documentTypeListItem("tableTemplate").title("Templates"),
            ]),
        ),
      S.documentTypeListItem("faq").title("FAQs"),
      singleton(S, "siteSettings", "Settings"),
    ]);
