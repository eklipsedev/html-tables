# Legacy feature audit

Audit date: 2026-12-23  
Live site: https://www.htmltables.io/  
Repository starting state: empty. No local Webflow export or legacy directory was present.

The live site was inspected in the browser and via public HTML. Generator behavior was confirmed from the page UI, default code output, and the published bundle `https://cdn.jsdelivr.net/gh/eklipsedev/html-table-generator@v1.0.0/dist/index.js`. That bundle is a reference only.

## Product summary

HTML Tables is a free HTML table generator plus an educational reference for tags, attributes, CSS properties, converters, FAQs, and blog posts. The generator is the primary product. Positioning: “The cool, modern way” to create semantic, responsive tables for Webflow, Squarespace, Wix, WordPress, and plain HTML.

Brand assets observed:

- Favicon: red square (`#FF4444` on the published SVG; site tokens in this rebuild use `#F04444`) with a white table glyph.
- Wordmark: “HTML Tables” with the tagline “The cool, modern way”.
- Font: Montserrat via WebFont loader.

## Generator (current)

Observed default table:

- Class: `table_component`
- Caption: `Table 1`
- 4 columns, 5 rows (1 header + 4 body)
- Empty body cells, headers `Header 1`–`Header 4`
- `table-layout: fixed`, width/height `100%`
- Header `#eceff1` / `#000000`, body `#ffffff` / `#000000`
- Border `1px solid #dededf`, collapse, spacing `1px`
- Cell padding `5px`, caption top/left
- Responsive wrapper with `overflow: auto` and `role="region"`

Controls and actions:

- Generate CSS, minify, copy, character count
- Class name, layout, columns, rows, width, height, CSS units
- Header/body colors, stripes, border color/style/width/collapse/spacing
- Text align, padding, caption align and side
- Autosave, upload CSV, download CSV
- Clear table data, clear formatting, reset styles, reset table and styles
- New table
- Medium Editor toolbar for bold/italic/underline/strike/links
- Local persistence keys: `tableSettings`, `tableCode`, `tableStyles`

Default export includes a mandatory-looking attribution line: `Made with HTML Tables`. Rebuild makes attribution optional and off by default.

CSV import notes on the current CSV converter:

- First CSV row becomes the header
- Filename becomes the caption

Excel and Google Sheets converters currently instruct users to export CSV first. Native `.xlsx` parsing is not present.

## Information architecture

Verified routes from the live sitemap and navigation:

| Pattern | Status |
| --- | --- |
| `/` | Live generator homepage |
| `/blog` | Live index (“Tech Chatter”) |
| `/blog/[slug]` | Live. Existing slugs must be preserved |
| `/tags/[slug]` | Live. `/tags` itself returned 404 |
| `/attributes/[slug]` | Live (`rowspan`, `colspan`) |
| `/properties` | Live CSS index |
| `/properties/[slug]` | Live |
| `/convert/[slug]` | Live: `csv-to-html-table`, `excel-to-html-table`, `google-sheets-to-html-table` |
| `/faq` | Live |
| `/faq/[slug]` | Live |
| `/contact` | Live Webflow form |
| `/privacy-policy` | Live |
| `/studio` | Does not exist on Webflow |

Existing blog slugs:

- `beginners-guide-to-html-tables`
- `can-i-learn-javascript-without-html-and-css`
- `creating-a-sticky-header-for-html-tables`
- `how-to-bold-and-underline-in-html`
- `how-to-create-an-html-table-with-no-border`
- `how-to-display-sql-data-in-html`
- `how-to-fix-dead-images-in-html`
- `how-to-hide-and-show-a-row-in-an-html-table`
- `how-to-make-an-html-table-with-rounded-corners`
- `how-to-merge-cells-in-html-tables`
- `how-to-put-two-youtube-videos-side-by-side-in-html`
- `html-table-borders`

Existing tag slugs: `table`, `th`, `tr`, `td`, `caption`, `colgroup`, `col`, `thead`, `tbody`, `tfoot`.

Existing property slugs: `background-color`, `font-size`, `vertical-align`, `white-space`.

Existing FAQ slugs: `what-are-html-tables-used-for`, `when-should-you-not-use-html-tables`, `does-anyone-still-use-html-tables`.

No redirects are required if these paths are preserved.

## Current UX issues

- Homepage puts code output above the table, then a marketing block. The table is not the focal point.
- Cells use permanent `contenteditable` inputs and Medium Editor, which feels like a form rather than the exported table.
- No first-class spreadsheet paste into the grid.
- No undo/redo.
- No header column, footer, presets, or structured export tabs.
- Heavy third-party stack: Webflow, jQuery, Medium Editor, Mediavine/ads, analytics, consent manager, newsletter form.
- Homepage heading copy is long. Rebuild uses the shorter product copy from the brief.
- Search exists in the current nav but is not rebuilt in Phase 1.

## What could not be verified

- No local Webflow export, so unpublished CMS fields and draft pages were not inspected.
- Contact form backend and newsletter integration were not submitted.
- Autosave restore after refresh was not fully exercised on the live site.
- Exact Medium Editor sanitization rules were inferred from the bundle, not from a source repo.
- Search UI exists in the current header; result quality was not tested.
- Analytics IDs and ad vendor behavior were observed only as script tags.

## Migration notes

Treat Webflow markup, jQuery, Medium Editor, and the published generator bundle as historical reference. Rebuild with a serializable table model, client-side CSV/clipboard parsing, and Sanity for editorial content. Do not copy Webflow runtime, ad scripts, or jQuery architecture.
