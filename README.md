# HTML Tables 2.0

Next.js rebuild of [htmltables.io](https://www.htmltables.io/). The generator runs in the browser. Editorial content can come from local fixtures or Sanity.

## Local development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

The generator works without Sanity credentials. `/studio` stays in setup mode until `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` are set.

Phase 2 adds converter, reference, FAQ, and search pages. `/contact` has no form.

## Scripts

- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm lint` — ESLint
- `pnpm typecheck` — TypeScript
- `pnpm test` — unit tests
- `pnpm test:e2e` — Playwright tests

## Environment

See `.env.example`. Keep `SANITY_API_READ_TOKEN` and `SANITY_REVALIDATE_SECRET` on the server only.

## Docs

- `docs/architecture.md`
- `docs/roadmap.md`
- `docs/legacy-feature-audit.md`
- `docs/progress.md`
