# Roadmap

## Phase 1 — working product

Completed:

1. Project foundation and design system
2. Responsive global navigation and footer
3. Shared table engine with tests
4. Homepage generator
5. Table editing and spreadsheet paste
6. CSV import and export
7. Live HTML and CSS output
8. Configuration sidebar
9. Local persistence and undo/redo
10. Responsive mobile editor
11. Sanity Studio foundation and core schemas
12. One representative article and interactive example

## Phase 2 — content routes and converters

Completed:

- Remaining preserved routes: `/tags/[slug]`, `/attributes/[slug]`, `/properties`, `/properties/[slug]`, `/convert/[slug]`, `/faq`, `/faq/[slug]`
- `/tags` index for the tag reference, even though the live `/tags` URL returned 404
- CSV / Excel / Google Sheets converter pages that reuse the generator
- Markdown and JSON converters
- JSX exporter, plus Markdown and JSON export
- Client-side search UI
- Privacy policy rewrite for the new stack (no ads, trackers, or contact form)
- `/contact` kept as a preserved URL with no submissions

## Phase 3 — migration and SEO completeness

- Full Webflow content migration into Sanity
- Preserve every existing slug listed in `docs/legacy-feature-audit.md`
- XML sitemap covering migrated URLs
- Article, breadcrumb, and WebApplication structured data on live routes
- Open Graph image generation
- On-demand revalidation webhook with a secret
- Redirects only if a verified path actually changes

## Later / explicitly deferred

- Native XLSX support
- Advanced cell merging UI (`rowspan` / `colspan`)
- Cloud-saved tables
- Authentication
- Payments
- AI features
- Advertising integrations
- Full search infrastructure
- Dozens of new SEO pages
- Newsletter capture
- Contact form

## Navigation rule

Only link to implemented pages. Planned routes stay in this roadmap until they work.
