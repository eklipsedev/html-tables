# Proposed refresh: HTML Tables — A Beginner's Guide

**Status:** Review only. Do not publish to Sanity.  
**Canonical URL / slug:** `/blog/beginners-guide-to-html-tables`  
**Current CMS title:** HTML Tables — A Beginner's Guide (2025)  
**Published:** 2023-11-16 (preserve)  
**Editorial `updatedAt`:** set only when this rewrite is actually published.

## Metadata

**Title:** HTML Tables — A Beginner's Guide  
**Description:** Learn how to create, style, and customize HTML tables with practical examples, accessible markup, and responsive layouts.  
**SEO title:** HTML Tables — A Beginner's Guide — HTML Tables  
**Category:** Getting started  
**Related articles:** creating-a-sticky-header-for-html-tables, html-table-borders, how-to-merge-cells-in-html-tables  
**Related tags:** table, caption, thead, tbody, tfoot, tr, th, td  
**Related CSS:** background-color, vertical-align (existing property pages)

## Suggested On this page labels

| Heading | tocLabel |
| --- | --- |
| What is an HTML table? | *(use heading)* |
| When should you use an HTML table? | When to use a table |
| Anatomy of an HTML table | Table anatomy |
| How to create your first HTML table | Create a table |
| Step: Add a table and caption | Add a table and caption |
| Adding table headers | Headers |
| Styling tables with CSS | Style with CSS |
| Merging cells with colspan and rowspan | colspan and rowspan |
| Making HTML tables responsive | Responsive tables |
| Building accessible HTML tables | Accessibility |
| Common mistakes | *(use heading)* |
| Frequently asked questions | FAQ |

## Inline product CTA (once, after the first working example)

**Block type:** `generatorCta` (not Tip)

Title: Build this table visually  
Description: Create a table using our free HTML Table Generator, customize its appearance, and copy the finished HTML and CSS.  
Action: Open Table Generator →  
Href: `/#generator`

## Proposed body

### What is an HTML table?

An HTML table displays information that belongs in rows and columns: schedules, comparisons, invoices, sports results, or a spreadsheet exported to a page.

A table is a structure for **tabular data**. It is not a way to position a header, sidebar, or marketing layout. CSS Grid and Flexbox are the tools for page layout.

The basic pieces are:

- [`<table>`](/tags/table) wraps the grid
- [`<caption>`](/tags/caption) names the table
- [`<tr>`](/tags/tr) is a row
- [`<th>`](/tags/th) is a header cell
- [`<td>`](/tags/td) is a data cell

### When should you use an HTML table?

Use a table when the cells have a meaningful relationship along two axes. A price list with product, quantity, and total is a table. A three-column homepage is not.

**Use a table for**

- Relational data that people scan by row and column
- Data that would still make sense in a spreadsheet
- Content that needs row or column headers so assistive technology can announce the context of a cell

**Do not use a table for**

- Page layout
- Placing two videos or cards side by side ([CSS Grid](/blog/how-to-put-two-youtube-videos-side-by-side-in-html) is the right tool)
- Visual alignment of unrelated blocks

Tables do not improve search rankings by existing. Search engines can read well-structured HTML, including tables, but there is no ranking bonus for wrapping content in `<table>`.

### Anatomy of an HTML table

A complete table often includes sectioning elements. They are useful; they are not required for every small grid.

| Element | Role |
| --- | --- |
| [`<table>`](/tags/table) | The table as a whole |
| [`<caption>`](/tags/caption) | Visible title and accessible name |
| [`<thead>`](/tags/thead) | Header rows |
| [`<tbody>`](/tags/tbody) | Data rows |
| [`<tfoot>`](/tags/tfoot) | Footer rows, such as totals |
| [`<tr>`](/tags/tr) | One row |
| [`<th>`](/tags/th) | Header cell |
| [`<td>`](/tags/td) | Data cell |

`scope="col"` or `scope="row"` on `<th>` tells browsers and assistive technology which cells the header describes. For a simple table with a single header row, many browsers infer column headers; `scope` still makes the relationship explicit and is a good default.

**Callout (note):** `<thead>`, `<tbody>`, and `<tfoot>` help when a table has several sections. A two-column lookup table can be valid with only `table`, `tr`, `th`, and `td`.

**Interactive example:** `product-inventory` — title “A basic HTML table”. Open in Generator is appropriate.

### How to create your first HTML table

Start with the table, a caption, one header row, and one body section.

```html
<table>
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
</table>
```

#### Add a table and caption

The caption should describe the table, not repeat a nearby heading word for word. Place `<caption>` as the first child of `<table>`.

#### Add headers

Put column labels in `<th>` cells inside `<thead>`. Use `<td>` for values.

#### Fill in the data

Each body row is a `<tr>` of `<td>` cells. Keep the cell count consistent with the header, unless you intentionally span cells.

### Adding table headers and captions

Header cells are not just bold text. They associate a label with the data in that column or row.

For a row header (for example, a city name at the start of each row):

```html
<th scope="row">Manchester</th>
```

Footer rows belong in `<tfoot>` when they summarize the body, such as a total.

### Styling tables with CSS

Visual styling belongs in CSS, not in presentational HTML attributes. The `border`, `cellpadding`, and `cellspacing` attributes are obsolete.

A small, modern baseline:

```css
table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #e2e4e9;
  padding: 0.5rem 0.75rem;
  text-align: left;
}

th {
  background: #202124;
  color: #ffffff;
}

tbody tr:nth-child(even) {
  background: #f7f8fa;
}
```

`border-collapse: collapse` draws a single shared border between cells. Use `separate` when you need `border-spacing` or many `border-radius` techniques. See [HTML table borders](/blog/html-table-borders) and [rounded corners](/blog/how-to-make-an-html-table-with-rounded-corners).

### Merging cells with colspan and rowspan

`colspan` stretches a cell across columns. `rowspan` stretches it across rows. Later cells in the same row or column must not also occupy that space.

```html
<th colspan="2">Contact</th>
```

```html
<td rowspan="2">Ada</td>
```

**Callout (warning):** Nested tables are almost never the right way to get a complex layout. Span cells, or split the data into more than one table. Details: [How to merge cells](/blog/how-to-merge-cells-in-html-tables).

### Making HTML tables responsive

Wide tables should not stretch the page. Wrap the table in a region that can scroll horizontally, and keep header cells so the scrolled content still makes sense.

```html
<div class="table-scroll" role="region" tabindex="0" aria-label="Quarterly revenue">
  <table>
    …
  </table>
</div>
```

```css
.table-scroll {
  overflow-x: auto;
  max-width: 100%;
}
```

Hiding columns on small screens only works if those columns are not required to understand the remaining cells. Sticky headers help long tables: [Creating a sticky header](/blog/creating-a-sticky-header-for-html-tables).

### Building accessible HTML tables

Accuracy matters more than a long checklist.

**Usually worth doing**

- A `<caption>` (or another accessible name) so the table has a title
- Real `<th>` cells, not styled `<td>`
- `scope` on headers in tables that have both row and column headers
- Logical reading order that matches the visual order

**Not universally required**

- `<thead>` / `<tbody>` / `<tfoot>` on every tiny table
- `headers`/`id` associations on simple tables (they help complex tables with multiple header levels)

Do not use tables to fake a layout for assistive technology. That makes the page harder to understand, not easier.

**Callout (accessibility):** If a table is only decorative, it is probably not a table. If it is data, keep the markup semantic and let CSS handle appearance.

### Common mistakes

- Using tables for layout
- Using `<td>` for header labels
- Leaving the first header cell empty without a reason
- Teaching `border="0"` as the way to remove borders
- Claiming tables are an SEO tactic
- Nesting tables to merge cells “the easy way”

**Callout (common mistake):** Presentational attributes such as `border`, `align`, `bgcolor`, `cellpadding`, and `cellspacing` are obsolete. Use CSS.

### Frequently asked questions

**Do I need a caption?**  
A caption is the simplest accessible name. If the table is already named by a nearby heading and that relationship is clear, you can omit it, but a caption is still a good default.

**Is `<tbody>` required?**  
The browser will imply a body if you omit it. Writing `<tbody>` is clearer once you also have `<thead>` or `<tfoot>`.

**Can I style every other row?**  
Yes. `tr:nth-child(even)` (or `:nth-child(odd)`) is the usual CSS. Do not encode stripe colors in the HTML.

**Should I use the generator or write HTML by hand?**  
Either works. The [HTML Table Generator](/#generator) is useful when you want to see the grid while you edit, then copy semantic HTML and CSS.

### Additional resources

- [HTML table element reference](/tags/table)
- [Caption](/tags/caption), [th](/tags/th), [thead](/tags/thead)
- [HTML table borders](/blog/html-table-borders)
- [HTML Table Generator](/#generator)
- [MDN: HTML table basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics)
- [WHATWG HTML Living Standard — tabular data](https://html.spec.whatwg.org/multipage/tables.html)

## Voice notes

Keep Josh’s practical, conversational tone. Cut “in this blog post we’ll dive into.” Do not add superlatives about the generator. Preserve useful sports/revenue examples from the current article where they still teach the structure.
