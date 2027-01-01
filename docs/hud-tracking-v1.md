# TheWebGuy.app integration • tracking v1.0

**Target** · TheWebGuy.app → HUD → Event tracking → original GA4 property. The saved commercial reporting integration designates this property as the primary source. Keep the newer property available for its own historical checks. The corresponding HUD connection IDs, custom dimension registrations, measurement windows and coverage are independent.

## Website project handoff

Use the existing SvelteKit implementation as the emitter. Read `src/lib/analytics.js`, `src/lib/commercial.js`, `src/lib/commercial-events.js`, the observer component, the contact route, inline forms and the contact endpoint together. The analytics module owns the direct Google tag. The commercial module owns visit state, milestones and deduplication. HUD reads GA4 through the property's read-only reporting connection. The verified inquiry gate in the site code is the source of truth for success.

The reference profile is an editable draft. Select the original property, check saved history and press **Review suggested mappings**. Confirm the observed names and save explicitly. A registered dimension confirms reportability. It does not establish that a particular event carried a value.

## Counting contract

| Signal | Interpretation | Goal |
| --- | --- | --- |
| `generate_lead` | One confirmed inquiry after a successful supported mail delivery result, an unseen receipt, duplicate checks and current permission | Primary |
| `contact_form_start` | Real form interaction | Secondary |
| `form_submit_click`, `contact_form_submit` | Button activation and actual attempt | Diagnostic |
| `contact_form_success`, `contact_event` | Application confirmation and mirrored interaction | Diagnostic |
| `journey_inquiry`, `funnel_step` with step `inquiry` | Visit and channel milestones | Diagnostic |
| `cta_lead`, `cta_seen_lead` | Attribution to a CTA, optionally with a previous impression | Diagnostic |
| `journey_qualified`, `commercial_stage` | Behavioral intent | Diagnostic |

Keep the receipt inside the verification code. Send it to neither GA4 nor HUD. The helper excludes unsuccessful, duplicate, unsupported and receipt-less outcomes. Never fire a second lead from a click handler, success page, GTM tag, enhanced form tracking, or a generic event wrapper. Test retry suppression in the browser and at the backend boundary. One distinct converter may have multiple valid inquiries.

Use the private commercial outcomes feed for evidence of reviewed, qualified, won and paid work. Preserve its existing access rules and currency semantics. In particular, a high-intent visit and a sales-qualified inquiry answer different questions. Never put an inquiry identifier, receipt, message body or customer record into GA4 to join them.

## Parameters and coverage

| Context | Parameter contract | Registration and reporting |
| --- | --- | --- |
| Page and acquisition | `page_type`, `content_group`, `landing_page_type`, `session_channel`, `first_channel`, `entry_channel`, `traffic_segment` strings | Use controlled values and the site's existing attribution rules. Keep channel and traffic segment independent. |
| Journey | `entry_path` sanitized route, `entry_channel` categorical string | Keep the entry route safe and stable. Prefer the channel for HUD equality filters. |
| Intent | `intent_stage` and `service_category` strings, `intent_points` integer, `return_visit` flag | Site scoring defines the stage. Use registered classifications for splits. |
| Milestones | `funnel_channel` and `funnel_step` strings | Examples include all, contact, agency and estimate. Select controlled values from the website. |
| CTA | `cta_id`, `cta_type`, `cta_placement`, `cta_section`, `service_category` strings, sanitized `cta_page`, optional `had_impression` flag | Prefer stable explicit IDs for new controls. Keep one identity across exposure, click and attribution. Exposure is optional for a lead. |
| Forms | `form_id`, `funnel_channel`, `service_category` strings, safe field identifier, optional `abandon_reason` | Count the verified event across supported forms. Check both the full contact flow and inline flow. |
| Consumption | `active_seconds` and `scroll_percent` integers, `section_name` string and `section_index` integer | Reading time requires active exposure. Reset the threshold and section state per screen. Use the project's existing 25, 50, 75 and 90 percent thresholds. |
| CTA and commercial detail | `pricing_action`, `work_type` controlled strings | Only send a coded type. Never include a case description, inquiry text, FAQ text or message content. |

Recommended GA4 event dimensions for the commercial reports are `intent_stage`, `service_category`, `traffic_segment`, `funnel_channel`, `funnel_step`, `cta_id`, `cta_page`, `cta_placement`, `entry_path` and `entry_channel`. Additional candidates are `cta_type`, `cta_section`, `form_id` and `abandon_reason`. Check existing registrations and available quota first. The site sanitizer caps the outgoing payload. Check each required parameter on the actual outgoing event, including when UTMs and CTA context are present. Use bounded enumerations and sanitized routes. Exclude private values before adding fields to a tag. Historical data before custom registration may be unavailable.

## Ordered paths

- **Form** · `contact_form_start` → `contact_form_submit` → `generate_lead`. Measures actual submission progression. Deduplicate a successful delivery even if the same attempt produced several other success signals.
- **Commercial journey** · `journey_entry` → `journey_engaged` → `journey_qualified` → `journey_inquiry`. This is one closed route. Direct inquiries and visitors who qualify before engaging can bypass a step and still count toward the primary goal.
- **CTA exposure** · `cta_impression` → `cta_seen_click` → `cta_seen_lead`. This is exposure-associated activity. For one placement, filter all three events on one registered `cta_id` or `cta_placement`. Use separate categories for each value and keep the primary event unfiltered for the whole site.
- **Optional funnel by parameter** · Replace the broad `funnel_step` mapping with separate rules for `funnel_step = start`, `submit` and `inquiry`. Place those categories in order. Use a single parameter per repeated name. For channel-specific step sequences use a site-provided combined categorical field or dedicated names. Selecting a channel on only the final event limits the outcome to that channel.

## Delivery and acceptance

1. Leave `send_page_view` disabled on the manual route emitter. For every SvelteKit navigation including back/forward, inspect a single sanitized view and its referrer. Confirm the property receiving the event from the installed Google tag in Tag Assistant. Avoid loading a second GA4 configuration through GTM.
2. On a clean test profile exercise denied consent, Global Privacy Control, opt-in, withdrawal and restoration. Verify storage cleanup, absence of measurement during denial, no replay of pre-consent interactions and a fresh attribution context after consent.
3. Exercise page navigation, a service page, pricing, an example, active reading, section visibility and returning traffic. Confirm the observed journey milestones and channels. An initially qualified visitor can skip an earlier engagement signal. Compare both segment and entry channel.
4. In a test environment, exercise CTA exposure, a click without exposure and an inquiry with a prior exposure. Check `cta_seen_click` and `cta_seen_lead` only when the source observed the impression. Check that `cta_lead` remains an attribution signal.
5. Exercise an abandoned start, validation failure, delivery error, filtered response, duplicate response, repeated receipt and a verified inquiry. In DebugView expect one `generate_lead` for the verified, unique outcome and zero for every unsuccessful outcome. Confirm the form and CTA diagnostics separately. Use a test mailbox and a test property.
6. In HUD open Event discovery, verify observation dates, registered key events and custom dimensions. Compare unfiltered lead counts with the original GA4 rows. Review the reference draft in the property selector before saving. Measure both periods under one version. Confirm the ordered paths, goal denominators, missing coverage and CTA details against the matching GA4 reports. Exclude legacy dates where the lead trigger had different semantics.
7. Accept production evidence only after a release and a complete reporting window. Record the site release, property, timezone, consent state, QA outcome, definition version, date range and data quality limits. Keep raw visitor material out of the handoff.

## Event manifest

The table below is the source contract at handoff. Website event names are exact. The category label is editable. The tracking version applies to this HUD preset and leaves existing browser payloads compatible.

| Website event | Category | Stage | Goal |
| --- | --- | --- | --- |
| `faq_open` | FAQ expanded | Engagement | none |
| `faq_question_asked` | FAQ requests | Engagement | none |
| `faq_question_rejected` | FAQ rejections | Engagement | none |
| `site_search_result_click` | Search result visits | Engagement | none |
| `outbound_link_click` | Outbound navigation | Engagement | none |
| `cta_click` | CTA links | Commercial interest | none |
| `button_click` | Button clicks | Engagement | none |
| `form_submit_click` | Submit clicks | Initiation | none |
| `contact_event` | Contact diagnostics | Contact intent | none |
| `contact_form_select` | Form selections | Initiation | none |
| `exit_intent_prompt_view` | Exit prompt views | Engagement | none |
| `exit_intent_prompt_close` | Exit prompt closes | Engagement | none |
| `exit_intent_feedback` | Exit responses | Engagement | none |
| `page_exit` | Page exits | Engagement | none |
| `page_transition` | Page transitions | Engagement | none |
| `journey_entry` | Journey entry | Engagement | none |
| `journey_engaged` | Engaged visits | Engagement | none |
| `journey_qualified` | Qualified visits | Commercial interest | none |
| `journey_inquiry` | Inquiry milestone | Success | none |
| `cta_seen_click` | Exposed CTA clicks | Commercial interest | none |
| `cta_seen_lead` | Exposed CTA leads | Success | none |
| `funnel_step` | Funnel milestones | Engagement | none |
| `page_view` | Page view | Engagement | none |
| `active_read` | Active reading | Engagement | none |
| `scroll_depth` | Scroll depth | Engagement | none |
| `section_view` | Section visibility | Engagement | none |
| `internal_link_click` | Navigation | Engagement | none |
| `cta_impression` | CTA exposure | Engagement | none |
| `return_visit` | Returning visitor | Engagement | none |
| `site_search` | Search | Engagement | none |
| `traffic_segment` | Traffic segment | Engagement | none |
| `service_interest` | Service exploration | Commercial interest | none |
| `pricing_interaction` | Pricing | Commercial interest | none |
| `cta_interaction` | CTA interaction | Commercial interest | none |
| `work_example_view` | Work example | Commercial interest | none |
| `commercial_stage` | Intent stage | Commercial interest | none |
| `contact_intent` | Contact intent | Contact intent | none |
| `contact_form_start` | Form started | Initiation | secondary |
| `form_field_focus` | Form progression | Initiation | none |
| `contact_form_submit` | Form submitted | Initiation | none |
| `contact_form_abandon` | Form abandoned | Initiation | none |
| `contact_form_error` | Form errors | Initiation | none |
| `generate_lead` | Verified inquiry | Success | primary |
| `contact_form_success` | Form confirmation | Success | none |
| `cta_lead` | CTA attribution | Success | none |


# HUD website tracking v1.0

**Integration contract · 2027-01-01**

A site can use its existing GA4 names, send a custom event through a tag manager, or export ordered visit data. Start with one objective. Keep the source names stable. Use a HUD mapping to give the event a business meaning. Existing integrations can adopt one signal at a time.

## Event contract

The transport supplies an event name, occurrence time and consent decision. GA4 supplies property time, event counts and reporting identity. For the custom adapter, the visit supplies consent and order and each event supplies a date. Recommended fields below apply when implementing a new signal. HUD also accepts an existing name with no parameters. Use a stable, non-personal code for every string. Integers represent counts, elapsed seconds or percentages. Flags are 0 or 1. Optional context can include `page_type`, `service_category`, `funnel_channel`, `intent_stage`, `entry_channel` and `tracking_version` (string, `1.0`). Omit missing context. Keep analytics separate from contact data.

| Capability and suggested event | Required fields for this signal | Optional fields | Trigger and deduplication boundary |
| --- | --- | --- | --- |
| Page view · `page_view` | Sanitized page identity in the adapter | `page_type`, `content_group` strings | Once per initial document or committed logical screen change. Assign one page-view owner. Strip query, fragment and private route data. |
| Active engagement · `active_read` | `active_seconds` integer | `content_type` string | Visible foreground activity reaches a declared threshold. Fire once per threshold and view. |
| Depth · `scroll_depth` | `scroll_percent` integer | `section_id` string | Cross 25, 50, 75 or 90 percent of scrollable distance once per view. Ignore unscrollable pages. |
| Section · `section_view` | `section_id` string or controlled `section_name` | `section_index` integer | First qualified visibility per section and screen. For a new adapter use 50% for one second while visible. |
| Navigation · `internal_link_click`, `outbound_link_click` | `link_area` string | `link_role` string | One activation, including keyboard. Use a destination class. Remove contact details and queries. |
| Service · `service_interest` | `service_category` string | `intent_stage` string | First qualifying exploration of a service per visit. |
| Pricing · `pricing_interaction` | `pricing_action` string | `service_category` string | Rate view, section exposure or pricing control activation. Deduplicate the same action per screen. |
| Exposure · `cta_impression` | `cta_id` string | `cta_placement`, `cta_type` strings | First qualified visible impression per CTA and screen. Reset observers on navigation. |
| Interaction · `cta_interaction` or `cta_click` | `cta_id` string | `had_impression` flag | One deliberate activation. Choose one canonical click event when both fire. |
| Contact intent · `contact_intent`, `phone_click` | `contact_action` string for a generic contact event | `cta_id` string | Activating a contact route, phone or email. Never transmit the destination address or number. |
| Initiation · `contact_form_start` | `form_id` string | `funnel_channel` string | Once on meaningful focus, input or valid submit attempt per form instance. |
| Progress · `form_field_focus`, `contact_form_select` | `form_id` plus field or step code, strings | `funnel_channel` string | First progression to a field or controlled choice. Exclude values entered by the visitor. |
| Attempt · `contact_form_submit` | `form_id` string | `funnel_channel` string | Once per validated submission attempt, before the response. |
| Abandonment · `contact_form_abandon` | `form_id`, `abandon_reason` strings | `funnel_channel` string | Once after a started, unfinished attempt ends. Suppress after success or while awaiting a response. Treat these as observed exits. |
| Failure · `contact_form_error` | `form_id`, error class strings | Retry flag | Once per failed attempt. Use a small controlled vocabulary. |
| Form confirmation · `contact_form_success` | `form_id` string | Channel code | Once after application acceptance. When it describes the same inquiry as a verified lead, use it for QA only. |
| Confirmed lead · `generate_lead` | Verified receipt gate within the adapter | `form_id`, `funnel_channel`, `service_category` strings, numeric value with ISO currency | Emit once for a backend-confirmed, distinct inquiry. Suppress duplicates, retries and filtered submissions. Keep the receipt private. |
| Confirmed booking · `appointment_confirmed` | `booking_type` string | `service_category` string | Once when the scheduling system accepts a booking. Use a private idempotency key on the server. |
| Completed purchase · `purchase` | Non-personal GA4 `transaction_id`, `currency` string, numeric `value`, `items` array with stable product IDs or names | Numeric `tax`, `shipping` | One paid order per transaction. Reuse the order identity on retry. Keep item payloads and identifiers out of HUD. |
| Returning engagement · `return_visit` | Returning state established with permission | `entry_channel` string | Once per later eligible visit. Clear identifiers on withdrawal. |
| Ordered milestone · `funnel_step` | `funnel_channel`, `funnel_step` strings | Service code | Once per visit, channel and reached step. Preserve occurrence order in the source. |

## Delivery and privacy

Initialize the consent choice before analytics work. Respect the site's applicable consent and privacy signals, stop measurement on revocation, and clear optional attribution state. A GA4 aggregate can include modeled results. HUD cannot determine consent for an individual hit from aggregate reports. Gate collection at the origin. Exclude free text, query strings, full referrers, form values, raw search text, chat content, email, phone, device and customer IDs. Allow only controlled, low-cardinality values. Audit the exact outgoing payload, including automatically added fields.

Use exactly one of the following per action after consent and sanitization.

```js
// Direct Google tag
gtag('event', 'appointment_confirmed', { booking_type: 'consultation' });
```

```js
// GTM custom event trigger
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({event:'appointment_confirmed', booking_type:'consultation'});
```

For GTM, send the event and its fields together. Use a Custom Event trigger, an event name variable and an explicit parameter allowlist per tag. Reset optional values between pushes. Preview in Tag Assistant, verify one network hit in DebugView and check both consent states. Check history navigation for duplicate auto page views and enhanced form measurement. Register categorical fields as event-scoped custom dimensions if they will be used for reporting. Availability begins with registration.

## HUD reporting contract

A raw activity row contains the original event name, count, first and last observed dates, and GA4 key-event activity where available. A mapping contains one exact, case-sensitive name, an optional event parameter and exact value, a category, a stage and a goal role. Several distinct events may map to one category. One rule can supply a step in several funnels. Split one name with different values of the same parameter. Mapping a name twice with overlapping conditions would duplicate occurrences and is rejected.

Choose a primary business outcome and optional secondary goals. A category can be custom, such as Completed booking, Completed purchase, Pricing engagement or Qualified call. A GA4 key-event flag is independent of a HUD goal. A role conversion rate uses distinct eligible converters divided by the period audience, with a single union across qualifying rules. Categories report event occurrences. GA4 aggregate event counts can include repeats. For mirrored events pick one canonical source at collection. For ordered imports use a shared occurrence key for aliases of the same outcome.

A closed funnel starts at step one. Later steps require preceding steps in order. Intermediate unrelated events are permitted. Completion at step i equals reached(i) divided by reached(1). Abandonment from step i to i+1 equals the difference in reached counts divided by reached(i). An empty denominator or missing sequence yields an unavailable rate. A ratio of independent event totals cannot establish sequence. The same definition applies to the comparison period and the selected period.

GA4 comparisons use property-local dates, total users for goal rates and active users from the ordered funnel table. A visit import measures consented visits. GA4 can match across sessions within the date window. An ordered sequence does not prove that multiple events concern the same form instance or the same CTA. For a specific CTA or channel, use matching filters on every relevant step. Numeric parameter comparisons, event-level joins and multi-parameter splits require a source-specific adapter or derived categorical field.

## Guide index

- [GA4 event implementation](https://developers.google.com/analytics/devguides/collection/ga4/events "Sending website events to Google Analytics 4") and [GTM data layer](https://developers.google.com/tag-platform/tag-manager/datalayer "Using the GTM data layer to send event parameters")
- [Data API](https://developers.google.com/analytics/devguides/reporting/data/v1 "Google Analytics Data API reporting") and [property quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas "GA4 Data API report quota limits")
- [Key events](https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1beta/properties.keyEvents/list "List registered GA4 key events") and [custom dimensions](https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1beta/properties.customDimensions/list "List GA4 custom dimensions")
- [Recommended events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events "Google Analytics recommended events and ecommerce parameters"), [event parameters](https://developers.google.com/analytics/devguides/collection/ga4/event-parameters "GA4 event parameter implementation") and [custom definitions](https://support.google.com/analytics/answer/14240153 "Reporting with GA4 custom dimensions and metrics")
- [SPA measurement](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications "Verify single page application tracking in GA4") and [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API "Track viewport visibility with Intersection Observer")
- [Key event setup](https://support.google.com/analytics/answer/13128484 "Configure GA4 key events"), [funnel exploration](https://support.google.com/analytics/answer/9327974 "GA4 ordered funnel exploration"), [funnel reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/funnels "GA4 funnel reports and response data")
- [OAuth](https://developers.google.com/identity/protocols/oauth2/web-server "Web server authorization and refresh tokens"), [consent](https://developers.google.com/tag-platform/security/guides/consent "Configure Google tag consent controls") and [personal data safeguards](https://support.google.com/analytics/answer/6366371 "Avoid personal data in Google Analytics")
- [DebugView](https://support.google.com/analytics/answer/7201382 "Check analytics events and parameters with GA4 DebugView")
