import { defineArrayMember, defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.max(70) }),
    defineField({ name: "description", type: "text", rows: 3, validation: (rule) => rule.max(160) }),
    defineField({ name: "canonicalPath", type: "string" }),
    defineField({ name: "ogImage", type: "imageWithAlt" }),
  ],
});

export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      type: "string",
      title: "Alternative text",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "caption", type: "string" }),
  ],
});

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "kind",
      type: "string",
      options: { list: ["internal", "external"] },
      initialValue: "internal",
    }),
    defineField({ name: "href", type: "string", hidden: ({ parent }) => parent?.kind !== "external" }),
    defineField({
      name: "internalPath",
      type: "string",
      hidden: ({ parent }) => parent?.kind !== "internal",
    }),
  ],
});

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code block",
  type: "object",
  fields: [
    defineField({
      name: "language",
      type: "string",
      initialValue: "html",
      options: {
        list: [
          { title: "HTML", value: "html" },
          { title: "CSS", value: "css" },
          { title: "JavaScript", value: "javascript" },
          { title: "TypeScript", value: "typescript" },
          { title: "JSON", value: "json" },
          { title: "Markdown", value: "markdown" },
          { title: "SQL", value: "sql" },
          { title: "PHP", value: "php" },
          { title: "Bash", value: "bash" },
          { title: "XML", value: "xml" },
          { title: "Plain text", value: "plaintext" },
        ],
      },
    }),
    defineField({ name: "filename", type: "string", description: "Optional label such as index.html or styles.css." }),
    defineField({ name: "code", type: "text", rows: 10, validation: (rule) => rule.required() }),
    defineField({
      name: "showLineNumbers",
      type: "boolean",
      description: "Leave empty to show line numbers automatically on snippets with five or more lines.",
    }),
    defineField({
      name: "highlightedLines",
      type: "string",
      description: "Optional educational highlights, for example 2,5-7. Copied code is unchanged.",
    }),
    defineField({ name: "caption", type: "string" }),
  ],
});

export const callout = defineType({
  name: "callout",
  title: "Callout",
  type: "object",
  fields: [
    defineField({
      name: "tone",
      type: "string",
      options: {
        list: [
          { title: "Note", value: "note" },
          { title: "Tip", value: "tip" },
          { title: "Warning", value: "warning" },
          { title: "Accessibility", value: "accessibility" },
          { title: "Common mistake", value: "mistake" },
          { title: "Generator", value: "generator" },
        ],
      },
      initialValue: "note",
    }),
    defineField({ name: "heading", type: "string", description: "Optional heading. Defaults to the tone label. Not included in the table of contents." }),
    defineField({ name: "text", type: "text", rows: 3, description: "Existing documents store callout copy in this field." }),
    defineField({
      name: "body",
      title: "Rich body",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Inline code", value: "code" },
            ],
            annotations: [{ name: "link", type: "object", fields: [defineField({ name: "href", type: "string" })] }],
          },
        }),
      ],
      description: "Optional rich text. When present, this is rendered instead of the plain text field.",
    }),
  ],
});

export const generatorCta = defineType({
  name: "generatorCta",
  title: "Inline product action",
  type: "object",
  preview: {
    select: { title: "heading", subtitle: "text" },
    prepare: ({ title, subtitle }) => ({
      title: title || "Build this table visually",
      subtitle: subtitle || "HTML Table Generator",
    }),
  },
  fields: [
    defineField({
      name: "heading",
      type: "string",
      initialValue: "Build this table visually",
      description: "Inline product action, distinct from educational callouts.",
    }),
    defineField({ name: "text", type: "text", rows: 2, initialValue: "Create a table using our free HTML Table Generator, customize its appearance, and copy the finished HTML and CSS." }),
    defineField({
      name: "href",
      type: "string",
      initialValue: "/#generator",
      description: "Generator, converter, or other product path.",
    }),
    defineField({
      name: "primaryLabel",
      type: "string",
      description: "Optional primary button label. Defaults to Open Table Generator.",
    }),
    defineField({
      name: "secondaryLabel",
      type: "string",
      description: "Optional secondary button label. Defaults to Import CSV.",
    }),
  ],
});

export const tableCell = defineType({
  name: "tableCell",
  title: "Table cell",
  type: "object",
  fields: [
    defineField({ name: "text", type: "string" }),
    defineField({
      name: "marks",
      type: "array",
      of: [{ type: "string" }],
      options: { list: ["bold", "italic", "underline", "strike"] },
    }),
    defineField({ name: "href", type: "url" }),
  ],
});

export const tableRow = defineType({
  name: "tableRow",
  title: "Table row",
  type: "object",
  fields: [
    defineField({
      name: "kind",
      type: "string",
      options: { list: ["header", "body", "footer"] },
      initialValue: "body",
    }),
    defineField({
      name: "cells",
      type: "array",
      of: [defineArrayMember({ type: "tableCell" })],
    }),
  ],
});

export const tableConfig = defineType({
  name: "tableConfig",
  title: "Table configuration",
  type: "object",
  description: "Structured generator configuration. Rows are objects because Sanity cannot nest arrays directly.",
  fields: [
    defineField({ name: "caption", type: "string" }),
    defineField({ name: "className", type: "string", initialValue: "table_component" }),
    defineField({ name: "hasHeaderRow", type: "boolean", initialValue: true }),
    defineField({ name: "hasHeaderColumn", type: "boolean", initialValue: false }),
    defineField({ name: "hasFooter", type: "boolean", initialValue: false }),
    defineField({ name: "rows", type: "array", of: [defineArrayMember({ type: "tableRow" })] }),
    defineField({ name: "handAuthoredHtml", type: "text", rows: 8 }),
    defineField({ name: "handAuthoredCss", type: "text", rows: 8 }),
  ],
});

export const commonMistake = defineType({
  name: "commonMistake",
  title: "Common mistake",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "explanation", type: "text", rows: 3 }),
    defineField({ name: "incorrectExample", type: "text", rows: 8, title: "Incorrect example" }),
    defineField({ name: "correctedExample", type: "text", rows: 8, title: "Corrected example" }),
  ],
  preview: { select: { title: "title" } },
});

export const interactiveExample = defineType({
  name: "interactiveExample",
  title: "Interactive example",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string" }),
    defineField({ name: "description", type: "text", rows: 2 }),
    defineField({ name: "example", type: "reference", to: [{ type: "tableExample" }] }),
    defineField({
      name: "generatorCompatible",
      type: "boolean",
      initialValue: true,
      description: "Turn off when the example uses markup the generator cannot edit.",
    }),
    defineField({ name: "handAuthoredHtml", type: "text", rows: 10, title: "HTML source" }),
    defineField({ name: "handAuthoredCss", type: "text", rows: 8, title: "CSS source" }),
    defineField({
      name: "previewHtml",
      type: "text",
      rows: 8,
      description: "Optional isolated preview markup when the copyable HTML should not run in the sandbox, such as third-party embeds.",
    }),
    defineField({
      name: "defaultTab",
      type: "string",
      options: { list: ["preview", "html", "css", "combined"] },
      initialValue: "preview",
    }),
    defineField({
      name: "responsivePreview",
      type: "boolean",
      initialValue: false,
      description: "Show desktop, tablet, and mobile preview widths. The preview uses an iframe so media queries evaluate correctly.",
    }),
    defineField({ name: "allowFullscreen", type: "boolean", initialValue: true }),
    defineField({ name: "caption", type: "string" }),
  ],
});

export const articleCta = defineType({
  name: "articleCta",
  title: "Article call to action",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "text", type: "text", rows: 2 }),
    defineField({ name: "primaryLabel", type: "string" }),
    defineField({ name: "primaryHref", type: "string" }),
    defineField({ name: "secondaryLabel", type: "string" }),
    defineField({ name: "secondaryHref", type: "string" }),
  ],
});

export const socialLink = defineType({
  name: "socialLink",
  title: "Profile link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "href", type: "url", validation: (rule) => rule.required() }),
  ],
});

export const videoEmbed = defineType({
  name: "videoEmbed",
  title: "Video embed",
  type: "object",
  fields: [
    defineField({ name: "url", type: "url", description: "YouTube or other approved embed URL. Loads after a click." }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "caption", type: "string" }),
  ],
});

export const comparisonTable = defineType({
  name: "comparisonTable",
  title: "Editorial comparison table",
  type: "object",
  fields: [
    defineField({ name: "caption", type: "string" }),
    defineField({ name: "config", type: "tableConfig" }),
  ],
});

export const portableBody = defineType({
  name: "portableBody",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
          { title: "Inline code", value: "code" },
          { title: "Underline", value: "underline" },
          { title: "Strike", value: "strike-through" },
        ],
        annotations: [
          {
            name: "link",
            type: "object",
            title: "External or path link",
            fields: [
              defineField({ name: "href", type: "string", validation: (rule) => rule.required() }),
            ],
          },
          {
            name: "internalLink",
            type: "object",
            title: "Internal reference",
            fields: [
              defineField({
                name: "reference",
                type: "reference",
                to: [{ type: "htmlTag" }, { type: "htmlAttribute" }, { type: "cssProperty" }, { type: "article" }],
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({ type: "imageWithAlt" }),
    defineArrayMember({ type: "codeBlock" }),
    defineArrayMember({ type: "callout" }),
    defineArrayMember({ type: "interactiveExample" }),
    defineArrayMember({ type: "comparisonTable" }),
    defineArrayMember({ type: "generatorCta" }),
    defineArrayMember({ type: "commonMistake" }),
    defineArrayMember({ type: "videoEmbed" }),
  ],
});

export const objectTypes = [
  seo,
  imageWithAlt,
  link,
  socialLink,
  codeBlock,
  callout,
  generatorCta,
  articleCta,
  tableCell,
  tableRow,
  tableConfig,
  interactiveExample,
  comparisonTable,
  commonMistake,
  videoEmbed,
  portableBody,
];
