# Prelaunch audit — HTML Tables 2.0

Date: 2026-12-23  
Staging: https://html-tables-alpha-bay.vercel.app/  
Production (Webflow): https://www.htmltables.io/  
Sanity project: `e93yncch` (org `o10w1b70q`), dataset `production` (public)  
Deployment: none performed in this pass

## Launch readiness

**NOT READY — BLOCKERS REMAIN**

The application code can ship, but public blog parity is incomplete. Twelve production article URLs 404 on staging because the Sanity dataset has **zero published documents**. Search no longer advertises those missing URLs in this codebase; staging still will until this branch is deployed.

## Confirmed issues and root causes

### 1. Missing blog content — LAUNCH BLOCKER

**Observed:** Staging `/blog` showed “0 articles”. `/blog/beginners-guide-to-html-tables` and `/blog/creating-a-sticky-header-for-html-tables` returned HTTP 404. Homepage featured guides and tags recommended guides were empty.

**Root cause (verified with read-only GROQ):**

- Sanity project `e93yncch` exists and is wired as the intended CMS.
- Dataset `production` is empty: 0 articles, tags, attributes, converters, FAQs, authors, homepage, or site settings. 0 drafts.
- No schema has been deployed to the dataset (local Studio schemas exist in this repo).
- Staging behaves like a Vercel Production deployment (`VERCEL_ENV=production`), so the app correctly **does not** fall back to local fixtures.
- Result: `getArticles()` returned `[]`. That is an empty published collection, not a failed query.

Local `next dev` still uses fixtures (`CONTENT_SOURCE` default), which is why articles appeared during development.

**Not done:** Webflow → Sanity content migration and publish. Fixtures were not enabled in production to hide the gap.

### 2. Search results linked to missing articles

**Root cause:** `getSearchIndex()` always indexed `src/lib/content/fixtures.ts` articles, independent of `getArticles()`. Search and routes used different catalogs.

**Fix:** Search now uses `buildSearchIndex(await getArticles())`. Article destinations are included only when published content exists. Unit test covers the empty-CMS case.

### 3. Spreadsheet paste left sample data

**Root cause:** `pasteGrid` expanded the table to fit the paste but never removed extra demonstration rows/columns. The Product inventory sample is 4×6; a 3×3 paste into cell 0,0 kept Stock and leftover product rows.

**Fix:** Tables now carry `sourceKind` (`sample` | `blank` | `user` | `restored` | `imported` | `example`). A complete spreadsheet paste into the first cell of a pristine `sample` table replaces the demonstration table (dimensions, caption, leftover cells) in one undo step and keeps current styles. User-edited tables keep surrounding data.

Verified with unit tests and Playwright (`e2e/generator.spec.ts`).

## Content migration status

| Collection | Local templates | Sanity published | Launch status |
| --- | --- | --- | --- |
| Articles (12 Webflow posts) | Fixtures for local/dev only | 0 | **Blocker** |
| Homepage featured articles | Derived from articles | 0 `homePage` docs | **Blocker until articles exist** |
| HTML tags (10) | Full local catalog | 0 overlays | Routes live; editorial depth still fixture-based |
| HTML attributes | rowspan, colspan | 0 | Routes live |
| CSS properties | 4 pages | 0 | Routes live; do not expand in this phase |
| Converters | 5 routes | 0 | Routes live |
| FAQs | Local catalog | 0 | Routes live |
| Site settings / contact email | Schema field `contactEmail` added | 0 | No public inbox |
| tableExample / tableTemplate | Local examples | 0 | Generator examples remain local |

## Original versus new URL inventory

Repeatable command: `pnpm audit:migration` (optional `AUDIT_BASE_URL`).

Report: `docs/url-migration-audit.csv`

Fetched against current staging on 2026-12-23:

- All inventoried tag, attribute, property, converter, FAQ, contact, privacy, homepage, and `/blog` index routes returned **200**.
- All **12** `/blog/[slug]` routes returned **404**.
- No redirect chains observed for those URLs.
- Intended URLs match original Webflow paths (no slug remapping).

## Remaining broken links / missing destinations

Until articles are published in Sanity:

- `/blog/beginners-guide-to-html-tables`
- `/blog/can-i-learn-javascript-without-html-and-css`
- `/blog/creating-a-sticky-header-for-html-tables`
- `/blog/how-to-bold-and-underline-in-html`
- `/blog/how-to-create-an-html-table-with-no-border`
- `/blog/how-to-display-sql-data-in-html`
- `/blog/how-to-fix-dead-images-in-html`
- `/blog/how-to-hide-and-show-a-row-in-an-html-table`
- `/blog/how-to-make-an-html-table-with-rounded-corners`
- `/blog/how-to-merge-cells-in-html-tables`
- `/blog/how-to-put-two-youtube-videos-side-by-side-in-html`
- `/blog/html-table-borders`

Do not 301 these to `/`. They must become real pages.

## Required Sanity / Vercel configuration

Public (safe) values:

- `NEXT_PUBLIC_SANITY_PROJECT_ID=e93yncch`
- `NEXT_PUBLIC_SANITY_DATASET=production`
- `NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01`

Server-only (set in Vercel; do not commit values):

- `SANITY_API_READ_TOKEN` — optional for this public dataset; required if the dataset is later made private
- `SANITY_REVALIDATE_SECRET` — webhook header `x-revalidate-secret` for `POST /api/revalidate`

CORS origins added for Studio: `http://localhost:3000`, `https://html-tables-alpha-bay.vercel.app`, `https://www.htmltables.io` (plus existing `http://localhost:3333`).

Indexing: do **not** treat `VERCEL_ENV=production` as “indexable”. `src/proxy.ts` sets `X-Robots-Tag: noindex, nofollow` unless the request host is `www.htmltables.io` or `htmltables.io`. Canonical URLs and sitemap entries always use `https://www.htmltables.io`. `robots.txt` allows crawling so crawlers can see noindex headers on staging.

After this branch is deployed, confirm in the Vercel dashboard:

1. Production env vars include the public Sanity identifiers.
2. Custom domain is not attached until content and indexing review is complete.
3. Sanity webhook → `/api/revalidate` with the revalidate secret.

## Generator, import, export, storage

| Area | Result |
| --- | --- |
| Pristine sample paste replace | PASS (unit + Playwright) |
| User-edited paste keeps extra columns | PASS (unit) |
| Undo/redo of first spreadsheet paste | PASS (Playwright) |
| CSV import / Markdown import | PASS (existing e2e) |
| UTF-8 BOM CSV | PASS (unit) |
| CSV formula protection | PASS (existing unit) |
| CSV export tab in code panel | Implemented; not separately e2e’d |
| Legacy keys `tableCode`, `tableSettings`, `tableStyles` | Adapter implemented from verified v1.0.0 bundle; original keys preserved; skipped if current v1 save exists |
| Shared converter workspace | Restored-table banner on `/convert/*` only when `sourceKind === restored` |

500×50 import limit unchanged (no new benchmark justifying an increase).

## Mobile / browser coverage

| Coverage | Status |
| --- | --- |
| Playwright Chromium generator + homepage + collections + converters | PASS on this branch |
| 390×844 mobile generator modes | PASS (existing test) |
| 320 / 375 / 430 / 768 / 1024 / 1280 / 1440 / 1920 matrix | NOT TESTED |
| WebKit / Firefox | NOT TESTED (Playwright project is Chromium only) |
| Lighthouse Performance / a11y / SEO scores | NOT TESTED |

## Accessibility

Implemented this pass: skip-to-content link; search arrow-key / Escape / focus restoration; contact page headings; 404 copy.

Automated axe-core suite: NOT TESTED. Do not claim WCAG conformance.

## Performance

`pnpm build` succeeded (Next.js 16.5.3). Article routes generated zero static article pages because CMS is empty. Lighthouse and INP field data: NOT TESTED. Generator 500×50 import: NOT TESTED this pass.

## SEO and indexing

| Item | Status |
| --- | --- |
| Canonical host `www.htmltables.io` | Implemented in metadata/sitemap |
| Staging hostname must not be indexed | Implemented in `proxy.ts` (needs deploy) |
| Current live staging headers | `X-Robots-Tag` empty on fetched URLs **before** this branch deploys |
| `/studio` sitemap exclusion | PASS (never listed) |
| 404 copy | Polished; HTTP 404 preserved |
| Production indexing | Must stay off until custom domain cutover **and** articles are published |

## Remaining manual decisions

1. Migrate and **publish** the 12 Webflow articles in Sanity (do not use fixtures in production).
2. Optionally overlay tag/attribute/property/converter copy from Webflow for editorial depth.
3. Choose and store a real `siteSettings.contactEmail` if a public inbox is desired.
4. Legal review of the privacy policy after any analytics/error-reporting decision.
5. Attach `www.htmltables.io` only after blockers 1 and indexing checks.
6. Confirm legacy localStorage HTML from real returning browsers if possible; the adapter was verified against the published generator bundle, not a live user dump.

## Commands to rerun

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
AUDIT_BASE_URL=https://html-tables-alpha-bay.vercel.app pnpm audit:migration
pnpm audit:prelaunch
```

`pnpm audit:prelaunch` is expected to **FAIL** while published Sanity articles remain 0.

Local article fixtures: `CONTENT_SOURCE=fixtures pnpm dev`  
Production-equivalent content: omit `CONTENT_SOURCE` on Vercel (Sanity published documents only).
