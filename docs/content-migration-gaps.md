# HTML tag reference — content migration gaps

This is an internal inventory for a later editorial pass. Development fixtures now cover all ten table elements with enough structure to demonstrate the redesigned templates. Production Sanity content was not published or overwritten.

## Original production pages reviewed

- https://www.htmltables.io/tags/table
- https://www.htmltables.io/tags/tr
- https://www.htmltables.io/tags/th
- https://www.htmltables.io/tags/td
- https://www.htmltables.io/tags/caption
- https://www.htmltables.io/tags/thead
- https://www.htmltables.io/tags/tbody
- https://www.htmltables.io/tags/tfoot
- https://www.htmltables.io/tags/colgroup
- https://www.htmltables.io/tags/col

## What the new templates already support

- Definition, usage, syntax, live example, permitted parents/children
- Attributes (including obsolete flags)
- CSS notes, accessibility callouts, common mistakes with incorrect/correct examples
- Related elements, related guides, previous/next navigation
- Sanity fields for those sections, plus interactive and hand-authored examples

## Gaps versus the original Webflow articles

- Long-form narrative from the 2024 reference pages (purpose essays, SEO commentary, author bios) is not copied into fixtures.
- Additional worked examples on production (financial report, product comparison, and other domain tables) are not migrated as CMS documents.
- Browser compatibility tables from the original site are omitted until they can be verified against current engines.
- Internal links that pointed at older Webflow-only URLs need a mapping pass before any content import.
- Screenshot-based or Webflow-embed examples should be rebuilt as `tableExample` documents or hand-authored HTML, not pasted as layouts.
- Author, last-updated, and “tl;dr” blocks from Webflow are not modeled on `htmlTag` yet.

## Recommended next editorial pass

1. Import original copy into draft Sanity `htmlTag` documents without publishing.
2. Rebuild each original code sample as a `tableExample` or hand-authored example.
3. Replace unverified compatibility claims with sourced notes or remove them.
4. Point related-article references at current `/blog` slugs.
5. Review obsolete attribute lists against the HTML Living Standard before publish.
