# Progress

## Completed

- Audited the live Webflow site and published generator bundle
- Created `docs/architecture.md`, `docs/roadmap.md`, and `docs/legacy-feature-audit.md`
- Scaffolded Next.js 16 App Router with TypeScript, Tailwind, shadcn/ui, and pnpm
- Built the shared table engine in `src/lib/table-engine/` with unit tests
- Implemented the homepage generator: editor, spreadsheet paste, CSV import/export, sidebar, live HTML/CSS, undo/redo, local persistence, and mobile Edit/Style/Code modes
- Added Sanity Studio at `/studio` with core schemas and grouped structure
- Added fixture content for the preserved blog, tag, attribute, property, FAQ, and converter routes
- Wired optional Sanity fetching when credentials exist; fixtures are used only when Sanity is unconfigured and the deployment is not production
- Added Portable Text rendering, Shiki article highlighting, and WebApplication/Article/Breadcrumb JSON-LD
- Implemented remaining Phase 2 routes: `/tags`, `/tags/[slug]`, `/attributes/[slug]`, `/properties`, `/properties/[slug]`, `/convert/[slug]`, `/faq`, `/faq/[slug]`
- Added CSV, Excel, Google Sheets, Markdown, and JSON converter pages that reuse the generator
- Added JSX, Markdown, and JSON export tabs
- Added client-side search with a keyboard shortcut
- Kept `/contact` as a preserved URL with no form or inbox
- Rewrote `/privacy-policy` for the new stack

## Decisions

- Empty starting repo; no local Webflow export
- pnpm
- Table processing stays in the browser
- Default table IDs are deterministic to avoid hydration mismatches
- Attribution optional and off by default
- Existing slugs preserved; no new redirects
- Navigation only links to implemented pages
- `cacheComponents` left off because Studio and prerendering conflicted with it
- Playwright runs against `127.0.0.1:3010`
- No contact form: this is a helper site and Webflow form spam was a problem
- Phase 2 content came from public live pages and the sitemap; the Webflow API was not required
- Native XLSX remains deferred; Excel and Sheets converters accept paste or CSV

## Verification

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (19), `pnpm test:e2e` (15), and `pnpm build` succeeded
- Browser checks covered nav dropdowns, search, JSON import on the converter page, JSX export, contact without a form, reference pages, and mobile menu at 390px

## Remaining

- Phase 3 full Webflow content migration into Sanity
- Native XLSX, cell merging UI
