# Commercial measurement at TheWebGuy.app

## Counting rules

HUD defaults to the original property. Compare the second property separately for historical checks. A single Google tag can send the same activity to both. Compare either property with its own history and time zone. Record the change in consent and lead definitions when comparing dates across the release.

The root analytics component loads the Google tag after permission. A Global Privacy Control signal suppresses measurement. SvelteKit supplies the initial page and subsequent route views. Automatic history views are disabled on both streams and the tag configuration uses `send_page_view: false`. Repeated callbacks for the same clean path, anchors and query-only updates reuse the current view. The browser test covers initial entry, a client-side transition and Back.

Use `generate_lead` as the inquiry key event. The contact endpoint must return success through a supported delivery provider with a fresh receipt. Duplicate intake results, bot traps, validation errors and failed deliveries are ineligible. The receipt stays in the application. Historical submit clicks, generic form events and chat openings measure separate actions. A phone link, email link or booking handoff shows intent. Completion requires independent confirmation.

## Intent score

A first visit starts at zero. A returning browser with a permitted first touch less than 90 days old starts at one. A visit expires after 30 minutes without measured activity. Each scoring rule contributes once per visit, even when the same interaction fires again.

| Observed behavior | Points |
| --- | ---: |
| First service route | 2 |
| Pricing page, pricing section or estimate CTA | 3 |
| Portfolio, case study or other work example | 1 |
| At least 15 seconds of active reading | 1 |
| At least 15 seconds of active reading on a service or skill page | 1 additional |
| Form selection | 1 |
| Contact action or supported chat interaction | 4 |
| Form start or attempt | 5 |
| Verified inquiry | Sets conversion directly |

Scores of 0–1 are informational, 2–5 exploratory and 6 or more high intent. A verified inquiry overrides the score. `journey_qualified` includes high-intent visits and verified inquiries that skipped the six-point threshold. For example, a service page and a contact action reach six. ClientOps records actual qualification after review. Reaching several stages in one visit contributes once to each stage reached. A stage distribution therefore has overlapping groups.

Service categories follow the first matching route or coded selection. White-label and agency work take precedence over platform names. Technical SEO, ecommerce, security, performance, AI oversight, maintenance, repairs and WordPress use separate categories. Unrecognized activity stays general.

## Event and parameter inventory

`src/lib/analytics.js` controls the tag, consent, attribution and the delivery gate. `src/lib/commercial.js` holds the classification and score thresholds. `src/lib/commercial-events.js` defines the event contract, session decisions and CTA identity. `src/lib/commercial-observer.js` observes the visible page. The route component owns navigation cleanup.

| Trigger | Events | Fields to inspect |
| --- | --- | --- |
| Arrival, route change and history | `page_view`, `page_transition`, `journey_entry`, `return_visit` | Sanitized location, referrer, page type, entry path and channel |
| Active use and departure | `active_read`, `scroll_depth`, `section_view`, `page_exit`, `journey_engaged` | Active seconds, scroll percentage, section and last visible section |
| Service, price and evidence | `service_interest`, `pricing_interaction`, `work_example_view`, `commercial_stage`, `journey_qualified` | Service category, pricing action, example type, stage and points |
| Search and help | `site_search`, `site_search_result_click`, `faq_open`, `faq_question_asked`, `faq_question_rejected` | Search length, result count, category, FAQ area and topic |
| Links and buttons | `internal_link_click`, `outbound_link_click`, `contact_intent`, `cta_click`, `button_click`, `form_submit_click` | Destination path, area, role and button type |
| Visible CTA and activation | `cta_impression`, `cta_interaction`, `cta_seen_click`, `cta_lead`, `cta_seen_lead` | ID, type, placement, section, page and service |
| Form activity | `contact_form_start`, `form_field_focus`, `contact_form_select`, `contact_form_submit`, `contact_form_error`, `contact_form_abandon`, `contact_form_success` | Form and field IDs, step, service category and route |
| Channel milestones | `funnel_step`, `contact_event`, `live_chat_event`, `generate_lead`, `journey_inquiry` | Funnel channel and step, form, page and coded action |
| Exit prompt and quality | `exit_intent_prompt_view`, `exit_intent_prompt_close`, `exit_intent_feedback`, `traffic_segment` | Coded feedback and technical or behavioral segment |

GA4 reporting uses the event dimensions `intent_stage`, `service_category`, `traffic_segment`, `funnel_channel`, `funnel_step`, `cta_id`, `cta_page`, `cta_placement`, `entry_path` and `entry_channel`. Use the event-scoped names for HUD. Prior visits may lack these fields. HUD checks availability and displays missing coverage.

A foreground, focused tab earns active time for up to 30 seconds following activity. Reading thresholds are 15, 45, 90 and 180 active seconds. Scroll checkpoints are 25%, 50%, 75% and 90%. A CTA must be at least half visible in a visible document for an impression. On each page, count the first impression and first activation per CTA. Use the last eligible non-submit interaction for subsequent attribution.

| HUD rate | Numerator | Denominator |
| --- | --- | --- |
| CTA interaction | Clicks after a recorded impression | Recorded impressions |
| CTA inquiry | Attributed inquiries | CTA interactions |
| Entry conversion | Visits with an inquiry | Visits entering on that page and channel |
| Channel completion | Visits reaching inquiry in that channel | Visits starting in that channel |
| Unfinished forms | Starts less completed visits for the channel | Starts in that channel |
| Sales qualification | Qualified inquiries | Inquiries in the selected creation cohort |

Read visit milestones as groups reaching a step. A visitor can enter midway, change channels or send a second legitimate inquiry. A click may precede the visibility callback. Report observed clicks separately. HUD hides rates with incomplete coverage or a missing denominator.

## Traffic quality and attribution

Use campaign codes for outreach such as `utm_source=partner_newsletter&utm_medium=agency_outreach&utm_campaign=wp_support`. Record the initial campaign, visit entry, referral host and last CTA with permission. A campaign tag of `utm_medium=agency_outreach` distinguishes partner activity from ordinary referrals. Use the classification for paid media, referrals, organic search, social, AI assistants, email and agency outreach when evidence exists. Missing source information falls into Direct. The custom entry channel can differ from GA4 session attribution.

Review the Direct landing page, hostname, device, country and engagement together. Separate explicit staff markers, development hosts, monitor names, declared crawlers and automation indicators such as WebDriver. A declared crawler can misidentify itself. Unclassified traffic includes both people and software. Browser signals cover only consenting visits that execute the tag. Keep short visits in the original totals. No permanent exclusion is part of this release.

For search, review branded, agency, informational, commercial, transactional and irrelevant groups alongside landing pages. Labels use keyword rules. The low-CTR flag requires 100 impressions and a rate below 1%. Emerging queries need at least ten later impressions and 1.5 times the earlier count. A gaining page has more high-intent organic entries in the later half. Check date coverage and rank before acting. Query reporting uses disclosed Search Console rows. Match aggregate pages across sources and keep query text out of visitor and lead records.

## Private outcomes

The site attaches a private submission identifier to intake. ClientOps preserves the first observed date of each stage. Review, qualification, opportunity, estimate, acceptance, won work, active client, completion and payment have separate evidence. Only linked, dated paid invoices in USD or with the default USD currency count as received. The export skips rows flagged as voided, charged back or refunded. Open estimates are pipeline. A sale may precede payment.

HUD groups outcomes by inquiry creation date through the latest successful manual import. The local importer checks the business, primary property, service credentials and outcome identifiers before replacing the previous validated snapshot. Run `php artisan commercial:import` only in the configured local HUD checkout and local database. Outcome access requires a management role. The hosted HUD has no scheduled outcome import.

Keep offline outcomes private. Reconsider Measurement Protocol only with a specific approved use, recorded consent, a permitted analytics identifier, a private idempotency ledger and validation against a test property. Preserve the browser as the sole producer of the online inquiry. The GA4 payload excludes contact fields, receipt IDs, lead IDs, free-form search and message text and invoice details.
