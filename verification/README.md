# Change verification

Every meaningful page change requires independent **improvement** and **regression** evidence. A build, pixel difference, or automated score is not proof of improvement. The current site is the baseline; do not remove brand elements, technical coverage, links, or working interactions just to make a change smaller.

## Setup and repeatable environment

Use Node 22.19+ (the installed Lighthouse requires it), `npm ci`, and `npx playwright install chromium`. Dependencies and browser versions are recorded in every snapshot. Run on the same machine with similar load; the runner checks CPU, OS, browser, Node, fixtures, viewports, and measurement settings. Performance noise beyond the predeclared tolerances requires investigation and another candidate, never a retroactive budget increase.

```powershell
npm run test:verification
npm run verify:build
npm run verify:audit -- /services/api-integrations/
```

The build runs SvelteKit sync and Vite in `verification` mode, using an empty env directory and a credential-free child process. It does not optimize existing images or touch content dates. The server binds only `127.0.0.1:4287`, rejects non-GET/HEAD requests and `/api`/`local` routes, blocks server-side outbound services, and never loads `.env.local`. Browser routing blocks all external requests and all unapproved local mutations. Service workers are disabled so they cannot bypass routing. The only form endpoints simulated are contact and FAQ, using synthetic `.test` data. A success fixture intentionally returns the existing delivery protocol (`gmail-api-email`); it sends no email. For server-side validation/delivery logic also run the existing `node scripts/verify-lead-flow.mjs`, which mocks Gmail without credentials.

Audit captures are discovery evidence only. They cannot mark a change accepted or a page complete. Lighthouse uses three fresh Chrome profiles with fixed mobile viewport and simulated throttling, and records raw reports plus LCP, CLS, TBT and transfer-byte medians. Browser visual evidence is collected at 360, 390, 768 and 1440 CSS pixels, with the same height, fonts, locale, timezone, fixed date, seeded random source and reduced-motion setting. Real motion behavior needs an additional targeted test when relevant; reduced-motion screenshots do not prove motion usability.

## Define the problem before editing

Copy `templates/change.mjs` to `changes/<change-id>.mjs`. Replace every placeholder. The incomplete template deliberately fails validation.

- Record the exact public page, section, observed defect, expected improvement, intended change, section selector and exact source files.
- For shared components, data, layout or styles, declare `regressionPages` covering the other affected consumers. The runner captures each at all four widths and checks that its full DOM, SEO, keyboard entry, assets, links and accessibility survive. Map actual dependencies; a convenient sample is insufficient when more routes inherit the edit. A newly changed consumer needs its own justified proposal and review, rather than an undocumented shared side effect.
- Define uniquely named criteria. At least one must fail on the baseline and pass on the candidate. For a viewport-specific defect, declare `widths: [360, 390]` (or the actual affected widths) on that criterion. The runner requires baseline proof at those widths and still runs regression capture at all four widths. Never invent a desktop defect to justify a mobile fix.
- Implement `acceptance` for the identified problem and an independent `regression` function for real surrounding behavior. Use `check(id, condition, observedEvidence)`, and actually exercise interactions. Include CTA navigation, required contact fields and source-context preservation where relevant. Do not assert a fixed string merely to show it changed.
- Capture expanded accordions, active tabs, visible form states, and errors/retries through `stateCapture('state-name')`. It also scans accessibility and overflow in that state. Use `fixture.mode = 'error'` then `'success'` to exercise safe delivery failure/retry behavior.
- Set raw performance tolerances before capture. Disable measurement only with a specific applicability reason; unexecuted relevant measurements fail the gate.
- Declare intentional metadata/schema changes and any deliberately removed headings, links or images in `allowedChanges`, with a reason for each exact value. Existing links, images, topical content, and headings survive by default. DOM outside the section must remain identical. A larger edit must have a justified cohesive scope, not `body` or `main`.
- Include source-backed editorial checks for evidence, client outcomes, scope boundaries, policies, and service differentiation. Never invent facts to satisfy a criterion.

```powershell
npm run verify:build
npm run verify:baseline -- change-id
# Inspect baseline evidence and failed improvement criterion before modifying source.
# Implement only this section or cohesive unit.
npm run verify:build
npm run verify:change -- change-id
```

Baseline directories are immutable. A changed test definition, framework, environment, or fixture cannot silently replace old evidence. If the problem/criteria must change, preserve the original evidence and define a new change. Resolve or explicitly withdraw the existing attempt before starting another. Failed/incomplete captures are not passing baselines. Baseline snapshots include source file hashes, DOM, screenshots, axe results, requests, page-specific tests, links, and performance metrics. No historical baseline is reconstructed or retroactively claimed by this system.

To abandon a proposal, restore its exact baseline source and run `npm run verify:withdraw -- change-id "Concrete reason"`. The runner verifies restoration and preserves the failed evidence; it never performs a destructive checkout. Restore only the proposal's changes without overwriting unrelated user work. An unresolved page cannot be bypassed by starting another page.

The runner rejects stale builds and unexpected source edits outside `sourceFiles`. Reports include desktop/mobile before/after views, differences, interactive captures, raw DOM, executed checks, pre-existing axe issues, incomplete findings needing manual assessment, Lighthouse reports, evidence paths and commands. Screenshot differences are descriptive only. Generic keyboard entry is a smoke check; page-specific regression functions must test relevant keyboard flows, traps, menus, focus restoration and interaction behavior.

## Review and acceptance

Evidence lives in `verification-evidence/<change-id>/baseline` and numbered candidate directories. It is ignored by Git because captures can be large; archive the **entire change folder** in the existing private review archive or an approved artifact store before release. Contracts, framework, page plans and `ledger.json` are versioned. Never archive only a report that loses its linked evidence.

Exit codes: `0` for executed utility/baseline operations or recorded acceptance, `1` for failure, `2` for a verified candidate/page still requiring independent review. Check the ledger and report; successful baseline capture is not acceptance.

Open the candidate's `report.html`, examine the before/after screenshots at each width, and read its raw evidence. Submit the exact packet hash and actual images to the existing review conversation:

https://chatgpt.com/c/6ac7e5e2-f070-83e8-89b3-bf320c896527

Use the established browser attachment loop when available. Merely sending a filename or a screenshot path is not actual image receipt. If that channel is unavailable, the change remains **REVIEW REQUIRED** until an explicit independent human/reviewer response is received. Do not manufacture or self-record an ALL GOOD response. Approval is limited to the exact source and evidence hashes; later source or evidence changes invalidate the gate.

Copy `templates/review-response.json`, preserve the independent response verbatim, set the actual reviewer, timestamp, conversation/message reference, packet hash and dimension decisions. The tool does not authenticate the reviewer's identity; this record must come from the actual independent review, never an automatically generated self-approval.

```powershell
npm run verify:review -- change-id path/to/actual-review-response.json
npm run verify:status
```

Unrelated pre-existing accessibility violations are documented separately. New defects and existing defects inside the changed scope block acceptance. Incomplete axe findings, visual readability, brand consistency, factual accuracy and meaningful keyboard behavior require reviewer judgment. Automated accessibility passes do not establish full WCAG compliance. Changed-scope pre-existing failures need correction in the same cohesive unit or a revised, honestly scoped proposal before acceptance.

## Page completion and the 58-page plan

`plan.json` maps all 58 entries recovered from the current Design Direction Review playbook to existing service, AI and location routes. `known-plan.json` preserves the older 49-route recovery queue as historical context. Current verification and preservation instructions override the playbook's aesthetic proposals. The first new unit is `s01-hero-supporting-heading-v4` on p24 (legacy S01); its acceptance contract and fresh baseline/candidate evidence are separate from historical reconstruction. Expand each page's real section list as discovery proceeds, and do not force an edit when the proposed defect no longer exists.

For each page create `pages/<page-id>.json` with the full planned section list:

```json
{
  "page": "/services/example/",
  "sections": [
    { "section": "Opening", "changeId": "example-opening" },
    { "section": "Workflow", "changeId": "example-workflow" }
  ]
}
```

All planned improvements must have recorded independent acceptance. For KEEP sections, evaluate preservation in the page-specific regression tests and page review; do not create fake improvements solely to satisfy the list. Each listed section is an actual planned improvement.

```powershell
npm run verify:page -- page-id
node verification/package-page-review.mjs page-id
node verification/complete-page-review.mjs page-id path/to/actual-whole-page-review.json
node verification/post-page-check.mjs page-id
```

The full page gate re-runs every section's acceptance, functional, link, SEO, accessibility, responsive, and performance checks on final source. It compares page strengths with the first section's true baseline and each section's performance with its own baseline. It then requires a new whole-page ALL GOOD response covering content, navigation, design and remaining manual findings. No page becomes COMPLETE with unresolved critical failures. Starting the next section is blocked until the active section is accepted; deployment is never part of these commands.

The page packet helper verifies the sealed raw evidence, current source, frozen page plan, first baseline and actual section approvals. It includes the first contemporaneous baseline, final page records, accepted contracts and optional discovery inventory. Attach the actual archive and preserve the independent whole-page response; creating the package does not approve it.

After completion, `post-page-check.mjs` re-runs the full suite and any declared supplemental workflows on the unchanged approved source. It retains the original immutable approved packet and records fresh test evidence separately. Any failure reopens the ledger gate. A successful re-test preserves the actual original visual approval; it does not claim a new reviewer decision or alter the approved evidence.

For pages with the header/search/FAQ/question workflows, declare `interactionProfile` in the page plan and run `node verification/check-page-interactions.mjs page-id` before the final full-page gate. Bind its actual PASS record and sealed hashes into `supplementalInteractionCheck` as shown in p24.json. The packet helper and `complete-page-review.mjs` verify these additional records against the final source, profile and executed definition before packaging or accepting. Do not use the lower-level `verify:page-review` directly when supplemental checks are declared. Other interactions still require their actual page-specific contract tests; this helper does not imply every possible workflow was tested.

Whole-page packets also include preserved results and hash-verified snapshots from earlier failed gates on the same source. The independent reviewer must see a failed run alongside an unchanged-source passing repeat; a repeat does not erase that failure. Document intermittent behavior and diagnostic limits explicitly. Never quietly exempt failed requests or present an unexecuted check as passing.

## After an authorized release

Implementation verification and field outcomes are separate. Record the actual approved release timestamp, exact release revision, changed URLs, GA4 events and Search Console dimensions relevant to the problem. Use comparable date windows and annotate external changes, tracking changes, low traffic and small samples. Evaluate search visibility, engagement, lead activity and conversion behavior without attributing causation to automated scores. Use controlled experiments when practical. Monitoring requires actual available GA4/Search Console data; the framework does not fabricate data or schedule monitoring without a request.

Start a release record from `templates/release-outcomes.json` only after an actual authorized release. Leave missing evidence null or explicitly unavailable; record observed counts, windows, filters and limits rather than converting a local PASS into a field outcome claim.

Tool references: [Playwright network mocking](https://playwright.dev/docs/network), [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse programmatic auditing](https://github.com/GoogleChrome/lighthouse).

The npm verification commands now use `verification/versioned/runner.mjs`. Original harness modules remain unchanged; previously captured sections retain their actual original performance profile and fixture identity. New performance baselines must declare `performance.fixture: 'seeded-v2'`. That profile adds Chromium's tested V8 random seed 42, retains normal motion and the same throttling/cold-cache setup, records calendar season/timezone, and seals the new runner/measurement definitions. A season change during measurement fails. It does not disable or remove production seasonal effects. Profile changes require a fresh pre-edit baseline under a new change ID; earlier metrics are never relabeled or substituted. `npm run test:verification:fixtures` verifies legacy identities, distinct seeded identity/unchanged budgets, unknown-profile rejection, and identical random sequences across fresh Chromium processes with a different-seed negative check.

The versioned baseline gate also rejects unexpected runtime, asset, overflow and workflow failures, even when improvement tests correctly expose a defect. A `BASELINE SAVED` result now requires those regression checks to pass. For explicitly declared static SPA data routes, an HTTP 200 JSON transport abort may be recorded as an expected completed-payload event only when the executed page-specific check verifies the actual H1, title, canonical, intro and every expected section heading, with no document fallback. The original failure remains in `runtime.rawFailedRequests` and the positive proof in `runtime.expectedCompletedDataStreams`; it is also counted in the readable report. Unknown routes, non-200 responses, non-fetch assets, mismatched/missing payloads and other errors remain failures. Fixture tests exercise these rejection paths. Never blanket-ignore ERR_ABORTED or relabel earlier failed evidence.

Capture preparation records each image's original loading policy, then eagerly loads images for screenshots with a bounded wait. Broken or incomplete images still fail asset checks. Lighthouse measures the site's actual lazy-loading policy in a separate fresh browser. The first incomplete S01 baseline is preserved and withdrawn in the ledger; it is not a pre-edit baseline for acceptance.

Capture also visits every main section and the hero card across real animation frames before returning to the top, so content-visibility:auto caches actual sizes. The second S01 attempt was withdrawn after identifying placeholder-based whole-page height differences. Exact pre-edit source restoration was verified; both earlier attempts remain archived.

Prepare the independently reviewable packet with `node verification/package-review.mjs change-id`. This copies immutable actual evidence to a separate directory, preserves full originals, preserves overlapping actual-viewport contextual tiles, and includes source files only when the recovered before-source exactly matches the captured hash. It never sends the packet or manufactures approval. Zip the complete package and use the supported browser file chooser to attach it to the established review conversation; preserve actual receipt and the actual response.

For incremental edits whose pre-edit source contains prior uncommitted accepted changes, run `node verification/save-baseline-source.mjs change-id` after the valid baseline is saved and before editing. It preserves actual working-tree bytes and their source identity; it rejects a changed working tree and existing checkpoints. The section packet helper validates this checkpoint against the captured baseline hash and pre-candidate timestamp if Git cannot provide those exact bytes. Its source diff compares the verified before/after files, so earlier accepted edits are not incorrectly attributed to the current section. This never reconstructs an earlier screenshot or test baseline.

The v3 independent reviewer confirmed source/archive integrity and supported the title-size design, but rejected missing tablet heading and unpainted lower-page context. Captures now scroll only the document window (never nested hidden-overflow containers), record a visible H1 at the page top, and use 900px viewport tiles with 250px overlap while each semantic section is on screen. Extremely tall full-page screenshots are not accepted as complete painted evidence. The actual review response and all withdrawn attempts remain archived.
