import { defineArrayMember, defineField, defineType } from "sanity";

const seoField = defineField({ name: "seo", type: "seo" });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", initialValue: "HTML Tables" }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({
      name: "contactEmail",
      type: "string",
      title: "Public contact email",
      description: "Optional published address for the contact page. Leave empty until a real inbox exists.",
    }),
    seoField,
  ],
});

export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({ name: "heading", type: "string", initialValue: "HTML Table Generator" }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "body", type: "portableBody" }),
    defineField({
      name: "featuredArticles",
      title: "Featured articles",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })],
      description: "Optional ordered homepage guides. Leave empty to use the default HTML table guides.",
    }),
    seoField,
  ],
});

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", title: "Full name", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" } }),
    defineField({ name: "title", type: "string", title: "Professional title", description: "Optional role, such as Founder of HTML Tables." }),
    defineField({ name: "bio", type: "text", rows: 4, title: "Short biography" }),
    defineField({ name: "image", type: "imageWithAlt" }),
    defineField({ name: "website", type: "url" }),
    defineField({
      name: "socialLinks",
      type: "array",
      of: [defineArrayMember({ type: "socialLink" })],
      description: "Only configured profile URLs. Do not invent accounts.",
    }),
  ],
  preview: { select: { title: "name", media: "image" } },
});

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
  ],
});

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Excerpt",
      type: "text",
      rows: 3,
      description: "Editorial introduction under the title and on listing cards. Do not repeat this as the first body paragraph.",
    }),
    defineField({ name: "author", type: "reference", to: [{ type: "author" }] }),
    defineField({
      name: "categories",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      description: "Used for the article eyebrow, sidebar groups, and related guides.",
    }),
    defineField({ name: "publishedAt", type: "datetime", title: "Published date" }),
    defineField({
      name: "updatedAt",
      type: "datetime",
      title: "Updated or reviewed date",
      description: "Meaningful editorial update. Do not use the Sanity document revision date.",
    }),
    defineField({ name: "featuredImage", type: "imageWithAlt", description: "Optional article image. Omit generic stock photography." }),
    defineField({ name: "body", type: "portableBody" }),
    defineField({
      name: "tocLabels",
      title: "Shorter table of contents labels",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "tocLabel",
          fields: [
            defineField({
              name: "heading",
              type: "string",
              description: "Exact article heading text.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              type: "string",
              description: "Shorter On this page label. Do not truncate with an ellipsis.",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "heading" } },
        }),
      ],
      description: "Optional. Existing articles render without this field.",
    }),
    defineField({
      name: "related",
      title: "Related articles",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })],
    }),
    defineField({
      name: "relatedElements",
      title: "Related HTML elements",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "htmlTag" }] })],
    }),
    defineField({
      name: "relatedProperties",
      title: "Related CSS properties",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "cssProperty" }] })],
    }),
    defineField({
      name: "cta",
      title: "Bottom call to action",
      type: "articleCta",
      description: "Optional override. Category defaults apply when this is empty.",
    }),
    seoField,
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});

const TAG_SLUGS = ["table", "caption", "tr", "th", "td", "thead", "tbody", "tfoot", "colgroup", "col"];

export const htmlTag = defineType({
  name: "htmlTag",
  title: "HTML tag",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({
      name: "displayName",
      type: "string",
      description: "Human-readable name such as Table header cell.",
    }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: [
          { title: "Table structure", value: "structure" },
          { title: "Rows and cells", value: "rowsAndCells" },
          { title: "Table sections", value: "sections" },
          { title: "Columns", value: "columns" },
        ],
      },
      initialValue: "structure",
    }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({
      name: "directorySummary",
      title: "Directory summary",
      type: "text",
      rows: 2,
      description: "Optional 60–100 character summary for directory cards. Falls back to the summary field.",
    }),
    defineField({ name: "definition", type: "text", rows: 3 }),
    defineField({ name: "syntax", type: "text", rows: 12, title: "Syntax example" }),
    defineField({
      name: "primaryExample",
      type: "reference",
      to: [{ type: "tableExample" }],
    }),
    defineField({
      name: "additionalExamples",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "tableExample" }] })],
    }),
    defineField({
      name: "permittedParents",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "htmlTag" }] })],
    }),
    defineField({
      name: "permittedChildren",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "htmlTag" }] })],
    }),
    defineField({
      name: "relatedAttributes",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "htmlAttribute" }] })],
    }),
    defineField({
      name: "relatedProperties",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "cssProperty" }] })],
    }),
    defineField({ name: "accessibility", type: "text", rows: 5, title: "Accessibility guidance" }),
    defineField({
      name: "commonMistakes",
      type: "array",
      of: [defineArrayMember({ type: "commonMistake" })],
    }),
    defineField({
      name: "relatedElements",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "htmlTag" }] })],
    }),
    defineField({
      name: "relatedArticles",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })],
    }),
    defineField({ name: "body", type: "portableBody" }),
    seoField,
  ],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare: ({ title, slug }) => ({
      title: title || (slug ? `<${slug}>` : "HTML tag"),
      subtitle: slug && TAG_SLUGS.includes(slug) ? `/${slug}` : slug,
    }),
  },
});

export const htmlAttribute = defineType({
  name: "htmlAttribute",
  title: "HTML attribute",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "body", type: "portableBody" }),
    seoField,
  ],
});

export const cssProperty = defineType({
  name: "cssProperty",
  title: "CSS property",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "body", type: "portableBody" }),
    seoField,
  ],
});

export const converter = defineType({
  name: "converter",
  title: "Converter",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "body", type: "portableBody" }),
    seoField,
  ],
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "question" } }),
    defineField({ name: "answer", type: "portableBody" }),
    seoField,
  ],
  preview: { select: { title: "question" } },
});

export const tableExample = defineType({
  name: "tableExample",
  title: "Table example",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({
      name: "generatorCompatible",
      type: "boolean",
      initialValue: true,
      description: "False when the example uses markup the visual generator cannot represent.",
    }),
    defineField({ name: "config", type: "tableConfig" }),
  ],
});

export const tableTemplate = defineType({
  name: "tableTemplate",
  title: "Table template",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "config", type: "tableConfig" }),
  ],
});

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "body", type: "portableBody" }),
    seoField,
  ],
});

export const documentTypes = [
  siteSettings,
  homePage,
  article,
  author,
  category,
  htmlTag,
  htmlAttribute,
  cssProperty,
  converter,
  faq,
  tableExample,
  tableTemplate,
  page,
];
