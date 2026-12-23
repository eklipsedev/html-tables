{
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    { name: 'title', type: 'string', validation: (Rule) => Rule.max(70) },
    { name: 'description', type: 'text', validation: (Rule) => Rule.max(160) },
    { name: 'canonicalPath', type: 'string' },
    { name: 'ogImage', type: 'imageWithAlt' },
  ],
}

{
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  options: { hotspot: true },
  fields: [
    { name: 'alt', type: 'string', title: 'Alternative text', validation: (Rule) => Rule.required() },
    { name: 'caption', type: 'string' },
  ],
}

{
  name: 'link',
  type: 'object',
  fields: [
    { name: 'label', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'kind', type: 'string', options: { list: ['internal', 'external'] }, initialValue: 'internal' },
    { name: 'href', type: 'string' },
    { name: 'internalPath', type: 'string' },
  ],
}

{
  name: 'codeBlock',
  title: 'Code block',
  type: 'object',
  fields: [
    {
      name: 'language',
      type: 'string',
      initialValue: 'html',
      options: {
        list: [
          { title: 'HTML', value: 'html' },
          { title: 'CSS', value: 'css' },
          { title: 'JavaScript', value: 'javascript' },
          { title: 'TypeScript', value: 'typescript' },
          { title: 'JSON', value: 'json' },
          { title: 'Markdown', value: 'markdown' },
          { title: 'SQL', value: 'sql' },
          { title: 'PHP', value: 'php' },
          { title: 'Bash', value: 'bash' },
          { title: 'XML', value: 'xml' },
          { title: 'Plain text', value: 'plaintext' },
        ],
      },
    },
    { name: 'filename', type: 'string' },
    { name: 'code', type: 'text', validation: (Rule) => Rule.required() },
    { name: 'showLineNumbers', type: 'boolean' },
    { name: 'highlightedLines', type: 'string' },
    { name: 'caption', type: 'string' },
  ],
}

{
  name: 'callout',
  type: 'object',
  fields: [
    {
      name: 'tone',
      type: 'string',
      options: {
        list: [
          { title: 'Note', value: 'note' },
          { title: 'Tip', value: 'tip' },
          { title: 'Warning', value: 'warning' },
          { title: 'Accessibility', value: 'accessibility' },
          { title: 'Common mistake', value: 'mistake' },
          { title: 'Generator', value: 'generator' },
        ],
      },
      initialValue: 'note',
    },
    { name: 'heading', type: 'string' },
    { name: 'text', type: 'text' },
  ],
}

{
  name: 'generatorCta',
  type: 'object',
  fields: [
    { name: 'heading', type: 'string' },
    { name: 'text', type: 'text' },
    { name: 'primaryLabel', type: 'string' },
    { name: 'secondaryLabel', type: 'string' },
  ],
}

{
  name: 'tableCell',
  type: 'object',
  fields: [
    { name: 'text', type: 'string' },
    { name: 'marks', type: 'array', of: [{ type: 'string' }] },
    { name: 'href', type: 'url' },
  ],
}

{
  name: 'tableRow',
  type: 'object',
  fields: [
    { name: 'kind', type: 'string', options: { list: ['header', 'body', 'footer'] }, initialValue: 'body' },
    { name: 'cells', type: 'array', of: [{ type: 'tableCell' }] },
  ],
}

{
  name: 'tableConfig',
  type: 'object',
  fields: [
    { name: 'caption', type: 'string' },
    { name: 'className', type: 'string', initialValue: 'table_component' },
    { name: 'hasHeaderRow', type: 'boolean', initialValue: true },
    { name: 'hasHeaderColumn', type: 'boolean', initialValue: false },
    { name: 'hasFooter', type: 'boolean', initialValue: false },
    { name: 'rows', type: 'array', of: [{ type: 'tableRow' }] },
    { name: 'handAuthoredHtml', type: 'text' },
    { name: 'handAuthoredCss', type: 'text' },
  ],
}

{
  name: 'commonMistake',
  type: 'object',
  fields: [
    { name: 'title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'explanation', type: 'text' },
    { name: 'incorrectExample', type: 'text' },
    { name: 'correctedExample', type: 'text' },
  ],
}

{
  name: 'interactiveExample',
  type: 'object',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'description', type: 'text' },
    { name: 'example', type: 'reference', to: [{ type: 'tableExample' }] },
    { name: 'generatorCompatible', type: 'boolean', initialValue: true },
    { name: 'handAuthoredHtml', type: 'text' },
    { name: 'handAuthoredCss', type: 'text' },
    { name: 'previewHtml', type: 'text' },
    { name: 'defaultTab', type: 'string', options: { list: ['preview', 'html', 'css', 'combined'] }, initialValue: 'preview' },
    { name: 'responsivePreview', type: 'boolean', initialValue: false },
    { name: 'allowFullscreen', type: 'boolean', initialValue: true },
    { name: 'caption', type: 'string' },
  ],
}

{
  name: 'articleCta',
  type: 'object',
  fields: [
    { name: 'heading', type: 'string' },
    { name: 'text', type: 'text' },
    { name: 'primaryLabel', type: 'string' },
    { name: 'primaryHref', type: 'string' },
    { name: 'secondaryLabel', type: 'string' },
    { name: 'secondaryHref', type: 'string' },
  ],
}

{
  name: 'socialLink',
  type: 'object',
  fields: [
    { name: 'label', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'href', type: 'url', validation: (Rule) => Rule.required() },
  ],
}

{
  name: 'videoEmbed',
  type: 'object',
  fields: [
    { name: 'url', type: 'url' },
    { name: 'title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'caption', type: 'string' },
  ],
}

{
  name: 'comparisonTable',
  type: 'object',
  fields: [
    { name: 'caption', type: 'string' },
    { name: 'config', type: 'tableConfig' },
  ],
}

{
  name: 'portableBody',
  title: 'Body',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 2', value: 'h2' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Heading 4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Inline code', value: 'code' },
          { title: 'Underline', value: 'underline' },
          { title: 'Strike', value: 'strike-through' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'External or path link',
            fields: [{ name: 'href', type: 'string', validation: (Rule) => Rule.required() }],
          },
          {
            name: 'internalLink',
            type: 'object',
            title: 'Internal reference',
            fields: [
              {
                name: 'reference',
                type: 'reference',
                to: [{ type: 'htmlTag' }, { type: 'htmlAttribute' }, { type: 'cssProperty' }, { type: 'article' }],
              },
            ],
          },
        ],
      },
    },
    { type: 'imageWithAlt' },
    { type: 'codeBlock' },
    { type: 'callout' },
    { type: 'interactiveExample' },
    { type: 'comparisonTable' },
    { type: 'generatorCta' },
    { type: 'commonMistake' },
    { type: 'videoEmbed' },
  ],
}

{
  name: 'siteSettings',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', initialValue: 'HTML Tables' },
    { name: 'tagline', type: 'string' },
    { name: 'description', type: 'text' },
    { name: 'contactEmail', type: 'string' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'homePage',
  type: 'document',
  fields: [
    { name: 'heading', type: 'string', initialValue: 'HTML Table Generator' },
    { name: 'intro', type: 'text' },
    { name: 'body', type: 'portableBody' },
    { name: 'featuredArticles', type: 'array', of: [{ type: 'reference', to: [{ type: 'article' }] }] },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'author',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', type: 'slug', options: { source: 'name' } },
    { name: 'title', type: 'string' },
    { name: 'bio', type: 'text' },
    { name: 'image', type: 'imageWithAlt' },
    { name: 'website', type: 'url' },
    { name: 'socialLinks', type: 'array', of: [{ type: 'socialLink' }] },
  ],
}

{
  name: 'category',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
  ],
}

{
  name: 'article',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
    { name: 'description', type: 'text' },
    { name: 'author', type: 'reference', to: [{ type: 'author' }] },
    { name: 'categories', type: 'array', of: [{ type: 'reference', to: [{ type: 'category' }] }] },
    { name: 'publishedAt', type: 'datetime' },
    { name: 'updatedAt', type: 'datetime' },
    { name: 'featuredImage', type: 'imageWithAlt' },
    { name: 'body', type: 'portableBody' },
    { name: 'related', type: 'array', of: [{ type: 'reference', to: [{ type: 'article' }] }] },
    { name: 'relatedElements', type: 'array', of: [{ type: 'reference', to: [{ type: 'htmlTag' }] }] },
    { name: 'relatedProperties', type: 'array', of: [{ type: 'reference', to: [{ type: 'cssProperty' }] }] },
    { name: 'cta', type: 'articleCta' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'htmlTag',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'displayName', type: 'string' },
    { name: 'category', type: 'string', options: { list: [
      { title: 'Table structure', value: 'structure' },
      { title: 'Rows and cells', value: 'rowsAndCells' },
      { title: 'Table sections', value: 'sections' },
      { title: 'Columns', value: 'columns' },
    ] }, initialValue: 'structure' },
    { name: 'summary', type: 'text' },
    { name: 'directorySummary', type: 'text' },
    { name: 'definition', type: 'text' },
    { name: 'syntax', type: 'text' },
    { name: 'primaryExample', type: 'reference', to: [{ type: 'tableExample' }] },
    { name: 'additionalExamples', type: 'array', of: [{ type: 'reference', to: [{ type: 'tableExample' }] }] },
    { name: 'permittedParents', type: 'array', of: [{ type: 'reference', to: [{ type: 'htmlTag' }] }] },
    { name: 'permittedChildren', type: 'array', of: [{ type: 'reference', to: [{ type: 'htmlTag' }] }] },
    { name: 'relatedAttributes', type: 'array', of: [{ type: 'reference', to: [{ type: 'htmlAttribute' }] }] },
    { name: 'relatedProperties', type: 'array', of: [{ type: 'reference', to: [{ type: 'cssProperty' }] }] },
    { name: 'accessibility', type: 'text' },
    { name: 'commonMistakes', type: 'array', of: [{ type: 'commonMistake' }] },
    { name: 'relatedElements', type: 'array', of: [{ type: 'reference', to: [{ type: 'htmlTag' }] }] },
    { name: 'relatedArticles', type: 'array', of: [{ type: 'reference', to: [{ type: 'article' }] }] },
    { name: 'body', type: 'portableBody' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'htmlAttribute',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'summary', type: 'text' },
    { name: 'body', type: 'portableBody' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'cssProperty',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'summary', type: 'text' },
    { name: 'body', type: 'portableBody' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'converter',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'summary', type: 'text' },
    { name: 'body', type: 'portableBody' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'faq',
  type: 'document',
  fields: [
    { name: 'question', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'question' } },
    { name: 'answer', type: 'portableBody' },
    { name: 'seo', type: 'seo' },
  ],
}

{
  name: 'tableExample',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'generatorCompatible', type: 'boolean', initialValue: true },
    { name: 'config', type: 'tableConfig' },
  ],
}

{
  name: 'tableTemplate',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'config', type: 'tableConfig' },
  ],
}

{
  name: 'page',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'body', type: 'portableBody' },
    { name: 'seo', type: 'seo' },
  ],
}
