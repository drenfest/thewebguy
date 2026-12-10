<script>
  import { cleanTitle } from "$lib/data/editorial-updates.js";
  import RelevanceArticle from "$lib/components/RelevanceArticle.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { contactHrefWithContext } from "$lib/contact-context.js";
  import Hero from "$lib/components/Hero.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import CardGrid from "$lib/components/CardGrid.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import FaqList from "$lib/components/FaqList.svelte";
  import TopicalLinks from "$lib/components/TopicalLinks.svelte";
  import ContextualSupport from "$lib/components/ContextualSupport.svelte";
  import InternalLinkCopy from "$lib/components/InternalLinkCopy.svelte";
  import SortableTable from "$lib/components/SortableTable.svelte";
  import TopoRankInfographic from "$lib/components/TopoRankInfographic.svelte";
  import "$lib/styles/80-blog-articles.css";
  import { blogPosts, blogUrl } from "$lib/data/content.js";
  import { blogHeroImage } from "$lib/data/hero-images.js";
  import { articleSchema, breadcrumbSchema, faqSchema, schemaList } from "$lib/data/schema.js";

  let { data } = $props();
  const post = $derived(data.post);
  let tocExpanded = $state(false);
  const readingActions = {
    "embeds-iframes-widgets-breaking-pages": { label: "Send the Broken Embed", secondary: "View Website Fixes", href: "/services/website-fixes/", heading: "Need the embed checked on your page?", copy: "Send the page URL, provider, expected behavior and device where it fails. Include whether the frame is blank, too wide or blocking another action." },
    "cms-plugin-theme-weirdness": { label: "Send the WordPress Problem", secondary: "View WordPress Troubleshooting", href: "/services/wordpress-troubleshooting/", heading: "Need help isolating the WordPress layer?", copy: "Send the affected URL, plugin and theme names, recent changes, and whether the problem appears logged out, in the editor, or both." },
    "tracking-scripts-pixels-broken": { label: "Send the Tracking Problem", secondary: "View Analytics Help", href: "/services/analytics-tracking/", heading: "Need the event path checked?", copy: "Send the page, expected event, destination and what the business record shows. Note whether the event is absent, duplicated or different from the report." }
  };
  const readingAction = $derived(readingActions[post.slug]);
  const postPath = $derived(blogUrl(post.slug));
  const breadcrumbTitle = $derived(post.h1 || post.title.replace(" | The Web Guy", ""));
  const breadcrumbs = $derived([
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Blog", href: "/blog/", title: "View the website troubleshooting blog" },
    { label: breadcrumbTitle, title: `Current article: ${breadcrumbTitle}` }
  ]);
  const seoSchema = $derived(schemaList(
    breadcrumbSchema(breadcrumbs, postPath),
    articleSchema(post, postPath),
    faqSchema(post.faqs || [])
  ));
  const relatedPosts = $derived(blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3));
  const technicalSeoCards = $derived(blogPosts
    .filter((item) => item.slug !== post.slug && item.tags?.includes("technical-seo"))
    .map((item) => [item.title.replace(/\s*\| The Web Guy$/, ""), item.summary, blogUrl(item.slug), "Read article", item.relatedService]));
  const topicalItems = $derived((post.links || []).map(([label, href, copy]) => ({
    label: topicalLabel(href),
    title: label,
    href,
    copy: copy || "Use this page when the issue needs hands-on website support instead of another generic troubleshooting article."
  })));
  const readingNextSteps = {
    "seo-audit-done-now-implement-it": [["Technical SEO implementation", "/services/technical-seo-implementation/", "Turn a prioritized audit item into a scoped change with affected URLs and a before/after check."], ["Crawl analysis and internal linking", "/skills/crawl-analysis-internal-linking/", "Use this for orphaned pages, crawl paths and contextual links identified in the audit."], ["Agency overflow", "/services/agency-overflow/", "Send one implementation ticket with the recommendation, platform and review criteria."]],
    "need-a-page-live-fast": [["Landing pages", "/services/landing-pages/", "Send the page goal, audience, platform, deadline and main action to scope the build."], ["Form tracking guide", "/blog/gtm-form-tracking-ga4/", "Choose a success signal that matches the form before a campaign depends on its reports."], ["AI-built launch checklist", "/blog/ai-built-website-not-ready-to-launch/", "Check direct route loads, form delivery and deployment details when the page came from a generated build."]],
    "website-data-systems-not-connecting": [["Forms and modals", "/blog/forms-modals-not-working/", "Start here if the form never accepts the submission."], ["GTM form tracking", "/blog/gtm-form-tracking-ga4/", "Use this when the lead reaches the destination but its success event is missing or duplicated."], ["Website Integration Help", "/services/website-integration-help/", "Trace the saved entry, outgoing payload and destination response when the handoff loses a record or field."]],
    "tracking-scripts-pixels-broken": [["GTM form tracking", "/blog/gtm-form-tracking-ga4/", "Match a missing or duplicated form event to the actual success signal."], ["Google Ads conversions", "/blog/google-ads-conversion-tracking-not-working/", "Continue here when the tag fires but Ads reporting still disagrees with the business record."], ["Analytics and tracking", "/services/analytics-tracking/", "Send the event, destination ID, installation points and one reproducible test action."]],
    "woocommerce-checkout-not-working": [["WooCommerce checkout repair", "/services/woocommerce-checkout-error-fix/", "Send the exact error, failed checkout step and time, without customer or payment details."], ["Plugin-update recovery", "/blog/wordpress-site-broken-after-plugin-update/", "Use this when an extension, theme or WooCommerce update immediately preceded the failure."], ["Conversion tracking troubleshooting", "/services/conversion-tracking-troubleshooting/", "Use this after orders work if the purchase event, transaction ID or reported value is still wrong."]],
    "gtm-form-tracking-ga4": [["Forms and modals", "/blog/forms-modals-not-working/", "Repair acceptance or delivery first if a real lead never reaches the destination."], ["Google Ads conversions", "/blog/google-ads-conversion-tracking-not-working/", "Check imports and attribution after the intended GA4 success event has been verified."], ["GA4 and GTM setup", "/services/ga4-gtm-setup-help/", "Scope the form behavior, success signal, destination and non-private parameters before implementation."]],
    "google-ads-conversion-tracking-not-working": [["GTM form tracking", "/blog/gtm-form-tracking-ga4/", "Verify confirmed form success before debugging an imported GA4 conversion."], ["Tracking scripts and pixels", "/blog/tracking-scripts-pixels-broken/", "Inventory installation points when hard-coded tags, plugins and GTM may send the same event."], ["Conversion tracking troubleshooting", "/services/conversion-tracking-troubleshooting/", "Send the conversion action, landing URL, tag path and business record used for comparison."]],
    "ai-built-website-not-ready-to-launch": [["Page launch planning", "/blog/need-a-page-live-fast/", "Define the page's job and separate launch blockers from improvements that can follow."], ["Forms and modals", "/blog/forms-modals-not-working/", "Follow acceptance, storage and delivery when the success message is only cosmetic."], ["AI-built website cleanup", "/services/ai-built-website-cleanup/", "Send the build, hosting target, failed route or action and what must work for launch."]],
    "javascript-issues-website-troubleshooting": [["CSS or JavaScript?", "/blog/css-javascript-errors-website-bugs/", "Compare state and styles if the failed action still looks like a layout problem."], ["Forms and modals", "/blog/forms-modals-not-working/", "Follow the submission and delivery path when the script failure affects a lead form."], ["Production debugging", "/skills/production-debugging/", "Send the reproducible action, first relevant error and failed request for browser-level diagnosis."]],
    "broken-layouts-mobile-website-fixes": [["CSS or JavaScript?", "/blog/css-javascript-errors-website-bugs/", "Check whether styles are wrong or a script never changed the component's state."], ["Elementor layout repair", "/services/elementor-layout-broken/", "Use this for a builder section whose spacing, columns or responsive settings changed."], ["Website Fixes", "/services/website-fixes/", "Send the affected URL, viewport and expected layout for a bounded CSS or template repair."]],
    "embeds-iframes-widgets-breaking-pages": [["Layout troubleshooting", "/blog/broken-layouts-mobile-website-fixes/", "Check the host container when a frame is wider than the page or overlaps nearby content."], ["JavaScript troubleshooting", "/blog/javascript-issues-website-troubleshooting/", "Follow blocked requests and script errors when the widget stays blank or will not open."], ["Website Fixes", "/services/website-fixes/", "Send the provider, embed URL, affected page and device; provider-owned frame content may need vendor support."]],
    "cms-plugin-theme-weirdness": [["After a plugin update", "/blog/wordpress-site-broken-after-plugin-update/", "Use the change log and recovery checks when a known update preceded the failure."], ["Layout troubleshooting", "/blog/broken-layouts-mobile-website-fixes/", "Compare template output, cached styles and builder settings when the symptom is visual."], ["WordPress troubleshooting", "/services/wordpress-troubleshooting/", "Send the affected URL, recent changes and plugin/theme names to isolate the failing layer."]],
    "wordpress-site-broken-after-plugin-update": [["Plugin and theme diagnosis", "/blog/cms-plugin-theme-weirdness/", "Compare a working page, public output and admin output before changing another component."], ["Plugin conflict help", "/services/wordpress-plugin-conflict-help/", "Request a controlled compatibility check with versions, timing and the action that fails."], ["WordPress emergency support", "/services/wordpress-emergency-support/", "Use the urgent path when a public page, lead form, checkout or admin access is down."]],
    "something-broke-on-your-website": [["Safe repair order", "/blog/fix-my-broken-website/", "Once the symptom is known, preserve the current state and test one reversible change."], ["Website Fixes", "/services/website-fixes/", "Send the failed URL and action when you need help tracing or repairing the cause."], ["WordPress troubleshooting", "/services/wordpress-troubleshooting/", "Use this when the failing layer is inside WordPress but the cause is still unclear."]],
    "fix-my-broken-website": [["Diagnose the symptom", "/blog/something-broke-on-your-website/", "Use the broader guide if you cannot yet identify the failing part of the site."], ["Plugin-update recovery", "/blog/wordpress-site-broken-after-plugin-update/", "Check versions, staging and rollback implications when an update preceded the failure."], ["Website Fixes", "/services/website-fixes/", "Request a bounded repair with the URL, timeline and business action affected."]],
    "css-javascript-errors-website-bugs": [["JavaScript troubleshooting", "/blog/javascript-issues-website-troubleshooting/", "Follow Console, Network and script ownership when the action fails before styles change."], ["Layout troubleshooting", "/blog/broken-layouts-mobile-website-fixes/", "Inspect responsive rules, assets and container constraints when markup and state are correct."], ["Website Fixes", "/services/website-fixes/", "Send the reproducible action, URL and device when the browser evidence needs a repair."]],
    "forms-modals-not-working": [["GTM form tracking for GA4", "/blog/gtm-form-tracking-ga4/", "Check the event after the submission and destination record are confirmed."], ["Website Integration Help", "/services/website-integration-help/", "Trace an accepted submission whose fields or record do not reach the CRM or other destination."], ["Contact form repair", "/services/contact-form-not-working-wordpress/", "Use the WordPress repair path when validation, submission or notification delivery fails."]]
  };
  const contextualSupportItems = $derived((readingNextSteps[post.slug] || [...(post.links || []), ...(post.contextCards || []).map((card) => [contextLabel(card), contextHref(card), contextCopy(card)])]).filter((item, index, items) => items.findIndex((other) => other[1] === item[1]) === index).map(([label, href, copy]) => ({
    title: label,
    href,
    titleAttr: `View ${label} from this troubleshooting article`,
    copy: copy || "Use this when the symptom in this article needs hands-on help, technical implementation, or a clearer request path."
  })));
  const articleSupportLinks = $derived((post.links || (post.contextCards || []).map((card) => [contextLabel(card), contextHref(card), contextCopy(card)])).filter(Boolean));
  const articleBridgeLinks = {
    "something-broke-on-your-website": [
      { text: "fix my broken website triage", href: "/blog/fix-my-broken-website/", title: "Read the fix my broken website triage guide" },
      { text: "broken website layouts on mobile", href: "/blog/broken-layouts-mobile-website-fixes/", title: "Read the broken layout troubleshooting guide" },
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals not working" },
      { text: "CMS, plugin, and theme weirdness", href: "/blog/cms-plugin-theme-weirdness/", title: "Read about CMS, plugin, and theme weirdness" }
    ],
    "fix-my-broken-website": [
      { text: "something broke on your website", href: "/blog/something-broke-on-your-website/", title: "Read the parent broken website troubleshooting guide" },
      { text: "JavaScript issues on websites", href: "/blog/javascript-issues-website-troubleshooting/", title: "Read about JavaScript issues on websites" },
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals not working" }
    ],
    "seo-audit-done-now-implement-it": [
      { text: "CMS, plugin, and theme weirdness", href: "/blog/cms-plugin-theme-weirdness/", title: "Read about CMS, plugin, and theme issues that can block SEO implementation" },
      { text: "tracking scripts and pixels", href: "/blog/tracking-scripts-pixels-broken/", title: "Read about tracking scripts and pixels that can affect SEO measurement" },
      { text: "topological relevance and vector SEO", href: "/blog/topological-relevance-vector-seo/", title: "Read the TopoRank case study on topological relevance and vector SEO" }
    ],
    "need-a-page-live-fast": [
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about form and modal issues before launching a page" },
      { text: "tracking scripts and pixels", href: "/blog/tracking-scripts-pixels-broken/", title: "Read about tracking scripts and pixels before launch" }
    ],
    "website-data-systems-not-connecting": [
      { text: "tracking scripts and pixels", href: "/blog/tracking-scripts-pixels-broken/", title: "Read about tracking scripts and pixels when data does not match" },
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals when leads do not arrive" },
      { text: "topological relevance and vector SEO", href: "/blog/topological-relevance-vector-seo/", title: "Read the TopoRank case study on topological relevance and vector SEO" }
    ],
    "broken-layouts-mobile-website-fixes": [
      { text: "CSS and JavaScript website bugs", href: "/blog/css-javascript-errors-website-bugs/", title: "Read the CSS and JavaScript bug guide" },
      { text: "something broke on your website", href: "/blog/something-broke-on-your-website/", title: "Read the broader broken-website diagnostic guide" },
      { text: "CMS, plugin, and theme weirdness", href: "/blog/cms-plugin-theme-weirdness/", title: "Read about CMS, plugin, and theme layout issues" }
    ],
    "css-javascript-errors-website-bugs": [
      { text: "broken website layouts on mobile", href: "/blog/broken-layouts-mobile-website-fixes/", title: "Read the broken layout troubleshooting guide" },
      { text: "JavaScript issues on websites", href: "/blog/javascript-issues-website-troubleshooting/", title: "Read about JavaScript issues on websites" },
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals failing because of front-end issues" },
      { text: "embeds, iframes, and widgets breaking pages", href: "/blog/embeds-iframes-widgets-breaking-pages/", title: "Read about embeds, iframes, and widgets breaking pages" }
    ],
    "javascript-issues-website-troubleshooting": [
      { text: "CSS and JavaScript website bugs", href: "/blog/css-javascript-errors-website-bugs/", title: "Read the parent CSS and JavaScript bug guide" },
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals failing because of JavaScript issues" },
      { text: "tracking scripts and pixels", href: "/blog/tracking-scripts-pixels-broken/", title: "Read about tracking scripts and pixels breaking website behavior" }
    ],
    "forms-modals-not-working": [
      { text: "tracking scripts and pixels", href: "/blog/tracking-scripts-pixels-broken/", title: "Read about tracking scripts and pixels around forms and modals" },
      { text: "CMS, plugin, and theme weirdness", href: "/blog/cms-plugin-theme-weirdness/", title: "Read about CMS, plugin, and theme issues behind form behavior" }
    ],
    "embeds-iframes-widgets-breaking-pages": [
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals not working near embeds and widgets" },
      { text: "tracking scripts and pixels", href: "/blog/tracking-scripts-pixels-broken/", title: "Read about tracking scripts and pixels near embeds and widgets" }
    ],
    "tracking-scripts-pixels-broken": [
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals not working with tracking" },
      { text: "embeds, iframes, and widgets breaking pages", href: "/blog/embeds-iframes-widgets-breaking-pages/", title: "Read about embeds, iframes, and widgets affecting tracking" },
      { text: "topological relevance and vector SEO", href: "/blog/topological-relevance-vector-seo/", title: "Read the TopoRank case study on topological relevance and vector SEO" }
    ],
    "cms-plugin-theme-weirdness": [
      { text: "forms and modals not working", href: "/blog/forms-modals-not-working/", title: "Read about forms and modals when CMS issues are involved" },
      { text: "embeds, iframes, and widgets breaking pages", href: "/blog/embeds-iframes-widgets-breaking-pages/", title: "Read about embeds, iframes, and widgets when CMS issues are involved" }
    ]
  };
  const articleBridgeParagraphs = $derived((articleBridgeLinks[post.slug] || []).length ? [[
    "Related symptoms worth checking alongside this guide include ",
    ...(articleBridgeLinks[post.slug] || []).flatMap((link, index, links) => [
      index === 0 ? "" : index === links.length - 1 ? " and " : ", ",
      link
    ]),
    " because real website problems often cross visual behavior, forms, scripts, tracking, and CMS layers."
  ]] : []);
  const articleInternalParagraphs = $derived(articleBridgeParagraphs);
  const articleTableColumns = [
    { key: "section", label: "Section" },
    { key: "whyItMatters", label: "Why it matters" },
    { key: "check", label: "What to check" },
    { key: "supportPath", label: "Support path" }
  ];
  const articleRows = $derived(post.sections.map((section) => ({
    section: sectionHeading(section),
    whyItMatters: paragraphText(sectionBody(section)[0]) || post.summary,
    check: sectionList(section).slice(0, 2).join(", ") || "URL, symptom, expected behavior, and recent changes",
    supportPath: articleSupportLinks[0] ? { text: articleSupportLinks[0][0], href: articleSupportLinks[0][1] } : { text: "Website Fixes", href: "/services/website-fixes/" }
  })));
  const readingRelatedSlugs = {
    "tracking-scripts-pixels-broken": ["gtm-form-tracking-ga4", "google-ads-conversion-tracking-not-working", "website-data-systems-not-connecting"],
    "woocommerce-checkout-not-working": ["wordpress-site-broken-after-plugin-update", "tracking-scripts-pixels-broken", "website-data-systems-not-connecting"],
    "gtm-form-tracking-ga4": ["forms-modals-not-working", "google-ads-conversion-tracking-not-working", "tracking-scripts-pixels-broken"],
    "google-ads-conversion-tracking-not-working": ["gtm-form-tracking-ga4", "tracking-scripts-pixels-broken", "website-data-systems-not-connecting"],
    "ai-built-website-not-ready-to-launch": ["need-a-page-live-fast", "forms-modals-not-working", "seo-audit-done-now-implement-it"],
    "javascript-issues-website-troubleshooting": ["css-javascript-errors-website-bugs", "embeds-iframes-widgets-breaking-pages", "tracking-scripts-pixels-broken"],
    "broken-layouts-mobile-website-fixes": ["css-javascript-errors-website-bugs", "cms-plugin-theme-weirdness", "embeds-iframes-widgets-breaking-pages"],
    "embeds-iframes-widgets-breaking-pages": ["broken-layouts-mobile-website-fixes", "javascript-issues-website-troubleshooting", "forms-modals-not-working"],
    "cms-plugin-theme-weirdness": ["wordpress-site-broken-after-plugin-update", "broken-layouts-mobile-website-fixes", "forms-modals-not-working"],
    "wordpress-site-broken-after-plugin-update": ["cms-plugin-theme-weirdness", "broken-layouts-mobile-website-fixes", "woocommerce-checkout-not-working"],
    "forms-modals-not-working": ["gtm-form-tracking-ga4", "website-data-systems-not-connecting", "tracking-scripts-pixels-broken"], "css-javascript-errors-website-bugs": ["javascript-issues-website-troubleshooting", "broken-layouts-mobile-website-fixes", "embeds-iframes-widgets-breaking-pages"] };
  const readingRelated = $derived(readingRelatedSlugs[post.slug]?.map(slug => blogPosts.find(item => item.slug === slug)).filter(Boolean));
  const otherCards = $derived((readingRelated?.map(item => [cleanTitle(item.title), item.summary, blogUrl(item.slug), "Read the guide", item.relatedService]) || post.otherItems || relatedPosts.map((item) => [
    cleanTitle(item.title),
    item.summary,
    blogUrl(item.slug),
    "Read the post",
    item.relatedService
  ])).map((item) => [cleanTitle(item[0]), ...item.slice(1)]).map((item) => item[4] ? item : [...item, iconForHref(item[2])]));
  const prioritySectionSet = $derived(new Set(post.prioritySectionHeadings || []));
  const prioritySections = $derived((post.sections || []).filter((section) => prioritySectionSet.has(sectionHeading(section))));
  const standardSections = $derived((post.sections || []).filter((section) => !prioritySectionSet.has(sectionHeading(section))));
  const showInArticleContextCards = false;

  function slugify(text = "") {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function sectionHeading(section) {
    return Array.isArray(section) ? section[0] : section.heading;
  }

  function sectionId(section) {
    return Array.isArray(section) ? slugify(section[0]) : section.id || slugify(section.heading);
  }

  function sectionBody(section) {
    const body = Array.isArray(section) ? section[1] : section.body;
    if (isLinkedParagraph(body)) return [body];
    return Array.isArray(body) ? body : [body].filter(Boolean);
  }

  function sectionList(section) {
    return Array.isArray(section) ? [] : section.checklist || section.bullets || [];
  }

  function iconForHref(href = "") {
    const match = href.match(/\/(?:services|skills)\/([^/]+)\//);
    if (match) return match[1];
    if (href.includes("/blog/")) return "website-fixes";
    return "";
  }

  function topicalLabel(href = "") {
    if (href === "/contact/") return "Contact path";
    if (href.startsWith("/services/")) return "Service path";
    if (href.startsWith("/skills/")) return "Skill path";
    if (href.startsWith("/blog/")) return "Related guide";
    return "Support path";
  }

  function contextLabel(item) {
    return Array.isArray(item) ? item[0] : item.label;
  }

  function contextCopy(item) {
    const label = contextLabel(item);
    const copy = Array.isArray(item) ? item[1] : item.copy;
    return (copy || "")
      .replace(/^Use this service page when\b/i, `Use ${label} when`)
      .replace(/^Use this page when\b/i, `Use ${label} when`)
      .replace(/^Use this when\b/i, `Use ${label} when`)
      .replace(/^Use this for\b/i, `Use ${label} for`)
      .replace(/^Use this if\b/i, `Use ${label} if`)
      .replace(/^Use this with\b/i, `Use ${label} with`);
  }

  function contextHref(item) {
    return Array.isArray(item) ? item[2] : item.href;
  }

  function contextTitle(item) {
    return Array.isArray(item)
      ? item[3] || `View ${item[0]}`
      : item.title || `View ${item.label}`;
  }

  function paragraphParts(paragraph) {
    return Array.isArray(paragraph) ? paragraph.filter(Boolean) : [paragraph].filter(Boolean);
  }

  function isLinkedParagraph(value) {
    return Array.isArray(value) && value.some((part) => part && typeof part === "object" && part.href);
  }

  function paragraphText(paragraph) {
    return paragraphParts(paragraph).map((part) => typeof part === "string" ? part : linkText(part)).join("");
  }

  function linkTitle(part) {
    return part.title || `View ${part.text || part.label}`;
  }

  function linkText(part) {
    return part.text || part.label;
  }

  function tocItems(post) {
    const items = post.toc || post.sections.map((section) => sectionHeading(section));
    const mappedItems = items.map((item) => {
      if (typeof item === "string") {
        return { label: item, id: slugify(item) };
      }
      return item;
    });

    if (post.diagnosticTable) mappedItems.unshift({ label: post.diagnosticTable.heading, id: "choose-the-layer-from-the-evidence" });

    if (post.contextCards) {
      mappedItems.push({
        label: post.contextHeading || "Related implementation paths",
        id: "related-implementation-paths"
      });
    }

    return mappedItems;
  }

  function articleGroupLabel(post, section, index) {
    if (post.slug !== "something-broke-on-your-website") return "";

    const heading = sectionHeading(section);
    const groups = {
      "Match the symptom before touching the site": "Site Availability, Risk, and First Triage",
      "Start with what you can see": "Layout, CSS, and Visible Page Symptoms",
      "Common WordPress breaks": "WordPress, PHP, and CMS Breaks",
      "Common front-end breaks": "Forms, JavaScript, and Browser Behavior",
      "Common hosting, DNS, and SSL problems": "Security, Redirects, Hosting, and SSL",
      "Ecommerce and checkout problems need priority": "Ecommerce, Performance, and Handoff"
    };

    return groups[heading] || (index === 0 ? "Opening Diagnostic Checklist" : "");
  }
</script>

<Seo title={post.title.includes("|") ? post.title : `${post.title} | The Web Guy`} description={post.meta} schema={seoSchema} />

<main class={`blog-post-page blog-post-${post.slug}`}>
  {#if post.informational}
    <section class="hero hero--compact">
      <div class="hero-grid">
        <div>
          <p class="eyebrow">{post.eyebrow}</p>
          <h1>{post.h1 || post.title}</h1>
          <p class="hero-lede">{post.summary}</p>
        </div>
      </div>
    </section>
  {:else}
  <Hero
    compact={true}
    showCapabilityLinks={false}
    eyebrow={post.eyebrow}
    h1={post.h1 || post.title}
    intro={post.heroIntro || post.summary}
    cta={readingAction?.label || post.heroCta || "Send This Website Problem"}
    secondary={readingAction?.secondary || post.heroSecondary || "View Website Fixes"}
    secondaryHref={readingAction?.href || post.heroSecondaryHref || "/services/website-fixes/"}
    image={blogHeroImage(post)}
  />
  {/if}

  <Breadcrumbs items={breadcrumbs} />

  {#if post.slug === "topological-relevance-vector-seo"}
    <RelevanceArticle />
  {:else}
  <section class="section blog-article">
    <div class="article-layout">
      <nav class="article-toc" class:is-expanded={tocExpanded} aria-label="Article table of contents">
        <strong>In this guide</strong>
        <button class="article-toc-toggle" aria-expanded={tocExpanded} aria-controls="article-contents" onclick={() => tocExpanded = !tocExpanded}>In this guide · {tocItems(post).length} sections {tocExpanded ? "−" : "+"}</button>
        <ol id="article-contents">
          {#each tocItems(post) as item}
            <li><a href={`#${item.id}`} title={`Jump to ${item.label} in this guide`}>{item.label}</a></li>
          {/each}
        </ol>
      </nav>

      <div class="article-shell">
        <p class="eyebrow">{post.problemType}</p>

        {#if post.intro}
          <div class="article-intro">
            {#each post.intro as paragraph}
              <p>
                {#each paragraphParts(paragraph) as part}
                  {#if typeof part === "string"}
                    {part}
                  {:else}
                    <a class="text-link" href={part.href} title={linkTitle(part)}>{linkText(part)}</a>
                  {/if}
                {/each}
              </p>
            {/each}
          </div>
        {/if}

        {#if post.relatedSymptoms}<InternalLinkCopy paragraphs={[post.relatedSymptoms]} className="internal-link-copy--compact" />{/if}

        {#if post.exampleBlock}
          <aside class="article-callout article-example-block">
            <strong>{post.exampleBlock.heading || "Proof example"}</strong>
            <p>{post.exampleBlock.copy}</p>
            {#if post.exampleBlock.href}
              <a class="text-link" href={post.exampleBlock.href} title={post.exampleBlock.title || `View ${post.exampleBlock.label || "related support"}`}>{post.exampleBlock.label || "View related support"}</a>
            {/if}
          </aside>
        {/if}

        {#if post.diagnosticTable}
          <section class="article-section" id="choose-the-layer-from-the-evidence">
            <h2>{post.diagnosticTable.heading}</h2>
            <SortableTable caption={post.diagnosticTable.heading} columns={post.diagnosticTable.columns} rows={post.diagnosticTable.rows} />
          </section>
        {/if}

        {#each prioritySections as section}
          <section id={sectionId(section)} class="article-section article-section--priority">
            <h2>{sectionHeading(section)}</h2>

            {#each sectionBody(section) as paragraph}
              <p>
                {#each paragraphParts(paragraph) as part}
                  {#if typeof part === "string"}
                    {part}
                  {:else}
                    <a class="text-link" href={part.href} title={linkTitle(part)}>{linkText(part)}</a>
                  {/if}
                {/each}
              </p>
            {/each}

            {#if sectionList(section).length}
              <div class="article-checklist">
                <h3>{section.listTitle || "Checklist"}</h3>
                <ul>
                  {#each sectionList(section) as item}
                    <li>{item}</li>
                  {/each}
                </ul>
              </div>
            {/if}

            {#if !Array.isArray(section) && section.callout}
              <aside class="article-callout">
                <strong>{section.calloutTitle || "Worth noting"}</strong>
                <p>{section.callout}</p>
              </aside>
            {/if}
          </section>
        {/each}

        {#each standardSections as section, index}
          {@const groupLabel = articleGroupLabel(post, section, index)}
          {#if groupLabel}
            <div class="article-group-heading">
              <span>Diagnostic group</span>
              <h2>{groupLabel}</h2>
            </div>
          {/if}
          <section id={sectionId(section)} class="article-section">
            <h2>{sectionHeading(section)}</h2>

            {#each sectionBody(section) as paragraph}
              <p>
                {#each paragraphParts(paragraph) as part}
                  {#if typeof part === "string"}
                    {part}
                  {:else}
                    <a class="text-link" href={part.href} title={linkTitle(part)}>{linkText(part)}</a>
                  {/if}
                {/each}
              </p>
            {/each}

            {#if !Array.isArray(section) && section.figures}
              <div class="article-figure-grid">
                {#each section.figures as figure}
                  <figure class="article-figure">
                    <img src={figure.src} alt={figure.alt} loading="lazy" decoding="async" />
                    <figcaption>
                      <strong>{figure.title}</strong>
                      <span>{figure.caption}</span>
                    </figcaption>
                  </figure>
                {/each}
              </div>
            {/if}

            {#if !Array.isArray(section) && section.infographic}
              <TopoRankInfographic {...section.infographic} />
            {:else if !Array.isArray(section) && section.flowBranches}
              {#each section.flowBranches as branch}
                <h3>{branch.label}</h3>
                <div class="article-flow" aria-label={branch.label}>
                  {#each branch.steps as step, index}<span>{step}</span>{#if index < branch.steps.length - 1}<b aria-hidden="true">-&gt;</b>{/if}{/each}
                </div>
              {/each}
            {:else if !Array.isArray(section) && section.flow}
              <div class="article-flow" aria-label="Flow map">
                {#each section.flow as step, index}
                  <span>{step}</span>
                  {#if index < section.flow.length - 1}
                    <b aria-hidden="true">-&gt;</b>
                  {/if}
                {/each}
              </div>
            {/if}

            {#if sectionList(section).length}
              <div class="article-checklist">
                <h3>{section.listTitle || "Checklist"}</h3>
                <ul>
                  {#each sectionList(section) as item}
                    <li>{item}</li>
                  {/each}
                </ul>
              </div>
            {/if}

            {#if !Array.isArray(section) && section.afterBody}
              <InternalLinkCopy paragraphs={section.afterBody} />
            {/if}
            {#if !Array.isArray(section) && section.callout}
              <aside class="article-callout">
                <strong>{section.calloutTitle || "Worth noting"}</strong>
                <p>{section.callout}</p>
              </aside>
            {/if}
          </section>
          {#if post.midArticleCta && index === (post.midArticleCta.afterSectionIndex ?? 1)}
            <aside class="article-callout article-callout--cta">
              <strong>{post.midArticleCta.heading}</strong>
              <p>{post.midArticleCta.copy}</p>
              <div class="article-callout-actions">
                <a class="button button-primary" href={contactHrefWithContext("/contact/#request-form", {sourcePath: postPath, sourceTitle: breadcrumbTitle, sourceCta: post.midArticleCta.label})} title={post.midArticleCta.heading}>{post.midArticleCta.label}</a>
                {#if post.midArticleCta.secondaryHref}
                  <a class="text-link" href={post.midArticleCta.secondaryHref} title={post.midArticleCta.secondaryLabel}>{post.midArticleCta.secondaryLabel}</a>
                {/if}
              </div>
            </aside>
          {/if}
        {/each}

        {#if post.contextCards && showInArticleContextCards}
          <section id="related-implementation-paths" class="article-section article-context-section">
            <h2>{post.contextHeading || "Related implementation paths"}</h2>
            <p>{post.contextIntro || "If this article describes what is happening on your site, these related pages show the practical service paths that usually solve it."}</p>

            <div class="article-context-grid">
              {#each post.contextCards as card}
                <a href={contextHref(card)} title={contextTitle(card)}>
                  <strong>{contextLabel(card)}</strong>
                  <span>{contextCopy(card)}</span>
                </a>
              {/each}
            </div>
          </section>
        {/if}
        {#if post.references?.length}
          <section class="article-section" id="technical-references">
            <h2>Technical references</h2>
            <ul>{#each post.references as reference}<li><a class="text-link" href={reference.href}>{reference.text}</a></li>{/each}</ul>
          </section>
        {/if}
      </div>
    </div>
  </section>

  {/if}

  {#if !post.informational}
  <ContextualSupport
    sectionId="related-implementation-paths"
    eyebrow="Fix options"
    heading="Turn this article into the right fix path"
    intro="These links connect the symptom in the article to the service or skill path that usually handles the fix."
    items={contextualSupportItems}
  />

  <CtaBand
    heading={readingAction?.heading || post.finalCta?.heading || "Need this fixed on a real site?"}
    copy={readingAction?.copy || post.finalCta?.copy || post.cta || "Send the URL, the symptom, what should happen instead, and anything that changed recently."}
    label={readingAction?.label || post.finalCta?.label || "Send This Website Problem"}
    secondaryLabel={post.finalCta?.secondaryLabel || ""}
    secondaryHref={post.finalCta?.secondaryHref || ""}
    sourceTitle={post.h1 || post.title}
  />

  <section class="section section-effect section-effect--grid section-effect--low">
    <SectionHeading eyebrow="More troubleshooting" h2={post.otherHeading || "Other ways websites break"} body={post.otherIntro || ""} />
    <CardGrid
      className="card-grid compact-grid"
      items={otherCards}
    />
  </section>

  {/if}

  {#if post.informational}
    <section class="section section-effect section-effect--grid section-effect--low" id="other-technical-seo-articles">
      <SectionHeading eyebrow="Related reading" h2="Other articles about technical SEO" />
      <CardGrid className="card-grid compact-grid" items={technicalSeoCards} />
    </section>
  {/if}

  {#if post.faqs}
    <section class="section section-effect section-effect--traces section-effect--low">
      <SectionHeading eyebrow="FAQ" h2="Common questions" />
      <FaqList items={post.faqs} />
    </section>
  {/if}
</main>

<style>
  :global(.blog-article .article-section[id]),
  :global(#related-implementation-paths) {
    scroll-margin-top: 110px;
  }

  :global(.blog-post-broken-layouts-mobile-website-fixes > .hero h1) {
    font-size: clamp(2.15rem, 4.45vw, 4.05rem);
  }

  :global(.blog-post-broken-layouts-mobile-website-fixes > .hero .hero-actions) {
    margin-top: 6px;
  }

  :global(.article-callout--cta) {
    border-color: rgba(28, 199, 160, 0.34);
    background:
      linear-gradient(135deg, rgba(28, 199, 160, 0.14), rgba(255, 255, 255, 0.92)),
      var(--surface);
  }

  :global(.article-callout-actions) {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    align-items: center;
    margin-top: 14px;
  }

  :global(.article-callout-actions .button) {
    min-height: 42px;
    padding: 11px 16px;
  }

  :global(.blog-post-something-broke-on-your-website .article-layout),
  :global(.blog-post-something-broke-on-your-website .article-shell) {
    height: auto;
    min-height: 0;
  }

  :global(.blog-post-something-broke-on-your-website .blog-article) {
    padding-bottom: 54px;
  }

  :global(.blog-post-something-broke-on-your-website .article-shell) {
    padding-bottom: clamp(28px, 3vw, 36px);
  }

  :global(.blog-post-something-broke-on-your-website .article-section),
  :global(.blog-post-something-broke-on-your-website .article-layout),
  :global(.blog-post-something-broke-on-your-website .article-grid) {
    align-items: start;
    height: auto !important;
    min-height: 0 !important;
    margin-bottom: 0;
  }

  :global(.blog-post-something-broke-on-your-website .article-toc) {
    align-self: start;
    height: max-content;
    min-height: 0;
  }

  :global(.article-group-heading) {
    max-width: 840px;
    margin-top: clamp(46px, 5vw, 66px);
    padding-top: clamp(30px, 4vw, 44px);
    border-top: 1px solid rgba(17, 24, 39, 0.12);
  }

  :global(.article-group-heading span) {
    display: inline-block;
    margin-bottom: 8px;
    color: var(--accent-dark);
    font-size: 0.74rem;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  :global(.article-group-heading h2) {
    margin: 0;
  }

  :global(.article-group-heading + .article-section) {
    margin-top: 18px;
    padding-top: 0;
    border-top: 0;
  }
</style>
