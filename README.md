# The Web Guy

SvelteKit site for `thewebguy.app`, offering contract web development, WordPress, technical SEO, website fixes, tracking, ecommerce, and AI Development Oversight. Visitors start with a free quote; scope and cost are agreed before paid work begins.

This README covers setup, deployment, environment variables, and the project map. Directory-level READMEs explain the files in each folder, common patterns, how each area is used, and suggested next steps.

## Quick Start

```bash
npm install
npm run dev
```

Local dev runs Vite on `127.0.0.1`. Production output is built with the SvelteKit Node adapter.

Useful commands:

```bash
npm run optimize:images
npm run verify:contact-email
npm run check
npm run build
npm run preview
node scripts/verify-lead-flow.mjs
node scripts/verify-quote-routes.mjs http://127.0.0.1:5173
```

## Hosting On Render

This project is configured for Render with `render.yaml`.

Render settings:

- Runtime: Node
- Build command: `npm install && npm run verify:contact-email && npm run build`
- Start command: `node server.js`
- Node version: `20`
- Public URL: `https://thewebguy.app`

Required Render environment variables:

- `NODE_VERSION`: `20`
- `PUBLIC_SITE_URL`: canonical site origin used by robots, sitemap, schema, and LLM routes. Use `https://thewebguy.app`; the app normalizes a bare `thewebguy.app` value, but the full origin is preferred.
- `PUBLIC_GA_MEASUREMENT_ID`: public GA4 measurement ID, such as `G-XXXXXXXXXX`. Leave blank to disable analytics. Restart/redeploy the Render service after changing it so the Node app reads the new runtime value.
- `PUBLIC_TAWK_ENABLED`: set to `true` to load tawk.to live chat, or `false` to disable it without removing code.
- `PUBLIC_TAWK_AUTO_START`: set to `true` so Tawk starts its chat connection automatically after the widget script loads.
- `PUBLIC_TAWK_CUSTOM_INTAKE`: set to `true` to use the site-owned conditional chat intake. Name is always required. Follow-up contact fields appear only when requested and are handed to Tawk before the widget script starts.
- `PUBLIC_TAWK_PROPERTY_ID`: public tawk.to property ID for the site chat widget. The installed widget uses `6a43edcd82c4e81d44ac79af`.
- `PUBLIC_TAWK_WIDGET_ID`: public tawk.to widget ID. The installed widget uses `1jsclhqsd`.
- `PUBLIC_TAWK_HIDE_WHEN_OFFLINE`: set to `true` so the app hides the widget unless Tawk reports the widget status as `online`.
- `PUBLIC_TAWK_ALLOWED_HOSTS`: comma-separated hostnames allowed to load the widget, for example `thewebguy.app,www.thewebguy.app`. This is a code-side backup to Tawk's dashboard domain restriction.
- `PUBLIC_TAWK_Z_INDEX`, `PUBLIC_TAWK_DESKTOP_POSITION`, `PUBLIC_TAWK_DESKTOP_X_OFFSET`, `PUBLIC_TAWK_DESKTOP_Y_OFFSET`, `PUBLIC_TAWK_MOBILE_POSITION`, `PUBLIC_TAWK_MOBILE_X_OFFSET`, `PUBLIC_TAWK_MOBILE_Y_OFFSET`: public Tawk JavaScript API `customStyle` controls. Defaults keep the widget at bottom right and below the site menu layers.
- `CONTACT_EMAIL_PROVIDER`: set to `gmail` on Render free hosting. Use `smtp` only on hosts that allow outbound SMTP.
- `CONTACT_TO_EMAIL`: private contact form destination address. Set this in Render; do not commit the real value.
- `CONTACT_FROM_EMAIL`: sender address, for example `The Web Guy <sender@example.com>`. For Gmail API delivery, this must be the Gmail account or an approved Gmail send-as alias.
- `GMAIL_CLIENT_ID`: OAuth client ID for a Google Cloud project with Gmail API enabled.
- `GMAIL_CLIENT_SECRET`: OAuth client secret for the same Google OAuth client.
- `GMAIL_REFRESH_TOKEN`: OAuth refresh token authorized with the `https://www.googleapis.com/auth/gmail.send` scope.
- `GMAIL_USER_ID`: Gmail API user ID. Use `me` unless you have a reason to target a specific mailbox.
- `CONTACT_OAUTH_SETUP_KEY`: long random secret used to protect the one-time Gmail OAuth setup route.
- `GMAIL_REDIRECT_URI`: OAuth callback URL. Use `https://thewebguy.app/api/admin/gmail-oauth/callback` and add the same URL as an authorized redirect URI in Google Cloud.
- `RENDER_API_KEY`: optional Render API key. When set, the OAuth callback can write `GMAIL_REFRESH_TOKEN` back to the current Render service.
- `CONTACT_OAUTH_TRIGGER_DEPLOY`: set to `true` to trigger a Render redeploy after the OAuth callback updates `GMAIL_REFRESH_TOKEN`.
- `TWG_CLIENTOPS_URL`: private ClientOps Site origin. Use `https://twg-clientops.drenfest.chatgpt.site`.
- `TWG_CLIENTOPS_SERVICE_TOKEN`: private Sites service token used only by the server-side contact endpoint.
- `TWG_CLIENTOPS_INTAKE_SECRET`: create-only lead intake secret shared with ClientOps.
- `SMTP_HOST`: SMTP server hostname. Use only for local dev, paid hosting, or hosts that allow outbound SMTP.
- `SMTP_PORT`: SMTP port. Use `587` for STARTTLS in most cases, or `465` for implicit TLS.
- `SMTP_SECURE`: `false` for port `587`, `true` for port `465`.
- `SMTP_USER`: SMTP username.
- `SMTP_PASSWORD`: SMTP password or app password.

Contact form behavior:

- On Render free hosting, set `CONTACT_EMAIL_PROVIDER=gmail` plus the Gmail API variables above. This sends over HTTPS instead of blocked SMTP ports.
- On hosts that allow SMTP, set `CONTACT_EMAIL_PROVIDER=smtp`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASSWORD`.
- Render runs `npm run verify:contact-email` before building. For Gmail API delivery, this checks required variables and confirms the OAuth refresh token can mint an access token. It does not send a test email. If `GMAIL_REFRESH_TOKEN` is missing but `CONTACT_OAUTH_SETUP_KEY` is set, the build continues and logs a Gmail OAuth setup URL.
- The endpoint sends server-side. There is no paid email API service and no background worker process.
- Without email configuration, the endpoint returns a configuration error instead of exposing the private recipient address to the browser.
- The sender email from the form is used as the `reply_to` value so replies go back to the requester.
- After a contact email is delivered, the server forwards the normalized request into the private ClientOps lead queue. Intake failures are logged without telling the visitor to resend an email that was already delivered.

Local environment setup:

- Copy `.env.example` to `.env.local`.
- Put the real `CONTACT_TO_EMAIL` value in `.env.local`.
- Put your GA4 measurement ID in `PUBLIC_GA_MEASUREMENT_ID` only when you want local analytics enabled.
- Keep the public Tawk IDs from `.env.example` when you want local live-chat testing, or set `PUBLIC_TAWK_ENABLED=false` to disable the widget locally.
- Add Gmail API or SMTP values only on your local machine and in Render environment variables. `.env.local` is ignored by Git.
- For Gmail SMTP, use an app password, not the normal account password.

Gmail API setup:

- Enable the Gmail API in a Google Cloud project.
- Create OAuth web application credentials.
- Add `https://thewebguy.app/api/admin/gmail-oauth/callback` as an authorized redirect URI in Google Cloud.
- Store `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and a long random `CONTACT_OAUTH_SETUP_KEY` in Render.
- Optional: store `RENDER_API_KEY` in Render so the OAuth callback can update `GMAIL_REFRESH_TOKEN` automatically through the Render API and trigger a redeploy.
- Deploy once. If `GMAIL_REFRESH_TOKEN` is missing, the build/start logs include a setup URL under `/api/admin/gmail-oauth/start?key=...`.
- Open that setup URL, approve Gmail access for the sender mailbox with the `https://www.googleapis.com/auth/gmail.send` scope, and return to the callback.
- If `RENDER_API_KEY` is configured, the callback updates `GMAIL_REFRESH_TOKEN` on the Render service and triggers a redeploy. If it is not configured, the callback shows the refresh token so it can be copied into Render manually.
- Keep `CONTACT_FROM_EMAIL` aligned with the Gmail account or an approved Gmail send-as alias.
- OAuth consent is a one-time interactive setup step. After `GMAIL_REFRESH_TOKEN` is saved, the contact endpoint uses it to mint short-lived Gmail access tokens whenever it sends email.
- The setup URL contains `CONTACT_OAUTH_SETUP_KEY`. Treat it like a temporary secret and rotate the key if the URL is exposed outside trusted Render logs.

Important email note: Render free web services block outbound SMTP ports, so Gmail SMTP on ports `465` or `587` can time out even with correct credentials. Use Gmail API delivery on Render free hosting.

## Analytics

GA4 is optional and controlled by `PUBLIC_GA_MEASUREMENT_ID`. When the variable is blank, no GA script is loaded and tracking helpers become no-ops. When configured, analytics commands are queued immediately, then the external `gtag.js` script is loaded after page load during idle time so it does not compete with the hero image, CSS, or fonts.

On Render, set `PUBLIC_GA_MEASUREMENT_ID` and trigger a manual redeploy or service restart after changing it. The app reads the public value through SvelteKit runtime env and renders the tag into the page head.

Tracked interactions include:

- Manual `page_view` events for initial load and SvelteKit route changes.
- Page context such as page type, content group, topic, route slug, and conversion stage.
- CTA, contact-intent, internal-link, outbound-link, and button clicks with link text, title, destination, and page area.
- FAQ opens and scroll-depth milestones at 25%, 50%, 75%, and 90%.
- Contact form submit, success, error, select changes, and first field-focus events.

Contact form analytics avoid private content. Names, emails, URLs, and message text are not sent to GA4; only category selections, booleans, and length/timeline buckets are tracked.

## Local Search Console Observability Dashboard

The local-only dashboard at `/local/search-console-comparisons/` combines Search Console page/query performance with three separate event types:

- `code_change`: a repository change that materially affects one or more URLs.
- `deployment`: a confirmed or explicitly labeled inferred production deployment.
- `google_crawl`: a changed `lastCrawlTime` reported by the Google URL Inspection API.

These events are timing context, not proof that a deployment caused later ranking movement. The page/query trend is an impressions-and-clicks line graph; hover or keyboard-focus any period to see its metrics and an interactive Changes, Deployments, and Crawls tab set containing every event in that period. Code changes display their short commit SHA directly on the graph, while the Changes tab explains the affected page, the specific work performed, the change ID, source files, and commit. Crawl entries prominently identify the crawled page and label its exact last-crawl timestamp. Sitewide mode shows unique commits and crawl events across all tracked pages; selecting a page narrows the markers and event details to that page. The graph tooltip is the event-details interface, so the ranking tables remain visually compact. After selecting a page or query, use the `Sitewide` button beside the current-period badges to return the graph to aggregate sitewide averages. Use the adjacent `Export` menu to download CSV, PDF, or JSON. The dashboard itself retains all available history, while every export is limited to the rolling six calendar months ending on the report's `data_through` date. Each format includes the active-view summary, page/query history within that window, commit and deployment details, and Google crawl events with explicit last-crawl timestamps. CSV is audit-friendly tabular data, PDF is a formatted report with a historical appendix, and JSON preserves the complete structured event records. The dashboard keeps normal week, month, quarter, page, query, search, and sorting behavior available when crawl enrichment is missing.

Start the site and open the dashboard:

```bash
npm run dev
```

```text
http://127.0.0.1:5173/local/search-console-comparisons/
```

### Weekly refresh

Run the combined performance and URL Inspection workflow with the current local date:

```bash
node tools/run-weekly-search-console-refresh.mjs --date YYYY-MM-DD
```

The existing Codex automation runs this command every Wednesday at 8:00 AM. The workflow:

1. Refreshes Search Console page/query performance.
2. Builds the prioritized inspection set, guaranteeing recently changed and actively observed pages are considered first.
3. Runs URL Inspection for the tracked page set.
4. Appends every inspection observation without overwriting prior observations.
5. Creates a `google_crawl` event only when the reported `lastCrawlTime` changes.
6. Rebuilds the lightweight dashboard data.
7. Appends a weekly diagnostic log.

The default local Search Console OAuth configuration is read from:

```text
%USERPROFILE%\.codex\automations\daily-search-console-seo-report\search-console.local.json
```

Do not commit this credentials file. If reauthorization is required, run:

```bash
node tools/setup-search-console-oauth.mjs
```

### Register a future change

Register implementation and deployment as separate events. Repeat `--url` or `--query` for additional affected URLs or query-family terms.

```bash
node tools/register-search-event.mjs --type code_change --url /services/example/ --timestamp "2026-10-15T18:22:00-05:00" --timezone America/Chicago --change-id RIR-007 --commit COMMIT_SHA --title "RIR-007 implemented" --summary "Added service-scope section" --query "example service"
```

```bash
node tools/register-search-event.mjs --type deployment --url /services/example/ --timestamp "2026-10-15T19:03:00-05:00" --timezone America/Chicago --change-id RIR-007 --commit COMMIT_SHA --title "RIR-007 deployed" --summary "Confirmed production deployment" --source "deployment log" --confirmed
```

For normalized multi-page events or extra metadata such as observation windows, source files, or per-page query families, pass a JSON object or array:

```bash
node tools/register-search-event.mjs --file path/to/events.json
```

Registered events appear after the next weekly refresh. To rebuild prepared dashboard data immediately without calling Google, use the latest generated performance CSV:

```bash
node tools/update-search-console-observability.mjs --performance-csv reports/local/page-query-position/search-console-page-query-comparisons-YYYY-MM-DD.csv --prepare-only
```

### Local data and verification

Generated observability data is local and Git-ignored under `reports/local/search-console-observability/`:

- `events.json`: durable normalized code-change, deployment, and Google-crawl events.
- `crawl-observations.ndjson`: append-only URL Inspection history, including `observed_at` and `last_crawl_time` as separate values.
- `prepared.json`: preprocessed page summaries consumed by the dashboard.
- `weekly-runs.ndjson`: concise run counts, failures, anomalies, quota issues, awaiting-crawl URLs, and skipped-URL reasons.

Validate the prepared data against a generated performance CSV:

```bash
node tools/verify-search-console-observability.mjs reports/local/page-query-position/search-console-page-query-comparisons-YYYY-MM-DD.csv
npm run check
npm run build
```

The first backfill covers the reliable October 1, 2026 organic-search and RIR-001 through RIR-005 records. RIR-006 remains intentionally held through October 30, 2026. A git commit without reliable deployment evidence remains a `code_change`; it is not silently converted into a deployment.

## Live Chat

Live chat is handled by tawk.to through `src/lib/components/TawkLiveChat.svelte`. The component loads `https://embed.tawk.to/6a43edcd82c4e81d44ac79af/1jsclhqsd` client-side, uses Tawk's JavaScript API callbacks, reacts to `online`, `away`, and `offline` status changes, and keeps the widget hidden unless the status is `online`.

The integration watches browser connection state, keeps the Tawk widget mounted during temporary network loss, retries failed script loads when the browser comes back online, applies Tawk `customStyle` placement/z-index values before the embed script loads, and exposes a small `window.theWebGuyLiveChat` bridge for future site controls. Message queuing and transcript sync remain inside Tawk's widget and service; the site does not read or store chat message content.

When `PUBLIC_TAWK_CUSTOM_INTAKE=true`, disable Tawk's hosted Pre-Chat form so visitors do not receive a second static form after completing the site-owned conditional intake. Keep the Offline form available for messages, restrict allowed domains, and use Tawk's ban list/IP ban tools for spam. Then set the public Tawk IDs in Render and redeploy.

Setup details are in `docs/tawk-live-chat/README.md`.

## AI And LLM Discovery

The site exposes AI-friendly discovery files at `/llms.txt` and `/llms-full.txt`. They are generated from `src/lib/data/llm-context.js`, which pulls from the same service, AI development, skill, blog, FAQ, and location content used by the public pages.

The `/ai-development-oversight/` hub and its four child services use `src/lib/data/ai-development.js` as their shared content source. The data also feeds navigation, search, contact service selection, sitemap generation, and LLM discovery. The existing `/rate/` URL now explains how quotes work. Implementation details and verification results are in `docs/ai-development-quote-first-implementation.md`.

- `/llms.txt`: concise route map and positioning summary for AI assistants.
- `/llms-full.txt`: fuller Markdown context with service summaries, skill summaries, blog guide summaries, FAQs, location pages, and guardrails.
- `/robots.txt`: links to the LLM files, points to the sitemap, and blocks `/api/` from crawlers.

## XML sitemaps and content dates

`/sitemap.xml` lists eight child sitemaps. The [sitemap route guide](src/routes/sitemap.xml/README.md "Read about XML sitemap coverage and content update dates") describes their coverage. Tools that need individual page URLs can call `readSitemap(origin)` from `scripts/sitemap-reader.mjs`.

`npm run build` compares the rendered pages with the previous release. Review and commit changes to `scripts/content-fingerprints.json`, `src/lib/data/content-dates.json` and `src/lib/data/sitemap-lastmod.json` with the corresponding content. The production build refreshes changed dates before serving the site. Build artifacts on Render are temporary, so committing these files locally preserves the same baseline on future deployments.

Run `node --test tests/verification/sitemap.test.mjs tests/verification/content-dates.test.mjs` for offline checks. With a local production preview running, `node scripts/verify-quote-routes.mjs http://127.0.0.1:4173` checks every child file and its canonical pages. Use the port shown by the preview server.

## IndexNow

The IndexNow key file is committed under `static/` so it deploys at the site root:

- Key file: `/70a004fc5cee483aaaef7d2b98043fd0.txt`
- Key value: `70a004fc5cee483aaaef7d2b98043fd0`
- Key URL: `https://thewebguy.app/70a004fc5cee483aaaef7d2b98043fd0.txt`
- URL source: `https://thewebguy.app/sitemap.xml`

After a deploy, use the changed page URLs from the child sitemaps for IndexNow. Local helper scripts may live in an ignored `tools/` directory.

## Project Structure

- `src/`: SvelteKit app shell, routes, shared components, content data, config, and client state.
- `docs/tawk-live-chat/README.md`: tawk.to dashboard and Render setup notes for online-only live chat.
- `scripts/`: build-time maintenance scripts, including responsive image optimization.
- `static/`: assets served directly from the site root, including fonts, icons, favicon files, PWA manifest, and images.
- `styles.css`: global stylesheet manifest that imports ordered section files from `src/lib/styles/`.
- `site-content.js`: compatibility export surface for service content kept at the project root.
- `server.js`: production Node entry that sets long-lived cache headers for static images, fonts, icons, and immutable build assets before passing requests to SvelteKit.
- `render.yaml`: Render Blueprint config for the Node web service.
- `svelte.config.js`: SvelteKit adapter and alias config.
- `vite.config.js`: Vite plugin setup for SvelteKit.
- `package.json`: scripts, dependencies, Node engine, and project metadata.
- `jsconfig.json`: editor and alias configuration for JavaScript/Svelte.

## Common Patterns

- Content-first routes can pull from `src/lib/data/content.js`; the underlying service, keyword-service, blog, skill, location, and FAQ records live in focused modules under `src/lib/data/`.
- `src/routes/+layout.js` keeps trailing slash behavior consistent for canonical page URLs.
- `npm run build` runs `npm run optimize:images` first, generating responsive hero JPEG/WebP variants before Vite tree-shakes, minifies, and builds the app.
- Dynamic service, skill, location, and blog routes use slug maps plus `+page.js` load functions.
- SEO is handled per page with `Seo.svelte`.
- PWA install metadata lives in `static/site.webmanifest`, favicon/app icons live in `static/`, and the cache strategy lives in `src/service-worker.js`.
- GA4 analytics live in `src/lib/analytics.js` and are mounted globally through `GoogleAnalytics.svelte`.
- AI/LLM discovery files are route-backed endpoints generated by `src/lib/data/llm-context.js`.
- Conversion sections reuse `Hero.svelte`, `SectionHeading.svelte`, `CardGrid.svelte`, `CtaBand.svelte`, and `FaqList.svelte`.
- `Hero.svelte` supplies the binary ribbon across public pages. `BrandWordmark.svelte` shares the locally hosted Orbitron wordmark between the header and footer.
- The homepage uses `WorkLogRepair`, `HomepageProblemTabs`, `RecentFixesCarousel`, `RecentGuides`, `HomepageSkillsTabs`, `LocationExplorer`, and `QuoteStart` for its interactive sections. Editorial posts and repair links still come from the existing content data.
- Shared `FaqList.svelte` provides topic filters, numbered answers, a changing wire sculpture, and the existing question form. Its `featured` option adds the homepage heading. Answer content and structured data retain the same source; form delivery still uses `/api/faq-question`.
- `Breadcrumbs.svelte` keeps each route’s supplied hierarchy and current-page semantics, with animated SVG connectors and a pause control. It stops motion offscreen, in hidden tabs, and when reduced motion is requested.
- WebGL scenes under `src/lib/motion/` keep animation math in shaders and share lifecycle handling through `gpu-animation.js`: visibility, resize, pause, context restoration, and resource cleanup. Canvas fallbacks support browsers without WebGL. `LocationExplorer` uses animated local SVG routes; the lighter form/problem illustrations use Canvas 2D.
- Global CSS favors reusable classes over component-scoped CSS and is split into ordered foundation, navigation, hero, component, route, animation, and responsive sections under `src/lib/styles/`.

## How To Extend

- Add a new core service in `src/lib/data/services.js` or a generated keyword service in `src/lib/data/keyword-services.js`, then confirm it appears in `/services/`, the service nav, sitemap, footer, and relevant internal links.
- Add a new skill in `src/lib/data/skills.js`, then connect it to service pages through `serviceSkillMap`.
- Add a new blog post in `src/lib/data/blog.js`, then link it from relevant services and troubleshooting cards.
- Add a new location in `src/lib/data/locations.js`, including nearby locations and related services.
- For new visual card icons, extend `ServiceIcon.svelte` and add only the minimum CSS needed in the relevant `src/lib/styles/` section.
- When updating the logo, regenerate the favicon and PWA PNG assets from `static/favicon.svg`, `static/icons/webguy-icon.svg`, and `static/icons/webguy-maskable.svg`.

## Suggested Improvements

- Add automated tests for `/api/contact` with mocked Gmail API and SMTP responses.
- Move contact form rate limiting to durable storage if the app scales beyond one Node process.
- Expand structured data if new page types are added.
- Add consent-mode support if ad platforms or stricter privacy requirements are introduced.
