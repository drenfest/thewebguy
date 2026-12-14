# AI Development Oversight

The dedicated hub is rendered by `+page.svelte`. The existing data-driven detail-route convention is extended in `[slug]/+page.server.js` and `[slug]/+page.svelte`.

Canonical service copy lives in `src/lib/data/ai-development.js`; navigation, footer, search, contact selection, LLM discovery, and sitemap generation consume that same data. Unknown child slugs return 404.

The canonical hub is `/ai-development-oversight/`; child slugs are `ai-code-review`, `ai-production-oversight`, `ai-website-qa`, and `ai-development-guardrails`. The same data file owns the legacy URL mapping, applied as direct 301 redirects in `src/hooks.server.js` with query strings preserved. Keep old published URLs working when changing slugs.

Use the established Hero, Breadcrumbs, FaqList, CtaBand, Seo, and schema helpers. The Hero `panel` snippet supports service-specific media. The editorial layouts use `interface/66-review.css` and the shared section and checklist styles.

The overview opens with the seven stages of review. It shares the ReviewFlow illustration with the production timeline. The other pages walk through a code diff, a visitor journey and a guardrail example. Each page has its own contents links and native disclosures.

Media lives in `static/images/ai-services/`. The hub uses responsive WebP editorial artwork. Technical illustrations are small original SVGs with separate mobile compositions selected by `<picture>` at 700px. Keep meaningful alt text and illustrative labels: these examples are not client evidence. A free quote remains separate from paid engineering review. The existing report records the image-generation prompt and review evidence.

On these pages, the site header scrolls away and the section navigation sticks at `top: 0`. Keep anchor offsets and the desktop workflow's sticky introduction aligned to that single bar. The open mobile menu must retain its fixed overlay; other page families keep their existing header behavior.

Run `npm run check`, `npm run build`, `node scripts/verify-lead-flow.mjs`, and `node scripts/verify-quote-routes.mjs <local-origin>` after substantive changes. Avoid concurrent dev/build generation in the same `.svelte-kit` directory.
