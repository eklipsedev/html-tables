# Architecture

HTML Tables 2.0 is a single Next.js App Router application with an embedded Sanity Studio at `/studio`. The generator is a client-side tool. Editorial pages are server-rendered.

## Goals

- Preserve organic routes from the Webflow site
- Make the generator the homepage product
- Keep all user table processing in the browser
- Run on low-cost Vercel hosting and Sanity Free
- Avoid databases, visitor auth, paid APIs, and runtime AI

## Runtime shape

```
Browser
  Generator UI (client)
    Zustand store
    Table engine (pure TS)
    Papa Parse / clipboard
    localStorage
  Public pages (RSC)
    Fixture provider OR Sanity CDN
Next.js on Vercel
  /studio  Sanity Studio (separate layout)
  /api/revalidate  prepared webhook endpoint
Sanity Content Lake  editorial documents only
```

User table contents never go to Sanity, analytics, or a server.

## Table engine

Canonical model lives in `src/lib/table-engine/`. The rendered DOM is a view.

Responsibilities are split:

- `types.ts` — versioned serializable model
- `defaults.ts` — starter table and style tokens
- `mutations.ts` — pure table transforms
- `html.ts` — semantic HTML export
- `css.ts` — class-scoped CSS export
- `csv.ts` — Papa Parse import and CSV export
- `markdown.ts` — Markdown table import and export
- `json.ts` — JSON table import and export
- `jsx.ts` — JSX export
- `clipboard.ts` — TSV / multiline paste
- `serialize.ts` — persist and restore
- `validate.ts` — class names, CSS values, links
- `a11y.ts` — accessibility checks
- `history.ts` — undo/redo snapshots
- `presets.ts` — data-preserving style presets

The model uses stable IDs for rows, columns, and cells. Cells already carry optional `rowspan` / `colspan` so merging can be added later without a rewrite.

The same model powers converters, examples, templates, and the JSX exporter.

## Application layers

- `src/app/(site)` — public website with header and footer
- `src/app/studio` — Studio layout, isolated from the marketing chrome
- `src/components/generator` — interactive editor, isolated client bundle
- `src/components/article` — publication components
- `src/lib/content` — fixture or Sanity content access
- `src/sanity` — schemas, structure, Studio config

React Server Components are the default. Client components are limited to the generator, navigation menus, search, copy buttons, and Studio.

Search uses a static client index of implemented pages. There is no paid search service.

`/contact` is a preserved URL. The site does not collect messages.

## Content

Document types: `siteSettings`, `homePage`, `article`, `author`, `category`, `htmlTag`, `htmlAttribute`, `cssProperty`, `converter`, `faq`, `tableExample`, `tableTemplate`, `page`.

`tableExample` and `tableTemplate` store structured generator configuration. Opening an example hydrates the table model directly. Generated HTML is not parsed when structured data exists.

When Sanity credentials are missing, local development uses an explicit fixture provider. If credentials exist, articles are fetched with typed GROQ through a server-only Sanity client. Production must not silently fall back to fixtures if the project is configured for Sanity, and must not pretend CMS content exists when it does not.

Studio dependencies stay on the `/studio` route.

## SEO

Canonical origin: `https://www.htmltables.io`

Preserved paths: `/`, `/blog`, `/blog/[slug]`, `/tags/[slug]`, `/attributes/[slug]`, `/properties`, `/properties/[slug]`, `/convert/[slug]`, `/faq`, `/faq/[slug]`, `/contact`, `/privacy-policy`.

Canonical origin is always `https://www.htmltables.io`. Indexing is hostname-aware via `X-Robots-Tag` in `src/proxy.ts`. `www.htmltables.io` / `htmltables.io` may be indexed; `vercel.app` staging and preview hosts send `noindex, nofollow` even if `VERCEL_ENV=production`. `robots.txt` still allows crawlers so they can see those headers.

## Security

- Escape user text in HTML export
- Allowlist inline marks and safe URL protocols
- Validate CSS class names and generated CSS values
- Sandbox any hand-authored HTML/CSS examples
- Never execute CMS-provided JavaScript
- Never expose Sanity write tokens to the browser

## Cost controls

- No server-side spreadsheet parsing
- No extra database
- Static/cached editorial fetches
- Lazy-load Papa Parse and other infrequent client libraries where practical
- Shiki runs on the server for articles only
- Sanity Free plan document types, no custom search cluster in Phase 1
