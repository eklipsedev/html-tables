# Article editorial audit

Date: 2026-12-23  
Dataset: Sanity project `e93yncch`, published `production`  
Method: read-only GROQ. **No documents were published, patched, or overwritten.**

This audit covers the 12 migrated Webflow articles. Local fixtures in `src/lib/content/` are development stand-ins and were not treated as production copy.

## How to read this report

- **Suggested title / description** are proposals only. Do not change slugs.
- **Updated date** is the editorial `updatedAt` field, not Sanity `_updatedAt`.
- Interactive examples should reuse existing table models (`product-inventory`, `sticky-header`, tag examples) rather than a second renderer.
- Priority: **P1** ship with or immediately after the template work; **P2** next editorial sprint; **P3** later polish.

---

## HTML Tables — A Beginner's Guide (2025)

| Field | Value |
| --- | --- |
| Slug | `beginners-guide-to-html-tables` (keep) |
| Published | 2023-11-16 |
| Editorial update | 2025-02-23 |
| Priority | **P1** (pilot) |
| Effort | Large (1–2 editorial days) |

**Issues**

- Year in the title (`2025`) wraps awkwardly and will date the guide. Use an evergreen title, not the current year.
- Description and SEO copy promise “SEO insights.” HTML tables do **not** improve rankings by themselves. They can express relational data; that is not a ranking factor.
- Opening sections (“Who Can Benefit…”, HTML refresher) are generic and delay the first working example.
- 55 headings (including long step titles and H4s) overwhelm On this page navigation.
- Typo: “Depreciated Attributes” should be **Deprecated**.
- Promotional HTML Table Generator copy lives in green **Tip** callouts.
- No live preview; 24 static code blocks only.
- “Accessibility (With Complexity)” under “When NOT to use tables” overstates the case. Complex tables need more care; they are not inherently off-limits.
- Nested tables are presented as an advanced technique without a strong “do not use for layout” warning.
- `updatedAt` equals a later marketing-year bump; confirm whether 2025-02-23 reflects a real rewrite.

**Recommended title:** HTML Tables — A Beginner's Guide  
**Recommended description:** Learn how to create, style, and customize HTML tables with practical examples, accessible markup, and responsive layouts.

**Recommended interactive examples:** `product-inventory` (anatomy), caption/headers, colspan/rowspan, striped rows, overflow wrapper.  
**Recommended internal links:** `/`, `/tags/table`, `/tags/caption`, `/tags/th`, `/tags/thead`, `/blog/html-table-borders`, `/blog/how-to-merge-cells-in-html-tables`, `/blog/creating-a-sticky-header-for-html-tables`.

Full proposed rewrite: `docs/beginners-guide-refresh.md`.

---

## HTML Table Borders — A Complete Guide

| Field | Value |
| --- | --- |
| Slug | `html-table-borders` |
| Published | 2023-11-18 |
| Editorial update | 2024-04-17 |
| Priority | **P1** |
| Effort | Large |

**Issues**

- 29 headings; H4 step lists should not appear in the default TOC (template now hides H4).
- Nine callouts, several repeating the same “border color changes how this looks” note.
- One Tip is a generator promotion.
- No rendered previews for border styles.
- Overlaps the rounded-corners article; cross-link instead of duplicating the eight-step radius recipe.

**Suggested description:** Control table and cell borders with modern CSS: color, style, width, collapse, spacing, and radius.

**Examples:** solid/dashed/dotted cells, `border-collapse`, `border-spacing`, radius with `separate`.

---

## Creating a Sticky Header for HTML Tables

| Field | Value |
| --- | --- |
| Slug | `creating-a-sticky-header-for-html-tables` |
| Published | 2023-12-01 |
| Editorial update | 2024-04-08 |
| Priority | **P1** |
| Effort | Medium |

**Issues**

- Generic UX intro. Lead with `position: sticky` on `th` inside `thead`.
- “Working Example” is static in Sanity; the local fixture already uses `sticky-header` and should be the CMS target.
- H3 “Key CSS Explanations:” is decorative.

**Suggested description:** Keep column labels visible while people scroll a long HTML table using semantic markup and CSS `position: sticky`.

**Examples:** `sticky-header`. Links: `/tags/thead`, `/tags/th`.

---

## How to Make an HMTL Table With Rounded Corners

| Field | Value |
| --- | --- |
| Slug | `how-to-make-an-html-table-with-rounded-corners` |
| Published | 2024-05-20 |
| Editorial update | 2024-05-20 (same as published — hide duplicate “Updated”) |
| Priority | **P1** |
| Effort | Small–medium |

**Issues**

- Typo in title: **HMTL** → **HTML**. Keep the slug.
- Description is filler (“This can be a tricky one”).
- H4 steps duplicate the borders guide.

**Suggested title:** How to Make an HTML Table With Rounded Corners  
**Suggested description:** Round HTML tables with `border-collapse: separate`, cell-level radius, or a clipping wrapper.

---

## How to Create an HTML Table With No Border

| Field | Value |
| --- | --- |
| Slug | `how-to-create-an-html-table-with-no-border` |
| Published | 2024-04-15 |
| Editorial update | 2024-04-16 |
| Priority | **P1** |
| Effort | Small |

**Issues**

- Teaches `border="0"` as a no-CSS method. The `border` attribute on `table` is obsolete. Explain it only as legacy markup, then show CSS (`border: none` on `table, th, td`).
- Mentions nested tables.

**Suggested description:** Remove table and cell borders with CSS. The HTML `border` attribute is obsolete and should not be used for new tables.

---

## How to Merge Cells in HTML Tables

| Field | Value |
| --- | --- |
| Slug | `how-to-merge-cells-in-html-tables` |
| Published | 2024-04-09 |
| Editorial update | 2024-04-11 |
| Priority | **P2** |
| Effort | Medium |

**Issues**

- Nested tables listed as an advanced layout technique. Keep the existing warning; do not recommend nested tables for page layout.
- Promotional Tip for the generator.
- No live colspan/rowspan preview.

**Suggested description:** Span columns with `colspan` and rows with `rowspan`, and keep the remaining cells aligned.

**Examples:** header spanning two columns; name cell with `rowspan`. Links: `/attributes/colspan`, `/attributes/rowspan` if those pages exist; otherwise `/tags/td`.

---

## How to Hide and Show a Row in An HTML Table

| Field | Value |
| --- | --- |
| Slug | `how-to-hide-and-show-a-row-in-an-html-table` |
| Published | 2023-12-01 |
| Editorial update | 2024-04-08 |
| Priority | **P2** |
| Effort | Medium |

**Issues**

- Description still sells **jQuery**. Prefer `hidden` / `classList` and mention jQuery only as a legacy note.
- Title capitalization: “An HTML Table”.
- Thin H2 set (three sections); template may hide TOC — that is acceptable.

**Suggested title:** How to Hide and Show a Row in an HTML Table  
**Suggested description:** Toggle table rows with the `hidden` attribute or a CSS class, using a small amount of JavaScript.

---

## How to Bold and Underline in HTML

| Field | Value |
| --- | --- |
| Slug | `how-to-bold-and-underline-in-html` |
| Published | 2024-05-16 |
| Editorial update | 2024-05-16 |
| Priority | **P2** |
| Effort | Small |

**Issues**

- Two Tip callouts describe a **popup toolbar** in the previous generator UI. The current generator still supports cell formatting, but the UI copy needs to match the live editor, not a Webflow-era popup.
- Generic “have you ever wondered” intro.
- `updatedAt` matches `publishedAt`.

**Suggested description:** Use `strong` for important text and CSS `text-decoration` for underline. Avoid underlining non-links.

---

## How to Put Two YouTube Videos Side by Side in HTML

| Field | Value |
| --- | --- |
| Slug | `how-to-put-two-youtube-videos-side-by-side-in-html` |
| Published | 2024-05-19 |
| Editorial update | 2024-05-20 |
| Priority | **P2** |
| Effort | Medium |

**Issues**

- Marketing intro. Production Sanity still uses a table-adjacent tutorial shape; local fixtures already demonstrate CSS Grid and `youtube-nocookie` embeds — that is the correct technical direction.
- No live preview in CMS. Fixture `youtube-side-by-side` is generator-incompatible (correct).
- Do not use an HTML table for video layout.

**Suggested description:** Place two YouTube embeds in a CSS grid or flex row, and stack them on small screens.

**Examples:** hand-authored `youtube-side-by-side` (preview placeholders, copyable YouTube HTML).

---

## Can I Learn JavaScript Without HTML and CSS?

| Field | Value |
| --- | --- |
| Slug | `can-i-learn-javascript-without-html-and-css` |
| Published | 2024-05-19 |
| Editorial update | 2024-05-20 |
| Priority | **P3** |
| Effort | Small |

**Issues**

- Off-topic for a table product, but valid adjacent education.
- Intro contradicts itself (possible vs. HTML/CSS first). Pick a clear recommendation: DOM work needs HTML/CSS; Node can wait.
- Two images; confirm they are still useful.

**Suggested description:** JavaScript is easier to learn after you can read HTML structure and CSS presentation, especially for anything that updates a page.

---

## How to Display SQL Data in HTML

| Field | Value |
| --- | --- |
| Slug | `how-to-display-sql-data-in-html` |
| Published | 2024-05-15 |
| Editorial update | 2024-05-16 |
| Priority | **P2** |
| Effort | Medium |

**Issues**

- “Recap: What is HTML/SQL” filler.
- Security section mixes encryption with SQL injection. Prepared statements and output escaping are the relevant controls for HTML tables; encryption is a different layer.
- No warning that example snippets must not put credentials in the browser.
- 19 headings.

**Suggested description:** Render query results as a semantic HTML table on the server, and escape values before they become markup.

---

## How to Fix Dead Images in HTML

| Field | Value |
| --- | --- |
| Slug | `how-to-fix-dead-images-in-html` |
| Published | 2024-05-15 |
| Editorial update | 2024-05-16 |
| Priority | **P3** |
| Effort | Small |

**Issues**

- Casual filler (“bam! Some images are MIA”).
- Weak connection to tables; keep if it still earns search traffic, but tone down.

**Suggested description:** Broken images usually come from a wrong path, a missing file, or a blocked remote URL. Check the `src`, then provide `alt` text.

---

## Cross-cutting findings

| Theme | Articles | Action |
| --- | --- | --- |
| Outdated year in title | Beginner guide | Evergreen title; do not substitute 2026 |
| Typo in title | Rounded corners (`HMTL`) | Fix title, keep slug |
| Obsolete `border` attribute taught as current | No-border, borders | Legacy-only |
| SEO ranking claims | Beginner guide | Remove |
| Generator UI / popup toolbar | Bold/underline, several Tips | Rewrite against the current generator |
| jQuery as primary technique | Hide/show rows | Demote |
| Nested tables for layout | Merge cells, no-border | Discourage |
| Promotional Tips | Beginner, borders, merge, hide/show | Convert selected ones to `generatorCta` blocks in Studio (manual) |
| Missing interactive examples | All 12 CMS articles (`interactiveCount: 0`) | Add where a table model exists |
| Duplicate updated/published dates | Several | Leave `updatedAt` empty or equal; UI hides redundant “Updated” |
| Webflow product references | None found in body text | No CMS migration leftovers of that kind |
| Broken internal `/tags/…` links | Beginner guide links look valid | Spot-check after template launch |
| Fixture vs CMS | Local fixtures are shorter and already more accurate in places | Do not overwrite Sanity with fixtures |

## Sanity schema notes (additive, already in code)

- Optional heading `tocLabel` on H2/H3.
- Optional rich `body` on callouts (plain `text` still renders).
- `generatorCta` gained `href` and Studio preview copy.
- Image query now includes width/height for `next/image`.

Do not deploy schema or content from this audit automatically.
