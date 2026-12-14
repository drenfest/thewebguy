# Verification infrastructure readiness

Working branch: verification/change-evidence
Starting source commit: 51d9488d41e8753a984ea03447eff35bda81994e
Unrelated initial package/auth dependencies and generated artifacts were preserved. No deployment or production lead submission occurred.

## Executed validation

- npm run test:verification: 17 tests passed (including actual browser red/green fixture, injected regressions, safe form interception, offscreen lazy assets, content-visibility realization, baseline/condition/approval guards, shared-consumer detection, nested-scroll capture protection and overlapping viewport coverage).
- npm run check: 0 errors, 0 warnings on the scoped title-size implementation.
- npm run verify:build: passed with the existing large-content-chunk advisory.
- node scripts/verify-lead-flow.mjs: passed with synthetic environment and mocked delivery/analytics; no real email or analytics request.
- The first live candidate executed the full sitemap checker for 206 routes, targeted keyboard/CTA/form/FAQ checks, accessibility, responsive, asset/JS/link checks, related-consumer captures and three comparable cold-cache Lighthouse runs. All automated change gates passed.
- git diff --check: passed.
- Additional p24 page workflows: 110 executed assertions passed across all four widths, covering desktop/mobile navigation, local search, every FAQ, and intercepted question validation/error/retry/success. Definition/profile/environment/source identity and sealed evidence are recorded in verification-evidence/page-interactions/p24/2026-10-14T08-10-14.532Z/.
- Supplemental evidence validator: actual evidence passed; five rejection checks passed for altered result hash, altered file seal, changed expectations, changed source and an out-of-directory path. Captured evidence was not modified.

## Evidence integrity

Three earlier S01 attempts were withdrawn to correct capture readiness. The actual v3 independent review supported the design but rejected incomplete rendered evidence. Exact original source hashes were restored before taking the fresh v4 baseline. Baselines, candidates and the actual review response remain available; nothing was retroactively replaced.

## First completed page

s01-hero-supporting-heading-v4 on p24 (legacy S01). Immutable contemporaneous baseline and candidate-001 are in verification-evidence/s01-hero-supporting-heading-v4/. p24 is COMPLETE after actual section/page ALL GOOD and a subsequent full-suite re-run plus 110 repeated interaction assertions. The original approved packet and source identity were preserved; post-completion results are separate.
The improvement test fails against the original at 360, 390, 768 and 1440px and passes after reducing only the supporting title scale. Card/media/text/link preservation and functional regression are evaluated independently.
Visual/editorial decision: PASS. The actual matching independent ALL GOOD response was recorded from message `11cf0763-7653-4bc6-ba76-45f8da08b5d5` in the established review conversation. It confirmed archive integrity, corrected tablet/context evidence and improved hierarchy with retained brand/content. The ledger marks this section ACCEPTED; this is not whole-page completion.

## Plan and remaining work

All 58 actual playbook entries are mapped in plan.json. Two pages are complete: p24 and p01. All four p01 Services hub sections have actual matching independent ALL GOOD: specific specialist summaries, the hero catalog action, shared guide preparation advice, and complementary routing panels. All six unique routing destinations survive; the dark primary chooser is unchanged. Earlier guide attempts were withdrawn with exact source restoration; failed results remain failed. The combined page gate had zero failures, actual whole-page ALL GOOD was recorded from message `988eb716-c7fe-4677-8ae1-31718db2b7a8`, and the fresh full-suite plus navigation/search repeat passed. The original approval packet is preserved. p02 WordPress Support is next in the queue and requires its own discovery and fresh baseline. Production smoke checks and Search Console/GA4 outcomes require an approved release.

The original benchmark showed substantial variability on unchanged source during seasonal animation. New explicit seeded normal-motion conditions control the native Chromium random sequence without removing brand effects or relaxing the budget. Original evidence retains its original profile and identity. All 17 core tests and five additional fixture/guard tests pass. Baseline editing is now blocked by unexpected runtime, asset, layout or workflow failures. A declared HTTP 200 JSON transport abort can be recorded separately only after the expected static SPA checkpoints verify with no document fallback and a passing executed assertion. Raw failures and full proof remain visible; unknown or incomplete cases still block. V5's candidate contains one such 360px event. Its actual independent reviewer inspected the evidence and replayed the classifier's positive case plus 17 negative variations; this supports the narrow application-state classification, not successful transport completion. The routing candidate has no such event.

## Limits

Automated checks do not prove persuasion, conversion lift, search ranking improvement, or full WCAG compliance. Pre-existing unrelated axe findings and incomplete/manual findings are preserved in raw snapshots. Actual mobile OS keyboard behavior, screen-reader output, production chat overlap and real customer receipt are not established by these isolated checks.

The review channel inspected the corrected section archive and confirmed all 419 package hashes and 352 actual viewport PNGs. The subsequent actual whole-page ALL GOOD confirmed all 428 page-package hashes and 360 PNGs, sufficient submission-path explanation, proportionate navigation and preserved brand/content. Responses and scope limits are preserved in verification-evidence/reviews/s01-hero-supporting-heading-v4/ and verification-evidence/reviews/page-p24/. The full post-completion suite and 110 repeated additional assertions passed separately. Source and original approved evidence were unchanged; no new visual approval or deployment was claimed by the re-test.
