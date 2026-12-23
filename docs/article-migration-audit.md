# Article migration audit

Date: 2026-12-23  
Live site: https://www.htmltables.io/  
Hosted Studio: https://html-tables.sanity.studio/  
Sanity project `e93yncch` / dataset `production` now has all 12 published Webflow articles, author, categories, and homepage featured refs.

## Content sources in this repository

| Source | What it is |
| --- | --- |
| `src/lib/content/guides.ts` and `src/lib/content/fixtures.ts` | Local development fixtures used when Sanity is not configured |
| Sanity `article` documents | Production CMS documents when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set |
| Live Webflow blog | Original published articles; no local Webflow export is in the repo |

Development currently prefers fixtures unless Sanity env vars are present. Production without Sanity returns no articles rather than silently falling back to fixtures.

## Representative original articles

Public HTML was reviewed for:

- https://www.htmltables.io/blog
- https://www.htmltables.io/blog/beginners-guide-to-html-tables
- https://www.htmltables.io/blog/creating-a-sticky-header-for-html-tables

The YouTube side-by-side article exists on production and in fixtures (`how-to-put-two-youtube-videos-side-by-side-in-html`). Fixture copy was previously a short CSS-only summary. The expanded HTML/CSS/preview in fixtures is **development demonstration content**, not a production overwrite.

## Slug parity

These production slugs are preserved:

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

No slug remapping is required if the Webflow-to-Sanity import keeps these values.

## Gaps versus original articles

The original posts are longer educational pieces. Current fixtures (and any incomplete CMS drafts) are summaries. Significant gaps for a later editorial/migration pass:

- Missing sections and heading structure from the original beginner’s guide and sticky-header guide
- Missing full HTML and CSS examples (the YouTube article originally needs markup, not only CSS)
- Missing live demonstrations and images
- Author biography, avatars, and social links not present in Webflow HTML in a structured form
- Publication dates exist on the live site but must be copied into Sanity `publishedAt`; do not use Sanity revision timestamps as reviewed dates
- Internal links to tags, attributes, and related posts
- Original heading anchors may differ from generated slugs; preserve historical fragments where they are linked from search or other posts
- Original “Tech Chatter” blog chrome, ads, and newsletter embeds should **not** be migrated

## CMS fields needed for the original content

The extended article schema now covers:

- Excerpt (`description`), body Portable Text, SEO
- Author name, title, bio, image, website, social links
- Categories
- Published and editorial updated dates
- Featured image
- Related articles, HTML tags, and CSS properties
- Code blocks with filename, line numbers, and highlighted lines
- Interactive examples with HTML/CSS, optional preview HTML, responsive preview, and generator compatibility
- Callouts including tip, note, warning, accessibility, common mistake, and generator
- Click-to-load video embeds
- Optional bottom CTA override

## Duplicate introductions

Fixture helper `guide()` previously prepended `description` as the first body paragraph while the template also rendered the excerpt. That local duplication is fixed. If production Sanity documents repeat the excerpt as the first Portable Text paragraph, remove it during the editorial pass—do not strip first paragraphs automatically.

## Import completed (2026-12-23)

Public HTML from `https://www.htmltables.io/blog/{slug}` was converted to Portable Text with `@portabletext/block-tools`.

| Check | Result |
| --- | --- |
| Published `article` documents | 12 |
| `codeBlock` objects | 92 |
| `comparisonTable` objects | 53 |
| `callout` objects | 18 |
| Inline `imageWithAlt` blocks | 2 (JavaScript article screenshots uploaded to Sanity) |
| Homepage featured | beginners guide, sticky header, merge cells |

Ads, email signup, and Webflow chrome were stripped. Nested-table previews flatten to cell text. Some snippets still use `language: html` when the Webflow embed labeled the fence HTML even though the contents are PHP or mixed. The YouTube article stores iframe examples as code blocks, matching the original tutorial.

Rerun locally with `pnpm migrate:webflow-articles:prepare`. Direct dataset writes require a token for project `e93yncch`; the local Sanity CLI session was a different account.

## Remaining editorial notes

- Preserve the Webflow typo in “How to Make an HMTL Table With Rounded Corners” unless you want a title fix
- Nested tables do not survive as nested HTML in comparison tables
- Staging Next.js still needs a deploy to show these documents on `/blog`
