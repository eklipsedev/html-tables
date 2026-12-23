export type CalloutTone = "note" | "tip" | "warning" | "accessibility" | "mistake" | "generator";

export type ArticleSocialLink = {
  label: string;
  href: string;
};

export type ArticleCategory = {
  slug: string;
  title: string;
};

export type ArticleCta = {
  heading: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  body: ArticleBlock[];
  portableBody?: PortableBlock[];
  plainText?: string;
  category?: ArticleCategory;
  categories?: ArticleCategory[];
  authorTitle?: string;
  authorBio?: string;
  authorImage?: string;
  authorWebsite?: string;
  socialLinks?: ArticleSocialLink[];
  relatedSlugs?: string[];
  relatedTagSlugs?: string[];
  relatedPropertySlugs?: string[];
  tocLabels?: Array<{ heading: string; label: string }>;
  cta?: Partial<ArticleCta>;
  featuredImageUrl?: string;
  featuredImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalPath?: string;
  seoImageUrl?: string;
};

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string; id: string }
  | {
      type: "code";
      language: string;
      code: string;
      filename?: string;
      highlightLines?: number[];
      showLineNumbers?: boolean;
    }
  | { type: "callout"; tone: CalloutTone; text: string; heading?: string }
  | {
      type: "example";
      exampleId: string;
      title: string;
      description?: string;
      responsive?: boolean;
      caption?: string;
    };

export type CommonMistake = {
  title: string;
  explanation: string;
  incorrectExample?: string;
  correctedExample?: string;
};

export type TagAttribute = {
  name: string;
  summary: string;
  obsolete?: boolean;
};

export type TagPageDoc = {
  slug: string;
  title: string;
  displayName: string;
  description: string;
  definition: string;
  directorySummary: string;
  usage: string;
  syntax: string;
  exampleId: string;
  extraExampleIds: string[];
  generatorCompatible: boolean;
  category: "structure" | "rowsAndCells" | "sections" | "columns";
  permittedParents: string[];
  permittedChildren: string[];
  attributes: TagAttribute[];
  cssNotes: string;
  accessibility: string;
  mistakes: CommonMistake[];
  relatedSlugs: string[];
  relatedArticleSlugs: string[];
  body: ArticleBlock[];
};

export type PortableBlock = {
  _type: string;
  _key?: string;
  [key: string]: unknown;
};

export type ReferenceDoc = {
  slug: string;
  title: string;
  description: string;
  body: ArticleBlock[];
};

export type FaqDoc = {
  slug: string;
  question: string;
  description: string;
  body: ArticleBlock[];
};

export type ConverterImportFormat = "csv" | "spreadsheet" | "json" | "markdown";

export type ConverterDoc = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  steps: string[];
  notes: string[];
  importLabel: string;
  importFormat: ConverterImportFormat;
  placeholder: string;
  exampleInput: string;
  exampleHtml: string;
  limitations: string[];
  troubleshooting: string[];
  relatedSlugs: string[];
};
