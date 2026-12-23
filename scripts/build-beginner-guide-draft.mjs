import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

const key = () => randomBytes(6).toString("hex");

function span(text, marks = []) {
  return { _type: "span", _key: key(), text, marks };
}

function parseInline(text) {
  const children = [];
  const markDefs = [];
  const token = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let match;
  while ((match = token.exec(text))) {
    if (match.index > last) children.push(span(text.slice(last, match.index)));
    const raw = match[0];
    if (raw.startsWith("`")) {
      children.push(span(raw.slice(1, -1), ["code"]));
    } else if (raw.startsWith("**")) {
      children.push(span(raw.slice(2, -2), ["strong"]));
    } else {
      const label = raw.slice(1, raw.indexOf("]"));
      const href = raw.slice(raw.indexOf("(") + 1, -1);
      const markKey = key();
      markDefs.push({ _type: "link", _key: markKey, href });
      children.push(span(label, [markKey]));
    }
    last = match.index + raw.length;
  }
  if (last < text.length) children.push(span(text.slice(last)));
  if (children.length === 0) children.push(span(""));
  return { children, markDefs };
}

function block(style, text, extra = {}) {
  const { children, markDefs } = parseInline(text);
  return {
    _type: "block",
    _key: key(),
    style,
    markDefs,
    children,
    ...extra,
  };
}

function p(text) {
  return block("normal", text);
}

function h2(text) {
  return block("h2", text);
}

function h3(text) {
  return block("h3", text);
}

function h4(text) {
  return block("h4", text);
}

function li(text, listItem = "bullet") {
  return block("normal", text, { listItem, level: 1 });
}

function codeBlock(language, code, filename) {
  return {
    _type: "codeBlock",
    _key: key(),
    language,
    code,
    ...(filename ? { filename } : {}),
  };
}

function callout(tone, heading, text) {
  return {
    _type: "callout",
    _key: key(),
    tone,
    heading,
    text,
  };
}

function example({ title, description, html, css }) {
  return {
    _type: "interactiveExample",
    _key: key(),
    title,
    description,
    generatorCompatible: false,
    handAuthoredHtml: html,
    handAuthoredCss: css,
    defaultTab: "preview",
    allowFullscreen: true,
    responsivePreview: false,
  };
}

function cta() {
  return {
    _type: "generatorCta",
    _key: key(),
    heading: "Build this table visually",
    text: "Create a table using our free HTML Table Generator, customize its appearance, and copy the finished HTML and CSS.",
    primaryLabel: "Open Table Generator",
  };
}

const firstTableHtml = `<table>
  <caption>Quarterly revenue</caption>
  <thead>
    <tr>
      <th scope="col">Quarter</th>
      <th scope="col">Revenue</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Q1</td>
      <td>$12,400</td>
    </tr>
    <tr>
      <td>Q2</td>
      <td>$15,100</td>
    </tr>
  </tbody>
</table>`;

const firstTableCss = `table {
  width: 100%;
  border-collapse: collapse;
}
caption {
  caption-side: top;
  text-align: left;
  font-weight: 600;
  margin-bottom: 8px;
}
th, td {
  border: 1px solid #e2e4e9;
  padding: 8px 12px;
  text-align: left;
}
th {
  background: #202124;
  color: #ffffff;
}
tbody tr:nth-child(even) {
  background: #f7f8fa;
}`;

const body = [
  h2("What is an HTML table?"),
  p("An HTML table displays information that belongs in rows and columns: schedules, comparisons, invoices, sports results, or a spreadsheet exported to a page."),
  p("A table is a structure for **tabular data**. It is not a way to position a header, sidebar, or marketing layout. CSS Grid and Flexbox are the tools for page layout."),
  p("The basic pieces are:"),
  li("`table` wraps the grid. See the [table element reference](/tags/table)."),
  li("`caption` names the table. See [caption](/tags/caption)."),
  li("`tr` is a row. See [tr](/tags/tr)."),
  li("`th` is a header cell. See [th](/tags/th)."),
  li("`td` is a data cell. See [td](/tags/td)."),

  h2("When should you use an HTML table?"),
  p("Use a table when the cells have a meaningful relationship along two axes. A price list with product, quantity, and total is a table. A three-column homepage is not."),
  p("**Use a table for**"),
  li("Relational data that people scan by row and column"),
  li("Data that would still make sense in a spreadsheet"),
  li("Content that needs row or column headers so assistive technology can announce the context of a cell"),
  p("**Do not use a table for**"),
  li("Page layout"),
  li("Placing two videos or cards side by side ([CSS Grid](/blog/how-to-put-two-youtube-videos-side-by-side-in-html) is the right tool)"),
  li("Visual alignment of unrelated blocks"),
  p("Tables do not improve search rankings by existing. Search engines can read well-structured HTML, including tables, but there is no ranking bonus for wrapping content in `<table>`."),

  h2("Anatomy of an HTML table"),
  p("A complete table often includes sectioning elements. They are useful; they are not required for every small grid."),
  p("`scope=\"col\"` or `scope=\"row\"` on `<th>` tells browsers and assistive technology which cells the header describes. For a simple table with a single header row, many browsers infer column headers; `scope` still makes the relationship explicit and is a good default."),
  callout(
    "note",
    "Sectioning elements are optional",
    "`thead`, `tbody`, and `tfoot` help when a table has several sections. A two-column lookup table can be valid with only table, tr, th, and td.",
  ),
  example({
    title: "A basic HTML table",
    description: "Preview the markup, then copy the HTML or CSS. This example uses a caption, header row, and two data rows.",
    html: firstTableHtml,
    css: firstTableCss,
  }),
  cta(),

  h2("How to create your first HTML table"),
  p("Start with the table, a caption, one header row, and one body section."),
  codeBlock("html", firstTableHtml, "table.html"),
  h3("Add a table and caption"),
  p("The caption should describe the table, not repeat a nearby heading word for word. Place `<caption>` as the first child of `<table>`."),
  h3("Add headers"),
  p("Put column labels in `<th>` cells inside `<thead>`. Use `<td>` for values."),
  h3("Fill in the data"),
  p("Each body row is a `<tr>` of `<td>` cells. Keep the cell count consistent with the header, unless you intentionally span cells."),

  h2("Adding table headers and captions"),
  p("Header cells are not just bold text. They associate a label with the data in that column or row."),
  p("For a row header (for example, a city name at the start of each row):"),
  codeBlock("html", `<th scope="row">Manchester</th>`),
  p("Footer rows belong in `<tfoot>` when they summarize the body, such as a total."),

  h2("Styling tables with CSS"),
  p("Visual styling belongs in CSS, not in presentational HTML attributes. The `border`, `cellpadding`, and `cellspacing` attributes are obsolete."),
  p("A small, modern baseline:"),
  codeBlock("css", firstTableCss, "table.css"),
  p("`border-collapse: collapse` draws a single shared border between cells. Use `separate` when you need `border-spacing` or many `border-radius` techniques. See [HTML table borders](/blog/html-table-borders) and [rounded corners](/blog/how-to-make-an-html-table-with-rounded-corners)."),

  h2("Merging cells with colspan and rowspan"),
  p("`colspan` stretches a cell across columns. `rowspan` stretches it across rows. Later cells in the same row or column must not also occupy that space."),
  codeBlock("html", `<th colspan="2">Contact</th>`),
  codeBlock("html", `<td rowspan="2">Ada</td>`),
  callout(
    "warning",
    "Avoid nested tables for layout",
    "Nested tables are almost never the right way to get a complex layout. Span cells, or split the data into more than one table.",
  ),
  p("Details: [How to merge cells in HTML tables](/blog/how-to-merge-cells-in-html-tables)."),

  h2("Making HTML tables responsive"),
  p("Wide tables should not stretch the page. Wrap the table in a region that can scroll horizontally, and keep header cells so the scrolled content still makes sense."),
  codeBlock(
    "html",
    `<div class="table-scroll" role="region" tabindex="0" aria-label="Quarterly revenue">
  <table>
    …
  </table>
</div>`,
  ),
  codeBlock(
    "css",
    `.table-scroll {
  overflow-x: auto;
  max-width: 100%;
}`,
  ),
  p("Hiding columns on small screens only works if those columns are not required to understand the remaining cells. Sticky headers help long tables: [Creating a sticky header](/blog/creating-a-sticky-header-for-html-tables)."),

  h2("Building accessible HTML tables"),
  p("Accuracy matters more than a long checklist."),
  p("**Usually worth doing**"),
  li("A `<caption>` (or another accessible name) so the table has a title"),
  li("Real `<th>` cells, not styled `<td>`"),
  li("`scope` on headers in tables that have both row and column headers"),
  li("Logical reading order that matches the visual order"),
  p("**Not universally required**"),
  li("`<thead>` / `<tbody>` / `<tfoot>` on every tiny table"),
  li("`headers`/`id` associations on simple tables (they help complex tables with multiple header levels)"),
  p("Do not use tables to fake a layout for assistive technology. That makes the page harder to understand, not easier."),
  callout(
    "accessibility",
    "Keep decorative layout out of tables",
    "If a table is only decorative, it is probably not a table. If it is data, keep the markup semantic and let CSS handle appearance.",
  ),

  h2("Common mistakes"),
  li("Using tables for layout"),
  li("Using `<td>` for header labels"),
  li("Leaving the first header cell empty without a reason"),
  li("Teaching `border=\"0\"` as the way to remove borders"),
  li("Claiming tables are an SEO tactic"),
  li("Nesting tables to merge cells the easy way"),
  callout(
    "mistake",
    "Obsolete presentational attributes",
    "Presentational attributes such as border, align, bgcolor, cellpadding, and cellspacing are obsolete. Use CSS.",
  ),

  h2("Frequently asked questions"),
  h3("Do I need a caption?"),
  p("A caption is the simplest accessible name. If the table is already named by a nearby heading and that relationship is clear, you can omit it, but a caption is still a good default."),
  h3("Is tbody required?"),
  p("The browser will imply a body if you omit it. Writing `<tbody>` is clearer once you also have `<thead>` or `<tfoot>`."),
  h3("Can I style every other row?"),
  p("Yes. `tr:nth-child(even)` (or `:nth-child(odd)`) is the usual CSS. Do not encode stripe colors in the HTML."),
  h3("Should I use the generator or write HTML by hand?"),
  p("Either works. The [HTML Table Generator](/#generator) is useful when you want to see the grid while you edit, then copy semantic HTML and CSS."),

  h2("Additional resources"),
  li("[HTML table element reference](/tags/table)"),
  li("[Caption](/tags/caption), [header cells](/tags/th), and [thead](/tags/thead)"),
  li("[HTML table borders](/blog/html-table-borders)"),
  li("[HTML Table Generator](/#generator)"),
  li("[MDN: HTML table basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics)"),
  li("[WHATWG HTML Living Standard — tabular data](https://html.spec.whatwg.org/multipage/tables.html)"),
];

const draft = {
  title: "HTML Tables — A Beginner's Guide",
  description:
    "Learn how to create, style, and customize HTML tables with practical examples, accessible markup, and responsive layouts.",
  updatedAt: "2026-12-23T22:00:00.000Z",
  seo: {
    title: "HTML Tables — A Beginner's Guide — HTML Tables",
    description:
      "Learn how to create, style, and customize HTML tables with practical examples, accessible markup, and responsive layouts.",
    canonicalPath: "/blog/beginners-guide-to-html-tables",
  },
  related: [
    { _type: "reference", _ref: "article-creating-a-sticky-header-for-html-tables", _key: key() },
    { _type: "reference", _ref: "article-html-table-borders", _key: key() },
    { _type: "reference", _ref: "article-how-to-merge-cells-in-html-tables", _key: key() },
  ],
  body,
};

const out = new URL("../docs/sanity-drafts/beginners-guide-body.json", import.meta.url);
writeFileSync(out, JSON.stringify(draft, null, 2));
console.log(`Wrote ${body.length} blocks to ${out.pathname}`);
console.log(`JSON bytes: ${Buffer.byteLength(JSON.stringify(draft))}`);
