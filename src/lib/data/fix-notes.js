import { applyEditorialNote, updates } from "./editorial-updates.js";
import contentDates from "./content-dates.json" with { type: "json" };
import { additionalFixNotes } from "./additional-fix-notes.js";
import { recentFixNotes } from "./recent-fix-notes.js";
import { fixNoteBilling } from "./fix-note-billing.js";

export const fixNotesDescription = "Anonymized work notes from cleanup, debugging, implementation, and support tasks, with historical billed amounts where verified.";

export const fixNoteCategoryDefinitions = [
  {
    slug: "website-fixes",
    label: "Website Fixes",
    description: "Broken layouts, CSS issues, JavaScript behavior, forms, embeds, and visible site problems."
  },
  {
    slug: "page-speed",
    label: "Page Speed",
    description: "Practical cleanup for heavy assets, images, scripts, caching, and mobile performance friction."
  },
  {
    slug: "technical-seo",
    label: "Technical SEO",
    description: "Crawl paths, metadata, headings, schema, indexation checks, and internal linking implementation."
  },
  {
    slug: "wordpress-support",
    label: "WordPress Support",
    description: "WordPress themes, plugins, page builders, form behavior, users, and maintenance cleanup."
  },
  {
    slug: "ai-website-cleanup",
    label: "AI Website Cleanup",
    description: "Generated pages cleaned up for structure, mobile behavior, content hierarchy, and maintainability."
  },
  {
    slug: "tracking-analytics",
    label: "Tracking & Analytics",
    description: "GA4, GTM, form events, hidden fields, lead paths, pixels, and measurement cleanup."
  },
  {
    slug: "api-integrations",
    label: "API Integrations",
    description: "Forms, CRMs, webhook payloads, API handoffs, field mapping, and integration verification."
  },
  {
    slug: "ecommerce-support",
    label: "Ecommerce Support",
    description: "Shopify, WooCommerce, product templates, checkout-adjacent issues, and storefront cleanup."
  },
  {
    slug: "landing-pages",
    label: "Landing Pages",
    description: "Service pages, local pages, campaign pages, conversion paths, and content hierarchy cleanup."
  },
  {
    slug: "production-debugging",
    label: "Production Debugging",
    description: "Live-site behavior, cache confusion, browser checks, deployment issues, and hard-to-reproduce bugs."
  },
  {
    slug: "security-hosting",
    label: "Security & Hosting",
    description: "Malware cleanup, suspicious users, file hardening, recovery staging, DNS, mail, hosting, and cache layers."
  },
  {
    slug: "automation-internal-tools",
    label: "Automation & Internal Tools",
    description: "Dashboards, utility scripts, admin workflows, import helpers, static-safe forms, and operational tooling."
  }
];

export const fixNotes = [
  {
    title: "Traced a Deceptive-Page Warning to an Obfuscated Database Payload",
    slug: "traced-deceptive-page-warning-obfuscated-database-payload",
    date: "2026-09-26",
    displayDate: "September 26, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "website-security-malware-cleanup",
    excerpt: "A WordPress security note about preserving forensic evidence, tracing a browser warning to injected database JavaScript, and validating the rest of the installation before closing the incident.",
    problemSummary: "A production WordPress site had been flagged for deceptive pages even though the obvious infected files had already been neutralized, which meant the remaining payload could be hiding outside the normal theme and plugin paths.",
    evidenceSummary: "Core and supported plugin files matched known-good sources, while an obfuscated JavaScript payload remained inside a database option outside the normal theme and plugin paths.",
    whatIChecked: [
      "Production database options, page-builder content, revisions, snippets, and user metadata",
      "WordPress core files against official checksums",
      "Supported plugins against version-specific file manifests",
      "Premium plugins, themes, must-use plugins, uploads, and external script domains",
      "Administrator access, registration settings, server rules, and local malware scans"
    ],
    whatIChanged: [
      "Preserved an untouched database export and hashed forensic file copy before remediation",
      "Removed the obfuscated JavaScript payload from the affected database option",
      "Deactivated an unnecessary file-manager plugin and disabled dashboard file editing",
      "Produced a cleaned local database while retaining the original evidence separately",
      "Documented the sweep, validation results, and remaining monitoring steps"
    ],
    resultSummary: "The hidden database payload was removed, core and supported plugin files were validated, and the cleanup retained enough evidence to explain the warning without making destructive guesses in production.",
    whatToWatchNext: [
      "Whether the external warning clears after the provider reviews the cleaned site",
      "Whether monitoring detects the same option or script pattern returning",
      "Whether access logs reveal the original entry point"
    ],
    toolsUsed: ["WordPress", "WP-CLI checksums", "Database inspection", "Local malware scanning"],
    tags: ["WordPress", "Malware", "Database Injection", "Forensics"],
    relatedServices: ["website-security-malware-cleanup", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Database Malware Cleanup Web Fix | The Web Guy",
    metaDescription: "Short security note about tracing a deceptive-page warning to obfuscated JavaScript in a WordPress database and validating the cleaned site."
  },
  {
    title: "Repaired reCAPTCHA Loading Without Disabling Page Optimization",
    slug: "repaired-recaptcha-loading-without-disabling-page-optimization",
    date: "2026-09-24",
    displayDate: "September 24, 2026",
    lastUpdated: null,
    category: "Production Debugging",
    serviceSlug: "production-debugging",
    excerpt: "A production debugging note about fixing a form CAPTCHA that disappeared when an optimization plugin delayed scripts ahead of their jQuery dependency.",
    problemSummary: "A homepage form showed a spinning or missing reCAPTCHA widget for logged-out visitors because its form scripts were being delayed in the wrong dependency order.",
    evidenceSummary: "The form worked for logged-in users but failed in a clean visitor session, where console output showed delayed form scripts executing before their jQuery dependency.",
    whatIChecked: [
      "Logged-in and clean logged-out form behavior",
      "Browser console errors and script execution order",
      "Form-plugin, reCAPTCHA, and jQuery dependencies",
      "Optimization-plugin delay settings",
      "Cached output before and after configuration changes"
    ],
    whatIChanged: [
      "Added narrow delay exclusions for the form, reCAPTCHA, variables, and jQuery scripts",
      "Purged and rebuilt the optimized cache",
      "Retested the form from a clean visitor session",
      "Verified the widget initializes automatically without new console errors"
    ],
    resultSummary: "The CAPTCHA and form now initialize in the correct order while the rest of the page keeps its performance optimizations.",
    whatToWatchNext: [
      "Whether optimization-plugin updates rename or rebundle the excluded files",
      "Whether future form add-ons introduce another dependency",
      "Whether cache rebuilds preserve the exclusion rules"
    ],
    toolsUsed: ["WordPress", "Browser console", "Fluent Forms", "Performance plugin configuration"],
    tags: ["reCAPTCHA", "Forms", "JavaScript", "Caching"],
    relatedServices: ["production-debugging", "wordpress-support", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "reCAPTCHA Script Loading Web Fix | The Web Guy",
    metaDescription: "Short production debugging note about repairing reCAPTCHA and form loading with targeted performance-plugin exclusions."
  },
  {
    title: "Allowed a Form Embed Through WordPress Security Without a Broad Bypass",
    slug: "allowed-form-embed-wordpress-security-without-broad-bypass",
    date: "2026-09-28",
    displayDate: "September 28, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress support note about tracing a form editor's 403 response to the firewall, adding a narrowly scoped exception, and correcting the replacement embed's responsive width.",
    problemSummary: "A form-script widget could not be edited because the firewall rejected its external embed code, and the replacement form rendered at a browser-default narrow iframe width.",
    evidenceSummary: "The failed editor request returned a 403 tied to one blocked POST parameter, while the replacement iframe rendered at its narrow browser-default width.",
    whatIChecked: [
      "The failing WordPress AJAX request and returned 403 response",
      "Firewall activity and the exact blocked POST parameter",
      "Original and replacement form embed markup",
      "Iframe sizing inside the page-builder column",
      "Live desktop and mobile form behavior"
    ],
    whatIChanged: [
      "Added an allowlist rule for only the required POST parameter",
      "Kept the rest of the firewall protection active",
      "Updated the iframe styling to fill its available container",
      "Published and verified the form fields, consent copy, button, and responsive layout"
    ],
    resultSummary: "The editor works again without weakening the firewall broadly, and the embedded form now uses the full available width across screen sizes.",
    whatToWatchNext: [
      "Whether the embed vendor changes the submitted parameter format",
      "Whether a firewall ruleset update overrides the exception",
      "Whether the form provider adds its own responsive sizing"
    ],
    toolsUsed: ["WordPress", "Wordfence", "Browser network panel", "Responsive CSS"],
    tags: ["WordPress", "Firewall", "Embedded Forms", "Responsive CSS"],
    relatedServices: ["wordpress-support", "website-fixes", "website-security-malware-cleanup"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Form Firewall Web Fix | The Web Guy",
    metaDescription: "Short WordPress note about fixing a firewall-blocked form editor and making the replacement iframe responsive."
  },
  {
    title: "Added Call Tracking, Tag Management, and Site Verification to a Static Site",
    slug: "added-call-tracking-tag-management-site-verification-static-site",
    date: "2026-09-29",
    displayDate: "September 29, 2026",
    lastUpdated: null,
    category: "Tracking & Analytics",
    serviceSlug: "analytics-tracking",
    excerpt: "A tracking implementation note about adding call tracking, Google Tag Manager, and Search Console verification to a client-routed static site without duplicating scripts.",
    problemSummary: "A statically generated site needed a coordinated measurement setup, but an older number-swap loader conflicted with the new call-tracking provider and client-side navigation could skip rescans.",
    evidenceSummary: "The site loaded a competing number-swap script, and client-side route changes did not reliably trigger the new call-tracking provider to rescan the page.",
    whatIChecked: [
      "Existing number-swap and booking-form scripts",
      "Client-side navigation behavior",
      "Privacy opt-out handling",
      "Tag-manager head and noscript placement",
      "Live script duplication and browser console output"
    ],
    whatIChanged: [
      "Added the supplied call-tracking loader sitewide",
      "Removed the competing number-swap loader while preserving booking forms",
      "Triggered rescans after client-side route changes",
      "Added tag-manager consent initialization, noscript fallback, and site verification",
      "Updated environment documentation and passed the full production build"
    ],
    resultSummary: "The site now has coordinated call tracking, tag management, and ownership verification that survives client-side navigation without loading competing number-replacement scripts.",
    whatToWatchNext: [
      "Whether container tags assume libraries the site does not use",
      "Whether future route changes still trigger call-number rescans",
      "Whether privacy controls stay aligned with new tracking tags"
    ],
    toolsUsed: ["CallRail", "Google Tag Manager", "Google Search Console", "Static-site build tooling"],
    tags: ["Call Tracking", "GTM", "Search Console", "Static Site"],
    relatedServices: ["analytics-tracking", "technical-seo-implementation", "api-integrations"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Static Site Tracking Setup Web Fix | The Web Guy",
    metaDescription: "Short analytics note about adding call tracking, GTM, and Search Console verification to a client-routed static site."
  },
  {
    title: "Replaced an Oversized Booking Embed With a Validated Lead Form",
    slug: "replaced-oversized-booking-embed-validated-lead-form",
    date: "2026-09-30",
    displayDate: "September 30, 2026",
    lastUpdated: null,
    category: "API Integrations",
    serviceSlug: "api-integrations",
    excerpt: "An API integration note about replacing a long service-page booking embed with a focused lead form, server-side validation, and the site's existing lead workflow.",
    problemSummary: "A service page was dominated by a long embedded booking form that disrupted the hero and asked for too much information before the visitor had engaged with the service content.",
    evidenceSummary: "The existing lead workflow could already receive qualified inquiries, so the oversized booking embed was adding conversion friction rather than supplying a missing backend handoff.",
    whatIChecked: [
      "Existing booking and lead-management flow",
      "Required fields for an initial service inquiry",
      "Modal behavior on the target service page",
      "Server validation and error responses",
      "Responsive layout, consent state, console, and generated routes"
    ],
    whatIChanged: [
      "Replaced the embed with a short name, phone, and email form",
      "Added an API endpoint and server-side input validation",
      "Connected successful submissions to the existing lead workflow",
      "Scoped the compact modal to the intended service page",
      "Corrected consent initialization and completed lint, type, build, route, and response checks"
    ],
    resultSummary: "The page has a shorter conversion path that fits the service experience while retaining server validation and the established lead-management handoff.",
    whatToWatchNext: [
      "Whether shorter intake changes lead quality",
      "Whether validation errors remain clear on mobile",
      "Whether the receiving workflow changes required fields"
    ],
    toolsUsed: ["TypeScript", "API route", "Server-side validation", "Responsive testing"],
    tags: ["Lead Form", "API", "Validation", "Conversion"],
    relatedServices: ["api-integrations", "landing-pages", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Validated Service Lead Form Web Fix | The Web Guy",
    metaDescription: "Short API integration note about replacing a large booking embed with a focused validated lead form."
  },
  {
    title: "Centralized Business Data and FAQ Schema During Pull Request Review",
    slug: "centralized-business-data-faq-schema-pull-request-review",
    date: "2026-09-25",
    displayDate: "September 25, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A technical SEO note about reviewing two related pull requests and consolidating business and FAQ facts so visible content and structured data share one source of truth.",
    problemSummary: "Business details and FAQ answers were repeated across components and schema, making it easy for the footer, contact page, visible FAQs, and structured data to drift apart.",
    evidenceSummary: "The same business facts and FAQ answers were maintained separately in visible components and structured data, creating multiple sources that could contradict one another.",
    whatIChecked: [
      "Business address, hours, coordinates, map data, profile link, and price range",
      "Footer, contact-page, and LocalBusiness schema output",
      "Visible homepage FAQ answers and FAQ schema",
      "Interaction between two independently submitted pull requests",
      "Static checks and all generated pages"
    ],
    whatIChanged: [
      "Consolidated business facts into a shared site-data object",
      "Updated the footer, contact page, and LocalBusiness schema to consume the shared data",
      "Made the visible FAQ section and FAQ schema use the same answer set",
      "Removed implementation-history comments that no longer helped maintainers",
      "Tested the changes together, built every page, and merged the pull requests in order"
    ],
    resultSummary: "Visible business information and structured data now stay aligned through shared sources instead of duplicate hand-maintained values.",
    whatToWatchNext: [
      "Whether new components bypass the shared data object",
      "Whether FAQ edits update both visible content and schema",
      "Whether future pull requests reintroduce duplicated facts"
    ],
    toolsUsed: ["Astro", "Git", "Structured data testing", "Static-site checks"],
    tags: ["Structured Data", "FAQ Schema", "Code Review", "Site Data"],
    relatedServices: ["technical-seo-implementation", "website-fixes", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Shared Site Data and FAQ Schema Web Fix | The Web Guy",
    metaDescription: "Short technical SEO note about centralizing business facts and FAQ answers across visible pages and structured data."
  },
  {
    title: "Built an Accessible Service Page With Custom Imagery and Schema",
    slug: "built-accessible-service-page-custom-imagery-schema",
    date: "2026-09-23",
    displayDate: "September 23, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A landing-page implementation note about turning a service brief into a responsive WordPress draft with custom imagery, clear process content, FAQs, and structured data.",
    problemSummary: "A new residential service needed a complete review-ready page rather than a thin template, including original visuals, detailed process information, financing context, and accessible mobile behavior.",
    evidenceSummary: "The supplied brief contained strong service, rebate, financing, and FAQ details, but the site lacked a complete accessible page, relevant imagery, and matching schema to present them.",
    whatIChecked: [
      "Service content, FAQs, calls to action, rebates, and financing details",
      "Service and FAQ schema requirements",
      "Image relevance, dimensions, formats, loading, and alt text",
      "Color contrast, keyboard focus, typography, and responsive overflow",
      "Shared header behavior on desktop and mobile"
    ],
    whatIChanged: [
      "Built the full service-page draft with a six-step process and stronger information hierarchy",
      "Created and optimized custom WebP service photography",
      "Added responsive dimensions, lazy loading, and descriptive alt text",
      "Refined contrast, focus states, typography, process panels, and the savings section",
      "Corrected shared-header CSS and kept the page unpublished for review"
    ],
    resultSummary: "The client received a polished, accessible service-page draft with useful depth, purpose-built imagery, and structured data ready for review before publication.",
    whatToWatchNext: [
      "Whether final client edits change schema-visible claims",
      "Whether the hero image remains the correct loading priority",
      "Whether shared header changes affect unrelated pages"
    ],
    toolsUsed: ["WordPress", "Responsive CSS", "WebP image optimization", "Schema markup"],
    tags: ["Landing Page", "Accessibility", "WebP", "Schema"],
    relatedServices: ["landing-pages", "wordpress-support", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Accessible WordPress Service Page Web Fix | The Web Guy",
    metaDescription: "Short landing-page note about building a responsive WordPress service page with custom WebP imagery, accessibility, FAQs, and schema."
  },
  {
    title: "Published Structured Blog Content With Optimized Featured Images",
    slug: "published-structured-blog-content-optimized-featured-images",
    date: "2026-09-27",
    displayDate: "September 27, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A content implementation note about converting supplied documents into polished WordPress articles with optimized imagery, metadata, internal links, and live verification.",
    problemSummary: "Several supplied articles needed to be published in an established WordPress design without losing their source images, SEO fields, categorization, or requested internal-link structure.",
    evidenceSummary: "The source documents included usable primary images and article structure, but the live posts still needed optimized assets, metadata, taxonomy, and requested internal links.",
    whatIChecked: [
      "Source documents and embedded primary images",
      "Existing post layout and taxonomy conventions",
      "Titles, excerpts, metadata, and internal-link requests",
      "Featured-image sizing, format, and alt text",
      "Public blog index and final article URLs"
    ],
    whatIChanged: [
      "Duplicated the established post structure for consistent layout",
      "Extracted source images and converted them to optimized WebP files",
      "Added article content, titles, excerpts, metadata, categories, and internal links",
      "Wrote descriptive image alt text",
      "Verified every article on the live index and at its public URL with cache-bypassing checks"
    ],
    resultSummary: "The articles were published in the site's native format with lighter featured images, complete metadata, and verified live placement.",
    whatToWatchNext: [
      "Whether future source documents use images large enough for featured placements",
      "Whether internal targets change after publication",
      "Whether the blog template introduces new required fields"
    ],
    toolsUsed: ["WordPress", "WebP conversion", "Metadata editing", "Live URL verification"],
    tags: ["WordPress", "Blog Publishing", "Image Optimization", "On-Page SEO"],
    relatedServices: ["technical-seo-implementation", "wordpress-support", "site-speed-performance"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Optimized WordPress Blog Publishing Web Fix | The Web Guy",
    metaDescription: "Short technical SEO note about publishing supplied articles with optimized WebP images, metadata, and internal links."
  },
  {
    title: "Consolidated Conflicting WordPress SEO Plugins",
    slug: "consolidated-conflicting-wordpress-seo-plugins",
    date: "2026-09-10",
    displayDate: "September 10, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A technical SEO note about importing settings into one supported plugin, removing duplicate output, and cleaning up canonical and internal-link inconsistencies.",
    problemSummary: "Two SEO plugins were producing overlapping controls and output, while internal links mixed hostname variants and an indexed profile URL retained campaign parameters.",
    whatIChecked: [
      "Active SEO plugins and their stored settings",
      "Page titles, canonical tags, schema, and XML sitemap output",
      "Internal links using www and non-www hostnames",
      "Indexed profile URLs with tracking parameters",
      "Frontend source after the consolidation"
    ],
    whatIChanged: [
      "Imported the existing configuration into the retained SEO plugin",
      "Removed the conflicting plugin output",
      "Rechecked metadata, canonicals, schema, and sitemap behavior",
      "Cleaned up mixed-host internal links and the tracked indexed URL"
    ],
    resultSummary: "The site now has one authoritative SEO configuration, cleaner source output, and fewer signals that could send crawlers to duplicate URL variants.",
    whatToWatchNext: [
      "Whether theme or plugin updates reintroduce duplicate schema",
      "Whether search results retire the parameterized URL",
      "Whether editors add mixed-host links in new content"
    ],
    toolsUsed: ["WordPress", "Rank Math", "SEO source review", "Crawl checks"],
    tags: ["WordPress", "SEO Plugins", "Canonical Tags", "Schema"],
    relatedServices: ["technical-seo-implementation", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress SEO Plugin Consolidation Web Fix | The Web Guy",
    metaDescription: "Short technical SEO note about consolidating duplicate WordPress SEO plugins and validating canonical, schema, and sitemap output."
  },
  {
    title: "Repaired Full-Screen Section Scrolling and Theme Overflow",
    slug: "repaired-full-screen-section-scrolling-theme-overflow",
    date: "2026-09-07",
    displayDate: "September 7, 2026",
    lastUpdated: null,
    category: "Website Fixes",
    serviceSlug: "website-fixes",
    excerpt: "A website repair note about isolating intermittent missing content and broken scrolling caused by full-screen rows, URL anchors, overflow rules, and overlapping optimization layers.",
    problemSummary: "Visitors intermittently lost page content or could not scroll through the homepage because several theme behaviors and cache layers were interacting unpredictably.",
    whatIChecked: [
      "Full-screen row and URL-anchor behavior",
      "Row overflow and section-height rules",
      "Overlapping cache and optimization plugins",
      "A duplicate homepage used for controlled testing",
      "Media weight and embedded widget placement"
    ],
    whatIChanged: [
      "Created a controlled duplicate page to isolate theme behavior",
      "Repaired section scrolling without disrupting the intended page sequence",
      "Adjusted the embedded proof section placement",
      "Optimized site media before preparing the repaired version for review"
    ],
    resultSummary: "The homepage regained predictable section scrolling and content visibility, with the risky theme interaction isolated before the changes were presented for review.",
    whatToWatchNext: [
      "Whether theme updates change full-screen row JavaScript",
      "Whether another optimization layer rewrites overflow styles",
      "Whether new sections use incompatible anchor settings"
    ],
    toolsUsed: ["WordPress", "Theme settings", "Browser testing", "Image optimization"],
    tags: ["Scrolling", "Overflow", "WordPress", "Theme Debugging"],
    relatedServices: ["website-fixes", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Full-Screen Scrolling Web Fix | The Web Guy",
    metaDescription: "Short website repair note about fixing missing content and broken scrolling caused by full-screen rows and overflow behavior."
  },
  {
    title: "Replaced Embedded Hero Forms With an Accessible Booking Modal",
    slug: "replaced-embedded-hero-forms-accessible-booking-modal",
    date: "2026-09-14",
    displayDate: "September 14, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A conversion cleanup note about removing oversized forms from service-page heroes and replacing them with a reusable, keyboard-accessible booking modal.",
    problemSummary: "Long embedded forms pushed service content down the page, created awkward spacing, and made the booking experience inconsistent across a large generated site.",
    whatIChecked: [
      "Shared service-page template and hero spacing",
      "Existing booking calls to action",
      "Modal focus, keyboard, close, backdrop, and scroll behavior",
      "Related-service recommendations",
      "Homepage, service, and general-content routes"
    ],
    whatIChanged: [
      "Removed the oversized hero form and excess template spacing",
      "Added a compact globally available booking modal",
      "Implemented focus trapping, Escape and backdrop close behavior, and internal scrolling",
      "Connected booking calls to action across the homepage and service pages",
      "Added persistent mobile and desktop contact actions and verified the production build"
    ],
    resultSummary: "The site gained a consistent booking path that preserves more room for service content and remains usable with keyboards and smaller screens.",
    whatToWatchNext: [
      "Whether embedded booking-provider changes affect modal height",
      "Whether all new CTAs use the shared modal trigger",
      "Whether conversion data improves after the shorter page path"
    ],
    toolsUsed: ["Shared templates", "Accessible modal", "Responsive testing", "Production build"],
    tags: ["Booking Modal", "Accessibility", "Landing Pages", "Conversion"],
    relatedServices: ["landing-pages", "website-fixes", "api-integrations"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Accessible Booking Modal Web Fix | The Web Guy",
    metaDescription: "Short landing-page note about replacing oversized embedded forms with a reusable accessible booking modal."
  },
  {
    title: "Rebuilt a Large Service-Site Image System and Mega Menu",
    slug: "rebuilt-large-service-site-image-system-mega-menu",
    date: "2026-09-18",
    displayDate: "September 18, 2026",
    lastUpdated: null,
    category: "Website Fixes",
    serviceSlug: "website-fixes",
    excerpt: "A website implementation note about replacing generic imagery across dozens of service pages, rebuilding an additional-services page, and reorganizing a dense mega menu.",
    problemSummary: "A large service website reused generic visuals, had inconsistent asset filenames, relied on weak fallback images, and presented additional services in a basic list that was hard to scan.",
    evidenceSummary: "The asset review found service-specific photos available for many pages, while the live site continued to reuse generic fallbacks and inconsistent filenames across key placements.",
    whatIChecked: [
      "Supplied photos and video assets against available service pages",
      "Hero, service, location, and supporting-content image placements",
      "Existing additional-services page and embedded videos",
      "Mega-menu hierarchy, duplicate links, and parent-link behavior",
      "Removed-page links, redirects, cache, and mobile presentation"
    ],
    whatIChanged: [
      "Optimized, renamed, matched, and deployed service-specific images across 32 pages",
      "Removed generic fallbacks and refreshed homepage, hero, footer, service, and location imagery",
      "Rebuilt the additional-services page with alternating image-and-description sections",
      "Reorganized the mega menu into clearer service columns with a distinct supporting-services area",
      "Added redirects for removed pages and verified navigation, links, imagery, and mobile output"
    ],
    resultSummary: "The site now uses more credible service-specific photography, presents secondary services as real content, and gives visitors a clearer route through a large service catalog.",
    whatToWatchNext: [
      "Whether newly added services receive unique images instead of fallbacks",
      "Whether menu changes preserve the intended column balance",
      "Whether removed URLs continue redirecting after platform updates"
    ],
    toolsUsed: ["WordPress", "Image optimization", "Menu builder", "Responsive QA"],
    tags: ["Imagery", "Mega Menu", "Service Pages", "Redirects"],
    relatedServices: ["website-fixes", "wordpress-support", "landing-pages"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Service Imagery and Mega Menu Web Fix | The Web Guy",
    metaDescription: "Short website note about replacing generic service imagery, rebuilding an additional-services page, and reorganizing a mega menu."
  },
  {
    title: "Prepared a Domain Migration Without Dropping the Existing Hostname",
    slug: "prepared-domain-migration-without-dropping-existing-hostname",
    date: "2026-09-22",
    displayDate: "September 22, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "hosting-dns-support",
    excerpt: "A hosting note about staging a custom-domain cutover, documenting the DNS records, and preserving the old hostname for redirects once ownership changes were ready.",
    problemSummary: "A deployed static site needed to move to a new primary domain without losing traffic or breaking the still-active domain before the required DNS records were available.",
    evidenceSummary: "The hosting project was ready to accept the new hostname, but ownership-verification DNS records were still unavailable and the current domain needed to remain active through cutover.",
    whatIChecked: [
      "Current hosting and custom-domain configuration",
      "DNS records required for verification",
      "Existing-domain preservation and redirect path",
      "Header and footer social-profile links",
      "Staging deployment after the supporting site changes"
    ],
    whatIChanged: [
      "Prepared the hosting project for new-domain verification",
      "Documented the exact DNS work needed before cutover",
      "Staged the old-domain redirect plan without activating it prematurely",
      "Added supplied social links and verified the staged deployment"
    ],
    resultSummary: "The new-domain configuration and redirect plan were prepared while the existing hostname remained active. DNS cutover and final redirect checks were still pending.",
    whatToWatchNext: [
      "Whether DNS records are added exactly as documented",
      "Whether TLS certificates finish provisioning before redirect activation",
      "Whether canonical URLs, sitemap, analytics, and Search Console need final domain updates"
    ],
    toolsUsed: ["Render", "DNS planning", "Static-site deployment", "Redirect planning"],
    tags: ["Domain Migration", "DNS", "Redirects", "Hosting"],
    relatedServices: ["hosting-dns-support", "technical-seo-implementation", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Domain Migration Preparation Web Fix | The Web Guy",
    metaDescription: "Short hosting note about preparing a custom-domain cutover while preserving the existing hostname and redirect path."
  },
  {
    title: "Removed a WordPress Backdoor While Separating a WAF Crawl Block",
    slug: "removed-wordpress-backdoor-separated-waf-crawl-block",
    date: "2026-09-03",
    displayDate: "September 3, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "website-security-malware-cleanup",
    excerpt: "A security cleanup note about distinguishing a real WordPress compromise from a separate hosting firewall problem that was blocking external site-health crawlers.",
    problemSummary: "A site-health crawl failed while the WordPress installation also contained backdoor code, injected theme scripts, a malicious plugin, and an unauthorized administrator account.",
    whatIChecked: [
      "Crawler responses at the hosting and firewall layers",
      "Theme files, plugins, administrator accounts, and database content",
      "Known malicious code and persistence patterns",
      "Post-cleanup WordPress file and database indicators",
      "Frontend presentation affected by removed compromised files"
    ],
    whatIChanged: [
      "Removed the backdoor code, injected scripts, malicious plugin, and unauthorized account",
      "Swept the database for remaining indicators",
      "Verified the WordPress installation after cleanup",
      "Documented the remaining firewall issue as a separate hosting task",
      "Repaired footer styling affected by removal of the compromised theme code"
    ],
    resultSummary: "The WordPress compromise was cleaned without falsely treating the unrelated firewall crawl block as evidence that malware remained.",
    whatToWatchNext: [
      "Whether the hosting provider adjusts the crawler-blocking rule",
      "Whether file monitoring detects the removed patterns returning",
      "Whether all administrator credentials and salts have been rotated"
    ],
    toolsUsed: ["WordPress", "Database scanning", "File inspection", "WAF diagnostics"],
    tags: ["WordPress", "Backdoor", "WAF", "Malware Cleanup"],
    relatedServices: ["website-security-malware-cleanup", "wordpress-support", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Backdoor and WAF Web Fix | The Web Guy",
    metaDescription: "Short security note about removing a WordPress compromise while separating an unrelated hosting firewall crawl block."
  },
  {
    title: "Fixed a WordPress Critical Error Caused by a Cache Plugin",
    slug: "fixed-wordpress-critical-error-caused-cache-plugin",
    date: "2026-08-18",
    displayDate: "August 18, 2026",
    lastUpdated: null,
    category: "Production Debugging",
    serviceSlug: "production-debugging",
    excerpt: "A production support note about restoring CMS access after a caching plugin caused WordPress to show a critical-error screen.",
    problemSummary: "The WordPress dashboard and site workflow were blocked by a critical error, preventing both the client and content team from working in the CMS.",
    whatIChecked: [
      "The critical-error state and available WordPress access",
      "Recently active performance and cache plugins",
      "The failing plugin path",
      "Site behavior after isolating the suspected component"
    ],
    whatIChanged: [
      "Removed the failing cache-plugin path from the active runtime",
      "Confirmed the site and CMS became available again",
      "Documented that the removed optimization behavior would need a safer replacement"
    ],
    resultSummary: "WordPress access was restored quickly, and the failed optimization layer was isolated instead of leaving the whole site unavailable.",
    whatToWatchNext: [
      "Whether a compatible plugin version can be reintroduced safely",
      "Whether page caching needs a replacement before traffic peaks",
      "Whether error logs reveal a broader compatibility problem"
    ],
    toolsUsed: ["WordPress", "Plugin isolation", "Error diagnosis", "Live verification"],
    tags: ["WordPress", "Critical Error", "Caching", "Plugin Conflict"],
    relatedServices: ["production-debugging", "wordpress-support", "site-speed-performance"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Cache Plugin Critical Error Web Fix | The Web Guy",
    metaDescription: "Short production support note about restoring WordPress after a caching plugin caused a critical error."
  },
  {
    title: "Rebuilt Static WordPress Caching Across Hundreds of URLs",
    slug: "rebuilt-static-wordpress-caching-hundreds-urls",
    date: "2026-08-03",
    displayDate: "August 3, 2026",
    lastUpdated: null,
    category: "Page Speed",
    serviceSlug: "site-speed-performance",
    excerpt: "A performance engineering note about moving fixes into a child theme and must-use plugin, rebuilding static caching, and verifying hundreds of production URLs without stale-host leaks.",
    problemSummary: "A WordPress site had inconsistent output across live, local, staging, and cached production copies, including old host references, layout shifts, duplicate schema, and cache files that could be regenerated stale.",
    whatIChecked: [
      "Live, local, staging, and production layouts and assets",
      "Browser traces, console output, cache behavior, and page paint",
      "Database host references, canonical URLs, and schema duplication",
      "Header, hero, form, font, and embedded-widget behavior",
      "Every production URL selected for static-cache generation"
    ],
    whatIChanged: [
      "Built a child theme and must-use performance plugin so fixes lived in versionable files",
      "Added critical CSS, layout-stability rules, delayed noncritical scripts, and asset protections",
      "Reworked purge and rebuild controls to avoid writing stale or redirected pages",
      "Normalized old environment URLs and removed duplicate LocalBusiness-style schema",
      "Rebuilt the intended production cache set with no failures and removed temporary deployment tools"
    ],
    resultSummary: "Production gained deterministic static caching, cleaner rendered output, safer admin controls, and a verified cache set covering the intended production URLs.",
    whatToWatchNext: [
      "Whether content saves purge only the affected cache paths",
      "Whether new plugins reintroduce old hostnames or duplicate schema",
      "Whether delayed third-party scripts remain compatible with lead forms"
    ],
    toolsUsed: ["WordPress", "Child theme", "MU plugin", "Chrome performance traces"],
    tags: ["Static Cache", "WordPress", "Performance", "Production QA"],
    relatedServices: ["site-speed-performance", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Static Cache Rebuild Web Fix | The Web Guy",
    metaDescription: "Short performance note about rebuilding safe static WordPress caching and verifying hundreds of production URLs."
  },
  {
    title: "Built a Production-Ready Static Service Website in Astro",
    slug: "built-production-ready-static-service-website-astro",
    date: "2026-07-22",
    displayDate: "July 22, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A website build note about turning approved mockups into a reusable Astro site with service templates, local pages, structured data, optimized assets, and deployment guardrails.",
    problemSummary: "A new local-service brand needed a complete fast website that matched the approved design while remaining reusable across services, locations, articles, legal pages, and future content changes.",
    whatIChecked: [
      "Approved homepage structure and brand direction",
      "Required service, service-area, blog, contact, legal, and utility routes",
      "Shared business data, templates, navigation, calls to action, and schema",
      "Asset orientation, formats, dimensions, alt text, and deployment paths",
      "Desktop, mobile, staging, indexing, and production deployment behavior"
    ],
    whatIChanged: [
      "Built reusable Astro components and data-driven service and location templates",
      "Centralized site data, metadata, canonical rules, sitemap generation, and staging noindex controls",
      "Implemented the full route set with local copy, FAQs, internal links, and structured data",
      "Created optimized responsive image variants and corrected weak or broken visuals",
      "Completed full-page visual QA and production polish before deployment"
    ],
    resultSummary: "The project became a production-ready static website with a consistent design system, reusable content architecture, local SEO support, and verified responsive output.",
    whatToWatchNext: [
      "Whether editors keep shared facts in the centralized data source",
      "Whether new routes are included in sitemap and internal navigation",
      "Whether production-only asset paths remain correct after hosting changes"
    ],
    toolsUsed: ["Astro", "Structured data", "Responsive image pipeline", "Render"],
    tags: ["Astro", "Static Site", "Local SEO", "Design System"],
    relatedServices: ["landing-pages", "technical-seo-implementation", "site-speed-performance"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Astro Service Website Build Web Fix | The Web Guy",
    metaDescription: "Short website build note about creating a production-ready Astro service site with reusable templates, local pages, schema, and optimized assets."
  },
  {
    title: "Expanded Local Pages With Consistent FAQs and Structured Data",
    slug: "expanded-local-pages-consistent-faqs-structured-data",
    date: "2026-07-20",
    displayDate: "July 20, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A local SEO implementation note about expanding a set of location and service pages with unique local content, linked service sections, consistent FAQ behavior, and page-specific schema.",
    problemSummary: "A multi-location site had thin or inconsistent local pages, generic internal links, duplicated editor content, and FAQ markup that behaved differently from one page to another.",
    whatIChecked: [
      "Supplied spreadsheet changes and page-specific review notes",
      "Location and service page relationships",
      "Local landmarks, neighborhoods, roads, universities, and nearby communities",
      "Internal links, ACF-controlled content, FAQs, forms, and schema",
      "Final page count, wrapper cleanliness, and consistent accordion behavior"
    ],
    whatIChanged: [
      "Expanded local copy and corrected service and condition links",
      "Added linked location and service sections plus local FAQs",
      "Implemented relevant organization, list, and FAQ structured data where appropriate",
      "Removed duplicate editor content when custom fields already controlled the output",
      "Standardized accordion CSS and JavaScript and verified the full affected page set"
    ],
    resultSummary: "The local page set became more useful and internally connected, with consistent FAQs and structured data across the reviewed page set.",
    whatToWatchNext: [
      "Whether newly added locations follow the same schema and FAQ pattern",
      "Whether local claims stay accurate as locations and service offerings change",
      "Whether internal links keep pointing to the most specific relevant pages"
    ],
    toolsUsed: ["WordPress", "ACF", "Schema markup", "Bulk page QA"],
    tags: ["Local SEO", "FAQ Schema", "Internal Linking", "Location Pages"],
    relatedServices: ["technical-seo-implementation", "wordpress-support", "landing-pages"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Local Page FAQ and Schema Web Fix | The Web Guy",
    metaDescription: "Short technical SEO note about expanding local pages with unique content, internal links, FAQs, and structured data."
  },
  {
    title: "Turned a Shopify Speed Audit Into a Verified Theme Release",
    slug: "turned-shopify-speed-audit-verified-theme-release",
    date: "2026-07-18",
    displayDate: "July 18, 2026",
    lastUpdated: null,
    category: "Page Speed",
    serviceSlug: "ecommerce-support",
    excerpt: "A Shopify performance note about reconciling work against the current theme, delaying noncritical apps, improving responsive image priority, and publishing only after measured staging QA.",
    problemSummary: "Performance work had started against an older theme while app embeds, third-party scripts, blocking styles, and image priorities continued to affect the live storefront.",
    whatIChecked: [
      "Current theme Liquid, snippets, sections, templates, and app embeds",
      "JavaScript and CSS loading, hero images, product galleries, and delivery scripts",
      "Product and cart behavior after each optimization",
      "Representative homepage, collection, product, content, and local landing pages",
      "Mobile and desktop Lighthouse runs, Chrome traces, screenshots, and sitemap status"
    ],
    whatIChanged: [
      "Reapplied the performance work to the client's current theme",
      "Delayed noncritical support, promotion, and proof widgets until appropriate visitor intent",
      "Made stylesheet delivery less blocking and improved responsive image output and fetch priority",
      "Preserved preview, product, cart, and delivery behavior through repeated QA",
      "Published after approval, retained a rollback theme, and delivered a measured performance report"
    ],
    resultSummary: "The measured performance checks improved, the checked sitemap URLs returned successfully, and a documented rollback path remained available.",
    whatToWatchNext: [
      "Whether new app embeds add blocking work back to the theme",
      "Whether future theme merges preserve responsive image and loading changes",
      "Whether product and cart scripts remain stable after app updates"
    ],
    toolsUsed: ["Shopify Liquid", "Lighthouse", "Chrome traces", "Visual regression screenshots"],
    tags: ["Shopify", "Page Speed", "Theme Release", "Core Web Vitals"],
    relatedServices: ["ecommerce-support", "site-speed-performance", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Shopify Performance Release Web Fix | The Web Guy",
    metaDescription: "Short Shopify note about turning a speed audit into a measured theme release with staging QA and rollback support."
  },
  {
    title: "Built an Admin-Only WordPress CRM for Estimate Intake",
    slug: "built-admin-only-wordpress-crm-estimate-intake",
    date: "2026-07-13",
    displayDate: "July 13, 2026",
    lastUpdated: null,
    category: "API Integrations",
    serviceSlug: "api-integrations",
    excerpt: "A WordPress integration note about building an admin-only CRM and estimate form flow that captured lead context, UTM data, and follow-up details without exposing CRM language on the public site.",
    problemSummary: "The business site needed a request-estimate workflow that stayed simple for visitors but saved enough lead detail for real follow-up, source tracking, and internal status management.",
    whatIChecked: [
      "Public estimate form fields and required intake details",
      "Lead source, landing-page, and referrer capture needs",
      "UTM field handling and follow-up requirements",
      "Admin-side lead views, notes, and export needs",
      "Spam protection, thank-you routing, and owner notifications"
    ],
    whatIChanged: [
      "Built an admin-only CRM plugin for estimate leads and follow-up workflows",
      "Saved lead source, landing page, referring URL, and UTM fields with each submission",
      "Added nonce protection, sanitization, honeypot filtering, and local lead-table storage to the form flow",
      "Set the form to redirect to `/thank-you/` when available and send owner notifications when configured",
      "Added dashboard views, lead detail screens, status updates, reminders, and CSV export"
    ],
    resultSummary: "The site gained a cleaner estimate intake path that stayed visitor-friendly while giving the business usable lead context and follow-up controls inside WordPress.",
    whatToWatchNext: [
      "Whether owner notification settings stay configured after future plugin or hosting changes",
      "Whether uploaded photo handling and lead-table growth need maintenance rules later",
      "Whether UTM naming stays consistent across traffic sources and campaigns"
    ],
    toolsUsed: ["WordPress", "Custom plugin development", "Gutenberg blocks", "CSV export tooling"],
    tags: ["WordPress", "CRM", "Estimate Form", "Lead Tracking"],
    relatedServices: ["api-integrations", "analytics-tracking", "wordpress-support"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Estimate CRM Intake Web Fix | The Web Guy",
    metaDescription: "Short API integration note about building an admin-only WordPress CRM and estimate intake flow with UTM capture and follow-up controls."
  },
  {
    title: "Built a Local-First Workflow App With Session Continuity",
    slug: "built-local-first-workflow-app-session-continuity",
    date: "2026-07-17",
    displayDate: "July 17, 2026",
    lastUpdated: null,
    category: "Automation & Internal Tools",
    serviceSlug: "api-integrations",
    excerpt: "An internal tools note about building a private mode-based workflow app with timers, session continuity, device-local attachments, and export controls instead of depending on a cloud-synced task stack.",
    problemSummary: "The project needed a private workflow system that could separate operating modes, keep continuity between sessions, and store notes and attachments locally without pushing sensitive data into a hosted service.",
    whatIChecked: [
      "Mode definitions and session rules",
      "Focus and recovery timer requirements",
      "Microtask and reset-flow behavior",
      "Local browser storage and attachment handling",
      "Export, deletion, and recurring-block controls"
    ],
    whatIChanged: [
      "Built the first release around predefined modes instead of one large undifferentiated backlog",
      "Added focus and recovery timers plus one active microtask per session",
      "Added a reset flow, last-session continuity, and timeline-style session tracking",
      "Stored session records in local browser storage and kept attachments in IndexedDB",
      "Added recurring mode blocks, private reports, export, and deletion controls"
    ],
    resultSummary: "The app became a practical private operating system for focused work blocks, with enough local persistence to resume sessions without adding cloud-account overhead.",
    whatToWatchNext: [
      "Whether local-storage schema changes need migration handling as the app grows",
      "Whether export formats stay useful if reports or attachment metadata expand",
      "Whether very large local attachments affect browser performance over time"
    ],
    toolsUsed: ["Next.js", "React", "IndexedDB", "Local browser storage"],
    tags: ["Internal Tools", "Workflow App", "Local-First", "Session Tracking"],
    relatedServices: ["api-integrations", "production-debugging", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Local-First Workflow App Web Fix | The Web Guy",
    metaDescription: "Short internal tools note about building a local-first workflow app with timers, session continuity, and device-local attachments."
  },
  {
    title: "Structured Client-Facing HTML Invoices for Detailed Work Blocks",
    slug: "structured-client-facing-html-invoices-detailed-work-blocks",
    date: "2026-07-15",
    displayDate: "July 15, 2026",
    lastUpdated: null,
    category: "Automation & Internal Tools",
    serviceSlug: "api-integrations",
    excerpt: "An internal operations note about maintaining project-specific HTML invoices that made hours, rates, totals, and technical work descriptions easier for clients to review line by line.",
    problemSummary: "The billing workflow needed a repeatable invoice format that could show real technical work in plain language, stay browser-friendly, and print cleanly without depending on a third-party invoice builder.",
    whatIChecked: [
      "Invoice layout structure and metadata fields",
      "Line-item readability for technical work summaries",
      "Hours, rate, subtotal, and total-due presentation",
      "Print styling and browser rendering behavior",
      "Per-project file organization for invoice history"
    ],
    whatIChanged: [
      "Standardized a reusable HTML and CSS invoice shell with clear branding, metadata, and totals sections",
      "Organized invoice history under project-specific folders so each billing trail stayed easy to review",
      "Expanded line-item descriptions so technical work blocks were understandable without extra translation",
      "Kept the layout print-friendly for browser export while still reading cleanly on screen",
      "Used the invoice files as a durable client-facing record of hours, scope, and completed work"
    ],
    resultSummary: "The invoice workflow became easier to reuse and gave each billing block enough context that a client could audit the work without chasing separate notes.",
    whatToWatchNext: [
      "Whether totals should eventually be generated from structured data instead of manual HTML edits",
      "Whether PDF export or shared partials would reduce repetition across projects",
      "Whether longer invoice histories should move into a more formal internal template system"
    ],
    toolsUsed: ["HTML", "CSS", "Browser print preview", "Project file organization"],
    tags: ["Invoices", "Internal Tools", "Client Reporting", "Documentation"],
    relatedServices: ["api-integrations", "analytics-tracking", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "HTML Invoice Workflow Web Fix | The Web Guy",
    metaDescription: "Short internal tools note about structuring client-facing HTML invoices with detailed work blocks and print-clean totals."
  },
  {
    title: "Rebuilt a WordPress Site From a Crawl Into Reusable Blocks",
    slug: "rebuilt-wordpress-site-from-crawl-into-reusable-blocks",
    date: "2026-06-29",
    displayDate: "June 29, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress rebuild note about taking a live-site crawl and turning it into a custom theme architecture with reusable Gutenberg blocks, custom post types, and a Vite-based asset pipeline.",
    problemSummary: "The site needed a rebuild path that preserved imported content but moved it into an editable WordPress structure instead of freezing the whole design into one-off hardcoded templates.",
    whatIChecked: [
      "Crawled live-site content and page inventory",
      "Theme architecture needed for reusable sections",
      "Custom post type and taxonomy requirements",
      "Dynamic block opportunities for page sections and galleries",
      "Frontend asset build and deployment constraints"
    ],
    whatIChanged: [
      "Built a custom WordPress theme shell with PHP templates, shared components, and Vite-managed frontend assets",
      "Registered custom post types and taxonomies for offers, projects, reviews, jobs, and imported content organization",
      "Added dynamic Gutenberg blocks for page heroes, breadcrumbs, offers, brands, galleries, maps, and reviews",
      "Set up crawl, import, seed, and modernization scripts so imported content could be moved into the new structure",
      "Kept the homepage template-part driven and interior pages block-based so the site stayed easier to evolve"
    ],
    resultSummary: "The rebuild created a more maintainable WordPress content model where reusable sections, imported media, and future page changes could live inside the theme instead of scattered hardcoded layouts.",
    whatToWatchNext: [
      "Whether imported media and crawl-generated content stay aligned with the new content model",
      "Whether dynamic block render callbacks need regression checks after WordPress updates",
      "Whether the Vite manifest and built assets are refreshed consistently before deployment"
    ],
    toolsUsed: ["WordPress", "PHP", "Gutenberg blocks", "Vite", "WP-CLI"],
    tags: ["WordPress", "Theme Rebuild", "Gutenberg", "Content Migration"],
    relatedServices: ["wordpress-support", "landing-pages", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Rebuild From Crawl Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about rebuilding a site from a crawl into reusable Gutenberg blocks and a custom theme architecture."
  },
  {
    title: "Optimized a Shopify Theme for Page Speed and Core Web Vitals",
    slug: "optimized-shopify-theme-page-speed-core-web-vitals",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "Page Speed",
    serviceSlug: "ecommerce-support",
    excerpt: "A Shopify performance note about auditing theme files, app embeds, LCP behavior, and third-party scripts before applying staging-theme speed improvements.",
    problemSummary: "The storefront had performance friction from theme assets, app embeds, render-blocking resources, product-page scripts, and third-party support widgets that needed a careful staging pass.",
    whatIChecked: [
      "Shopify theme source files and Liquid layout",
      "App embeds and third-party script loading",
      "JavaScript bundles and CSS delivery",
      "Image and LCP behavior",
      "Product and cart behavior tied to delivery fields"
    ],
    whatIChanged: [
      "Deferred non-critical third-party and support-app loaders",
      "Adjusted stylesheet loading so key page rendering was less blocked",
      "Added priority hints for the likely LCP image path",
      "Scoped delivery-related scripts more tightly to the sections that needed them",
      "Verified product and cart behavior after the performance changes"
    ],
    resultSummary: "The staging theme had clearer performance wins without breaking product, cart, or delivery-field behavior.",
    whatToWatchNext: [
      "Whether new app embeds add blocking scripts later",
      "Whether image swaps keep LCP dimensions and priority intact",
      "Whether checkout-adjacent scripts still behave after theme updates"
    ],
    toolsUsed: ["Shopify", "Liquid", "Lighthouse", "Real-browser testing"],
    tags: ["Shopify", "Page Speed", "Core Web Vitals", "Third-Party Scripts"],
    relatedServices: ["ecommerce-support", "site-speed-performance", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Shopify Page Speed Web Fix | The Web Guy",
    metaDescription: "Short Web Fix about optimizing a Shopify staging theme for page speed, Core Web Vitals, and safer third-party script loading."
  },
  {
    title: "Cleaned a WordPress Install and Database After Malware",
    slug: "cleaned-wordpress-install-database-after-malware",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "security-hosting-reliability",
    excerpt: "A WordPress security note about scanning files and database records, packaging clean deployable files, and removing a malicious user from the database.",
    problemSummary: "The site needed a malware cleanup pass that covered both the downloaded WordPress files and the database records where persistence could hide.",
    whatIChecked: [
      "Downloaded WordPress file copy",
      "Database user and usermeta records",
      "Suspicious PHP and upload-folder executables",
      "Redirect rules and hidden persistence patterns",
      "Old backup, staging, cache, and dump folders"
    ],
    whatIChanged: [
      "Scanned files for common backdoor and malware patterns",
      "Built clean deployable core and content packages while preserving required active assets",
      "Excluded stale backup, staging, cache, and runtime dump folders from the clean package",
      "Used a temporary cleanup tool to inspect and remove a malicious database user",
      "Documented cleanup findings and remaining follow-up steps"
    ],
    resultSummary: "The recovery path separated active production assets from risky leftovers and removed the confirmed malicious user from the database.",
    whatToWatchNext: [
      "Whether administrator passwords and salts are rotated after cleanup",
      "Whether stale backups return through future uploads",
      "Whether security scans stay clean after redeployment"
    ],
    toolsUsed: ["WordPress", "Database review", "File scanning", "Cleanup tooling"],
    tags: ["WordPress", "Malware Cleanup", "Database", "Security"],
    relatedServices: ["security-hosting-reliability", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Malware Database Cleanup Web Fix | The Web Guy",
    metaDescription: "Short Web Fix about cleaning a WordPress install and database after malware, including file scanning and malicious user removal."
  },
  {
    title: "Traced a Live WordPress Display Problem to Host Cache",
    slug: "traced-live-wordpress-display-problem-host-cache",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "Production Debugging",
    serviceSlug: "production-debugging",
    excerpt: "A production debugging note about plugin updates, frontend display checks, and a live-site mismatch caused by cache beyond WordPress.",
    problemSummary: "The site looked corrected in the local copy after updates, but the public page still served older processed assets.",
    whatIChecked: [
      "Updated WordPress plugins",
      "Frontend display after the update pass",
      "Available WordPress cache controls",
      "Client-side CSS and JavaScript optimization settings",
      "Local output compared with the live site"
    ],
    whatIChanged: [
      "Retested the affected frontend display after plugin updates",
      "Cleared or disabled the cache and optimization controls available inside WordPress",
      "Confirmed the corrected site output worked outside the live cache layer",
      "Documented that hosting, CDN, or server-side optimization cache still needed purged"
    ],
    resultSummary: "The issue was narrowed to an upstream cache layer, which kept the work focused on cache purging instead of unnecessary template edits.",
    whatToWatchNext: [
      "Whether hosting has a reliable purge process",
      "Whether CDN and server optimization tools are documented",
      "Whether future plugin updates should be checked from an uncached path"
    ],
    toolsUsed: ["WordPress", "Browser testing", "Cache review", "Local comparison"],
    tags: ["WordPress", "Cache", "Production Debugging", "Plugin Updates"],
    relatedServices: ["production-debugging", "wordpress-support", "security-hosting-reliability"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Host Cache Debugging Web Fix | The Web Guy",
    metaDescription: "Short production debugging note about tracing a live WordPress display issue to a host or CDN cache layer."
  },
  {
    title: "Fixed Contact Form Email Delivery With Authenticated Sending",
    slug: "fixed-contact-form-email-delivery-authenticated-sending",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress support note about a contact form that appeared to submit but failed notification delivery until authenticated mail sending was configured.",
    problemSummary: "The frontend form showed an error after submission, and testing pointed toward server mail delivery rather than page caching or spam filtering.",
    whatIChecked: [
      "Reported frontend form behavior",
      "Live form submission flow",
      "Cache and spam-filtering assumptions",
      "Server mail delivery path",
      "Backend mail test results"
    ],
    whatIChanged: [
      "Added and configured a mail delivery plugin",
      "Connected an authenticated API-based sending path",
      "Ran backend mail delivery tests",
      "Verified the frontend form returned successful submissions after the change"
    ],
    resultSummary: "The contact form could send successfully through an authenticated mail route instead of depending on unreliable default server mail.",
    whatToWatchNext: [
      "Whether API credentials or account permissions expire",
      "Whether form plugin updates change notification behavior",
      "Whether SPF, DKIM, or DMARC should be tightened later"
    ],
    toolsUsed: ["WordPress", "Mail delivery plugin", "Gmail API", "Form testing"],
    tags: ["WordPress", "Forms", "Email Delivery", "SMTP"],
    relatedServices: ["wordpress-support", "website-fixes", "analytics-tracking"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Contact Form Email Delivery Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about fixing contact form email delivery with authenticated sending."
  },
  {
    title: "Resolved an Unused Instagram Feed Plugin Issue",
    slug: "resolved-unused-instagram-feed-plugin-issue",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress plugin note about updating an Instagram feed plugin, tracing the remaining issue to authentication, and removing it when the feed was no longer needed.",
    problemSummary: "An Instagram feed plugin still had a display or connection issue after updating because the integration needed to be reauthorized.",
    whatIChecked: [
      "Instagram feed plugin version",
      "Frontend display behavior",
      "Plugin connection and authentication state",
      "Whether the feed was still part of the current site workflow"
    ],
    whatIChanged: [
      "Updated the affected plugin",
      "Confirmed the remaining issue was tied to reinitializing the Instagram connection",
      "Verified the feed was no longer being used",
      "Deactivated the plugin instead of keeping an unused integration active"
    ],
    resultSummary: "The site avoided carrying a broken, unused social feed integration and reduced one more plugin maintenance surface.",
    whatToWatchNext: [
      "Whether the feed should be rebuilt before being reactivated",
      "Whether unused plugins are reviewed during future maintenance",
      "Whether social API token changes affect other integrations"
    ],
    toolsUsed: ["WordPress", "Plugin review", "Frontend testing", "Integration settings"],
    tags: ["WordPress", "Plugin Cleanup", "Instagram", "Maintenance"],
    relatedServices: ["wordpress-support", "website-fixes", "ongoing-webmaster-support"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Instagram Plugin Cleanup Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about resolving an unused Instagram feed plugin issue by updating, checking authentication, and deactivating it."
  },
  {
    title: "Added Floating Click-to-Call and Review Badge Support",
    slug: "added-floating-click-to-call-review-badge-support",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "Tracking & Analytics",
    serviceSlug: "analytics-tracking",
    excerpt: "A site support note about adding a persistent phone CTA, review badges, cached rating data, and click tracking inside a static export workflow.",
    problemSummary: "The site needed easier phone access and stronger review proof without breaking the existing static route setup.",
    whatIChecked: [
      "Shared layout shell",
      "Mobile and desktop CTA placement",
      "Review badge display areas",
      "Cached rating and review-count behavior",
      "Static export compatibility"
    ],
    whatIChanged: [
      "Added a floating click-to-call button across the site",
      "Wired the phone CTA into the shared layout so it appeared consistently",
      "Set up homepage and footer review badge support",
      "Added cached fallback handling for review rating and count data",
      "Verified phone-click tracking within the static export flow"
    ],
    resultSummary: "Visitors had a more persistent phone path and the site could show review proof while keeping the static build stable.",
    whatToWatchNext: [
      "Whether review API credentials are configured on the server side",
      "Whether phone-click events remain visible in analytics",
      "Whether mobile CTA placement conflicts with future widgets"
    ],
    toolsUsed: ["Next.js", "GA4", "Google Places API", "Yelp API"],
    tags: ["Tracking", "CTA", "Reviews", "Static Site"],
    relatedServices: ["analytics-tracking", "landing-pages", "react-static-sites"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Click-to-Call and Review Badge Web Fix | The Web Guy",
    metaDescription: "Short support note about adding a floating phone CTA, review badge support, cached review data, and tracking to a static site."
  },
  {
    title: "Fixed Mobile Bio Popup Scrolling and Project Image Quality",
    slug: "fixed-mobile-bio-popup-scrolling-project-image-quality",
    date: "2026-07-01",
    displayDate: "July 1, 2026",
    lastUpdated: null,
    category: "Website Fixes",
    serviceSlug: "website-fixes",
    excerpt: "A frontend Web Fix about repairing a mobile popup scroll issue, adding a project card, and correcting blurry responsive image output.",
    problemSummary: "The page had a bio popup that showed scrollbars but would not scroll properly on affected views, and new project imagery exposed a responsive image sizing problem.",
    whatIChecked: [
      "Mobile and laptop popup behavior",
      "Lightbox content scrolling",
      "Panel positioning and overflow rules",
      "Project card listing output",
      "Responsive image sizes compared with viewport width"
    ],
    whatIChanged: [
      "Adjusted mobile CSS so the popup content could scroll normally",
      "Added the requested project card and matching detail page",
      "Removed an unrelated extra card from the listing",
      "Reoptimized affected project images",
      "Added a larger default image size for cleaner card and project display"
    ],
    resultSummary: "The popup became usable on smaller views and project images loaded at a size that better matched their display area.",
    whatToWatchNext: [
      "Whether future popup content exceeds the available mobile height",
      "Whether new project images include appropriate generated sizes",
      "Whether builder or lightbox updates change overflow behavior"
    ],
    toolsUsed: ["WordPress", "CSS review", "GLightbox", "Responsive image testing"],
    tags: ["Mobile Layout", "CSS", "Images", "WordPress"],
    relatedServices: ["website-fixes", "wordpress-support", "landing-pages"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Mobile Popup and Image Quality Web Fix | The Web Guy",
    metaDescription: "Short website Web Fix about repairing mobile popup scrolling and correcting blurry responsive project images."
  },
  {
    title: "Built a Static-Site Lead Handler and Contact Popup Flow",
    slug: "built-static-site-lead-handler-contact-popup-flow",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "API Integrations",
    serviceSlug: "api-integrations",
    excerpt: "An integration note about building a standalone lead submission service, documenting deployment settings, and later routing requests through an embedded CRM popup.",
    problemSummary: "The static site needed a lead handling path that could support form posts, validation, email delivery, attachments, and a fallback CRM-oriented contact flow.",
    whatIChecked: [
      "Static site form requirements",
      "CORS origin needs",
      "JSON, form, and multipart submission behavior",
      "Transactional email delivery requirements",
      "Existing CRM popup and tracking expectations"
    ],
    whatIChanged: [
      "Created a standalone Node and Express lead submission service",
      "Added validation, honeypot handling, CORS allowlisting, file attachment support, and a health route",
      "Documented local setup, environment variables, deployment settings, endpoint usage, and security notes",
      "Restored a third-party CRM form inside a popup modal",
      "Tracked the sticky contact click and verified the static export still built successfully"
    ],
    resultSummary: "The site had both a documented custom lead handler and a practical CRM popup route while keeping static deployment intact.",
    whatToWatchNext: [
      "Whether the custom lead endpoint remains needed if CRM routing owns the flow",
      "Whether CORS origins stay current after domain changes",
      "Whether analytics still separates popup opens from completed leads"
    ],
    toolsUsed: ["Node.js", "Express", "Next.js", "GA4"],
    tags: ["API Integrations", "Forms", "Static Site", "CRM"],
    relatedServices: ["api-integrations", "analytics-tracking", "react-static-sites"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Static Site Lead Handler Web Fix | The Web Guy",
    metaDescription: "Short API integration note about building a static-site lead handler and contact popup flow."
  },
  {
    title: "Cleaned Up FAQ Sections Across WordPress Pages",
    slug: "cleaned-up-faq-sections-across-wordpress-pages",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress content cleanup note about reviewing affected pages, fixing FAQ sections, and tightening visible layout details.",
    problemSummary: "Several pages had FAQ areas and surrounding page sections that were inconsistent or did not match the expected presentation.",
    whatIChecked: [
      "Affected page set",
      "FAQ section content",
      "Visible layout consistency",
      "Page areas that did not look correct",
      "Frontend output after edits"
    ],
    whatIChanged: [
      "Reviewed the pages that needed FAQ cleanup",
      "Fixed FAQ sections across the affected pages",
      "Adjusted visible content and layout details",
      "Retested the updated page output for consistency"
    ],
    resultSummary: "The FAQ sections and nearby content blocks read more consistently across the affected WordPress pages.",
    whatToWatchNext: [
      "Whether new FAQs follow the same structure",
      "Whether schema output should be checked after content edits",
      "Whether page builder updates alter spacing again"
    ],
    toolsUsed: ["WordPress", "Page review", "Content cleanup", "Frontend QA"],
    tags: ["WordPress", "FAQ", "Content Cleanup", "Page Layout"],
    relatedServices: ["wordpress-support", "landing-pages", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress FAQ Cleanup Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about cleaning up FAQ sections and visible page layout details."
  },
  {
    title: "Staged and Cleaned a WordPress Recovery Backup Locally",
    slug: "staged-cleaned-wordpress-recovery-backup-locally",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "security-hosting-reliability",
    excerpt: "A WordPress recovery note about staging an original backup locally, cleaning import files, refreshing core, and quarantining suspicious inactive assets.",
    problemSummary: "The recovery needed to preserve active production content while separating the working site from stale, risky, or malware-like files.",
    whatIChecked: [
      "Original site backup and database dump",
      "Local WordPress configuration",
      "Active themes, plugins, uploads, and security rules",
      "Old staging, backup, cache, and platform artifact folders",
      "Suspicious top-level PHP and displaced plugin or theme files"
    ],
    whatIChanged: [
      "Staged the backup and database dump in a local WordPress environment",
      "Cleaned the SQL dump into import-ready database files",
      "Configured local database connection and import tooling",
      "Refreshed core WordPress files while preserving active content",
      "Created quarantine areas for inactive, stale, risky, and malware-like files"
    ],
    resultSummary: "The recovery environment became easier to inspect because active site assets were preserved while questionable leftovers were isolated.",
    whatToWatchNext: [
      "Whether quarantined files are needed before final removal",
      "Whether production upload limits and security rules need mirrored during deployment",
      "Whether fresh scans stay clean after restoring the cleaned package"
    ],
    toolsUsed: ["XAMPP", "WordPress", "SQL cleanup", "File quarantine"],
    tags: ["WordPress", "Recovery", "Malware Cleanup", "Local Staging"],
    relatedServices: ["security-hosting-reliability", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Backup Recovery Web Fix | The Web Guy",
    metaDescription: "Short WordPress recovery note about staging a backup locally, cleaning database imports, refreshing core files, and quarantining suspicious assets."
  },
  {
    title: "Built a Role-Aware Operations Dashboard Prototype",
    slug: "built-role-aware-operations-dashboard-prototype",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "Automation & Internal Tools",
    serviceSlug: "automation-internal-tools",
    excerpt: "An internal tools note about building a dashboard prototype with role-aware views, activity data, charts, map previews, and installation documentation.",
    problemSummary: "The project needed a reviewable dashboard prototype that could show field activity, approvals, users, settings, admin views, and public-facing embed behavior.",
    whatIChecked: [
      "Dashboard and public page structure",
      "Role-specific access expectations",
      "Activity data fields and location metadata",
      "Responsive behavior across desktop, tablet, and mobile",
      "Build readiness and documentation coverage"
    ],
    whatIChanged: [
      "Built public pages, dashboard pages, admin views, API routes, mock data, and shared components",
      "Added role-aware behavior for admins, owners, team members, and workers",
      "Created activity views with filters, date ranges, charts, map previews, and installation snippets",
      "Added install and embed documentation",
      "Verified responsive layout and production build behavior"
    ],
    resultSummary: "The prototype gave stakeholders a realistic way to review the operational workflow before connecting the dashboard to live data.",
    whatToWatchNext: [
      "Whether mock roles map cleanly to real auth rules",
      "Whether installation snippets need versioning",
      "Whether chart and map data should be paginated as volume grows"
    ],
    toolsUsed: ["Next.js", "Database schema", "Charts", "Responsive QA"],
    tags: ["Internal Tools", "Dashboard", "Next.js", "Prototype"],
    relatedServices: ["automation-internal-tools", "api-integrations", "react-static-sites"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Operations Dashboard Prototype Web Fix | The Web Guy",
    metaDescription: "Short internal tools note about building a role-aware operations dashboard prototype."
  },
  {
    title: "Completed Requested Site Modifications and Output Review",
    slug: "completed-requested-site-modifications-output-review",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "Website Fixes",
    serviceSlug: "website-fixes",
    excerpt: "A small support note about completing requested site edits and reviewing the updated page output afterward.",
    problemSummary: "The site needed a focused set of requested modifications and a quick review to confirm the edits appeared correctly.",
    whatIChecked: [
      "Requested modification list",
      "Affected page output",
      "Visible presentation after edits",
      "Basic browser behavior"
    ],
    whatIChanged: [
      "Completed the requested site modifications",
      "Reviewed the updated page output",
      "Confirmed the visible changes were applied correctly"
    ],
    resultSummary: "The requested changes were applied and checked against the updated frontend output.",
    whatToWatchNext: [
      "Whether additional follow-up edits are grouped into a clearer task list",
      "Whether future changes need screenshots before and after",
      "Whether any cache layer delays the visible update"
    ],
    toolsUsed: ["Browser testing", "Frontend review", "Site editor"],
    tags: ["Website Fixes", "Frontend QA", "Content Updates", "Support"],
    relatedServices: ["website-fixes", "ongoing-webmaster-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Site Modification Review Web Fix | The Web Guy",
    metaDescription: "Short website support note about completing requested site modifications and reviewing the updated output."
  },
  {
    title: "Refactored a Next.js Site for Static Hosting",
    slug: "refactored-nextjs-site-static-hosting",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "Production Debugging",
    serviceSlug: "react-static-sites",
    excerpt: "A static-site deployment note about converting a Next.js app for static export, removing server-only integrations, and preserving form and analytics behavior.",
    problemSummary: "The app needed to move toward static hosting, but it still contained server-only routes, private-key integrations, and deployment assumptions that would not work in a static export.",
    whatIChecked: [
      "Next.js export configuration",
      "Old API routes and server-only packages",
      "Form submission paths",
      "Analytics and conversion snippets",
      "Sitemap, robots, and hosting configuration"
    ],
    whatIChanged: [
      "Configured static export and verified the build output directory",
      "Removed old API routes and unused server-only dependencies",
      "Replaced forms with a shared static-safe form system",
      "Added a public lead endpoint configuration and clear missing-endpoint errors",
      "Added GA4 support for successful submissions and contact clicks"
    ],
    resultSummary: "The project became deployable as a static site while keeping lead capture and analytics behavior explicit.",
    whatToWatchNext: [
      "Whether the external lead endpoint is monitored",
      "Whether old server-only integrations are reintroduced",
      "Whether deployment docs stay aligned with the actual hosting target"
    ],
    toolsUsed: ["Next.js", "Render", "GA4", "Static export"],
    tags: ["Next.js", "Static Site", "Deployment", "Forms"],
    relatedServices: ["react-static-sites", "api-integrations", "analytics-tracking"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Next.js Static Hosting Refactor Web Fix | The Web Guy",
    metaDescription: "Short Web Fix about refactoring a Next.js app for static hosting while preserving forms and analytics."
  },
  {
    title: "Removed WordPress Backdoors and Hardened File Access",
    slug: "removed-wordpress-backdoors-hardened-file-access",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "security-hosting-reliability",
    excerpt: "A WordPress security note about removing malicious plugin directories, injected theme code, cache payloads, and hardening sensitive file access.",
    problemSummary: "The affected WordPress sites shared malware patterns across plugin directories, theme files, cache artifacts, and hard-coded admin persistence.",
    whatIChecked: [
      "Malicious plugin-like directories",
      "Theme payload files",
      "Cache artifacts containing malware payloads",
      "Injected script tags and admin backdoor logic",
      "File access rules and WordPress configuration hardening"
    ],
    whatIChanged: [
      "Removed malicious plugin directories and related injected files",
      "Cleaned modified theme files by removing injected scripts and backdoor code",
      "Cleared malicious cache artifacts",
      "Updated access rules to restrict sensitive files, executable upload paths, backup files, logs, XML-RPC, and direct access to sensitive paths",
      "Updated WordPress configuration hardening settings"
    ],
    resultSummary: "The cleanup removed confirmed backdoors and added file-level hardening to reduce the same compromise paths from staying exposed.",
    whatToWatchNext: [
      "Whether all administrator accounts and passwords are reset",
      "Whether plugin and theme updates close the original entry point",
      "Whether future scans detect the same payload family"
    ],
    toolsUsed: ["WordPress", "File review", ".htaccess", "Security scanning"],
    tags: ["WordPress", "Malware Cleanup", "Hardening", "Backdoors"],
    relatedServices: ["security-hosting-reliability", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Backdoor Cleanup Web Fix | The Web Guy",
    metaDescription: "Short security Web Fix about removing WordPress backdoors, malware payloads, and hardening sensitive file access."
  },
  {
    title: "Updated a Static Promotion Page and Chat Script",
    slug: "updated-static-promotion-page-chat-script",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A static-site update note about replacing an old promotion, fixing print-page routing, updating share copy, and adding a chat script behind cookie approval.",
    problemSummary: "The static site needed a new promotion to replace an older offer, plus chat support that depended on cookie/script approval before firing publicly.",
    whatIChecked: [
      "Promotion listing order",
      "Print-page route behavior",
      "Text and email share copy",
      "Static HTML pages that needed the chat script",
      "Cookie approval requirements for the chat provider"
    ],
    whatIChanged: [
      "Added the new promotion in the requested position",
      "Removed the old promotion and matching print page",
      "Fixed the print link by routing it through the static print redirect map",
      "Updated promo, print, text, and email share wording",
      "Added the chat script across the static HTML site and documented the remaining cookie approval step"
    ],
    resultSummary: "The promotion flow and print route matched the new offer, and the chat script was installed pending public cookie-script approval.",
    whatToWatchNext: [
      "Whether cookie consent settings allow the chat script to load",
      "Whether old promotion URLs need redirects",
      "Whether future offers update print and share copy together"
    ],
    toolsUsed: ["Static HTML", "Browser testing", "Cookie consent review", "Routing review"],
    tags: ["Landing Pages", "Static Site", "Promotions", "Chat Script"],
    relatedServices: ["landing-pages", "website-fixes", "react-static-sites"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Static Promotion Page Web Fix | The Web Guy",
    metaDescription: "Short landing page Web Fix about updating a static promotion page, print route, share copy, and chat script."
  },
  {
    title: "Repaired Custom Permalinks for Location-Based Service Pages",
    slug: "repaired-custom-permalinks-location-based-service-pages",
    date: "2026-06-15",
    displayDate: "June 15, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress note about investigating location-based page hierarchy, building an admin linking utility, and resolving custom permalink 404s.",
    problemSummary: "New location-based service pages needed to resolve through a custom URL structure, but normal page parent fields did not explain or repair the relationship.",
    whatIChecked: [
      "WordPress dashboard page settings",
      "Elementor page settings",
      "Custom post type entries and ACF fields",
      "SEO plugin settings, snippets, child theme files, and plugin-accessible files",
      "REST API data for working pages"
    ],
    whatIChanged: [
      "Confirmed the builder was not controlling the parent and page hierarchy",
      "Identified that normal pages were linked to location records through their parent value",
      "Built a custom admin utility to match unparented pages with the right location records",
      "Added rewrite and request-resolution logic for the custom URL format",
      "Updated location pages to link visitors to the new child service pages"
    ],
    resultSummary: "Previously failing custom service URLs resolved correctly, and future pages could be linked to their location parent from a safer dashboard tool.",
    whatToWatchNext: [
      "Whether new location pages follow the same parent-linking workflow",
      "Whether rewrite rules need flushed after deployment",
      "Whether canonical URLs and internal links stay aligned"
    ],
    toolsUsed: ["WordPress", "Elementor", "ACF", "REST API"],
    tags: ["WordPress", "Permalinks", "Custom Post Types", "Elementor"],
    relatedServices: ["wordpress-support", "technical-seo-implementation", "landing-pages"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Custom Permalink Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about repairing custom permalinks for location-based service pages."
  },
  {
    title: "Reviewed Builder-Based Site Performance and Design Constraints",
    slug: "reviewed-builder-based-site-performance-design-constraints",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Page Speed",
    serviceSlug: "site-speed-performance",
    excerpt: "A performance review note about auditing a builder-based WordPress site, tightening visible spacing, and documenting deeper structural speed limits.",
    problemSummary: "The site had design and performance concerns tied to builder output, theme architecture, repeated assets, and main-thread constraints.",
    whatIChecked: [
      "Theme and plugin architecture",
      "Builder-driven layout behavior",
      "Loaded assets and repeated background images",
      "Lighthouse performance and accessibility audit results",
      "Frontend spacing, sizing, and visual consistency"
    ],
    whatIChanged: [
      "Tightened homepage spacing and sizing for a more consistent layout",
      "Identified repeated oversized background image usage",
      "Reviewed main-thread performance constraints",
      "Documented which gains were limited by the current builder and theme structure",
      "Outlined that major Lighthouse improvements would require deeper structural rebuilding"
    ],
    resultSummary: "The immediate layout polish improved while the larger performance limits were documented before overpromising small theme tweaks.",
    whatToWatchNext: [
      "Whether repeated background assets can be replaced or resized",
      "Whether critical pages deserve a lighter rebuild",
      "Whether plugin updates add more global assets"
    ],
    toolsUsed: ["Lighthouse", "WordPress", "Blocksy", "Frontend review"],
    tags: ["Page Speed", "WordPress", "Builder Cleanup", "Performance Review"],
    relatedServices: ["site-speed-performance", "wordpress-support", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Builder-Based Performance Review Web Fix | The Web Guy",
    metaDescription: "Short page speed note about reviewing a builder-based WordPress site and documenting structural performance constraints."
  },
  {
    title: "Prepared Bulk Location Page Imports and Elementor Templates",
    slug: "prepared-bulk-location-page-imports-elementor-templates",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A WordPress implementation note about preparing draft location-page imports, metadata, schema, map embeds, and Elementor template JSON for review.",
    problemSummary: "A multi-location page set needed safer import tooling that could create draft pages, preserve metadata, avoid overwriting live slugs, and prepare builder-ready content.",
    whatIChecked: [
      "WordPress export files",
      "Local service and location HTML folders",
      "Available PHP and Node.js import options",
      "Existing live slugs and parent path mappings",
      "Elementor template structure"
    ],
    whatIChanged: [
      "Shifted import tooling to Node.js after PHP access was ruled out",
      "Built draft-only import workflows to avoid overwriting live pages",
      "Generated metadata-only draft imports with schema, map embeds, SEO fields, image IDs, source tracking, and parent IDs",
      "Converted service HTML content into Elementor-compatible JSON outputs",
      "Uploaded generated drafts and reviewed pages individually in the builder"
    ],
    resultSummary: "The location page import became safer and more reviewable, with generated drafts and builder templates prepared before final internal linking and image updates.",
    whatToWatchNext: [
      "Whether generated pages receive final internal links",
      "Whether images are replaced before launch",
      "Whether future imports keep draft-only safeguards"
    ],
    toolsUsed: ["WordPress", "Elementor", "Node.js", "Schema validation"],
    tags: ["WordPress", "Elementor", "Landing Pages", "Bulk Import"],
    relatedServices: ["landing-pages", "wordpress-support", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Location Page Import Web Fix | The Web Guy",
    metaDescription: "Short WordPress implementation note about preparing bulk location page imports and Elementor templates."
  },
  {
    title: "Uploaded and Structured Blog Posts With Schema Output",
    slug: "uploaded-structured-blog-posts-schema-output",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A WordPress content note about uploading blog posts, matching formatting, configuring metadata, and validating schema output.",
    problemSummary: "The provided blog content needed to be imported into WordPress with consistent formatting, indexable metadata, and working structured data.",
    whatIChecked: [
      "Provided HTML and content package",
      "Existing blog formatting",
      "Slug and canonical requirements",
      "Author, category, and indexation settings",
      "Schema output behavior"
    ],
    whatIChanged: [
      "Uploaded and formatted the blog posts",
      "Matched the existing blog presentation",
      "Configured slugs and canonicals from the provided file naming",
      "Added Open Graph and meta considerations",
      "Resolved schema injection issues by moving schema output through a controlled field and validating it"
    ],
    resultSummary: "The posts were published in a consistent format with metadata and schema output that could be checked cleanly.",
    whatToWatchNext: [
      "Whether future content packages keep consistent naming",
      "Whether schema fields are filled before publishing",
      "Whether indexation settings match the content plan"
    ],
    toolsUsed: ["WordPress", "ACF", "Schema validator", "Content QA"],
    tags: ["Technical SEO", "WordPress", "Schema", "Blog Content"],
    relatedServices: ["technical-seo-implementation", "wordpress-support", "landing-pages"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Blog Schema Upload Web Fix | The Web Guy",
    metaDescription: "Short technical SEO note about uploading WordPress blog content and validating schema output."
  },
  {
    title: "Audited a WordPress Site for Remaining Malware Indicators",
    slug: "audited-wordpress-site-remaining-malware-indicators",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "security-hosting-reliability",
    excerpt: "A security audit note about scanning for infected pages, reviewing malware indicators, and identifying where deeper filesystem access was still needed.",
    problemSummary: "After earlier cleanup work, the site still needed a pass for unresolved malware signs and a clear boundary around what could be verified without deeper access.",
    whatIChecked: [
      "Still-infected page indicators",
      "Injected content patterns",
      "Remaining malware signals",
      "Available WordPress-level evidence",
      "Need for deeper filesystem verification"
    ],
    whatIChanged: [
      "Scanned for pages that still appeared infected",
      "Reviewed remaining malware indicators",
      "Checked for unresolved injected content",
      "Documented that FTP or filesystem access was required for a deeper verification pass"
    ],
    resultSummary: "The audit clarified what looked clean from available access and what still required filesystem-level review.",
    whatToWatchNext: [
      "Whether FTP access is available for the next pass",
      "Whether security scans stay quiet after cache clears",
      "Whether suspicious files return after cleanup"
    ],
    toolsUsed: ["WordPress", "Security audit", "Malware scan", "Access review"],
    tags: ["WordPress", "Malware Audit", "Security", "Filesystem Access"],
    relatedServices: ["security-hosting-reliability", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Malware Audit Web Fix | The Web Guy",
    metaDescription: "Short security note about auditing a WordPress site for remaining malware indicators and access needs."
  },
  {
    title: "Migrated Site Content Between Domains Without a Rebuild",
    slug: "migrated-site-content-between-domains-without-rebuild",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Website Fixes",
    serviceSlug: "website-fixes",
    excerpt: "A small migration note about transferring requested site content from an older domain to a newer one and verifying the move.",
    problemSummary: "Content needed to move from one domain to another without turning a small migration request into a larger rebuild.",
    whatIChecked: [
      "Source content on the old domain",
      "Destination page content",
      "Requested transfer scope",
      "Visible output after migration"
    ],
    whatIChanged: [
      "Moved the requested content to the new domain",
      "Checked the destination output",
      "Verified the requested content transfer was complete"
    ],
    resultSummary: "The content moved cleanly and the destination page reflected the requested transfer.",
    whatToWatchNext: [
      "Whether redirects are needed from the old URLs",
      "Whether internal links point to the new domain",
      "Whether metadata should be updated after the content move"
    ],
    toolsUsed: ["Content review", "Browser testing", "Migration QA"],
    tags: ["Website Fixes", "Content Migration", "Domain Move", "QA"],
    relatedServices: ["website-fixes", "landing-pages", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Small Content Migration Web Fix | The Web Guy",
    metaDescription: "Short website Web Fix about migrating content between domains and verifying the transfer."
  },
  {
    title: "Reviewed a WordPress Site for Suspicious Plugin-Like Files",
    slug: "reviewed-wordpress-site-suspicious-plugin-like-files",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "security-hosting-reliability",
    excerpt: "A WordPress security note about reviewing a compromised-looking site from dashboard access only and outlining the deeper cleanup path.",
    problemSummary: "The initial access was limited to wp-admin, but suspicious files and theme compromise indicators still needed to be reviewed and documented.",
    whatIChecked: [
      "Available WordPress admin access",
      "Backup plugin export options",
      "Security scan results",
      "Suspicious plugin-like files with misleading names",
      "Active theme compromise indicators"
    ],
    whatIChanged: [
      "Downloaded the available backup for offline review",
      "Started security scanning from the dashboard",
      "Identified suspicious injected files using misleading names",
      "Reviewed active theme compromise indicators",
      "Outlined the clean-file replacement path for core, themes, plugins, permissions, database, and users"
    ],
    resultSummary: "The review established the likely compromise pattern and made clear which cleanup work required FTP or full filesystem access.",
    whatToWatchNext: [
      "Whether full filesystem access is provided",
      "Whether clean core, theme, and plugin copies can replace modified files",
      "Whether user access and database records are reviewed after file cleanup"
    ],
    toolsUsed: ["WordPress", "WPVivid", "Wordfence", "Security review"],
    tags: ["WordPress", "Security Review", "Malware", "Access Limits"],
    relatedServices: ["security-hosting-reliability", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Suspicious WordPress File Review Web Fix | The Web Guy",
    metaDescription: "Short WordPress security note about reviewing suspicious plugin-like files with limited dashboard access."
  },
  {
    title: "Recovered Multiple WordPress Sites After Malware Injection",
    slug: "recovered-multiple-wordpress-sites-after-malware-injection",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Security & Hosting",
    serviceSlug: "security-hosting-reliability",
    excerpt: "A malware recovery note about restoring down sites, removing injected scripts, reviewing suspicious users, replacing core files, and starting hardening.",
    problemSummary: "Multiple WordPress sites were affected by active injection scripts, suspicious admin users, compromised files, and at least one visible down or error state.",
    whatIChecked: [
      "Active injection scripts",
      "Suspicious WordPress administrator users",
      "Modified theme and core files",
      "Downloaded site files scanned locally",
      "Database malware patterns and live security scan results"
    ],
    whatIChanged: [
      "Restored an affected site from a down or error state back to live status",
      "Removed unknown backup or administrator access after review",
      "Replaced compromised WordPress core directories with clean copies where needed",
      "Cleaned injected code patterns from files and database records",
      "Updated a supporting plugin and resolved a related chat widget display issue"
    ],
    resultSummary: "The urgent recovery work brought the affected sites back into a cleaner, usable state and started the post-cleanup hardening path.",
    whatToWatchNext: [
      "Whether all credentials and security salts are rotated",
      "Whether remaining plugins and themes are fully updated",
      "Whether scheduled scans confirm no reinfection"
    ],
    toolsUsed: ["WordPress", "Wordfence", "Local file scanning", "Database scan"],
    tags: ["WordPress", "Malware Recovery", "Security", "Database Cleanup"],
    relatedServices: ["security-hosting-reliability", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Malware Recovery Web Fix | The Web Guy",
    metaDescription: "Short security Web Fix about recovering multiple WordPress sites after malware injection."
  },
  {
    title: "Added Location-Specific Proof Content to Service Pages",
    slug: "added-location-specific-proof-content-service-pages",
    date: "2026-05-26",
    displayDate: "May 26, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A landing page implementation note about adding location-specific proof content so the right local item could render on the right pages.",
    problemSummary: "Location pages needed supporting proof content, but the content had to be placed so the correct local item appeared only where it belonged.",
    whatIChecked: [
      "Location page placement requirements",
      "Proof content fields",
      "Page and location matching logic",
      "Frontend rendering expectations"
    ],
    whatIChanged: [
      "Added the requested local proof content",
      "Matched content to the appropriate location pages",
      "Reviewed placement so unrelated locations would not show the wrong proof",
      "Checked that the integration content could render through the existing page setup"
    ],
    resultSummary: "The location pages had targeted proof content ready to support the local page experience.",
    whatToWatchNext: [
      "Whether new locations get matching proof content",
      "Whether empty widget sections stay hidden when no content exists",
      "Whether location matching rules still work after page changes"
    ],
    toolsUsed: ["WordPress", "Widget content review", "Location page QA"],
    tags: ["Landing Pages", "Local Pages", "Proof Content", "Content Setup"],
    relatedServices: ["landing-pages", "wordpress-support", "technical-seo-implementation"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Location Proof Content Web Fix | The Web Guy",
    metaDescription: "Short landing page note about adding location-specific proof content to service pages."
  },
  {
    title: "Cleaned Up WordPress Assets Slowing Down a Service Page",
    slug: "cleaned-up-wordpress-assets-slowing-down-service-page",
    date: "2026-06-28",
    displayDate: "June 28, 2026",
    lastUpdated: null,
    category: "Page Speed",
    serviceSlug: "site-speed-performance",
    excerpt: "A short performance cleanup note about theme and plugin assets that were making a WordPress service page heavier than it needed to be.",
    problemSummary: "The page looked acceptable after it loaded, but the front end was carrying global theme and plugin assets that were not needed for that page type.",
    whatIChecked: [
      "Lighthouse report",
      "Chrome DevTools coverage",
      "Loaded CSS and JavaScript files",
      "Image dimensions and lazy-loading behavior",
      "Plugin asset loading after cache clearing"
    ],
    whatIChanged: [
      "Delayed non-critical scripts where the page did not need them immediately",
      "Reduced unnecessary assets from the service page template path",
      "Adjusted image loading behavior for below-the-fold media",
      "Retested the page after clearing the site and browser cache"
    ],
    resultSummary: "The page became lighter, easier to load on mobile, and cleaner to maintain without changing the visible offer.",
    whatToWatchNext: [
      "Whether plugin updates reintroduce broad global assets",
      "Whether future tracking scripts add new mobile weight",
      "Whether images added later keep stable dimensions"
    ],
    toolsUsed: ["Lighthouse", "Chrome DevTools", "WordPress", "Caching/plugin review"],
    tags: ["WordPress", "Page Speed", "JavaScript", "Performance"],
    relatedServices: ["site-speed-performance", "wordpress-support", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "WordPress Asset Cleanup Web Fix | The Web Guy",
    metaDescription: "Short website Web Fix about cleaning up WordPress assets on a service page, what was checked, and what was changed."
  },
  {
    title: "Fixed a Mobile Layout That Broke Below Tablet Width",
    slug: "fixed-mobile-layout-below-tablet-width",
    date: "2026-06-21",
    displayDate: "June 21, 2026",
    lastUpdated: null,
    category: "Website Fixes",
    serviceSlug: "website-fixes",
    excerpt: "A responsive layout note about a page that looked fine on desktop but started overflowing and stacking badly on smaller screens.",
    problemSummary: "The desktop layout hid the issue, but below tablet width the page had text wrapping, image sizing, and spacing rules that pushed content outside the viewport.",
    whatIChecked: [
      "Responsive breakpoints from desktop down to narrow mobile",
      "Hero layout rules",
      "Flex and grid behavior",
      "Image sizing and max-width rules",
      "Horizontal overflow in browser dev tools"
    ],
    whatIChanged: [
      "Adjusted the breakpoint where the columns collapse",
      "Added safer width constraints for images and content blocks",
      "Reduced mobile spacing in the affected section",
      "Retested the page across several viewport widths"
    ],
    resultSummary: "The page stacked cleanly on mobile and no longer forced side scrolling or crowded content blocks.",
    whatToWatchNext: [
      "Future image swaps that ignore the mobile size constraints",
      "New section copy that creates long unbroken lines",
      "Builder or theme updates that override the responsive rules"
    ],
    toolsUsed: ["Chrome DevTools", "Responsive viewport testing", "CSS review"],
    tags: ["Mobile Layout", "CSS", "Responsive Design", "Website Fixes"],
    relatedServices: ["website-fixes", "landing-pages", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Mobile Layout Web Fix | The Web Guy",
    metaDescription: "Short website Web Fix about repairing a mobile layout that broke below tablet width."
  },
  {
    title: "Cleaned Up Crawl Paths for Pages Google Was Slow to Index",
    slug: "cleaned-up-crawl-paths-google-slow-to-index",
    date: "2026-06-14",
    displayDate: "June 14, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A technical SEO note about pages discovered by Google but not getting strong crawl or impression signals.",
    problemSummary: "Important pages existed on the site, but their internal links, sitemap signals, and page structure did not make them feel important enough.",
    whatIChecked: [
      "XML sitemap status",
      "Search Console URL inspection notes",
      "Canonical tags",
      "Internal links into the affected pages",
      "Page quality and repeated boilerplate"
    ],
    whatIChanged: [
      "Added contextual links from related service and support pages",
      "Checked that the sitemap included the target URLs",
      "Tightened titles and headings where the page topic was vague",
      "Reduced thin repeated copy that made pages feel interchangeable"
    ],
    resultSummary: "The pages had clearer crawl paths and stronger internal support from related sections of the site.",
    whatToWatchNext: [
      "Whether Search Console impressions begin to appear over time",
      "Whether future pages get linked from relevant service pages",
      "Whether sitemap dates stay accurate after updates"
    ],
    toolsUsed: ["Google Search Console", "Sitemap review", "Internal link review", "Technical SEO checklist"],
    tags: ["Technical SEO", "Indexing", "Internal Links", "Crawlability"],
    relatedServices: ["technical-seo-implementation", "website-fixes", "ongoing-webmaster-support"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Crawl Path Cleanup Web Fix | The Web Guy",
    metaDescription: "Short technical SEO Web Fix about improving crawl paths for pages Google was slow to index."
  },
  {
    title: "Improved Internal Links Between Service Pages and Supporting Content",
    slug: "improved-internal-links-service-pages-supporting-content",
    date: "2026-06-07",
    displayDate: "June 7, 2026",
    lastUpdated: null,
    category: "Technical SEO",
    serviceSlug: "technical-seo-implementation",
    excerpt: "A practical internal-linking note about making service pages, supporting pages, and proof content connect more clearly.",
    problemSummary: "The site had useful pages, but the relationships between core services, supporting topics, and practical proof notes were too easy to miss.",
    whatIChecked: [
      "Main service page links",
      "Supporting content clusters",
      "Navigation and body-level internal links",
      "HTML sitemap and XML sitemap support",
      "Pages that had useful context but weak inbound links"
    ],
    whatIChanged: [
      "Added contextual links from service pages to related support content",
      "Linked proof-style notes back to the service pages they support",
      "Grouped related pages by practical task instead of broad marketing labels",
      "Checked that important pages were not only reachable through navigation"
    ],
    resultSummary: "Visitors and crawlers had clearer paths between the commercial service pages and the supporting content around them.",
    whatToWatchNext: [
      "Whether new support pages get linked from their closest service page",
      "Whether body links stay specific instead of becoming generic",
      "Whether older pages need another pass as the content library grows"
    ],
    toolsUsed: ["Crawl review", "Internal link map", "Sitemap review", "Content inventory"],
    tags: ["Technical SEO", "Internal Links", "Service Pages", "Content Support"],
    relatedServices: ["technical-seo-implementation", "website-fixes", "ongoing-webmaster-support"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Internal Linking Cleanup Web Fix | The Web Guy",
    metaDescription: "Short Web Fix about improving internal links between service pages and supporting content."
  },
  {
    title: "Fixed Lead Tracking for a Contact Form That Was Hard to Measure",
    slug: "fixed-lead-tracking-contact-form-hard-to-measure",
    date: "2026-05-31",
    displayDate: "May 31, 2026",
    lastUpdated: null,
    category: "Tracking & Analytics",
    serviceSlug: "analytics-tracking",
    excerpt: "A tracking cleanup note about separating broad contact intent from the final lead event in GA4.",
    problemSummary: "The contact path was visible on the site, but the analytics setup did not clearly separate button clicks, form starts, and completed lead submissions.",
    whatIChecked: [
      "GA4 event names",
      "Google Tag Manager triggers",
      "Form submit behavior",
      "Thank-you state behavior",
      "Button clicks that looked like contact intent but were not leads"
    ],
    whatIChanged: [
      "Separated contact intent events from final lead events",
      "Adjusted the form trigger so it matched the real submit behavior",
      "Checked the thank-you behavior after a test submission",
      "Documented the difference between broad clicks and completed leads"
    ],
    resultSummary: "The lead path became easier to understand in reporting because the events better matched what visitors actually did.",
    whatToWatchNext: [
      "Whether form markup changes break the trigger",
      "Whether campaign pages need the same event definitions",
      "Whether duplicate tracking snippets appear later"
    ],
    toolsUsed: ["GA4", "Google Tag Manager", "DebugView", "Browser testing"],
    tags: ["GA4", "GTM", "Forms", "Conversion Tracking"],
    relatedServices: ["analytics-tracking", "technical-seo-implementation", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Contact Form Lead Tracking Web Fix | The Web Guy",
    metaDescription: "Short tracking Web Fix about measuring a contact form lead path more clearly in GA4."
  },
  {
    title: "Stabilized Contact Form Email Sending Without Overcomplicating the Setup",
    slug: "stabilized-contact-form-email-sending-without-overcomplicating",
    date: "2026-05-24",
    displayDate: "May 24, 2026",
    lastUpdated: "2026-06-03",
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress support note about making contact form notifications testable when email delivery was unreliable.",
    problemSummary: "The form appeared to submit, but notification emails were not reliable and the available DNS or SMTP access made the setup more annoying than it needed to be.",
    whatIChecked: [
      "Form plugin notification settings",
      "Recipient and sender addresses",
      "Available SMTP or API mail options",
      "Spam and inbox behavior after test submissions",
      "Whether submissions were saved inside WordPress"
    ],
    whatIChanged: [
      "Used a practical mail-sending route that matched the available access",
      "Adjusted sender and reply-to settings so notifications were less fragile",
      "Sent test submissions through the live form",
      "Documented the remaining DNS or provider steps if stronger authentication was needed later"
    ],
    resultSummary: "The form notification path became testable and less fragile without turning a small form issue into a large infrastructure project.",
    whatToWatchNext: [
      "Whether DNS authentication should be tightened when account access is available",
      "Whether spam filtering changes affect delivery",
      "Whether form submissions should also be stored or routed to a CRM"
    ],
    toolsUsed: ["WordPress", "Form plugin review", "SMTP/plugin settings", "Email delivery testing"],
    tags: ["WordPress", "Forms", "Email Deliverability", "SMTP"],
    relatedServices: ["wordpress-support", "website-fixes", "analytics-tracking"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Contact Form Email Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about stabilizing contact form email notifications without overcomplicating the setup."
  },
  {
    title: "Tracked a Live-Site Display Issue Back to Server-Side Cache",
    slug: "tracked-live-site-display-issue-server-side-cache",
    date: "2026-05-18",
    displayDate: "May 18, 2026",
    lastUpdated: null,
    category: "Production Debugging",
    serviceSlug: "production-debugging",
    excerpt: "A production debugging note about a page that looked correct locally but kept showing stale output on the live domain.",
    problemSummary: "The local and expected output were correct, but the live site kept serving an older version after normal browser refreshes and theme-level cache clearing.",
    whatIChecked: [
      "Local output compared with live output",
      "Browser cache behavior",
      "Plugin cache settings",
      "Server-side cache layer",
      "Response headers that hinted at upstream cache behavior"
    ],
    whatIChanged: [
      "Confirmed the theme/code output was not the source of the stale display",
      "Cleared the cache layers that were available from the site",
      "Identified the hosting cache as the likely remaining layer",
      "Retested after the upstream cache refreshed"
    ],
    resultSummary: "The issue was narrowed from a theme or code bug to a live hosting cache problem, which kept the fix path from drifting into unnecessary template edits.",
    whatToWatchNext: [
      "Whether the host cache needs a clearer purge process",
      "Whether future changes should be checked in an uncached preview path",
      "Whether CDN or proxy rules are also involved"
    ],
    toolsUsed: ["Browser testing", "Cache review", "Response header checks", "WordPress"],
    tags: ["Production Debugging", "Cache", "Hosting", "WordPress"],
    relatedServices: ["website-fixes", "wordpress-support", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Server Cache Display Issue Web Fix | The Web Guy",
    metaDescription: "Short production debugging note about tracing a live-site display issue back to server-side cache behavior."
  },
  {
    title: "Cleaned Up an AI-Built Page So It Was Easier to Use and Maintain",
    slug: "cleaned-up-ai-built-page-easier-to-use-maintain",
    date: "2026-05-09",
    displayDate: "May 9, 2026",
    lastUpdated: null,
    category: "AI Website Cleanup",
    serviceSlug: "ai-built-website-cleanup",
    excerpt: "An AI website cleanup note about turning generated output into a clearer page system without rebuilding everything from scratch.",
    problemSummary: "The generated page worked in pieces, but the structure, mobile layout, headings, internal links, and reusable sections needed cleanup before it felt maintainable.",
    whatIChecked: [
      "Heading hierarchy",
      "Mobile stacking behavior",
      "Repeated sections and duplicate content",
      "Internal links to service pages",
      "Component or section patterns that would be reused later"
    ],
    whatIChanged: [
      "Simplified the page structure around the main visitor task",
      "Cleaned up headings and supporting copy",
      "Adjusted mobile spacing and section order",
      "Added internal links to the service paths the page supported"
    ],
    resultSummary: "The page kept the useful parts of the generated output while becoming easier to scan, edit, and connect to the rest of the site.",
    whatToWatchNext: [
      "Whether future generated sections repeat the same hierarchy problems",
      "Whether tracking and forms are verified before launch",
      "Whether reusable components should replace one-off page blocks"
    ],
    toolsUsed: ["SvelteKit", "CSS review", "Content hierarchy review", "Internal link review"],
    tags: ["AI Website Cleanup", "Mobile Layout", "Content Structure", "Internal Links"],
    relatedServices: ["ai-built-website-cleanup", "website-fixes", "landing-pages"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "AI-Built Page Cleanup Web Fix | The Web Guy",
    metaDescription: "Short AI website cleanup note about improving structure, mobile layout, links, and maintainability."
  },
  {
    title: "Cleaned Up a Mobile Page That Had Too Many Competing Sections",
    slug: "cleaned-up-mobile-page-too-many-competing-sections",
    date: "2026-04-30",
    displayDate: "April 30, 2026",
    lastUpdated: null,
    category: "Landing Pages",
    serviceSlug: "landing-pages",
    excerpt: "A landing page cleanup note about reducing mobile clutter and making the main page easier to scan.",
    problemSummary: "The mobile page felt like a stacked billboard because too many sections were competing for attention before the visitor reached the primary action.",
    whatIChecked: [
      "Mobile section order",
      "CTA placement",
      "Repeated proof and feature blocks",
      "Content that deserved its own supporting page",
      "Scroll depth before the first practical action"
    ],
    whatIChanged: [
      "Kept the main page focused on the primary visitor decision",
      "Moved deeper supporting topics into linked sections where appropriate",
      "Collapsed repeated content into shorter summaries",
      "Adjusted mobile spacing so each section had a clearer job"
    ],
    resultSummary: "The page became more focused on mobile and supported deeper reading through links instead of forcing every topic onto one screen.",
    whatToWatchNext: [
      "Whether new sections are added because they are useful or just available",
      "Whether supporting topics deserve standalone pages",
      "Whether mobile visitors reach the main CTA without excessive scanning"
    ],
    toolsUsed: ["Mobile QA", "Content hierarchy review", "Internal link review", "CSS cleanup"],
    tags: ["Landing Pages", "Mobile UX", "Content Hierarchy", "Internal Links"],
    relatedServices: ["landing-pages", "website-fixes", "ai-built-website-cleanup"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Mobile Landing Page Cleanup Web Fix | The Web Guy",
    metaDescription: "Short landing page Web Fix about cleaning up a mobile page with too many competing sections."
  },
  {
    title: "Reviewed Shopify Theme Files Before Making Template Changes",
    slug: "reviewed-shopify-theme-files-before-template-changes",
    date: "2026-04-24",
    displayDate: "April 24, 2026",
    lastUpdated: null,
    category: "Ecommerce Support",
    serviceSlug: "ecommerce-support",
    excerpt: "An ecommerce support note about reviewing active Shopify theme files before editing product or template behavior.",
    problemSummary: "The requested storefront change touched theme templates, so the first useful step was to inspect and save the relevant theme files instead of editing blind.",
    whatIChecked: [
      "Active theme status",
      "Liquid templates and sections related to the affected page",
      "Theme assets and snippets",
      "Existing customization patterns",
      "Whether a safe copy existed before changes"
    ],
    whatIChanged: [
      "Downloaded the relevant theme files for review",
      "Identified the templates and snippets most likely to control the change",
      "Kept a safer reference copy before editing",
      "Outlined the smallest template changes needed for the next pass"
    ],
    resultSummary: "The storefront change had a clearer starting point and a safer reference before any Liquid or asset edits were made.",
    whatToWatchNext: [
      "Whether changes should happen in a duplicate theme first",
      "Whether app blocks or theme settings override the template",
      "Whether analytics or product schema needs retested after edits"
    ],
    toolsUsed: ["Shopify", "Liquid review", "Theme file export", "Asset review"],
    tags: ["Shopify", "Liquid", "Ecommerce", "Theme Files"],
    relatedServices: ["ecommerce-support", "website-fixes", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Shopify Theme File Review Web Fix | The Web Guy",
    metaDescription: "Short ecommerce Web Fix about reviewing Shopify theme files before making template changes."
  },
  {
    title: "Checked for Suspicious WordPress Users After a Site Compromise",
    slug: "checked-suspicious-wordpress-users-after-site-compromise",
    date: "2026-04-17",
    displayDate: "April 17, 2026",
    lastUpdated: null,
    category: "WordPress Support",
    serviceSlug: "wordpress-support",
    excerpt: "A WordPress support note about carefully checking suspicious users and removing temporary cleanup tooling afterward.",
    problemSummary: "After a possible compromise, the site needed a careful user review without leaving extra diagnostic files or tools hanging around afterward.",
    whatIChecked: [
      "WordPress user accounts",
      "User roles and permissions",
      "Suspicious admin-level records",
      "Database access needed to inspect records safely",
      "Temporary cleanup files or tools"
    ],
    whatIChanged: [
      "Reviewed user records for suspicious accounts",
      "Removed accounts that did not belong after confirmation",
      "Checked permissions on remaining accounts",
      "Removed temporary files after the inspection work was complete"
    ],
    resultSummary: "The suspicious account path was reviewed and cleaned up without leaving temporary investigation tooling behind.",
    whatToWatchNext: [
      "Whether admin passwords and salts should be rotated",
      "Whether plugins, themes, or hosting logs reveal the entry point",
      "Whether backups and security monitoring need stronger review"
    ],
    toolsUsed: ["WordPress", "Database review", "User role review", "Temporary cleanup tooling"],
    tags: ["WordPress", "Security Cleanup", "Users", "Production Debugging"],
    relatedServices: ["wordpress-support", "website-fixes", "production-debugging"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Suspicious WordPress User Cleanup Web Fix | The Web Guy",
    metaDescription: "Short WordPress support note about checking suspicious users after a possible site compromise."
  },
  {
    title: "Verified a Form-to-CRM API Handoff That Was Dropping Fields",
    slug: "verified-form-to-crm-api-handoff-dropping-fields",
    date: "2026-04-09",
    displayDate: "April 9, 2026",
    lastUpdated: null,
    category: "API Integrations",
    serviceSlug: "api-integrations",
    excerpt: "An API integration note about checking a form handoff where submissions arrived but important fields were missing downstream.",
    problemSummary: "The website form appeared to submit, but the receiving CRM did not consistently show the expected field values after the handoff.",
    whatIChecked: [
      "Form field names and hidden fields",
      "Payload sent from the website",
      "CRM field mapping",
      "Webhook or API response behavior",
      "Test submissions with controlled sample data"
    ],
    whatIChanged: [
      "Aligned the field names used by the form and the receiving system",
      "Adjusted the payload so optional fields were still sent consistently",
      "Retested with sample submissions that covered the missing fields",
      "Documented which fields were required for the next integration pass"
    ],
    resultSummary: "The handoff became easier to verify because the expected fields lined up between the form payload and the receiving system.",
    whatToWatchNext: [
      "Whether CRM fields change names later",
      "Whether validation rules reject partial submissions",
      "Whether failed handoffs need logging or alerts"
    ],
    toolsUsed: ["Browser network panel", "Webhook review", "CRM field mapping", "Test submissions"],
    tags: ["API Integrations", "Forms", "CRM", "Webhooks"],
    relatedServices: ["api-integrations", "analytics-tracking", "website-fixes"],
    screenshot: null,
    screenshotAlt: null,
    metaTitle: "Form-to-CRM API Handoff Web Fix | The Web Guy",
    metaDescription: "Short API integration Web Fix about verifying a form-to-CRM handoff that was dropping fields."
  }
];

fixNotes.push(...additionalFixNotes, ...recentFixNotes);
const serviceAliases = {
  "website-security-malware-cleanup": "security-hosting-reliability",
  "hosting-dns-support": "security-hosting-reliability"
};
for (const note of fixNotes) {
  note.billing = fixNoteBilling[note.slug] || null;
  note.serviceSlug = serviceAliases[note.serviceSlug] || note.serviceSlug;
  note.relatedServices = (note.relatedServices || []).map(slug => serviceAliases[slug] || slug);
  if (note.billing && note.date < "2026-10-21") note.lastUpdated = "2026-10-21";
  // The dated content registry owns publication/update events, rather than
  // inferring a content revision from the historical client-work date.
  const recorded = contentDates[`/fix-notes/${note.slug}/`];
  if (recorded?.updated && recorded.updated > note.date) note.lastUpdated = recorded.updated;
}

function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeCategory(value = "") {
  const slug = slugify(value);
  const category = fixNoteCategoryDefinitions.find((item) => item.slug === slug || slugify(item.label) === slug);
  return category?.label || value;
}

function categoryForNote(note) {
  return fixNoteCategoryDefinitions.find((category) => category.label === normalizeCategory(note.category));
}

function sortByNewest(a, b) {
  const dateSort = b.date.localeCompare(a.date);
  if (dateSort) return dateSort;
  return a.title.localeCompare(b.title);
}

function intersects(left = [], right = []) {
  const rightSet = new Set(right.map((value) => String(value).toLowerCase()));
  return left.some((value) => rightSet.has(String(value).toLowerCase()));
}

function overlapCount(left = [], right = []) {
  const rightSet = new Set(right.map((value) => String(value).toLowerCase()));
  return left.reduce((count, value) => count + (rightSet.has(String(value).toLowerCase()) ? 1 : 0), 0);
}

function matchesService(note, serviceSlug = "") {
  if (!serviceSlug) return true;
  return note.serviceSlug === serviceSlug || (note.relatedServices || []).includes(serviceSlug);
}

const fixNoteTagStopWords = new Set([
  "and", "built", "cleanup", "development", "for", "help", "implementation", "ongoing",
  "page", "pages", "service", "services", "site", "support", "technical", "the", "web",
  "website", "with", "work", "working"
]);

function relevanceTokens(value = "") {
  return slugify(value)
    .split("-")
    .filter((token) => token.length > 2 && !fixNoteTagStopWords.has(token));
}

function serviceRelevanceText(service = {}) {
  return [
    service.slug,
    service.h1,
    service.eyebrow,
    service.intro,
    service.keywordCluster,
    service.clusterAnchor,
    ...(service.clusterLinks || []),
    ...(service.related || []),
    ...(service.skillSlugs || []),
    ...((service.sections || []).flatMap((section) => [
      section.h2,
      section.body,
      ...(section.bullets || []),
      ...(section.cards || []).flatMap((card) => card.slice(0, 2))
    ]))
  ].filter(Boolean).join(" ");
}

function fixNoteMatchDetails(note, service = {}) {
  const serviceText = slugify(serviceRelevanceText(service));
  const serviceTokens = new Set(relevanceTokens(serviceText));
  const tokenMatches = (tagToken) => [...serviceTokens].some((serviceToken) =>
    serviceToken === tagToken ||
    (Math.min(serviceToken.length, tagToken.length) >= 4 &&
      serviceToken.slice(0, 4) === tagToken.slice(0, 4))
  );
  const matchedTags = (note.tags || []).filter((tag) => {
    const normalizedTag = slugify(tag);
    const tagTokens = relevanceTokens(tag);
    return serviceText.includes(normalizedTag) || tagTokens.some(tokenMatches);
  });
  const noteContextTokens = new Set(relevanceTokens([
    note.title,
    note.category,
    note.excerpt,
    note.problemSummary,
    ...(note.tags || []),
    ...(note.toolsUsed || [])
  ].filter(Boolean).join(" ")));
  const contextOverlap = [...noteContextTokens].filter(tokenMatches).length;
  const nearbyServiceSlugs = new Set([
    ...(service.clusterLinks || []),
    ...(service.related || [])
  ].filter(Boolean));
  const skillSlugs = new Set(service.skillSlugs || []);
  const noteRelatedServices = new Set(note.relatedServices || []);
  const relationshipScore = Math.max(
    note.serviceSlug === service.slug ? 24 : 0,
    noteRelatedServices.has(service.slug) ? 20 : 0,
    skillSlugs.has(note.serviceSlug) ? 18 : 0,
    [...skillSlugs].some((slug) => noteRelatedServices.has(slug)) ? 16 : 0,
    nearbyServiceSlugs.has(note.serviceSlug) ? 12 : 0,
    [...nearbyServiceSlugs].some((slug) => noteRelatedServices.has(slug)) ? 10 : 0,
    note.serviceSlug === service.clusterAnchor ? 8 : 0,
    noteRelatedServices.has(service.clusterAnchor) ? 6 : 0
  );
  const troubleshootingIntentScore = /troubleshoot|fix|broken|error|repair/.test(service.slug || "") &&
    /Production Debugging|Website Fixes|WordPress Support/.test(note.category || "") ? 8 : 0;

  return {
    matchedTags,
    score: relationshipScore + troubleshootingIntentScore + (matchedTags.length * 4) + Math.min(contextOverlap, 8)
  };
}

fixNotes.forEach(applyEditorialNote);
for (const category of fixNoteCategoryDefinitions) {
  const headings = {"ai-website-cleanup":"Recent AI website cleanup notes", "api-integrations":"Recent API integration notes", "automation-internal-tools":"Recent automation and internal tools notes", "ecommerce-support":"Recent ecommerce support notes", "landing-pages":"Recent landing page notes", "page-speed":"Recent page speed notes", "production-debugging":"Recent production debugging notes", "security-hosting":"Recent security and hosting notes", "technical-seo":"Recent technical SEO notes", "tracking-analytics":"Recent tracking and analytics notes", "website-fixes":"Recent website repair notes", "wordpress-support":"Recent WordPress support notes"};
  category.heading = headings[category.slug];
  const patch = updates.noteCategories[category.slug];
  if (patch?.copy["Hero introduction"]) category.description = patch.copy["Hero introduction"];
  if (patch?.title) category.metaTitle = patch.title;
  if (patch?.meta) category.metaDescription = patch.meta;
  if (patch?.h1) category.h1 = patch.h1;
}

export const sortedFixNotes = [...fixNotes].sort(sortByNewest);

export const fixNoteMap = Object.fromEntries(fixNotes.map((note) => [note.slug, note]));

export const fixNoteCategoryMap = Object.fromEntries(fixNoteCategoryDefinitions.map((category) => [category.slug, category]));

export const fixNoteCategories = fixNoteCategoryDefinitions.map((category) => ({
  ...category,
  notes: sortedFixNotes.filter((note) => fixNoteCategorySlug(note.category) === category.slug)
}));

export function fixNoteUrl(slug) {
  return `/fix-notes/${slug}/`;
}

export function fixNoteCategoryUrl(slug) {
  return `/fix-notes/category/${slug}/`;
}

export function fixNoteCategorySlug(category) {
  return categoryForNote({ category })?.slug || slugify(category);
}

export function fixNoteDisplayDate(note) {
  if (note.displayDate) return note.displayDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${note.date}T00:00:00Z`));
}

export function fixNoteLastUpdatedDate(note) {
  if (!note.lastUpdated) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${note.lastUpdated}T00:00:00Z`));
}

export function getFixNotes({ category = "", serviceSlug = "", limit = 3, fallback = true } = {}) {
  const categoryLabel = category ? normalizeCategory(category) : "";
  let notes = sortedFixNotes.filter((note) => {
    const categoryMatches = !categoryLabel || note.category === categoryLabel;
    const serviceMatches = !serviceSlug || matchesService(note, serviceSlug);
    return categoryMatches && serviceMatches;
  });

  if (!notes.length && categoryLabel) {
    notes = sortedFixNotes.filter((note) => note.category === categoryLabel);
  }

  if (!notes.length && serviceSlug) {
    notes = sortedFixNotes.filter((note) => matchesService(note, serviceSlug));
  }

  if (!notes.length && fallback) {
    notes = sortedFixNotes;
  }

  return typeof limit === "number" ? notes.slice(0, limit) : notes;
}

export function getFixNotesForService(service, limit = 2) {
  const recentMatches = sortedFixNotes
    .map((note) => ({ note, ...fixNoteMatchDetails(note, service) }))
    .filter(({ score, matchedTags }) => score > 0 && matchedTags.length > 0)
    .slice(0, 12)
    .map((match, recentRank) => ({ ...match, recentRank }));

  return recentMatches
    .sort((a, b) =>
      (b.score - (b.recentRank * 2)) - (a.score - (a.recentRank * 2)) || sortByNewest(a.note, b.note)
    )
    .slice(0, limit)
    .map(({ note, matchedTags }) => ({ ...note, matchedTags }));
}

export function getRelatedFixNotes(note, limit = 3) {
  const related = sortedFixNotes
    .filter((item) => item.slug !== note.slug)
    .map((item) => {
      const score =
        (item.category === note.category ? 6 : 0) +
        (item.serviceSlug === note.serviceSlug ? 4 : 0) +
        (intersects(item.relatedServices, note.relatedServices) ? 3 : 0) +
        overlapCount(item.tags, note.tags);

      return { item, score };
    })
    .sort((a, b) => b.score - a.score || sortByNewest(a.item, b.item))
    .map(({ item }) => item);

  return related.slice(0, limit);
}
