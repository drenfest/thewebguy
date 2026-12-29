import updates from "./editorial-updates.json" with { type: "json" };

export { updates };
export const cleanTitle = (title = "") => title.replace(/\s*\|\s*The Web Guy$/, "");

const workflowFamilies = {
  implementation: { heading: "From an agreed task to checked website output", body: "Agree the requirement, affected pages or templates, scope, cost, and acceptance checks. Implement the approved change. Check the resulting website output and affected user path. Return completion notes and identify dependencies before expanding the work." },
  support: { heading: "A task queue with clear approvals", body: "Agree the next priorities, expected results, cost basis, access, and reviewer. Complete the approved tasks and check the affected pages or workflows. Return a completion record and identify blocked or newly discovered work before adding it to the scope." },
  agency: { heading: "From an assigned brief to agency review", body: "Agree the assigned work, cost, acceptance criteria, reviewer, and communication boundaries. Confirm the working environment and release rules. Implement the approved change, check the affected behavior, and return the work with test notes and any blocker for your agency’s review." },
  automation: { heading: "From a repeated task to a usable tool", body: "Agree the input, expected output, operating requirements, failure behavior, and cost. Build the scoped script, dashboard, or internal tool. Test normal, missing, and invalid inputs. Verify the result and document access, operating instructions, and maintenance boundaries." },
  performance: { heading: "From a measured bottleneck to a checked change", body: "Agree the affected URLs, scope, cost, and comparison method. Collect the relevant loading evidence and available field data. Make the approved asset, script, template, or cache change. Compare the same URLs under recorded test conditions and return the results with remaining platform or third-party limits." },
  measurement: { heading: "From a measurement question to a verified event", body: "Agree the visitor action, success condition, event destination, scope, and cost. Implement the approved measurement or investigate the existing mismatch. Test successful and rejected actions, duplicate firing, and relevant consent states. Return event definitions, test results, and any reporting or provider dependency." },
  storefront: { heading: "From a store requirement to a reviewed change", body: "Agree the platform, affected customer or admin task, cost, and safe testing approach. Make the approved template, product-data, extension, or connected-workflow change. Check the product, cart, order, or reporting path relevant to that scope. Return the work for review with the checks performed and remaining platform dependencies." }
};
const workflowFamilyFor = {
  "wordpress-support":"support", "wordpress-help":"support", "hourly-wordpress-developer":"support", "website-support-for-agencies":"agency",
  "agency-overflow":"agency", "white-label-wordpress-support":"agency", "automation-internal-tools":"automation",
  "site-speed-performance":"performance", "analytics-tracking":"measurement", "conversion-tracking-troubleshooting":"measurement",
  "seo-audit-implementation":"implementation", "technical-seo-developer":"implementation", "schema-implementation-service":"implementation",
  "ecommerce-support":"storefront", "woocommerce-support":"storefront", "shopify-liquid-support":"storefront"
};

// Link only the supplied phrase, keeping the rest of the authored sentence intact.
export function linkedCopy(copy = "", links = []) {
  const parts = [];
  let remaining = copy;
  while (remaining) {
    const match = links.map((link) => ({ ...link, index: remaining.toLowerCase().indexOf(link.text.toLowerCase()) }))
      .filter((link) => link.index >= 0).sort((a, b) => a.index - b.index || b.text.length - a.text.length)[0];
    if (!match) { parts.push(remaining); break; }
    if (match.index) parts.push(remaining.slice(0, match.index));
    parts.push({ text: remaining.slice(match.index, match.index + match.text.length), href: match.href });
    remaining = remaining.slice(match.index + match.text.length);
  }
  return parts;
}

export function applyEditorialService(source) {
  const patch = updates.services[source.slug];
  if (!patch) return source;
  const service = { ...source, sections: source.sections.map((section) => ({ ...section })), faqs: source.faqs?.map((faq) => [...faq]) };
  for (const key of ["intro", "h1", "title", "meta"]) if (patch[key]) service[key] = patch[key];
  service.intake = patch.intake;
  service.workflow = patch.workflow || workflowFamilies[workflowFamilyFor[source.slug]];
  service.evidenceSlugs = patch.links.filter((link) => link.href.startsWith("/fix-notes/")).map((link) => link.href.split("/")[2]);
  if (source.slug === "woocommerce-checkout-error-fix") service.evidenceHeading = "Related WordPress repair examples";
  if (source.slug === "woocommerce-support") service.evidenceHeading = "Related website implementation notes";
  const sections = patch.sections || {};
  const evidenceCopy = sections["Relevant Web Fixes"] || sections["Proof section heading"];
  if (evidenceCopy) {
    const titles = {
      "automation-internal-tools": "Internal-tool example",
      "ecommerce-support": "Storefront implementation example",
      "fix-broken-wordpress-site": "WordPress recovery example",
      "security-hosting-reliability": "Recovery investigation example",
      "shopify-liquid-support": "Shopify theme implementation",
      "technical-seo-developer": "Related implementation note",
      "white-label-wordpress-support": "WordPress build evidence",
      "wordpress-emergency-support": "Relevant recovery notes"
    };
    service.evidenceHeading = titles[source.slug];
    service.evidenceIntro = evidenceCopy.replace(new RegExp(`^${service.evidenceHeading}[: ]+`, "i"), "");
    service.evidenceLinks = patch.links;
  }
  const replace = (pattern, heading, body, links = patch.links) => {
    const index = service.sections.findIndex((section) => pattern.test(section.h2));
    const section = { h2: heading, body, paragraphs: [linkedCopy(body, links)] };
    if (index >= 0) service.sections[index] = section;
    else service.sections.push(section);
  };
  const add = (heading, body) => replace(new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`), heading, body);
  switch (source.slug) {
    case "web-services-automation":
      service.cta = "Request Workflow Automation";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Related internal-tool prototype",heading:"A repeatable operations view tested with mock data",intro:"A recorded dashboard prototype brought role-specific screens, filters, charts, activity and public embeds into a reviewable workflow. It shows interface and workflow implementation before a live-data connection.",items:[{label:"Read the operations prototype note",href:"/fix-notes/built-role-aware-operations-dashboard-prototype/",copy:"The prototype used mock data. It does not establish scheduled production reliability, measured time savings, or live integration receipt."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.relatedIntro = "";
      service.faqs.push(["Who handles schedules, failed runs, and source changes?","The scope identifies where the workflow runs, who owns access, how failures are reported, and what maintenance is included. A successful test run does not establish continuous monitoring or an ongoing support commitment. Provider plans and changing inputs can require separate work."]);
      break;
    case "agency-overflow-developer":
      service.intake = "Send one ticket, the affected URL or repository, the expected result, and the agency reviewer. Add the deadline, available test environment, and release or client-communication boundaries that apply to that ticket.";
      service.sections = service.sections.filter(section=>!/^Agency overflow developer tasks|^What to send before/.test(section.h2));
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"A documented output-review handoff",heading:"Requested site changes returned for review",intro:"The work note records scoped site modifications and checks against the requested output. It illustrates reviewable delivery rather than an unlimited allocation of developer time.",items:[{label:"Read the requested-modifications note",href:"/fix-notes/completed-requested-site-modifications-output-review/",copy:"The recorded change and review state are the evidence. The note does not establish a particular agency arrangement or standard turnaround."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.relatedIntro = "";
      break;
    case "white-label-wordpress-support":
      service.intake = "Start with one WordPress ticket or defined workstream, the expected result, and your agency reviewer. Include the environment and release rules, who may contact the client, and how the handoff should be presented. Access is arranged securely after scoping.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"WordPress build evidence",heading:"Imported content rebuilt as editable WordPress blocks",intro:"The documented rebuild used a custom theme, reusable Gutenberg blocks, imported content and media, and a Vite asset pipeline. It demonstrates the implementation behind an editable WordPress handoff.",items:[{label:"Inspect the reusable-block rebuild",href:"/fix-notes/rebuilt-wordpress-site-from-crawl-into-reusable-blocks/",copy:"This is evidence of WordPress development. It does not identify a white-label contract or claim a standard agency delivery time."}]};
      service.deliveryInWorkflow = false;
      service.limitsInFaq = true;
      service.relatedIntro = "";
      service.faqs.push(["What has to be agreed before the agency handoff?","Confirm the WordPress scope and cost, reviewer, access, staging and release process, client communication, ownership and presentation of the deliverables. Branding, recurring availability and ongoing support are included only as agreed."]);
      break;
    case "website-maintenance-for-agencies":
      service.omitLeadProof = true;
      service.cta = "Request Agency Maintenance";
      service.audienceHeading = "Scheduled upkeep with a record for each client site";
      service.audience = "For an agency's agreed list of sites, update windows and routine checks. Exceptions need to stay visible by site; a failed update or new feature request should not silently become unbounded maintenance work.";
      service.intake = "Send the initial site list, planned checks or updates, preferred timing, and the agency reviewer. Include backup or staging availability and the client actions that matter most. Start with the sites that need the next upkeep pass.";
      service.sections = [{h2:"Keep client sites separate in the maintenance record",cards:[
        ["Before the update window","Identify each site's platform, access, recovery options, agreed changes and important visitor or staff actions."],
        ["During the scoped pass","Apply the approved upkeep and recheck the relevant paths on that site. Record skipped items, errors and provider dependencies."],
        ["At agency review","Return completed work and exceptions by site. Quote deeper repairs and new features separately before adding them to the recurring scope."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.relatedIntro = "";
      service.faqs.push(["Does this include every repair, hosting and incident coverage?","Only the agreed site list, upkeep and checks are included. Recovery access, hosting, subscriptions, monitoring, emergency availability and deeper repairs must be specified. A maintenance record reports what was checked and what still needs a decision."]);
      break;
    case "website-support-for-agencies":
      service.cta = "Request Agency Website Support";
      service.audienceHeading = "A client request your reviewer can accept";
      service.audience = "For mixed website tasks that need implementation inside your agency's process. Assign the next ticket with a desired result and reviewer; keep routine upkeep separate from new features, repairs and launch work.";
      service.intake = "Send one client-site ticket, the URL, desired result, priority and agency reviewer. Include approved copy or designs when relevant, plus staging, release and communication constraints. A broader queue can follow after the first scope is clear.";
      service.sections = [{h2:"Give the next request an acceptance check",cards:[
        ["Content or page work","Supply approved copy or a design reference and identify shared templates. Review the affected page and the relevant phone layout."],
        ["A failed visitor action","Describe the action and expected next step. The check follows the form, button, menu or connected result that the ticket names."],
        ["A handoff for your reviewer","Agree what is ready for review, who approves it and who releases it. Return changed areas, checks, blockers and the next decision."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"A bounded implementation example",heading:"Headings and search metadata updated together",intro:"A documented task updated requested visible headings and search-facing metadata. It shows a concrete item that can be reviewed against supplied wording.",items:[{label:"Read the headings and metadata update",href:"/fix-notes/updated-page-headings-and-search-metadata/",copy:"The note records the implementation. It does not establish measured ranking gains or a recurring agency support contract."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.relatedIntro = "";
      service.faqs.push(["Does support mean unlimited new tasks?","No. Agree the assigned work, cost, priorities, reviewer and approval point. New findings or requests are raised before scope expands; scheduled upkeep, hosting and incident coverage need their own agreed terms."]);
      break;
    case "seo-audit-implementation":
      service.cta = "Request SEO Implementation";
      service.audienceHeading = "Turn approved findings into a checked task list";
      service.audience = "Bring the audit you already have. Each agreed item needs a target URL or template, expected output, and a completion check; strategic questions or new findings can stay separate from the implementation queue.";
      service.sections = [{h2:"Keep the finding attached to the change",cards:[
        ["Prioritize the affected URLs","Identify must-fix findings, relevant pages or templates, platform constraints, and the person who approves the result."],
        ["Define the expected output","Name the redirect destination, canonical rule, heading, markup, crawl control, or internal-link placement the audit calls for."],
        ["Return a completion record","Map each approved item to the change and check performed. Record blocked items and distinguish local review, release, and later search-engine processing."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Implementation verification plan",heading:"Close audit items with evidence from the site",intro:"The checklist should show what changed for the specified URLs, rather than treating a completed spreadsheet row as a search result.",items:[{label:"Website output",copy:"Recheck the agreed response, rendered tag, content, link, or schema at the affected URL and relevant shared template."},{label:"Release state",copy:"Identify whether the change is local, in a review environment, or published. Record access and deployment dependencies."},{label:"External follow-up",copy:"Separate verified implementation from recrawling, indexing, rankings, traffic, and rich-result decisions."}]};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "technical-seo-implementation":
      service.sections = service.sections.filter(section => !/^(SEO audits are useless if nobody implements them|Send the crawl notes, audit spreadsheet, or task list)$/.test(section.h2));
      service.evidenceSlugs = ["implemented-redirect-map-for-reported-broken-urls", "included-article-and-faq-schema-in-static-build-output"];
      service.evidenceHeading = "SEO findings turned into site changes";
      service.evidenceIntro = "These notes document a redirect map and structured-data output, including the checks made after implementation. They record website changes; search-engine indexing and rich-result decisions remain separate.";
      service.readingHeading = "SEO skills and related reading";
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [
        ["Can you work from our existing SEO audit?", "Yes. Send the site URL, audit or task list, priority URLs, and acceptance checks. We agree the implementation scope and cost before paid work begins. Findings that require a larger change are raised before expanding the scope."],
        ["What is checked after the SEO changes?", "The agreed URLs or templates are rechecked for the relevant output: headings, metadata, redirects, internal links, structured data, or crawl signals. The handoff records what changed, which checks ran, and any access or platform limits."],
        ["Will implementation guarantee rankings or rich results?", "No. Correct site output does not guarantee indexing, rankings, traffic, or a rich result. Search engines decide those outcomes; the completion notes distinguish verified site changes from external decisions."]
      ];
      break;
    case "landing-pages":
      service.sections = service.sections.filter(section => !/^(Landing pages for real offers|Landing page work usually connects here)$/.test(section.h2));
      service.evidenceSlugs = ["built-accessible-service-page-custom-imagery-schema"];
      service.evidenceHeading = "A service page prepared for client review";
      service.evidenceIntro = "The work note records a complete service-page draft with custom imagery, process details, FAQs, and structured data. It identifies the accessibility checks and keeps the unpublished review draft distinct from a live release.";
      service.readingHeading = "Page launch skills and checklists";
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [
        ["What should I have ready for a landing page?", "Send the offer, audience, desired action, existing site, available copy and assets, and target launch date. Include the form destination and tracking needs if defined. The quote identifies missing inputs and agrees scope and cost before paid work starts."],
        ["Does the page have to use a new platform?", "No. The build should fit the existing site and editing needs. WordPress, static pages, or a small front-end component can each fit; the approach is agreed during scoping."],
        ["What happens before the page goes live?", "The agreed layout, links, mobile behavior, form path, and scoped measurement are checked before the page goes to review. Completion notes identify remaining assets, access, or provider dependencies. Approval and release responsibilities are agreed in advance; a review draft is not a published page."]
      ];
      break;
    case "analytics-tracking":
      service.sections = service.sections.filter(section => !/^(When your data cannot be trusted|Tracking problems usually connect to|Install, troubleshoot, and verify)$/.test(section.h2));
      service.evidenceSlugs = ["added-form-success-redirect-and-confirmation-page", "aligned-conversion-pixels-with-different-form-confirmations"];
      service.evidenceHeading = "Measurement tied to the actual action";
      service.evidenceIntro = "A form confirmation and an off-site quote link require different evidence. These notes distinguish a completed site action from an outbound intent signal and record what the implementation could verify.";
      service.readingHeading = "Tracking troubleshooting guides and skills";
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [
        ["Can you repair an existing GA4 or GTM setup?", "Yes. Send the site URL, the action you want measured, where the result should appear, and a redacted example of the mismatch. We agree the investigation or implementation scope and cost before paid work begins."],
        ["Does a fired event prove a lead arrived?", "No. A browser event, an analytics receipt, and a created lead or delivered inquiry are separate checkpoints. The measurement should use the agreed success condition, and the handoff states which checkpoints were actually verified."],
        ["What do the tracking checks cover?", "The agreed action is tested for successful and rejected attempts, duplicate firing, and relevant consent states. The handoff includes event definitions, test results, and any provider or reporting dependency. Submitted names, email addresses, and phone numbers do not belong in ordinary analytics events."]
      ];
      break;
    case "technical-seo-developer":
      replace(/Internal-link and cannibalization/, "What to include in an SEO development brief", sections['Entire “Internal-link and cannibalization checks” section'].replace(/^What to include in an SEO development brief /, ""));
      service.sections = service.sections.map((section) => section.cards ? { ...section, cards: section.cards.map((card, index) => section.h2.includes("Examples of SEO") && index === 1 ? [card[0], card[1].replace(/Result:[\s\S]*$/, sections["Second implementation example"]), ...card.slice(2)] : card) } : section);
      service.sections = service.sections.filter(section=>!/^How to hand off/.test(section.h2));
      service.sections = service.sections.map(section=>section.h2.includes("Examples of SEO") ? {...section,intro:"These are implementation approaches and acceptance checks, not separate reported client results.",cards:section.cards.map(card=>[card[0],card[1].replace("Result: the recommendations become crawlable live changes instead of a handoff backlog.","Check: verify the agreed output at the affected URLs and record its release state.").replace("Result: the SEO issue is fixed at the layer causing it instead of patched in copy only.","Check: compare the affected route's rendered HTML, metadata, canonical, and schema with the agreed requirements."),...card.slice(2)])} : section);
      service.intake = "Send the affected URLs or templates, the expected output, and the audit or requirement behind the change. Include platform, access and release constraints, priority order, and the reviewer. Target-query or crawl evidence helps when it is relevant.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Recorded template and data work",heading:"One shared source for repeated business facts",intro:"A pull-request review changed footer, contact-page, and LocalBusiness output to consume shared site data, and generated FAQ schema from the visible answers. This is a code-level implementation example with static checks and generated-page review.",items:[{label:"Inspect the implementation note",href:"/fix-notes/centralized-business-data-faq-schema-pull-request-review/",copy:"The recorded result concerns consistent website output. It does not establish ranking, indexing, or traffic gains."}]};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "shopify-liquid-support":
      service.audienceHeading = "Change the storefront within the theme you use";
      service.audience = "Start with the product, collection, section, or navigation behavior you need changed. The current theme, app dependencies, and Shopify’s supported interfaces determine the implementation and the checks.";
      service.cta = "Request Shopify Liquid Help";
      service.intake = "Send the affected storefront URL, desired behavior, current theme, and relevant apps if known. Add screenshots, the expected result, and any deadline. Theme access and a safe review or release path are agreed during scoping.";
      service.showTaskSections = true;
      service.sections = [{h2:"Shopify changes that can be scoped",cards:[
        ["Sections and Liquid templates","Change reusable sections, product or collection templates, navigation, and visible storefront details within the existing theme."],
        ["Theme assets and app behavior","Inspect styles, scripts, app embeds, and image loading when they affect the agreed page or interaction. Required apps stay part of the testing plan."],
        ["Product, cart, and measurement checks","Check the affected product or cart behavior after a theme change. Schema, tracking, or a connection to another system is included when agreed in the scope."]
      ]}];
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Shopify staging example",heading:"Theme loading changes checked against store behavior",intro:"A staging theme deferred non-critical loaders, adjusted stylesheet delivery, and added image priority hints. The note records checks of product, cart, and delivery-field behavior after those changes.",items:[{label:"Read the Shopify staging note",href:"/fix-notes/optimized-shopify-theme-page-speed-core-web-vitals/",copy:"This records implementation and behavior checks on a staging theme. It does not establish a live release, revenue gain, or a measured conversion lift."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [["How is theme work reviewed safely?","The quote agrees the working theme or test environment, affected interactions, approval point, and release responsibility. Product, cart, or other relevant behavior is checked within scope before the change is handed over for review."],["What if an app or Shopify restriction blocks the change?","The limitation and available options are explained before scope expands. App access, provider plans, and supported interfaces can affect feasibility. Scope and cost are agreed before paid investigation or implementation begins."]];
      break;
    case "agency-overflow":
      replace(/Agency overflow usually touches/, "Choose the agency support path", sections['Section beginning “Agency overflow usually touches these lanes”'].replace(/^Choose the agency support path /, ""));
      service.intro = "Have one client-site ticket that needs a developer? Hand off a WordPress change, an SEO implementation task, a landing page, or a technical fix. I work within your agency’s review and communication process, with scope and cost agreed before paid work starts.";
      service.cta = "Discuss One Client Ticket";
      service.intake = "Start with one client-site URL and the change or problem you need handled. Add the deadline and reviewer if you know them. Access, release rules, and client-communication boundaries can be confirmed when the task is scoped.";
      service.sections = service.sections.filter(section => !/Overflow work without hiring|Communication expectations/.test(section.h2)).map(section => section.h2 === "Agency handoff details that keep work moving" ? {
        h2: "From your ticket to your reviewer",
        body: "Once the first task is a fit, agree how the work moves through your existing delivery process.",
        bullets: ["Confirm staging, production, repository, and access boundaries before implementation.", "Agree acceptance checks and who approves a release; client communication stays with the agreed owner.", "Return the change with test notes, unresolved dependencies, and the next decision your reviewer needs."]
      } : section);
      service.evidenceSlugs = ["rebuilt-wordpress-site-from-crawl-into-reusable-blocks", "prepared-supplied-article-with-seo-fields-for-review"];
      service.evidenceHeading = "Implementation and review examples";
      service.evidenceIntro = "These work notes show the kinds of deliverables and review boundaries an agency can evaluate. They are implementation examples, not a claim that the named work was delivered under a particular agency arrangement.";
      service.faqs = [
        ["What should I send for the first ticket?", "Send one client-site URL and the change or problem you need handled. Add the deadline and reviewer if known. Access, release rules, and client-communication boundaries can be confirmed during scoping."],
        ["What does agency overflow cost?", "Request a free quote for the ticket. Scope and cost are agreed before paid investigation or implementation begins; additional findings are raised before expanding the work."]
      ];
      break;
    case "ecommerce-support":
      service.audience = sections["Fit-section opening"];
      service.audienceHeading = "Choose the store task and platform";
      service.intake = "Send the store URL, platform, affected product or customer action, and the change you need. Note whether this is a storefront, product-data, checkout, tracking, or connected-system task, plus any deadline.";
      service.sections = service.sections.filter(section => !/^(Ecommerce issues The Web Guy helps with|Ecommerce cleanup connects to|Conversion and UX fixes)$/.test(section.h2));
      service.sections[0].h2 = "Find the right ecommerce support path";
      service.sections[0].cards = service.sections[0].cards.map(card => {
        const routes = {"Shopify and Liquid":"/services/shopify-liquid-support/", "WooCommerce":"/services/woocommerce-support/", "Product data":"/skills/google-merchant-center-product-data/", "Merchant Center and schema":"/skills/schema-structured-data/", "Tracking and integrations":"/services/analytics-tracking/"};
        return card[0] === 'BigCommerce' ? card : [...card.slice(0,2), routes[card[0]], `View ${card[0]} support`];
      });
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Storefront example",heading:"Theme work checked against product and cart behavior",intro:"A Shopify release used the current theme, adjusted image and app loading, checked product and cart paths, and retained a rollback theme. The note reports lab results under its recorded conditions; it does not establish a sales lift.",items:[{label:"Read the Shopify theme release",href:"/fix-notes/turned-shopify-speed-audit-verified-theme-release/",copy:"See the implementation, release checks, reported tests, and rollback context."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.readingHeading = "Store troubleshooting guides";
      service.faqs = [["Should I use this page or the platform-specific service?","Use Shopify Liquid Support or WooCommerce Support when the platform and task are clear. Start here when the request spans product data, feeds, measurement, or more than one system. A BigCommerce task can also be scoped from the affected page and behavior."],["Can you help when checkout works but reporting is wrong?","Yes. Identify the order or action and the report that disagrees, using redacted examples. Tracking and integration checks are scoped separately from proving the underlying order or inquiry was created."],["What is agreed before store work starts?","The affected platform, tasks, access, cost, testing environment, and approval point. Required apps, payment or shipping dependencies, and a safe way to check the customer path are identified before implementation. Full enterprise ecommerce consulting is outside this service."]];
      break;
    case "security-hosting-reliability":
      service.audience = sections["Fit-section opening"];
      service.audienceHeading = "Troubleshoot the website and its hosting layers";
      service.intake = "Send the affected URL or hostname, the error or unavailable action, when it started, and any recent hosting, DNS, SSL, plugin, or cache change. Note which admin access and recovery options are still available. Arrange credentials securely after contact.";
      service.sections = service.sections.filter(section => !/^(Keep the site stable|Reliability issues usually connect to|What this service is not)$/.test(section.h2));
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Recorded recovery work",heading:"A warning traced beyond the WordPress files",intro:"A deceptive-page warning persisted after obvious infected files had been neutralized. The investigation preserved evidence and found an obfuscated database payload; the cleanup removed that payload and validated core and supported plugin files.",items:[{label:"Read the database-payload investigation",href:"/fix-notes/traced-deceptive-page-warning-obfuscated-database-payload/",copy:"The note records the inspected layers, preservation steps, scoped cleanup, and remaining monitoring questions. It does not promise permanent protection."}]};
      service.workflow = {heading:"Agree the recovery path before making the change",body:"Review the failure, available access, recent changes, and recovery options. Agree the investigation or repair scope and cost, preserve relevant evidence, make the approved change, and check the affected site behavior. Return the checks, unresolved dependencies, and any separately scoped hardening or monitoring work."};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [["What kind of reliability work is covered?","Practical website support for hosting, DNS, SSL, caching, WordPress files, backups, access, and agreed hardening changes. This is not enterprise security consulting, major-breach incident response, or a guarantee of complete protection."],["Can you work when some access is unavailable?","Describe which public pages and administrative systems still work. Available access and recovery options determine the next step. Any paid investigation, repair scope, and cost are agreed before work starts."],["Does cleanup include ongoing monitoring?","Only when it is explicitly included in the agreement. Completion notes distinguish the checks performed from provider decisions, future recurrence, or separately scoped monitoring and support."]];
      break;
    case "react-static-sites":
      service.sections = service.sections.map((section) => section.body?.includes("If the site needs a CMS") ? { ...section, body: section.body.replace(/If the site needs a CMS[^.!?]*[.!?]/, sections["Architecture-fit paragraph"]) } : section);
      service.sections = service.sections.filter(section => !/^(Lightweight front-end work|Front-end work connects to)$/.test(section.h2));
      service.intake = "Send the site or preview URL, the page or component you need changed, and the expected behavior. Include the repository, framework, hosting target, and deadline if known. Arrange private access securely after contact.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Hosting matched to the build",heading:"A Next.js app prepared for static hosting",intro:"Server-only routes and private-key integrations did not fit the destination. The refactor configured static export, removed unsupported dependencies, and made the external form endpoint and missing-endpoint errors explicit.",items:[{label:"Read the static-hosting refactor",href:"/fix-notes/refactored-nextjs-site-static-hosting/",copy:"The note records build-output and form-path work. External lead delivery and endpoint monitoring remain separate dependencies."}]};
      service.limitsInFaq = true;
      service.deliveryInWorkflow = true;
      service.faqs = [["Can you fix a component without rebuilding the site?","Yes, when the existing structure supports the required behavior. Send the affected page or component and expected result. We agree the change, acceptance checks, scope, and cost before paid work begins."],["Can a static site include forms or dynamic features?","Yes, with an appropriate external endpoint or service. Private credentials and server-only behavior cannot run in a static browser bundle. Editing, commerce, authentication, and hosting requirements guide the architecture before it is scoped."],["What is checked before handoff?","The agreed pages, responsive interactions, links, forms, and production build are checked. Completion notes distinguish local or preview checks from deployment and external-service verification, and record any remaining dependency."]];
      break;
    case "automation-internal-tools":
      service.sections = service.sections.filter(section => !/^(Stop repeating the same web tasks manually|Automation projects often start from)$/.test(section.h2));
      service.intake = "Describe one task your team repeats, the input you start with, and the output or decision you need. Include a redacted example, how often it runs, who uses it, and the current tools if known.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Review the workflow first",heading:"An operations dashboard built with mock data",intro:"Role-specific screens, filters, charts, activity views, and public embeds made the proposed workflow reviewable before a live-data connection. Shared components and installation notes supported the prototype handoff.",items:[{label:"Inspect the dashboard prototype note",href:"/fix-notes/built-role-aware-operations-dashboard-prototype/",copy:"This was a prototype with mock data. The note does not establish live integration reliability or measured time savings."}]};
      service.limitsInFaq = true;
      service.deliveryInWorkflow = true;
      service.faqs = [["What is enough to scope the first tool?","Start with one repeated task, a redacted input example, the expected output, frequency, and the person who reviews the result. We agree scope and cost before paid work starts; a script or process change may fit better than a dashboard."],["How is an automation checked?","The agreed workflow is tested with normal, missing, and invalid inputs. Checks should inspect the resulting data or action, not just whether the job ran. The handoff records the tests, failure behavior, operating instructions, and unresolved dependencies."],["Does the build include hosting and ongoing monitoring?","Only when explicitly included in the scope. Scheduling, access, provider plans, alerts, hosting, and maintenance ownership need to be agreed. A working prototype or one successful run does not establish ongoing production reliability."]];
      break;
    case "ai-built-website-cleanup":
      service.sections = service.sections.filter(section => !/^(AI-built website examples I can review|Common vibe-code failure patterns|AI can build fast\. Cleanup still takes judgment\.|AI tools this work can support)$/.test(section.h2));
      service.audienceItems = ["The preview looks finished, but an important visitor action fails.","The site works locally and breaks after deployment.","Repeated prompted edits have made the code difficult to change."];
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Recorded cleanup work",heading:"A generated page made easier to use and maintain",intro:"The cleanup kept the useful generated output, simplified repeated sections, corrected headings and mobile spacing, and connected the page to relevant service paths.",items:[{label:"Read the page-cleanup note",href:"/fix-notes/cleaned-up-ai-built-page-easier-to-use-maintain/",copy:"The recorded checks concern hierarchy, mobile stacking, repetition, and links. They do not establish form delivery, analytics accuracy, or a complete security review."}]};
      service.workflow = {heading:"From a failing build to a checked change",body:"Start with the URL, symptom, and expected behavior. Agree the paid investigation or cleanup scope, cost, working environment, and reviewer. Reproduce the failure, preserve useful existing code, make the approved changes, and retest the affected routes or actions. Return verification notes, release requirements, and remaining dependencies before expanding the work."};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      break;
    case "fix-wordpress-issue":
      service.faqHeading = "Questions about fixing a WordPress issue";
      service.relatedIntro = "";
      service.faqs = service.faqs.map((faq) => faq[0] === "Can this be a one-off task?" ? ["What if the issue turns out to need a larger change?", sections.FAQ.replace(/^What if the issue turns out to need a larger change\? /, "")] : faq);
      service.cta = "Request a WordPress Fix";
      service.audienceHeading = "Give one repair a clear finish line";
      service.audience = "For a specific page, control, or feature that no longer does what you need. The request can stay focused on that behavior, with investigation agreed separately when the cause is still unknown.";
      service.intake = "Send the affected URL, the steps that show the issue, and what should happen instead. Include your device or login state if it changes the result, the last known working state, and any deadline.";
      service.sections = [{h2:"Define what should work after the repair",
        afterHeading: "How to check a repaired booking button",
        afterParagraphs: [
          "Suppose the Book an Appointment button opens the calendar while you’re signed in to WordPress, but does nothing for visitors. Send the page URL and tell me which calendar should open.",
          "To check the fix, open the public page in a private window on your phone and computer. Tap the button and choose an available date. If the right calendar opens and shows the times for that date, you can verify the repair without making a booking."
        ],
        cards:[
        ["A page that displays correctly","Identify the clipped text, missing section, broken layout, or phone viewport. Check the same page and screen state after the approved change."],
        ["A control that completes its action","Describe the button, menu, form, or widget and its expected next step. A changed appearance alone does not establish that the action works."],
        ["A result you can review","Agree the affected behavior, acceptance checks, and reviewer. If the first finding calls for a larger repair, review that scope before adding work."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"A bounded WordPress repair",heading:"Missing content traced to full-screen scrolling",intro:"Theme row behavior, anchors, overflow rules, and optimization layers were investigated on a controlled duplicate page. The repair restored predictable section scrolling and content visibility before the version was presented for review.",items:[{label:"Read the scrolling and overflow repair",href:"/fix-notes/repaired-full-screen-section-scrolling-theme-overflow/",copy:"The note records the controlled test and review state. It does not establish a live release or a measured conversion gain."}]};
      service.workflow = {heading:"Retest the behavior that defined the task",body:"Agree whether the first paid task is investigation or a defined repair, with scope and cost confirmed first. Reproduce the affected action, make the approved change, and run the agreed acceptance checks in the relevant visitor state. Return the change, test notes, and any remaining blocker; expand the work only after approval."};
      service.limitsInFaq = true;
      service.deliveryInWorkflow = true;
      break;
    case "fix-broken-wordpress-site":
      service.sections = service.sections.filter(section=>!/^Broken WordPress problems|^How to hand off/.test(section.h2));
      service.intake = "Send the affected URL, which visitor or staff action is blocked, when it began, and whether the public site, WordPress admin, or both still work. Include recent changes and available recovery options if known. Arrange private access securely after contact.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Recovery with a recorded limit",heading:"CMS access restored after a cache-plugin critical error",intro:"The failing cache-plugin path was removed from the active runtime so WordPress and CMS access returned. That restored access was a recovery result; the removed optimization behavior still needed a compatible replacement.",items:[{label:"Read the critical-error recovery note",href:"/fix-notes/fixed-wordpress-critical-error-caused-cache-plugin/",copy:"The case distinguishes access recovery from completing every optimization or follow-up task."}]};
      service.guideDetail = undefined;
      service.workflow = {heading:"Triage the impact and protect the recovery path",body:"Confirm what is unavailable, the recent changes, available access, and recovery options. Agree the paid investigation or repair scope and cost before technical work. Preserve relevant evidence, make the approved change, and recheck the public pages or staff workflow that failed. Report restored behavior, unresolved dependencies, and separately scoped follow-up rather than treating access recovery as a complete site cleanup."};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      break;
    case "wordpress-white-screen-of-death-fix":
      service.cta = "Request White Screen Help";
      service.audienceHeading = "A blank screen is a symptom to investigate";
      service.audience = "For a public page, WordPress admin screen, or both that return a blank result or critical error. The affected request, available logs, recent changes, and recovery access determine the next step.";
      service.sections = [{h2:"Start with the failed request and available access",cards:[
        ["Which screen fails?","Record the exact URL and whether it affects visitors, logged-in users, WordPress admin, or every request. Include the error text and approximate start time if available."],
        ["What changed near the failure?","Review relevant plugin, theme, WordPress, PHP, hosting, and deployment changes alongside error logs. Timing is evidence to investigate, not proof of a particular cause."],
        ["What recovery options remain?","Confirm available administrative or hosting access, backups, and a controlled testing approach. Review the consequences before restoring older data or changing the live runtime."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Blank-screen verification plan",heading:"Check returned access and the pages that failed",intro:"These are checks to agree for your failure, not a diagnosis from the appearance of a blank page. A repair should be verified against the affected request and the available error evidence.",items:[{label:"Before changing the runtime",copy:"Record the failed response, relevant log entry or error, recent changes, and safe recovery options."},{label:"After the approved repair",copy:"Revisit the failed public or admin URL and the relevant staff or visitor action. Check for repeat errors under the agreed conditions."},{label:"What the result establishes",copy:"Separate restored access from provider dependencies, replacement functionality, and remaining repairs. A loaded login page alone does not establish full site recovery."}]};
      service.workflow = {heading:"Use error evidence to choose a controlled repair",body:"Agree available access, the investigation scope, recovery approach, and cost. Inspect the failed request and relevant logs, test the suspected cause using the agreed method, and make the approved repair. Recheck the original failure and relevant nearby behavior. Return the evidence, changed files or settings, and remaining dependencies before proposing more work."};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      break;
    case "wordpress-website-support":
      service.cta = "Request WordPress Support";
      service.audienceHeading = "A changing task list inside your existing site";
      service.audience = "For a business site whose next job may be a page edit, a form repair, or a technical cleanup. Agree the next priorities and reviewer so each request has an expected result and a clear completion note.";
      service.intake = "Send the WordPress site and your next few tasks, in priority order. Add the expected result, deadline, and reviewer for each item if known. Routine update checks and issues that need diagnosis can be scoped separately.";
      service.sections = [{h2:"Keep each request visible and reviewable",cards:[
        ["Page and content changes","Supply the affected page and approved copy, images, links, or template change. Check the public result and its phone layout before closing the item."],
        ["Repairs in the current setup","Describe the form, layout, plugin, or theme behavior that fails. If the cause is unclear, agree an investigation before treating the request as a defined edit."],
        ["A queue that changes with your site","Prioritize the next items, confirm who approves them, and review completion notes. Scheduled updates and routine checks can have their own maintenance scope.","/services/wordpress-maintenance/","Plan scheduled WordPress upkeep"]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"A completed WordPress content task",heading:"An author profile linked from an existing team section",intro:"The task added an approved profile page and connected it from the existing team content. The work note records the page structure, profile content, and internal link as an inspectable result.",items:[{label:"Read the author-profile update",href:"/fix-notes/added-linked-author-profile-to-existing-team-section/",copy:"Evidence of a specific completed task. It does not establish a monthly support contract or a response-time commitment."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      break;
    case "wordpress-maintenance":
      service.cta = "Request WordPress Maintenance";
      service.audienceHeading = "Plan an update pass before problems accumulate";
      service.audience = "For an existing WordPress site that needs scheduled attention to plugins, themes, and routine checks. Define the update list, available recovery options, and critical pages or actions to review before changes begin.";
      service.intake = "Send the site URL, the updates or routine checks you need, and the timing you want to discuss. Note available backups, staging, and the form or other critical action that must keep working. Do not include passwords.";
      service.sections = [{h2:"Define what the maintenance pass covers",cards:[
        ["Review updates and recovery options","Confirm which plugin, theme, and content updates are included. Review available backups, staging, access, and the agreed way back before making changes."],
        ["Check the affected visitor paths","Inspect the relevant public pages and critical actions after the approved work. A completed update screen alone does not show that a form, menu, or layout still works."],
        ["Separate upkeep from a new failure","Record completed updates and checks. If a failure needs diagnosis or a larger repair, explain that finding and agree additional scope before proceeding.","/services/wordpress-troubleshooting/","Scope a separate investigation"]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Verification plan",heading:"Compare the site before and after the update pass",intro:"These are checks to agree for your site, not a claim about a completed maintenance contract. The useful record ties the update list to what visitors and editors need to do.",items:[{label:"Record the starting state",copy:"List included updates, available recovery options, and relevant page or form behavior."},{label:"Recheck after the approved work",copy:"Compare the affected pages and actions in the agreed environment; identify any host, cache, or provider dependency."},{label:"Return the maintenance record",copy:"State what changed, which checks passed, and which repairs or monitoring arrangements still need separate approval."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [["Is this scheduled upkeep or ongoing task support?","A maintenance pass covers the agreed update list and routine checks. A changing queue of page edits, feature requests, and repairs fits WordPress website support. Timing and recurring arrangements are agreed for your site."],["Are backups, hosting, and monitoring included?","Only when the agreement explicitly includes them. Available backups and recovery options are reviewed before risky changes. Provider subscriptions, hosting responsibility, restoration work, monitoring, and emergency coverage need clear ownership."],["What does it cost?","Request a free quote. The included sites, updates, checks, timing, access requirements, and cost are agreed before paid work begins."]];
      break;
    case "woocommerce-checkout-error-fix":
      service.sections = service.sections.filter(section=>!/^WooCommerce checkout symptoms|^How to hand off/.test(section.h2));
      service.intake = "Send the store URL, exact error, checkout step, and time it occurred. Include the affected product, payment or shipping method, recent changes, and whether an order was created. Leave out customer and payment details.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Cart-to-order verification plan",heading:"Check the order result as well as the checkout screen",intro:"This is the path to agree for a checkout investigation, not a documented WooCommerce repair result. Use an approved test environment and provider test mode where available, with customer notifications controlled.",items:[{label:"Cart and checkout request",copy:"Reproduce the relevant product, cart, address, shipping, tax, and coupon steps. Record the failed request or exact message and timestamp."},{label:"Payment response and order state",copy:"Compare the gateway response with the resulting order, thank-you state, and agreed notification checks. A successful-looking screen alone does not prove the expected order was created."},{label:"Measurement after order verification",copy:"Where included, compare transaction IDs, revenue, product data, and duplicate purchase events against the verified test-order result. Provider receipt and reporting remain separate checkpoints."}]};
      service.workflow = {heading:"Agree a safe checkout investigation",body:"Confirm the failure, urgency, access, testing environment, recovery path, scope, and cost. Reproduce the relevant checkout step without assuming permission for a live charge or customer email. Make the approved change and retest the affected cart-to-order path. Return the evidence, remaining dependencies, and any separately scoped tracking work."};
      service.limitsInFaq = true;
      service.deliveryInWorkflow = true;
      break;
    case "wordpress-help":
      service.cta = "Request WordPress Help";
      service.audienceHeading = "Describe the task in your own words";
      service.sections = [{h2:"Choose the next step from what you can see",cards:[
        ["An edit you can describe","Send the page and the text, image, link, or layout change you need. Include the approved replacement material when you have it."],
        ["Something stopped working","Show the affected page, what happens now, and what should happen instead. Add when it started or the last change you remember; you do not need to identify the cause."],
        ["Several tasks are waiting","Start with the next few priorities and the person who reviews changes. The quote separates clear edits from issues that need paid investigation.","/services/wordpress-website-support/","Discuss an existing-site task list"]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"A small task with a visible result",heading:"Approved contact details added to a footer",intro:"A short request can have a clear finish line. This website update added an approved business address to the footer and checked the resulting public contact information.",items:[{label:"Read the footer-update note",href:"/fix-notes/added-approved-business-address-to-footer/",copy:"A related content-update example, not a claim that every WordPress problem is a quick edit. Diagnosis and wider work are scoped separately."}]};
      service.workflow = {heading:"From your description to an agreed next step",body:"Review the page, request, expected result, and access limits. Separate a defined edit from an issue that needs investigation, then agree the paid scope and cost. Make the approved change and check the affected page or action. Return completion notes and any unresolved dependency before adding more work."};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      break;
    case "wordpress-emergency-support":
      service.intake = "Send the affected URL, what is unavailable, when the failure started, and any recent change. Note whether WordPress or hosting access still works and which customer or staff action is blocked. Arrange credentials securely after contact.";
      service.evidenceIntro = "These recovery notes cover a cache-plugin critical error that blocked CMS access and a deceptive-page warning traced to a database payload.";
      break;
    case "wordpress-support":
      replace(/When hourly or project/, "When hourly or project-based WordPress help makes sense", sections["Hourly or project-based fit paragraph"]);
      service.intro = "Need page edits, builder cleanup, plugin troubleshooting, or SEO changes in an existing WordPress site? Send the URL and your task list. I scope the next priorities, make approved changes, and check the affected pages or workflows.";
      service.sections = service.sections.filter(section => !/WordPress help without the runaround|When hourly or project-based WordPress help/.test(section.h2));
      service.evidenceSlugs = ["rebuilt-wordpress-site-from-crawl-into-reusable-blocks", "fixed-wordpress-critical-error-caused-cache-plugin"];
      service.evidenceHeading = "WordPress changes you can inspect";
      service.evidenceIntro = "One note shows an editable theme and block structure; the other records recovery from a cache-plugin error. They show different kinds of WordPress work and the checks recorded for each.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Work inside WordPress",heading:"An existing site rebuilt into editable blocks",intro:"Crawled content was moved into a WordPress theme with reusable Gutenberg sections and organized content types. The result was an editable content model for future page work, with the implementation recorded in the work note.",items:[{label:"Read the WordPress rebuild note",href:"/fix-notes/rebuilt-wordpress-site-from-crawl-into-reusable-blocks/",copy:"Inspect the theme, block structure, import work, and recorded checks."}]};
      service.limitsInFaq = true;
      service.deliveryInWorkflow = true;
      service.faqs = [
        ["Can I start with a short task list?", "Yes. Send the website URL, the changes you need, the expected result, and any deadline. We agree the next priorities and cost before paid work starts."],
        ["Is WordPress support hourly or project based?", "Either can fit, depending on the work. The quote defines the tasks, cost basis, and approval point. It is not unlimited work for a flat fee."],
        ["What if a plugin or theme changes the scope?", "I record the finding and explain the additional work before the agreed scope expands. Completion notes identify the checks performed and any unresolved dependency."]
      ];
      break;
    case "website-fixes":
      service.sections = service.sections.map(section => section.h2 === "Common website fixes" ? {
        ...section,
        intro: "“On my phone, the menu covers the Submit button on the quote form.” That’s enough detail to start a repair request. If closing the menu lets the form send, I’ll check what’s blocking the button. If the button responds but the form keeps spinning, I’ll trace where the submission stops."
      } : section);
      replace(/Where broken-site fixes usually lead/, "Start with a reproducible symptom", sections["Second troubleshooting-route paragraph"]);
      service.sections = service.sections.filter(section => !/^(Send the URL and the problem|Website fix triage path|Start with a reproducible symptom|The person to send annoying website problems to)$/.test(section.h2));
      service.evidenceSlugs = ["repaired-recaptcha-loading-without-disabling-page-optimization", "fixed-wordpress-critical-error-caused-cache-plugin"];
      service.evidenceHeading = "Repairs with recorded checks";
      service.evidenceIntro = "A form-script dependency failure and a cache-plugin critical error needed different repairs. These notes record the symptom, the change, and the checks made afterward.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Visitor action restored",heading:"A form that stopped at a spinning loader",intro:"A homepage form failed for logged-out visitors because its scripts loaded in the wrong dependency order. Narrow delay exclusions restored CAPTCHA and form initialization while retaining the page’s other optimizations.",items:[{label:"Read the form-script repair",href:"/fix-notes/repaired-recaptcha-loading-without-disabling-page-optimization/",copy:"The note records clean visitor-session and console checks. It does not claim a measured increase in leads."}]};
      service.limitsInFaq = true;
      service.faqs = [
        ["How is a website repair quoted?", "Request a free quote with the affected URL and symptom. If the cause is unknown, we agree the paid investigation scope and cost first. Any repair or additional work is agreed before it proceeds."],
        ["Do I need to know the technical cause?", "No. Tell me what should happen, what happens instead, when it started, and any recent change you know about. A screenshot or recording can help reproduce the failure."],
        ["What is checked after the repair?", "The affected page or action is retested within the agreed scope. You receive the changes made, verification notes, and any remaining platform, access, or third-party dependency."]
      ];
      break;
    case "woocommerce-support":
      replace(/WooCommerce checkout symptoms/, "When checkout is the main problem", sections['“WooCommerce checkout symptoms and possible issues” section'].replace(/^When checkout is the main problem /, ""), [{ text: "WooCommerce checkout repair", href: "/services/woocommerce-checkout-error-fix/" }]);
      service.sections = service.sections.filter(section => !/^(Ways to engage for WooCommerce work|When checkout is the main problem|How to hand off WooCommerce work)$/.test(section.h2));
      service.intake = "Send the store URL, affected product or customer path, expected behavior, and any recent change. Note relevant plugins, payment, shipping, tax, feed, or integration dependencies, using redacted examples. Say whether you need one fix, a recurring queue, or a larger project.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Related WordPress implementation",heading:"A custom admin workflow with controlled access",intro:"An admin-only WordPress estimate-intake tool connected lead context, follow-up status, and internal management while keeping the public form simple. This is evidence of WordPress extension work, not a WooCommerce checkout case or a measured store result.",items:[{label:"Read the WordPress workflow note",href:"/fix-notes/built-admin-only-wordpress-crm-estimate-intake/",copy:"Review the custom functionality, permissions, and workflow checks recorded for that implementation."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.guideDetail = undefined;
      service.faqs = [["Can this cover a fix, ongoing development, or a larger store build?","Yes. A reproducible bug can be one task; a backlog can become a recurring queue; store builds, migrations, and larger improvements need their own project scope. Maintenance can be included when agreed. Scope, cost, and priorities are confirmed before paid work begins."],["How are checkout-related changes verified?","The safe test environment, payment or shipping dependencies, and affected cart-to-order path are agreed before testing. Checks follow relevant payment responses, shipping, tax, coupons, and order data so a visible success message is not treated as proof of a completed order."],["What if the issue is only in reporting?","When the order exists but purchase events, revenue, or ad-platform reporting disagree, conversion tracking troubleshooting can stay separate from checkout repair. Redacted order and reporting examples help define the mismatch."]];
      break;
    case "elementor-layout-broken":
      service.cta = "Request Elementor Help";
      service.audienceHeading = "Repair the layout you intended to publish";
      service.audience = "For Elementor pages that look different in the editor, on the public site, or at a particular screen width. Start with the affected page and a reference for the intended layout; a visual regression does not require a redesign by default.";
      service.sections = [{h2:"Compare the same page in the states that differ",cards:[
        ["Editor and public page","Compare the affected section's structure, widget output, styles, and cached assets. Record whether the difference appears only when logged out."],
        ["Desktop and phone","Check container widths, column stacking, image constraints, spacing, and hidden content at the affected viewport and nearby widths."],
        ["After the layout change","Revisit the original screen state, nearby sections, and relevant buttons or menus. Keep the established design unless a wider change is agreed."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Related responsive repair",heading:"A layout corrected below tablet width",intro:"Breakpoint, image-width, and spacing changes stopped a recorded page from forcing side scrolling on mobile. The note shows responsive CSS repair; it does not identify Elementor as the cause or establish an Elementor-specific result.",items:[{label:"Read the mobile layout repair",href:"/fix-notes/fixed-mobile-layout-below-tablet-width/",copy:"The checks covered responsive breakpoints, hero layout, flex and grid behavior, image sizing, and horizontal overflow."}]};
      service.workflow = {heading:"Match the repair to the visible regression",body:"Agree the affected page, reference layout, screen states, scope, and cost. Inspect the relevant builder output and styling, make the approved change, and compare the public result at the agreed widths. Return the changes, screenshots or checks, and any remaining theme, widget, or cache dependency."};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "wordpress-developer-for-small-tasks":
      service.cta = "Request Small-Task Help";
      service.audienceHeading = "One defined change in the site you already have";
      service.audience = "A template adjustment, field change, content update, or layout correction can have its own scope and acceptance checks. Start with one deliverable; an unclear failure may need a separately agreed investigation first.";
      service.intake = "Send the exact page or template, the change you want, and how you will tell it is complete. Include approved copy, a reference or redacted field example if relevant, plus the reviewer and any deadline.";
      service.sections = [{h2:"Make the first ticket ready to review",cards:[
        ["Locate the change","Identify the page, template, field, or control. Mention other pages that share it so a local edit does not unintentionally change the whole site."],
        ["Describe the finished result","Supply the approved wording, layout reference, or expected behavior. Name the relevant screen sizes or visitor state when they matter."],
        ["Keep the boundary visible","Agree the deliverable and cost before paid work. Newly discovered dependencies or additional requests are raised before the task expands."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"A documented WordPress task",heading:"An author page linked from the existing team section",intro:"An approved profile received a dedicated page and an internal link from the team's existing section. It is a concrete example of a bounded content and template task inside an existing WordPress site.",items:[{label:"Read the author-profile implementation",href:"/fix-notes/added-linked-author-profile-to-existing-team-section/",copy:"This records the page and link that were added. It does not establish a standard turnaround, task price, or ranking improvement."}]};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "hourly-wordpress-developer":
      service.cta = "Discuss the WordPress Queue";
      service.audienceHeading = "Prioritize a queue and agree where to pause";
      service.audience = "Hourly work fits a changing WordPress backlog or an investigation whose repair is not yet known. Agree the next priorities, spending or time limit, and approval point so a queue remains reviewable.";
      service.sections = [{h2:"Give developer time a useful boundary",cards:[
        ["Put the next outcome first","Rank the next tasks and describe the result needed from each. Separate blocked work from tasks that have the access and inputs to proceed."],
        ["Agree the working limit","Confirm the cost basis, approved hours or spending limit, and when to return for a decision. A time allowance does not guarantee every queued task will fit."],
        ["Review before adding more","Check completed changes against the agreed result. Record time, findings, blocked items, and remaining work before approving the next piece."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Queue review plan",heading:"See what the agreed time produced",intro:"This is a proposed handoff for an hourly queue, not evidence that a particular backlog fits a fixed number of hours.",items:[{label:"Completed tasks",copy:"List changed pages or settings, the acceptance checks performed, and the result available for review."},{label:"Investigation and blockers",copy:"Record relevant findings, access or provider dependencies, time used, and the decision needed next."},{label:"Remaining priorities",copy:"Return unfinished tasks and proposed next steps before extending the approved limit."}]};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "wordpress-plugin-conflict-help":
      service.h1 = sections.H1;
      replace(/Plugin conflict repair examples/, "Interactions I investigate", "These are interactions to investigate, with the change guided by the failed action and the available evidence.");
      service.sections.find((section) => section.h2 === "Interactions I investigate").cards = [
        ["Script timing", "A checkout or form can fail when a required script runs after code that depends on it. I check the failed action and loading order before deciding whether a narrow exclusion is appropriate."],
        ["Form and security settings", "A submission can succeed in the browser while a later request is blocked. I trace the handoff and relevant logs before changing an allowance."],
        ["Editor and asset versions", "An update can expose incompatible scripts or styles. I compare the failing editor path and component versions, then test the proposed compatibility change."]
      ];
      service.sections = service.sections.filter(section=>section.h2 !== "Plugin conflict symptoms this page targets");
      service.intake = "Send the affected URL and failed action, the plugin or update changes near the failure, and any relevant error text. Say which features must stay available and whether staging or recovery access exists. Leave private credentials out of the first message.";
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Interaction verification plan",heading:"Retest the features that need to coexist",intro:"Removing a symptom by disabling a plugin can also remove a required feature. These checks define a compatibility repair; they are not a reported result from your site.",items:[{label:"Before the change",copy:"Reproduce the failed action and record the relevant versions, errors, requests, and recovery options."},{label:"After the approved change",copy:"Retest the original action with the required features active under the agreed visitor or admin conditions."},{label:"At handoff",copy:"Record settings or code changed, checks performed, unresolved compatibility limits, and any temporary workaround still in place."}]};
      service.workflow = {heading:"Isolate one interaction before expanding the repair",body:"Agree the investigation scope, cost, access, and controlled test approach. Use the failed action and relevant logs to test suspected interactions in order. Make the approved configuration or code change and recheck the affected features together. Return the evidence and remaining dependencies before proposing a wider replacement or rebuild."};
      service.deliveryInWorkflow = true;
      service.guideDetail = undefined;
      service.relatedIntro = "";
      break;
    case "schema-implementation-service":
      service.faqs = service.faqs.map(([question,...answer])=>[question.replace("technical seo", "technical SEO"),...answer]);
      service.faqs.push(["Will correct schema guarantee a rich result?", sections["FAQ, after the existing comparison answer"].replace(/^Will correct schema guarantee a rich result\? /, "")]);
      service.cta = "Request Schema Help";
      service.audienceHeading = "Make the markup agree with the visible page";
      service.audience = "For missing, duplicated, outdated, or conflicting structured data. The work starts with the page's actual content and approved business facts, then traces which plugin, template, or shared source produces the markup.";
      service.intake = "Send representative URLs, the schema issue or validation message, and the approved values the page should describe. Include the platform and any plugin or template already producing structured data if known.";
      service.sections = [{h2:"Check the source as well as the JSON-LD",cards:[
        ["Visible content and facts","Confirm that the proposed entities, answers, business details, products, or services match what the page actually presents."],
        ["Existing schema producers","Inspect plugin, app, theme, and custom output for duplicates or conflicting values before adding another block."],
        ["Generated and rendered output","Validate the resulting markup, compare it with the visible page, and check representative pages that share the changed source."]
      ]},...service.sections.filter(section=>/related support paths/.test(section.h2))];
      service.showTaskSections = true;
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Shared-source implementation",heading:"Business details and FAQ schema consolidated for review",intro:"A recorded pull-request review consolidated business facts into shared data and generated FAQ markup from the visible answers. The work addressed conflicting copies across components and structured data.",items:[{label:"Read the shared-data and schema note",href:"/fix-notes/centralized-business-data-faq-schema-pull-request-review/",copy:"This documents the implementation and review checks. It does not establish a rich result, indexing decision, or ranking improvement."}]};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "ga4-gtm-setup-help":
      add("Keep form details out of ordinary analytics events", sections['After “Common form and conversion tracking setups”'].replace(/^Keep form details out of ordinary analytics events /, ""));
      service.intake = "Send the site URL, the action to measure, what establishes success, and where the event should appear. Include existing GA4/GTM or embedded-form context, relevant consent requirements, and a redacted example if useful. Account access is arranged securely after contact.";
      service.sections = service.sections.filter(section=>section.h2 !== "GA4 and GTM setup tasks this page targets");
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Event verification plan",heading:"Follow a successful action to its destination",intro:"These checks define the setup handoff. A button click, visible success message, or browser dispatch alone does not establish a completed lead or receipt in an analytics account.",items:[{label:"Success condition",copy:"Use the actual accepted form or completed order state for a lead or purchase event. Rejected actions must not produce the same conversion."},{label:"Event and parameters",copy:"Check the intended event once, expected parameters, duplicate firing, and agreed consent states without adding personal form details."},{label:"Destination receipt",copy:"Inspect available debug or account evidence and record what was received. Keep unverified provider receipt and later reporting separate from browser checks."}]};
      service.deliveryInWorkflow = true;
      service.relatedIntro = "";
      break;
    case "ongoing-webmaster-support":
      add("Before ongoing work starts", sections['After “Hourly or project-based support expectations”'].replace(/^Before ongoing work starts /, ""));
      service.intake = "Send the websites involved, your next few tasks, their priorities, and the person who approves changes. Include any deadlines and the hours or availability you want to discuss. Start with the queue you have now; the ongoing arrangement is scoped from there.";
      service.sections = service.sections.filter(section => !/^(A webmaster without hiring full-time|Ongoing support usually includes|Hourly or project-based support expectations)$/.test(section.h2));
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Examples of completed site tasks",heading:"Small changes with a clear finish line",intro:"A page-heading update and a linked author profile show the kinds of bounded tasks that can sit in a webmaster queue. These notes document individual changes and checks, without implying a particular monthly contract or response commitment.",items:[{label:"Headings and search metadata",href:"/fix-notes/updated-page-headings-and-search-metadata/",copy:"Requested visible headings and search-facing fields were updated."},{label:"An author page linked from the team section",href:"/fix-notes/added-linked-author-profile-to-existing-team-section/",copy:"A dedicated profile page and its internal link were added to the existing site."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [["Can we start with a few tasks before agreeing monthly hours?","Yes. Send the current queue and priorities. Work can be scoped hourly or as a project; agreed monthly hours can be useful when the need is recurring. Scope and cost are agreed before paid work starts."],["Does ongoing support include emergency coverage or hosting?","Only when the agreement explicitly includes it. Confirm availability, hosting, third-party subscriptions, monitoring, and emergency coverage rather than assuming they are part of routine website work."],["How are new findings and completed work handled?","You receive plain updates on what changed, what was checked, what is blocked, and the next decision. Newly discovered work is raised before it is added to the agreed scope; ongoing support is not unlimited work for a flat fee."]];
      break;
    case "conversion-tracking-troubleshooting":
      add("Check that the reports are comparing the same thing", sections['Before “What conversion troubleshooting checks”'].replace(/^Check that the reports are comparing the same thing /, ""));
      {
        const comparison = service.sections.pop();
        const index = service.sections.findIndex((section) => section.h2 === "What conversion troubleshooting checks");
        service.sections.splice(index < 0 ? 0 : index, 0, comparison);
      }
      service.sections = service.sections.filter(section=>section.h2 !== "Conversion tracking symptoms this page targets");
      service.proofAfterTasks = true;
      service.leadProof = {eyebrow:"Recorded loader and navigation repair",heading:"Competing call-tracking loaders coordinated",intro:"The static-site repair addressed conflicting number-replacement scripts and route changes that could skip rescans, while retaining the established booking behavior.",items:[{label:"Read the call-tracking and tag-management note",href:"/fix-notes/added-call-tracking-tag-management-site-verification-static-site/",copy:"This records implementation and navigation checks. It does not establish receipt of every conversion in an ad or analytics account."}]};
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.relatedIntro = "";
      service.faqs.push(["What if the lead or order itself is missing?","Check the underlying record and delivery first. A missing CRM record, inbox notification or completed order is an operational handoff problem; a missing analytics event for an existing record is a measurement problem. Quote the affected path and required account access before testing or changing it."]);
      break;
    case "site-speed-performance":
      add("How the improvement is checked", sections['After “Realistic Core Web Vitals and Lighthouse expectations”'].replace(/^How the improvement is checked /, ""));
      service.intake = "Send the slow URL, the device or action where the delay is noticeable, and any recent change. Include a PageSpeed or Lighthouse report if you have one, plus scripts or features the business needs to keep.";
      service.sections = service.sections.filter(section => !/^(Why client-facing pages get slow|Performance issues that may need another technical layer|What The Web Guy can and cannot promise)$/.test(section.h2));
      service.evidenceSlugs = ["turned-shopify-speed-audit-verified-theme-release"];
      service.evidenceHeading = "A measured Shopify change with a rollback path";
      service.evidenceIntro = "This release note documents changes to the current theme, responsive image priority, app loading, and product and cart checks. Its Lighthouse results belong to the recorded test conditions, with a rollback theme retained.";
      service.readingHeading = "Performance skills and related troubleshooting";
      service.deliveryInWorkflow = true;
      service.limitsInFaq = true;
      service.faqs = [
        ["Can you guarantee a perfect Lighthouse score?", "No. Hosting, theme architecture, commerce features, and required third-party scripts affect what is practical. The scope targets the measured bottlenecks and identifies remaining limits rather than promising the same score on every page."],
        ["How do lab tests differ from Core Web Vitals?", "A controlled lab test helps compare a specific page before and after a change under recorded conditions. Real-user Core Web Vitals reflect visits over time and can differ. Completion notes identify tested URLs, device profile, conditions, and remaining limits."],
        ["Will speed work remove features we need?", "Required scripts and features should be identified during scoping. Changes and cost are agreed before paid work starts, and affected interactions are checked alongside loading behavior. A broader change is raised before the scope expands."]
      ];
      break;
  }
  return service;
}

export function applyEditorialSkill(skill) {
  const patch = updates.skills[skill.slug];
  if (!patch) return skill;
  Object.assign(skill, Object.fromEntries(["title", "h1", "meta"].filter((key) => patch[key]).map((key) => [key, patch[key]])));
  if (patch.copy["Hero paragraph"]) skill.intro = patch.copy["Hero paragraph"];
  if (patch.table) skill.projectTable = {
    heading: "Connect the problem, evidence, and investigation",
    columns: [{ key: "problem", label: "Problem" }, { key: "evidence", label: "Evidence to start with" }, { key: "work", label: "Work to investigate" }],
    rows: patch.table
  };
  if (skill.slug === "programmatic-seo") skill.planningIntro = Object.entries(patch.copy).find(([heading]) => heading.includes("Do you create doorway pages?"))?.[1];
  if (skill.slug === "ga4-gtm-measurement-integrity") skill.editorialLinks = [...patch.links, {text:"Analytics & Tracking",href:"/services/analytics-tracking/"}, {text:"system handoff",href:"/services/website-integration-help/"}];
  if (skill.slug === "shopify-plus-liquid") skill.relatedServices = ["shopify-liquid-support", ...skill.relatedServices.filter((slug) => slug !== "shopify-liquid-support")];
  if (skill.slug === "rest-api-webhook-integrations" && !skill.relatedServices.includes("website-integration-help")) skill.relatedServices.push("website-integration-help");
  if (skill.slug === "google-merchant-center-product-data") skill.faqs = skill.faqs.map((faq) => /fix every Merchant/i.test(faq[0]) ? [faq[0], patch.copy['“Can you fix every Merchant Center issue?” answer']] : faq);
  if (skill.slug === "schema-structured-data") skill.faqs.push(["Does FAQ markup produce a Google FAQ rich result?", patch.copy["Rich-results FAQ, after the existing no-guarantee answer"]]);
  return skill;
}

export function applyEditorialNote(note) {
  const patch = updates.notes[note.slug];
  if (!patch) return note;
  const copy = patch.copy;
  if (patch.title) { note.title = cleanTitle(patch.title); note.metaTitle = patch.title; }
  if (patch.meta) note.metaDescription = patch.meta;
  if (copy.Result) note.resultSummary = copy.Result;
  if (copy["The problem"]) note.problemSummary = copy["The problem"];
  if (copy["Hero description"]) note.excerpt = copy["Hero description"];
  if (copy["What I changed list"]) note.whatIChanged = [copy["What I changed list"]];
  note.editorialBridge = copy["Where this fix usually leads next"] || copy["How this relates to your project"];
  if (note.slug === "cleaned-up-crawl-paths-google-slow-to-index") note.editorialBridge = "Crawl analysis and internal linking can identify the contextual routes and page distinctions that need attention.";
  if (note.slug === "fixed-wordpress-critical-error-caused-cache-plugin") note.editorialBridge = "For failures caused by interacting extensions, use WordPress plugin-conflict help to scope the investigation.";
  note.editorialLinks = patch.links;
  const primary = patch.links.find((link) => /^\/services\//.test(link.href));
  if (primary) note.relatedServices = [primary.href.split("/")[2], ...(note.relatedServices || []).filter((slug) => slug !== primary.href.split("/")[2])];
  if (note.slug === "completed-requested-site-modifications-output-review") {
    note.compact = true;
    note.excerpt = copy["Quick summary and repeated change/result sections"];
  }
  return note;
}

export function applyEditorialArticle(post) {
  const patch = updates.articles[post.slug];
  if (!patch) return post;
  for (const key of ["title", "h1", "meta"]) if (patch[key]) post[key] = patch[key];
  const entries = Object.entries(patch.copy);
  const copy = (pattern) => entries.find(([heading]) => pattern.test(heading))?.[1] || "";
  const heading = (section) => Array.isArray(section) ? section[0] : section.heading;
  // Normalize older tuple sections so each edit has one explicit destination.
  post.sections = (post.sections || []).map((section) => Array.isArray(section) ? { heading: section[0], body: section[1] } : { ...section });
  const section = (pattern) => post.sections.find((item) => pattern.test(heading(item)));
  const replace = (pattern, value) => {
    const target = section(pattern);
    if (target && value) target.body = [linkedCopy(value, patch.links)];
  };
  const append = (pattern, value) => {
    const target = section(pattern);
    if (target && value) target.body = [...(Array.isArray(target.body) ? target.body : [target.body]), linkedCopy(value, patch.links)];
  };
  const add = (after, title, value) => {
    if (!value) return;
    const index = post.sections.findIndex((item) => after.test(heading(item)));
    post.sections.splice(index < 0 ? post.sections.length : index + 1, 0, { heading: title, body: [linkedCopy(value.startsWith(`${title} `) ? value.slice(title.length + 1) : value, patch.links)] });
  };
  switch (post.slug) {
    case "ai-built-website-not-ready-to-launch":
      append(/Check routing/, copy(/After “Check routing/));
      append(/Check forms/, copy(/After “Check forms/));
      append(/Check forms/, "For a failed action or submission, see forms and modals not working.");
      break;
    case "broken-layouts-mobile-website-fixes": {
      replace(/^Common signs$/, copy(/Common signs/));
      const target = section(/Quick WordPress layout/);
      target.checklist = [copy(/First two items/), ...target.checklist.filter((item) => !/Clear page, site|Disable CSS\/JavaScript optimization/.test(item))];
      break;
    }
    case "cms-plugin-theme-weirdness":
    case "forms-modals-not-working":
    case "embeds-iframes-widgets-breaking-pages":
    case "tracking-scripts-pixels-broken":
      replace(/^Practical fix path$/, copy(/Practical fix path/));
      if (post.slug === "embeds-iframes-widgets-breaking-pages") add(/^Practical fix path$/, "If the frame is blank", copy(/Immediately after/));
      if (post.slug === "tracking-scripts-pixels-broken") replace(/^Common signs$/, copy(/Common symptoms/));
      if (post.slug === "forms-modals-not-working") {
        append(/^Practical fix path$/, "Use GTM form tracking for GA4 after confirming that the submission succeeds.");
        post.links = post.links.map((item) => item[1] === "/services/api-integrations/" ? ["Website Integration Help", "/services/website-integration-help/", "Use this when the form accepts a submission but the lead, fields or confirmation fail to reach the CRM, email system or other destination."] : item);
      }
      break;
    case "css-javascript-errors-website-bugs":
      post.heroIntro = "A broken menu, form, or layout can come from CSS, JavaScript, an overlay, or a failed request. Use the observed behavior to choose the first check.";
      post.intro = [linkedCopy(copy(/Opening paragraph/), patch.links)];
      post.sections = post.sections.filter((item) => !/Immediate JavaScript|Symptom-to-cause table for JavaScript|Common JavaScript error|JavaScript first, CSS second|Debugging workflow|Internal-link anchors/.test(item.heading));
      post.sections.unshift({ heading: "When the action points to JavaScript", body: [linkedCopy("Use the JavaScript troubleshooting guide for the detailed Console, Network and script-ownership sequence. When markup and state are correct, continue with the layout checks below.", patch.links)] });
      post.diagnosticTable = {
        heading: "Choose the layer from the evidence",
        columns: [{key:"symptom",label:"What happens"},{key:"evidence",label:"What to check next"},{key:"decision",label:"Likely repair decision"}],
        rows: [
          {symptom:"The menu’s open state changes, but it remains hidden",evidence:"Computed display, visibility, overflow and stacking",decision:"Correct the style or container rule that hides the open menu"},
          {symptom:"A click never reaches the button",evidence:"The element under the pointer and any overlay",decision:"Fix the blocking element before changing the event handler"},
          {symptom:"The click reaches the control, but Console shows a relevant error",evidence:"The first failing line and the script that owns it",decision:{text:"Follow the JavaScript troubleshooting guide",href:"/blog/javascript-issues-website-troubleshooting/"}},
          {symptom:"The action sends a failed request",evidence:"The request URL, status and response",decision:"Repair the endpoint, permissions or data expected by that request"}
        ]
      };
      break;
    case "fix-my-broken-website":
      post.intro = [linkedCopy(copy(/Opening explanatory paragraph/), patch.links), linkedCopy("Diagnose the website symptom first if you cannot yet identify the failure.", patch.links)];
      add(/Check the change timeline/, "Example: the form failed after a plugin update", copy(/After “Check the change timeline/));
      append(/Example: the form failed/, "See WordPress broken after a plugin update for the recovery checks.");
      break;
    case "google-ads-conversion-tracking-not-working": {
      const target = section(/Compare test actions/);
      target.checklist = target.checklist.map((item) => /Ad-platform conversion appears after expected delay|test.*conversion|conversion.*test/i.test(item) ? "Tag Assistant verifies the intended conversion action." : item);
      target.afterBody = [linkedCopy(copy(/Reality checks/).replace(/^Tag Assistant verifies the intended conversion action\. /, ""), patch.links)];
      append(/Check GA4 imports/, copy(/Check GA4 imports/));
      break;
    }
    case "gtm-form-tracking-ga4":
      section(/Choose the right GTM trigger/).checklist = section(/Choose the right GTM trigger/).checklist.map((item) => /Click trigger/.test(item) ? copy(/Common trigger methods/) : item);
      post.faqs = post.faqs.map((faq) => /Should I track a button click/.test(faq[0]) ? [faq[0], copy(/FAQ answer/)] : faq);
      add(/Choose the right GTM trigger/, "Example: an AJAX form with a success callback", copy(/After “Choose the right GTM trigger/));
      break;
    case "javascript-issues-website-troubleshooting":
      post.intro = [linkedCopy(copy(/First explanatory/), patch.links), linkedCopy(copy(/Paragraph beginning/), patch.links)];
      add(/Separate WordPress\/plugin/, "Example: a menu click throws a TypeError", copy(/After the paragraph/));
      break;
    case "need-a-page-live-fast":
      replace(/A page needs more than/, copy(/A page needs more than/));
      section(/A page needs more than/).listTitle = "Required checks and useful supporting sections";
      section(/A page needs more than/).checklist = [
        "Required: a clear heading, accurate offer, intended audience, and working primary action",
        "Required: usable mobile layout, essential routes, and working links",
        "For lead pages: verify the form and its intended destination",
        "For campaigns that depend on reporting: verify the agreed measurement under the tested consent settings",
        "Add benefits, process details, FAQs, and proof when they answer the visitor’s decision questions"
      ];
      replace(/What makes a page good enough/, copy(/What makes a page good enough/));
      append(/What makes a page good enough/, "Use the AI-built website launch checklist when reviewing a generated site.");
      break;
    case "seo-audit-done-now-implement-it": {
      const value = copy(/Replace the “Proof example/);
      post.exampleBlock = { heading: "Turn one audit finding into a testable task", copy: value.replace(/^Turn one audit finding into a testable task /, ""), href: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls", label: "Google’s canonical guidance" };
      append(/Not every SEO recommendation/, copy(/After “Not every SEO recommendation/));
      break;
    }
    case "something-broke-on-your-website":
      post.intro = ["If something broke on your website, start with the symptom, when it started, and what should happen instead. Start with the symptom below, then open the guide that matches the failure."];
      replace(/When the real request/, copy(/Replace the body\/list/).replace(/^Once you know what failed /, ""));
      section(/When the real request/).heading = "Once you know what failed";
      delete section(/Once you know/).checklist;
      break;
    case "website-data-systems-not-connecting":
      delete section(/Data problems usually start/).flow;
      section(/Data problems usually start/).flowBranches = [
        { label: "Lead delivery", steps: ["Accepted form", "Saved entry", "Email or CRM"] },
        { label: "Measurement", steps: ["Confirmed submission success", "GTM event", "GA4", "Report"] }
      ];
      append(/Data problems usually start/, copy(/Flow displayed/));
      post.exampleBlock = { heading: "Follow one test lead", copy: copy(/Replace “Proof example/).replace(/^Follow one test lead /, "") };
      break;
    case "woocommerce-checkout-not-working":
      replace(/Look for script, cache/, copy(/Look for script, cache/));
      append(/Verify order data/, copy(/Verify order data/));
      break;
    case "wordpress-site-broken-after-plugin-update":
      add(/Recover carefully/, "If the dashboard will not open", copy(/insert after/));
      append(/Recover carefully/, copy(/add before/));
      break;
  }
  const related = copy(/Opening.*[Rr]elated.symptoms/);
  if (related) post.relatedSymptoms = linkedCopy(related, patch.links);
  post.references = patch.links.filter((link) => link.href.startsWith("https://"));
  // The broad guide's headings changed; derive its TOC from the actual sections.
  if (["css-javascript-errors-website-bugs", "something-broke-on-your-website"].includes(post.slug)) delete post.toc;
  if (post.slug === "ai-built-website-not-ready-to-launch") post.categories = ["seo-pages-ai"];
  return post;
}
