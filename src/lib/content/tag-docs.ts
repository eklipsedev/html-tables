import { ANATOMY_HTML } from "./anatomy-example";
import { getTagCatalog, type TagSlug } from "./tag-catalog";
import type { CommonMistake, TagAttribute, TagPageDoc } from "./types";

function heading(text: string) {
  return {
    type: "heading" as const,
    level: 2 as const,
    text,
    id: text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  };
}

const GLOBAL_ATTRIBUTES: TagAttribute[] = [
  { name: "id", summary: "A unique identifier for linking, scripting, or styling." },
  { name: "class", summary: "One or more CSS class names for styling the element." },
  { name: "style", summary: "Inline CSS. Prefer a stylesheet for maintainable table styles." },
  { name: "lang", summary: "The language of the element’s contents." },
];

const CELL_ATTRIBUTES: TagAttribute[] = [
  { name: "colspan", summary: "Number of columns this cell should span." },
  { name: "rowspan", summary: "Number of rows this cell should span." },
  { name: "headers", summary: "Space-separated IDs of header cells that apply to this cell." },
  { name: "align", summary: "Presentational alignment. Use CSS text-align instead.", obsolete: true },
  { name: "bgcolor", summary: "Presentational background. Use CSS background-color instead.", obsolete: true },
  { name: "width", summary: "Presentational width. Use CSS width instead.", obsolete: true },
];

const extras: Record<
  TagSlug,
  {
    usage: string;
    attributes: TagAttribute[];
    cssNotes: string;
    accessibility: string;
    mistakes: CommonMistake[];
    extraExampleIds: string[];
    bodyIntro: string;
  }
> = {
  table: {
    usage:
      "Use table when the information is genuinely tabular: comparisons, inventories, schedules, or reports. Do not use table to position a page layout. Pair it with caption, thead, tbody, tr, th, and td so browsers and assistive technology can understand the structure.",
    attributes: [
      { name: "border", summary: "Legacy border width. Use CSS border instead.", obsolete: true },
      { name: "cellpadding", summary: "Legacy cell padding. Use CSS padding instead.", obsolete: true },
      { name: "cellspacing", summary: "Legacy cell spacing. Use CSS border-spacing instead.", obsolete: true },
      { name: "width", summary: "Legacy table width. Use CSS width instead.", obsolete: true },
      { name: "summary", summary: "Obsolete long description. Use caption or surrounding text instead.", obsolete: true },
      ...GLOBAL_ATTRIBUTES,
    ],
    cssNotes:
      "Style the table with border-collapse, width, and table-layout. Style th and td for padding, borders, and alignment. A wrapper with overflow: auto keeps wide tables usable on small screens.",
    accessibility:
      "Give the table an accessible name with caption. Use th with scope for column or row headers. Keep the header, body, and footer grouped so screen readers can announce labels with each cell. Do not use table for layout.",
    mistakes: [
      {
        title: "Putting data cells directly in tbody",
        explanation: "tbody may only contain tr elements. td and th belong inside a row.",
        incorrectExample: `<table>
  <tbody>
    <td>Keyboard</td>
    <td>24</td>
  </tbody>
</table>`,
        correctedExample: `<table>
  <tbody>
    <tr>
      <td>Keyboard</td>
      <td>24</td>
    </tr>
  </tbody>
</table>`,
      },
      {
        title: "Skipping thead when the table has headers",
        explanation: "Column labels belong in thead with th cells so the header stays associated with the data.",
        incorrectExample: `<table>
  <tr>
    <td>Product</td>
    <td>Stock</td>
  </tr>
  <tr>
    <td>Keyboard</td>
    <td>24</td>
  </tr>
</table>`,
        correctedExample: `<table>
  <thead>
    <tr>
      <th scope="col">Product</th>
      <th scope="col">Stock</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Keyboard</td>
      <td>24</td>
    </tr>
  </tbody>
</table>`,
      },
      {
        title: "Using tables for page layout",
        explanation: "Tables describe data, not chrome. Page structure belongs in semantic sections styled with CSS Grid or Flexbox.",
      },
    ],
    extraExampleIds: ["languages-table"],
    bodyIntro:
      "A table is a labeled grid. The element itself is the container; caption, column definitions, header rows, body rows, and footer rows describe the structure inside it.",
  },
  caption: {
    usage:
      "Place caption as the first child of table. It should describe what the table contains, not repeat a nearby heading unless that heading is absent. CSS caption-side can move the caption below the grid without changing the markup order.",
    attributes: GLOBAL_ATTRIBUTES,
    cssNotes:
      "caption-side moves the caption above or below the table. text-align and padding control its appearance. The caption remains the table’s accessible name regardless of visual position.",
    accessibility:
      "A caption is the most direct way to name a table for assistive technology. It is recommended whenever the table is not already named by surrounding context. It is not mandatory in every document, but unnamed data tables are harder to understand.",
    mistakes: [
      {
        title: "Putting caption outside table",
        explanation: "caption is only valid as a child of table, and it should come first.",
        incorrectExample: `<p>Product inventory</p>
<table>
  <thead>
    <tr>
      <th scope="col">Product</th>
    </tr>
  </thead>
</table>`,
        correctedExample: `<table>
  <caption>Product inventory</caption>
  <thead>
    <tr>
      <th scope="col">Product</th>
    </tr>
  </thead>
</table>`,
      },
    ],
    extraExampleIds: [],
    bodyIntro: "The caption names the table for everyone, including people who cannot see the surrounding layout.",
  },
  tr: {
    usage:
      "Every row belongs inside table, thead, tbody, or tfoot. A row should contain header or data cells. In a simple grid, each row should contribute the same number of columns unless a cell uses colspan or rowspan.",
    attributes: [
      { name: "align", summary: "Presentational alignment. Use CSS text-align instead.", obsolete: true },
      { name: "bgcolor", summary: "Presentational background. Use CSS background-color instead.", obsolete: true },
      ...GLOBAL_ATTRIBUTES,
    ],
    cssNotes: "Stripe or hover styles are often applied to tr. Cell backgrounds usually override a row background.",
    accessibility:
      "Rows are announced as part of the table navigation. Keep header rows in thead and data rows in tbody so the role of each row is clear.",
    mistakes: [
      {
        title: "Mixing a different number of cells without spans",
        explanation: "If one row has three cells and the next has two, the grid is broken unless a cell spans columns.",
      },
    ],
    extraExampleIds: [],
    bodyIntro: "tr is the row container. It does not hold text directly; it holds th and td cells.",
  },
  th: {
    usage:
      "Use th for labels, not ordinary data. scope=\"col\" labels a column. scope=\"row\" labels a row. In complex tables, pair id on th with headers on td instead of relying on scope alone.",
    attributes: [
      { name: "scope", summary: "Associates the header with a col, row, colgroup, or rowgroup." },
      { name: "abbr", summary: "A shortened header used by some assistive technologies." },
      ...CELL_ATTRIBUTES,
      ...GLOBAL_ATTRIBUTES,
    ],
    cssNotes:
      "Header cells often use a distinct background, font-weight, and text-align. Sticky headers work best when th already lives in thead.",
    accessibility:
      "Header cells let screen readers announce the right label with each value. scope is recommended for simple tables. It is not a substitute for putting labels in th rather than td. Not every table needs both row and column headers; use them when the label relationship is not obvious from a single header row.",
    mistakes: [
      {
        title: "Using td for column labels",
        explanation: "Visual bold text is not a header. Screen readers need th to associate labels with data.",
        incorrectExample: `<thead>
  <tr>
    <td>Product</td>
    <td>Stock</td>
  </tr>
</thead>`,
        correctedExample: `<thead>
  <tr>
    <th scope="col">Product</th>
    <th scope="col">Stock</th>
  </tr>
</thead>`,
      },
      {
        title: "Omitting scope on ambiguous headers",
        explanation: "When a table has both column and row headers, scope tells assistive technology which direction the header applies to.",
      },
    ],
    extraExampleIds: [],
    bodyIntro: "th describes other cells. Treat it as a label, then style it so the label is also visually distinct.",
  },
  td: {
    usage:
      "Put values in td. If the first cell of a body row is a label for the rest of the row, use th with scope=\"row\" instead. Keep one cell per column unless the cell spans with colspan or rowspan.",
    attributes: [...CELL_ATTRIBUTES, ...GLOBAL_ATTRIBUTES],
    cssNotes:
      "numeric columns often use text-align: right and white-space: nowrap. Vertical-align helps when a row mixes short labels with longer text.",
    accessibility:
      "Data cells inherit their labels from associated th cells. Empty cells are still cells; do not skip them if that would collapse the grid. For spanned cells, confirm the remaining cells in the row still add up to the table width.",
    mistakes: [
      {
        title: "Using th for ordinary values",
        explanation: "th is for headers. Putting every cell in th makes the table noisy for assistive technology.",
      },
    ],
    extraExampleIds: [],
    bodyIntro: "td is the data cell. It is valid only inside tr.",
  },
  thead: {
    usage:
      "thead usually contains one row of th cells and should appear before tbody. Sticky headers and print repeating headers work best when the labels already live in thead.",
    attributes: GLOBAL_ATTRIBUTES,
    cssNotes:
      "position: sticky on th inside thead keeps labels visible while the body scrolls. Give sticky headers a solid background.",
    accessibility:
      "Grouping header rows in thead is recommended whenever the table has column labels. Browsers may infer a header row, but explicit thead is clearer for authors and assistive technology.",
    mistakes: [
      {
        title: "Placing thead after tbody",
        explanation: "Authors should put thead before tbody. Visual order and source order should match for a simple table.",
      },
    ],
    extraExampleIds: [],
    bodyIntro: "thead groups the rows that label the columns.",
  },
  tbody: {
    usage:
      "tbody holds the body rows. Browsers may insert tbody automatically if you omit it, but writing it yourself keeps the structure predictable, especially once you add thead or tfoot.",
    attributes: GLOBAL_ATTRIBUTES,
    cssNotes: "Striped rows, hover states, and scrolling bodies are typically applied to tbody rows.",
    accessibility:
      "Explicit tbody helps assistive technology distinguish data rows from header and footer groups. It is good practice even though browsers can imply it.",
    mistakes: [
      {
        title: "Putting td directly in tbody",
        explanation: "tbody contains tr, not cells.",
      },
    ],
    extraExampleIds: [],
    bodyIntro: "tbody is the main data group inside table.",
  },
  tfoot: {
    usage:
      "Use tfoot for summary rows such as totals. In modern HTML it can appear after tbody. Keep footer cells aligned with the same columns as the body.",
    attributes: GLOBAL_ATTRIBUTES,
    cssNotes: "Footer rows often share header styling or use font-weight to mark totals.",
    accessibility:
      "tfoot is appropriate for summaries that apply to the columns above. Do not use it for arbitrary notes that belong outside the table.",
    mistakes: [],
    extraExampleIds: [],
    bodyIntro: "tfoot groups concluding rows so they stay attached to the table’s column structure.",
  },
  colgroup: {
    usage:
      "Place colgroup after caption and before thead. It can contain col elements, or it can use span when the group should cover several columns without individual col children. Column styling is limited compared with styling th and td.",
    attributes: [
      { name: "span", summary: "Number of columns in this group when it has no col children." },
      ...GLOBAL_ATTRIBUTES,
    ],
    cssNotes:
      "background, width, and visibility can apply to columns. Many other CSS properties do not apply to colgroup or col. For cell-level control, style th and td, possibly with nth-child.",
    accessibility:
      "colgroup and col affect columns, not the accessible name of cells. They do not replace th, scope, or headers. Use them for column styling and spanning, not as a substitute for semantic headers.",
    mistakes: [
      {
        title: "Putting colgroup after thead",
        explanation: "colgroup belongs after caption and before the table sections.",
        incorrectExample: `<table>
  <thead>
    <tr>
      <th scope="col">Product</th>
      <th scope="col">Stock</th>
    </tr>
  </thead>
  <colgroup>
    <col>
    <col>
  </colgroup>
</table>`,
        correctedExample: `<table>
  <colgroup>
    <col>
    <col>
  </colgroup>
  <thead>
    <tr>
      <th scope="col">Product</th>
      <th scope="col">Stock</th>
    </tr>
  </thead>
</table>`,
      },
    ],
    extraExampleIds: ["colgroup-widths"],
    bodyIntro:
      "colgroup describes columns as a group. It does not render as a row of cells, and it cannot contain tr, th, or td.",
  },
  col: {
    usage:
      "col is only valid inside colgroup. Use span if one col should cover several columns. Do not put col directly under table.",
    attributes: [
      { name: "span", summary: "Number of columns this col element represents." },
      ...GLOBAL_ATTRIBUTES,
    ],
    cssNotes: "The same CSS limits as colgroup apply. Width on col is a common way to set a column template.",
    accessibility:
      "col does not create a header. Screen readers still need th cells to announce column names.",
    mistakes: [
      {
        title: "Using col without colgroup",
        explanation: "col must be a child of colgroup.",
        incorrectExample: `<table>
  <col>
  <thead>
    <tr>
      <th scope="col">Product</th>
    </tr>
  </thead>
</table>`,
        correctedExample: `<table>
  <colgroup>
    <col>
  </colgroup>
  <thead>
    <tr>
      <th scope="col">Product</th>
    </tr>
  </thead>
</table>`,
      },
    ],
    extraExampleIds: ["colgroup-widths"],
    bodyIntro: "col represents a column definition, not a cell you can click or tab into.",
  },
};

export const tagPages: TagPageDoc[] = getTagCatalog().map((entry) => {
  const extra = extras[entry.slug];
  return {
    slug: entry.slug,
    title: `HTML ${entry.tagName} tag`,
    displayName: entry.displayName,
    description: extra.usage,
    definition: entry.definition,
    directorySummary: entry.directorySummary,
    usage: extra.usage,
    syntax: entry.syntax,
    exampleId: entry.exampleId,
    extraExampleIds: extra.extraExampleIds,
    generatorCompatible: entry.generatorCompatible,
    category: entry.category,
    permittedParents: entry.permittedParents,
    permittedChildren: entry.permittedChildren,
    attributes: extra.attributes,
    cssNotes: extra.cssNotes,
    accessibility: extra.accessibility,
    mistakes: extra.mistakes,
    relatedSlugs: entry.relatedSlugs,
    relatedArticleSlugs: entry.relatedArticleSlugs,
    body: [
      { type: "paragraph", text: extra.bodyIntro },
      heading("Basic example"),
      {
        type: "code",
        language: "html",
        code: entry.slug === "table" ? ANATOMY_HTML : entry.syntax,
      },
    ],
  };
});

export const htmlTags = tagPages.map((doc) => ({
  slug: doc.slug,
  title: doc.title,
  description: doc.definition,
  body: doc.body,
}));

export function getTagPage(slug: string): TagPageDoc | null {
  return tagPages.find((item) => item.slug === slug) ?? null;
}

export function getHtmlTag(slug: string) {
  return htmlTags.find((item) => item.slug === slug) ?? null;
}
