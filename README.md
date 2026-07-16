# CounterSpace

Affiliate review site for small-kitchen gear (US, English). Astro 5 static
output + Sanity (headless CMS, to be connected) + Cloudflare Pages/Workers.

## Status

**Template/scaffold stage.** All product content is clearly-marked placeholder
data (`src/lib/demo-data.ts`). Nothing here is a real review yet.

## Commands

| Command | Action |
|---|---|
| `npm run dev` | Dev server at localhost:4321 |
| `npm run build` | Static build + Pagefind search index |
| `npm run check` | Typecheck (astro check) |
| `npm run lint:links` | Internal link check against `dist/` |

## Structure

- `src/pages/` — 22 pages: homepage, category hubs, air-fryer cluster
  (hub / comparison / review / size guide), guides, authors, legal/utility
- `src/components/` — 16 components (verdict box, comparison table,
  pros/cons, buy-if/skip-if, evidence box, affiliate CTA, disclosure, …)
- `src/lib/` — site config, JSON-LD builders, shared types, demo data
- `sanity/schemaTypes/` — CMS schemas: product (structured facts +
  verification dates), affiliate ops (merchant/program/link), editorial
  (review/comparison/guide/hub with keyword-uniqueness validation)
- `worker/` — `/go/` affiliate redirect Worker (KV-backed, Amazon excluded
  per ToS, no-PII click events)
- `scripts/` — CI link checker
- `public/` — robots.txt, `_headers` (CSP/HSTS), `_redirects`

## Editorial invariants (enforced in code)

1. Product facts live in structured CMS fields, never free-typed in articles.
2. No `aggregateRating`/`Review` schema — Article + Product only.
3. FTC disclosure component renders above the first affiliate link on every
   monetized page.
4. All affiliate anchors: `rel="sponsored noopener"`.
5. Amazon links are direct (never via `/go/`) — Amazon ToS forbids cloaking.
6. One primary keyword per URL (Sanity validation).
7. Prices never printed in prose — "check price" links only.

## Before launch (blocking)

- Replace `counterspace.example.com` (astro.config.mjs, src/lib/site.ts,
  robots.txt, worker/wrangler.toml)
- Connect Sanity project; replace `src/lib/demo-data.ts` with GROQ layer
- Replace placeholder author with real named author(s)
- Verify every affiliate program's current terms (see plan §11)
- Legal review of privacy/terms/cookies templates
- Enable Plausible (uncomment in BaseLayout.astro)
