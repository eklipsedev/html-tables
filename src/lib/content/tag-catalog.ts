export const TAG_CATEGORY_ORDER = ["structure", "rowsAndCells", "sections", "columns"] as const;

export type TagCategoryId = (typeof TAG_CATEGORY_ORDER)[number];

export type TagSlug =
  | "table"
  | "caption"
  | "tr"
  | "th"
  | "td"
  | "thead"
  | "tbody"
  | "tfoot"
  | "colgroup"
  | "col";

export type TagCategory = {
  id: TagCategoryId;
  label: string;
  slugs: TagSlug[];
};

export type TagCatalogEntry = {
  slug: TagSlug;
  tagName: TagSlug;
  displayName: string;
  category: TagCategoryId;
  order: number;
  summary: string;
  directorySummary: string;
  definition: string;
  syntax: string;
  permittedParents: TagSlug[];
  permittedChildren: TagSlug[];
  relatedSlugs: TagSlug[];
  relatedArticleSlugs: string[];
  exampleId: string;
  generatorCompatible: boolean;
};

export const TAG_CATEGORIES: TagCategory[] = [
  { id: "structure", label: "Table structure", slugs: ["table", "caption"] },
  { id: "rowsAndCells", label: "Rows and cells", slugs: ["tr", "th", "td"] },
  { id: "sections", label: "Table sections", slugs: ["thead", "tbody", "tfoot"] },
  { id: "columns", label: "Columns", slugs: ["colgroup", "col"] },
];

export const TAG_ORDER: TagSlug[] = TAG_CATEGORIES.flatMap((category) => category.slugs);

const PARENTS: Record<TagSlug, TagSlug[]> = {
  table: [],
  caption: ["table"],
  colgroup: ["table"],
  col: ["colgroup"],
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  tr: ["table", "thead", "tbody", "tfoot"],
  th: ["tr"],
  td: ["tr"],
};

const CHILDREN: Record<TagSlug, TagSlug[]> = {
  table: ["caption", "colgroup", "thead", "tbody", "tfoot", "tr"],
  caption: [],
  colgroup: ["col"],
  col: [],
  thead: ["tr"],
  tbody: ["tr"],
  tfoot: ["tr"],
  tr: ["th", "td"],
  th: [],
  td: [],
};

export const TAG_DISPLAY_NAMES: Record<TagSlug, string> = {
  table: "Table",
  caption: "Table caption",
  tr: "Table row",
  th: "Header cell",
  td: "Data cell",
  thead: "Table header group",
  tbody: "Table body group",
  tfoot: "Table footer group",
  colgroup: "Column group",
  col: "Table column",
};

export const TAG_SUMMARIES: Record<TagSlug, string> = {
  table: "Organizes related data into rows and columns.",
  caption: "Provides a descriptive title for a table.",
  tr: "Groups header or data cells into a single row.",
  th: "Defines a header for a row or column of data.",
  td: "Contains an individual value within a table row.",
  thead: "Groups the rows containing a table's column headers.",
  tbody: "Groups the main data rows of a table.",
  tfoot: "Groups summary rows, such as totals or calculations.",
  colgroup: "Groups related columns for shared formatting and structure.",
  col: "Defines properties for one or more columns within a column group.",
};

export const TAG_DEFINITIONS: Record<TagSlug, string> = {
  table: "The table element represents tabular data arranged in rows and columns.",
  caption: "The caption element provides an accessible name for the table and should be the first child of table.",
  tr: "The tr element groups header or data cells into a single table row.",
  th: "The th element defines a header cell that describes a column or row of data.",
  td: "The td element holds a data cell inside a table row.",
  thead: "The thead element groups the header rows of a table so browsers and assistive technology can treat them as labels.",
  tbody: "The tbody element groups the main data rows of a table.",
  tfoot: "The tfoot element groups footer rows such as totals, notes, or repeated labels.",
  colgroup: "The colgroup element groups one or more columns so they can be styled or spanned together.",
  col: "The col element represents one or more columns inside a colgroup and does not contain table cells.",
};

export const TAG_SYNTAX: Record<TagSlug, string> = {
  table: `<table>
  <caption>…</caption>
  <colgroup>
    <col>
  </colgroup>
  <thead>
    <tr>
      <th scope="col">…</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>…</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>…</td>
    </tr>
  </tfoot>
</table>`,
  caption: `<table>
  <caption>Product inventory</caption>
  …
</table>`,
  tr: `<tr>
  <th scope="row">Keyboard</th>
  <td>Accessories</td>
  <td>24</td>
</tr>`,
  th: `<th scope="col">Product</th>`,
  td: `<td>24</td>`,
  thead: `<thead>
  <tr>
    <th scope="col">Product</th>
    <th scope="col">Category</th>
  </tr>
</thead>`,
  tbody: `<tbody>
  <tr>
    <td>Keyboard</td>
    <td>Accessories</td>
  </tr>
</tbody>`,
  tfoot: `<tfoot>
  <tr>
    <th scope="row" colspan="2">Total stock</th>
    <td>88</td>
  </tr>
</tfoot>`,
  colgroup: `<colgroup>
  <col>
  <col class="numeric">
</colgroup>`,
  col: `<col span="2">`,
};

const RELATED: Record<TagSlug, TagSlug[]> = {
  table: ["caption", "thead", "tbody", "tr"],
  caption: ["table", "thead", "th"],
  tr: ["th", "td", "tbody"],
  th: ["td", "thead", "tr"],
  td: ["th", "tr", "tbody"],
  thead: ["th", "tbody", "tfoot"],
  tbody: ["thead", "tfoot", "tr"],
  tfoot: ["tbody", "thead", "th"],
  colgroup: ["col", "table", "thead"],
  col: ["colgroup", "table", "th"],
};

const ARTICLES: Record<TagSlug, string[]> = {
  table: ["beginners-guide-to-html-tables", "creating-a-sticky-header-for-html-tables"],
  caption: ["beginners-guide-to-html-tables"],
  tr: ["beginners-guide-to-html-tables", "how-to-merge-cells-in-html-tables"],
  th: ["beginners-guide-to-html-tables", "creating-a-sticky-header-for-html-tables"],
  td: ["beginners-guide-to-html-tables", "how-to-merge-cells-in-html-tables"],
  thead: ["creating-a-sticky-header-for-html-tables", "beginners-guide-to-html-tables"],
  tbody: ["beginners-guide-to-html-tables"],
  tfoot: ["beginners-guide-to-html-tables"],
  colgroup: ["beginners-guide-to-html-tables"],
  col: ["beginners-guide-to-html-tables"],
};

const GENERATOR_COMPATIBLE: Record<TagSlug, boolean> = {
  table: true,
  caption: true,
  tr: true,
  th: true,
  td: true,
  thead: true,
  tbody: true,
  tfoot: true,
  colgroup: false,
  col: false,
};

export function categoryForTag(slug: string): TagCategoryId | null {
  const category = TAG_CATEGORIES.find((item) => item.slugs.includes(slug as TagSlug));
  return category?.id ?? null;
}

export function formatTagName(slug: string): string {
  return `<${slug}>`;
}

export function isTagSlug(value: string): value is TagSlug {
  return TAG_ORDER.includes(value as TagSlug);
}

export function getTagCatalog(): TagCatalogEntry[] {
  return TAG_ORDER.map((slug, index) => ({
    slug,
    tagName: slug,
    displayName: TAG_DISPLAY_NAMES[slug],
    category: categoryForTag(slug) ?? "structure",
    order: index,
    summary: TAG_SUMMARIES[slug],
    directorySummary: TAG_SUMMARIES[slug],
    definition: TAG_DEFINITIONS[slug],
    syntax: TAG_SYNTAX[slug],
    permittedParents: PARENTS[slug],
    permittedChildren: CHILDREN[slug],
    relatedSlugs: RELATED[slug],
    relatedArticleSlugs: ARTICLES[slug],
    exampleId: `tag-${slug}`,
    generatorCompatible: GENERATOR_COMPATIBLE[slug],
  }));
}

export function getTagCatalogEntry(slug: string): TagCatalogEntry | null {
  if (!isTagSlug(slug)) return null;
  return getTagCatalog().find((item) => item.slug === slug) ?? null;
}

export function groupTagsByCategory<T extends { slug: string }>(items: T[]): Array<{ category: TagCategory; items: T[] }> {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return TAG_CATEGORIES.map((category) => ({
    category,
    items: category.slugs.map((slug) => bySlug.get(slug)).filter((item): item is T => Boolean(item)),
  })).filter((group) => group.items.length > 0);
}

export function adjacentTags(slug: string, published: Array<{ slug: string }>): {
  previous: { slug: string } | null;
  next: { slug: string } | null;
} {
  const ordered = TAG_ORDER.filter((item) => published.some((doc) => doc.slug === item));
  const index = ordered.indexOf(slug as TagSlug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? { slug: ordered[index - 1]! } : null,
    next: index < ordered.length - 1 ? { slug: ordered[index + 1]! } : null,
  };
}
