import { applyEditorialService } from "./editorial-updates.js";

export const coreServicePages = [
  {
    slug: "wordpress-support",
    title: "WordPress Support | The Web Guy",
    meta: "Get practical WordPress support for theme edits, page builder cleanup, plugin issues, SEO implementation, speed cleanup, and website fixes.",
    h1: "WordPress Support",
    eyebrow: "WordPress Support",
    intro:
      "WordPress help for business sites, agency client sites, old themes, plugin-heavy builds, page builders, content updates, and the kind of layout problems that always show up right before something needs to launch.",
    cta: "Get WordPress Help",
    audience:
      "This is for site owners and agencies that need someone comfortable inside the actual WordPress install: templates, child themes, plugins, widgets, menus, builder sections, redirects, tracking scripts, CSS, JavaScript, and whatever has accumulated over time.",
    audienceHeading: "WordPress sites that need practical help",
    sections: [
      {
        h2: "WordPress help without the runaround",
        body:
          "A lot of WordPress work is not glamorous. A page broke on mobile. Elementor spacing got strange. A plugin update changed a layout. A tracking script was pasted into three different places. The SEO team has a spreadsheet of title, heading, redirect, and schema fixes that never made it into the site. That work can be handled hourly or at a project-based price, and it should not require a giant project wrapper.",
        bullets: [
          "Old themes, child themes, and template edits",
          "Elementor and page builder cleanup",
          "Plugin conflicts, broken forms, and odd admin behavior",
          "CSS, JavaScript, and PHP template fixes",
          "Content updates, page cleanup, redirects, metadata, and schema support"
        ]
      },
      {
        h2: "Common WordPress tasks",
        cards: [
          ["Theme and child theme edits", "PHP template changes, header/footer work, custom fields, layout cleanup, and small feature edits without rebuilding the whole site by default."],
          ["Elementor and builder cleanup", "Spacing problems, duplicate sections, mobile layout issues, bloated pages, broken modules, and builder pages that need to look intentional again.", "/services/wordpress-migration-services/", "Plan a WordPress builder migration"],
          ["Plugin troubleshooting", "Conflicts, update issues, broken shortcodes, form problems, admin errors, performance drag, and plugin settings that need a technical review.", "/services/wordpress-email-delivery/", "Trace missing WordPress notifications"],
          ["WordPress SEO implementation", "Metadata, heading structure, redirects, internal links, schema support, indexation cleanup, and recommendations moved out of the audit doc and into the site.", "/services/wordpress-redirect-loops/", "Troubleshoot WordPress redirect loops"],
          ["Speed and cleanup support", "Plugin bloat review, image cleanup, script placement, caching considerations, layout shift issues, and practical performance improvements."],
          ["Content and page updates", "New pages, content swaps, image changes, navigation edits, embeds, tracking scripts, and cleanup work that keeps getting pushed off."]
        ]
      },
      {
        h2: "Related WordPress paths",
        cards: [
          ["Theme structure", "When the issue is in templates, child themes, hooks, or reusable layout parts, WordPress support often connects directly to theme development work.", "/skills/wordpress-theme-development/", "View WordPress theme help"],
          ["Plugin behavior", "Plugin conflicts, shortcodes, admin behavior, and custom functionality can require deeper plugin-level troubleshooting instead of surface edits.", "/skills/wordpress-plugin-development/", "View plugin development help"],
          ["Broken-site fixes", "If the WordPress symptom is visible on the page, start with the broken layout, form, script, or mobile behavior and trace it from there.", "/services/website-fixes/", "View website fixes"],
          ["Performance cleanup", "Plugin bloat, scripts, images, caching, and page builder weight often turn WordPress support into practical speed cleanup.", "/services/site-speed-performance/", "View speed cleanup"]
        ]
      },
      {
        h2: "When hourly or project-based WordPress help makes sense",
        body:
          "Hourly or project-based support is a good fit when the site already exists and you need technical execution: a handful of fixes, a recurring task list, agency overflow, SEO implementation, page updates, or cleanup work. It is not unlimited work for a flat fee, and it is not a fake agency package. Send the URL and the task list, and The Web Guy can help figure out the best first move."
      }
    ],
    related: ["technical-seo-implementation", "site-speed-performance", "website-fixes", "ongoing-webmaster-support"]
  },
  {
    slug: "technical-seo-implementation",
    title: "Technical SEO Implementation | The Web Guy",
    meta: "Get technical SEO implementation help for metadata, schema, redirects, internal links, crawl and indexing fixes, and CMS/template changes.",
    h1: "Technical SEO Implementation",
    eyebrow: "Technical SEO",
    intro:
      "SEO audits are useful. They are also easy to ignore when nobody has time to touch the site. The Web Guy helps turn crawl notes, audit spreadsheets, and SEO recommendations into actual website changes.",
    cta: "Implement SEO Fixes",
    audience:
      "This is built for SEO agencies, marketing teams, and business owners who already know what needs attention but need someone technical enough to make the changes in WordPress, Shopify, static pages, templates, redirects, tracking, or structured data.",
    audienceHeading: "SEO work ready for implementation",
    sections: [
      {
        h2: "SEO audits are useless if nobody implements them",
        body:
          "A crawl report can point out missing titles, duplicate headings, bad internal links, thin service pages, redirect chains, schema gaps, broken links, indexation issues, page speed problems, and tracking problems. The hard part is getting those items implemented without derailing the rest of the team.",
        bullets: [
          "Metadata and title cleanup",
          "Heading structure and content formatting",
          "Internal linking implementation",
          "Schema and structured data support",
          "Redirects, crawl cleanup, and indexation fixes",
          "Tracking and verification after changes"
        ]
      },
      {
        h2: "What can be implemented",
        cards: [
          ["Metadata and titles", "Title tags, meta descriptions, page labels, duplicate cleanup, service-page targeting, and simple patterns that make sense for the site."],
          ["Headings and content structure", "H1/H2 cleanup, messy builder sections, formatting fixes, content hierarchy, and page structure that helps users and crawlers."],
          ["Internal links", "Adding or cleaning links between services, blog posts, city pages, ecommerce collections, important conversion pages, and supporting content."],
          ["Schema support", "Local, organization, service, FAQ, article, product, and page-level structured data where it fits the site and the content supports it."],
          ["Redirects and indexation", "Redirect cleanup, broken links, canonical issues, noindex/robots review, sitemap checks, and crawl blockers that need practical attention."],
          ["Agency SEO overflow", "Implementation help for SEO teams that have audits, tasks, and client commitments but not enough developer time."]
        ]
      },
      {
        h2: "SEO implementation support paths",
        cards: [
          ["SEO Developer Help", "Use this when the recommendations need an SEO developer to touch templates, JavaScript output, redirects, schema, crawl paths, or body-level internal links.", "/services/technical-seo-developer/", "View SEO Developer Help"],
          ["Schema and structured data", "Audit notes about FAQ, service, article, product, local, or organization markup can move into structured data implementation.", "/skills/schema-structured-data/", "View schema support"],
          ["Crawl and internal links", "Crawl exports often become redirect cleanup, broken-link fixes, crawl path review, and internal linking implementation.", "/skills/crawl-analysis-internal-linking/", "View crawl and link help"],
          ["AI-built site cleanup", "AI-built pages still need metadata, schema, routing, internal links, sitemap support, and crawlable structure before they are ready for real users.", "/services/ai-built-website-cleanup/", "View AI-built website cleanup"],
          ["Programmatic SEO", "When SEO recommendations involve many similar pages, templates, metadata patterns, or data-driven pages, programmatic SEO may be the right layer.", "/skills/programmatic-seo/", "View programmatic SEO"],
          ["Ecommerce SEO", "Product schema, category structure, Merchant Center issues, and product data cleanup often pull technical SEO into ecommerce support.", "/services/ecommerce-support/", "View ecommerce support"]
        ]
      },
      {
        h2: "Send the crawl notes, audit spreadsheet, or task list",
        body:
          "The next step can be simple: send the URL, the notes, and the priorities. The Web Guy can help identify what should be handled first, what needs access, what requires a developer-level change, and what may need more caution before touching production."
      }
    ],
    related: ["technical-seo-developer", "wordpress-support", "analytics-tracking", "landing-pages", "agency-overflow"]
  },
  {
    slug: "landing-pages",
    title: "Landing Page Development | The Web Guy",
    meta: "Build focused service, campaign, local SEO, and lead generation landing pages with clear CTAs, tracking, and practical website structure.",
    h1: "Landing Page Development",
    eyebrow: "Landing Pages",
    intro:
      "Landing pages for real offers: service pages, local SEO pages, campaign pages, paid traffic pages, lead-gen pages, and quick launches that need clean structure instead of decorative fluff.",
    cta: "Build the Landing Page",
    audience:
      "This is for businesses and agencies that need a page built, cleaned up, or launched without turning it into a months-long brand exercise. WordPress, static HTML/CSS/JS, React-style components, Svelte/static work, embeds, forms, tracking, and lightweight front-end work all fit here.",
    audienceHeading: "Pages that need to launch",
    sections: [
      {
        h2: "Landing pages for real offers",
        body:
          "A useful landing page has a clear offer, a strong first screen, scannable service details, proof or trust signals where available, answers to obvious objections, a clear call to action, tracking, and a mobile layout that does not fight the user. It does not need to sound like a software billboard.",
        bullets: [
          "Service landing pages for specific offers",
          "Local SEO pages with useful structure and internal links",
          "Campaign and promotion pages",
          "Paid traffic pages with focused CTAs",
          "Forms, tracking, CTAs, embeds, and thank-you page flow"
        ]
      },
      {
        h2: "What a useful landing page usually includes",
        cards: [
          ["Clear headline and offer", "Visitors should know what the page is about, who it helps, and what action to take without hunting."],
          ["Service details", "Specific details about the work, process, fit, deliverables, common problems, and what the visitor should send."],
          ["Conversion points", "Forms, click-to-email links, phone CTAs if needed, sticky or repeated CTAs, and clear next steps."],
          ["Tracking and verification", "GA4/GTM support, campaign parameters, conversion events, pixels, form checks, and thank-you page flow."],
          ["SEO-friendly structure", "One H1, useful H2s, internal links, metadata, schema support where appropriate, and fast mobile layout."],
          ["Performance-minded build", "Lean CSS, careful scripts, compressed assets, stable layout, and no unnecessary front-end weight."]
        ]
      },
      {
        h2: "Landing page work usually connects here",
        cards: [
          ["Launch planning", "If the page needs to go live quickly, define the offer, CTA, form, tracking, and mobile checks before design gets too loose.", "/blog/need-a-page-live-fast/", "Read the launch checklist"],
          ["React or static builds", "Campaign pages, lightweight tools, and fast service pages may fit better as static or component-based front-end work.", "/services/react-static-sites/", "View front-end help"],
          ["Tracking setup", "Lead forms, paid traffic, phone clicks, and conversion events need measurement before the page is called ready.", "/services/analytics-tracking/", "View tracking support"],
          ["Schema and SEO structure", "Service pages and local pages often need headings, metadata, internal links, and structured data support.", "/skills/schema-structured-data/", "View schema support"]
        ]
      },
      {
        h2: "WordPress, static, React, or lightweight builds",
        body:
          "The right build depends on the existing site. Sometimes the best answer is a WordPress page. Sometimes it is a static page. Sometimes a small front-end component is enough. The goal is to launch something useful, trackable, readable, and maintainable."
      }
    ],
    related: ["analytics-tracking", "technical-seo-implementation", "react-static-sites", "website-fixes"]
  },
  {
    slug: "site-speed-performance",
    title: "Site Speed Cleanup and Core Web Vitals Help | The Web Guy",
    meta: "Improve slow WordPress, Shopify, Svelte, React, and static sites with Core Web Vitals review, image optimization, script cleanup, and caching checks.",
    h1: "Site Speed and Performance Cleanup",
    eyebrow: "Site Speed",
    intro:
      "Client-facing speed cleanup for slow WordPress, Shopify, Svelte, React, and static pages where heavy scripts, oversized images, layout shift, caching confusion, or front-end weight are hurting user experience, Core Web Vitals, and conversion paths.",
    cta: "Clean Up Site Speed",
    audience:
      "This is for site owners and teams who want realistic performance improvement on important pages, not magic score guarantees. Hosting, theme quality, plugins, third-party scripts, ecommerce needs, and business requirements all affect what can be improved.",
    audienceHeading: "Realistic performance cleanup",
    sections: [
      {
        h2: "Why client-facing pages get slow",
        body:
          "Slow pages usually have layers of causes: oversized images, too many plugins, old themes, page builder weight, chat widgets, tracking scripts, ads, heavy fonts, unoptimized embeds, poor hosting, cache conflicts, and templates that were never built with performance in mind. The business problem is not only the score; it is friction on pages that need visitors to read, trust, click, and send a request.",
        bullets: [
          "Image and asset cleanup",
          "Plugin and script bloat review",
          "Layout shift fixes",
          "Caching and hosting considerations",
          "Core Web Vitals and Lighthouse review",
          "WordPress, Svelte, React, Shopify, and static-page performance cleanup"
        ]
      },
      {
        h2: "Practical speed cleanup",
        cards: [
          ["Images and assets", "Find oversized images, missing dimensions, lazy-loading issues, heavy files, and front-end assets that can be compressed, resized, deferred, or removed."],
          ["Plugin and script review", "Review plugin weight, duplicated features, third-party scripts, GTM tags, widgets, embeds, and code that drags important pages down."],
          ["Layout shift", "Fix unstable images, embeds, fonts, banners, forms, and components that jump around as the page loads."],
          ["Caching and hosting", "Review caching behavior, Cloudflare, server headers, compression, DNS, hosting limitations, and cache conflicts."],
          ["WordPress and front-end cleanup", "Review themes, templates, page builders, Svelte/React output, static assets, plugin settings, and practical maintenance recommendations."],
          ["Core Web Vitals and conversion impact", "Use Lighthouse/PageSpeed-style signals as diagnostics, then focus on changes that help the pages visitors actually use."]
        ]
      },
      {
        h2: "Performance issues that may need another technical layer",
        cards: [
          ["Performance engineering", "Use the skill page when the work needs diagnostics, tooling, bundle analysis, hydration review, caching traces, or deeper front-end optimization.", "/skills/performance-engineering/", "View performance engineering"],
          ["WordPress cleanup", "Theme weight, plugins, builders, image handling, and cache behavior often make speed work a WordPress support issue.", "/services/wordpress-support/", "View WordPress support"],
          ["Cloudflare and hosting", "Caching, DNS, SSL mode, server limits, and edge behavior can affect whether speed fixes actually hold.", "/skills/cloudflare-dns-ssl/", "View Cloudflare and DNS help"],
          ["Website fixes", "Slow pages sometimes hide visible layout bugs, script errors, broken embeds, and unstable components that need direct fixing.", "/services/website-fixes/", "View website fixes"],
          ["AI-built cleanup", "Vibe-coded pages can ship with oversized assets, duplicate scripts, fragile layout, and bundle weight that need practical cleanup.", "/services/ai-built-website-cleanup/", "View AI-built website cleanup"]
        ]
      },
      {
        h2: "What The Web Guy can and cannot promise",
        body:
          "Performance work can improve a site, but nobody should promise perfect scores on every page. Some scripts are business requirements. Some themes are heavy. Some hosting is limiting. The useful goal is to identify the biggest drag, fix what is practical, and explain what remains."
      }
    ],
    related: ["wordpress-support", "website-fixes", "security-hosting-reliability", "ongoing-webmaster-support"]
  },
  {
    slug: "website-fixes",
    title: "Website Fixes and Website Fixer Help | The Web Guy",
    meta: "Website broken or behaving wrong? Get developer help with layouts, CSS/JavaScript bugs, forms, embeds, tracking scripts, mobile issues, and site errors.",
    h1: "Website Fixes and Website Fixer Help",
    eyebrow: "Website Fixes",
    intro:
      "Send the URL and the problem. Broken layouts, CSS bugs, JavaScript errors, forms not working, modals, embeds, iframe issues, tracking scripts, mobile layout problems, WordPress weirdness, checkout symptoms, and CMS problems all fit here.",
    cta: "Fix the Website",
    audience:
      "This page is for annoying web problems that need someone technical to inspect the actual site. The issue might be in the CMS, a plugin, custom code, tracking, the theme, an embed, a script, or the hosting layer.",
    audienceHeading: "Broken site issues that need inspection",
    sections: [
      {
        h2: "Send the URL and the problem",
        body:
          "The best starting point is usually simple: what page is broken, what should happen, what is happening instead, and whether anything changed recently. From there, The Web Guy can inspect the layout, console errors, network requests, CMS settings, scripts, plugins, templates, forms, redirects, cache, or hosting clues.",
        bullets: [
          "Broken layouts and mobile issues",
          "CSS fixes and JavaScript troubleshooting",
          "Forms, modals, embeds, and iframes",
          "Tracking scripts and pixels",
          "CMS weirdness and plugin conflicts",
          "Checkout, cart, or conversion-flow symptoms",
          "Emergency-style fixes when something visible is broken"
        ]
      },
      {
        h2: "Common website fixes",
        cards: [
          ["Broken layouts", "Sections overlapping, headers acting strange, mobile breakpoints failing, builder spacing problems, image issues, and old CSS fighting new content."],
          ["CSS and JavaScript", "Console errors, interactive elements that stopped working, odd browser behavior, failed requests, script conflicts, and front-end bugs."],
          ["Forms and modals", "Contact forms, quote forms, popups, validation, redirects, notifications, hidden fields, spam protection, and thank-you page issues."],
          ["Embeds and iframes", "Maps, calendars, videos, third-party widgets, chat tools, CRM embeds, booking tools, and external scripts that need to behave."],
          ["Tracking scripts", "GA4, GTM, pixels, conversion tags, duplicated snippets, missing events, and scripts pasted in the wrong place."],
          ["CMS and platform weirdness", "WordPress, Shopify, WooCommerce, BigCommerce, static pages, PHP templates, Liquid, and custom front-end issues."]
        ]
      },
      {
        h2: "Website fix triage path",
        cards: [
          ["Visible symptom", "Start with the URL, screenshot or screen recording, browser/device, expected behavior, and what the visitor sees instead."],
          ["Recent change", "Check whether a plugin, theme, page edit, cache change, tracking script, deployment, DNS change, or third-party tool changed recently."],
          ["Technical layer", "Narrow the issue to front-end code, CMS settings, plugin/theme output, form handoff, tracking script, cache, hosting, or platform behavior."],
          ["Fix and verify", "Make the smallest practical fix, then check the page again across the affected user path instead of assuming the first visual change is enough."]
        ]
      },
      {
        h2: "Where broken-site fixes usually lead",
        cards: [
          ["Start with the symptom", "A broken website request is easier to fix when the issue is described by what changed, what should happen, and where it fails.", "/blog/something-broke-on-your-website/", "Read the troubleshooting guide"],
          ["Fix my broken website", "Use this when the site is already failing and the first job is to protect the current state, reproduce the issue, and choose a safe repair order.", "/blog/fix-my-broken-website/", "Read the broken-site triage guide"],
          ["JavaScript issues", "Use this when menus, buttons, forms, widgets, or tracking behavior fail because browser scripts, requests, cache, or plugin assets are breaking.", "/blog/javascript-issues-website-troubleshooting/", "Read JavaScript troubleshooting"],
          ["Production debugging", "Console errors, network failures, script conflicts, and weird browser behavior often need production debugging rather than guesswork.", "/skills/production-debugging/", "View debugging help"],
          ["AI-built cleanup", "When ChatGPT, Codex, Lovable, Bolt, Cursor, Replit, v0, or another builder got the site close but fragile, cleanup can turn the output into something safer to edit.", "/services/ai-built-website-cleanup/", "View AI-built website cleanup"],
          ["Forms and tracking", "Broken forms, modals, pixels, and conversion events often connect website fixes to analytics and tracking cleanup.", "/services/analytics-tracking/", "View tracking support"],
          ["Hosting and reliability", "SSL warnings, redirect loops, cache conflicts, DNS changes, and server errors may move the fix into reliability support.", "/services/security-hosting-reliability/", "View reliability support"]
        ]
      },
      {
        h2: "The person to send annoying website problems to",
        body:
          "Not every website problem deserves a full project. Some need a careful technical look, a fix, and a plain-English summary of what changed. That work can be priced hourly or as a defined project: a broken page, a stuck form, a checkout issue, a tracking problem, a mobile layout failure, or a site that suddenly behaves differently after an update."
      }
    ],
    related: ["ai-built-website-cleanup", "wordpress-support", "analytics-tracking", "api-integrations", "security-hosting-reliability"]
  },
  {
    slug: "ai-built-website-cleanup",
    title: "AI Code Cleanup & Vibe-Coded Website Fixes | The Web Guy",
    meta: "Get AI code cleanup and fixes for vibe-coded and AI-built websites made with ChatGPT, Lovable, Bolt, Cursor, Replit, v0, WordPress, Shopify, and more.",
    h1: "AI Code Cleanup for Vibe-Coded Websites",
    eyebrow: "AI code cleanup & website fixes",
    intro:
      "AI built your website, or helped you build it, and now the code needs a human cleanup pass. The Web Guy reviews and fixes broken layouts, forms, tracking, search basics, integrations, performance, deployment problems, and maintainability issues without automatically rebuilding everything.",
    cta: "Clean Up My AI-Built Site",
    audience:
      "This is for site owners, founders, marketers, agencies, and builders who used AI to move faster but now need a real web developer to review the output, fix the fragile parts, connect missing systems, and make the site safer to launch or keep editing.",
    audienceHeading: "When AI-built website cleanup makes sense",
    audienceItems: [
      "ChatGPT or Codex helped build it, but now errors are piling up.",
      "Lovable, Bolt, Replit, Cursor, v0, or another AI builder produced something close but not finished.",
      "The site works locally but breaks after deployment.",
      "The page looks okay but forms, tracking, routing, schema, or SEO basics are missing.",
      "The code is hard to edit because the structure is confusing.",
      "The app or site has environment variable, API, database, auth, or deployment issues.",
      "The site feels slow, fragile, bloated, or risky to keep changing blindly.",
      "You need someone technical to review what AI generated and make it safer, cleaner, and more maintainable."
    ],
    sections: [
      {
        h2: "What an AI-built website checker should actually check",
        cards: [
          ["Pages, navigation, and responsive behavior", "Check the important routes, menus, buttons, layouts, breakpoints, 404 behavior, and the paths a real visitor needs to complete."],
          ["Forms, leads, and connected systems", "Follow the full path from validation and success states to email, CRM, webhook, database, or another destination instead of stopping at a green message."],
          ["Search and sharing basics", "Review titles, descriptions, headings, canonicals, schema, sitemap and robots behavior, internal links, crawlable copy, and social sharing metadata."],
          ["Browser errors and production behavior", "Look for failed requests, console errors, missing environment variables, local-versus-live differences, redirects, host assumptions, and deployment failures."],
          ["Accessibility and interaction", "Check labels, keyboard flow, focus states, contrast, button behavior, readable structure, dialogs, and practical mobile usability."],
          ["Performance, security, and maintainability", "Identify oversized assets, duplicate code, risky generated snippets, exposed values, brittle dependencies, and structures that make the next edit unnecessarily dangerous."]
        ]
      },
      {
        h2: "AI-built website examples I can review",
        cards: [
          ["AI-built WordPress websites", "Generated themes, page-builder output, custom snippets, plugin interactions, forms, templates, and WordPress sites that became fragile after repeated prompted edits."],
          ["AI-built Shopify storefronts", "Generated Liquid, theme sections, product and collection templates, storefront scripts, tracking, apps, and conversion paths that need human review."],
          ["ChatGPT or Codex-built websites", "HTML, CSS, JavaScript, Svelte, React, static sites, and repository-based projects that are close but need debugging, structure, testing, or launch cleanup."],
          ["Lovable, Bolt, Replit, Cursor, and v0 projects", "Generated apps and prototypes with routing, auth, database, API, environment, deployment, or maintainability gaps."],
          ["AI-designed marketing pages", "Landing pages and service pages that look polished but still need accessible interactions, lead-flow checks, analytics, metadata, schema, and real responsive QA."],
          ["Existing sites extended with AI", "Established WordPress, Shopify, ecommerce, or custom sites where an AI-generated feature or code change needs to fit the system already in production."]
        ]
      },
      {
        h2: "What AI-built sites usually need cleaned up",
        cards: [
          ["Broken layouts and responsive issues", "Fix sections that overlap, mobile views that fall apart, spacing that drifts, and generated CSS that does not hold up across real screens."],
          ["Routing and navigation cleanup", "Clean up routes, links, redirects, missing pages, active states, 404 behavior, and navigation that made sense in the prompt but not in the site."],
          ["Forms, modals, and lead flow", "Repair forms, validation, modal behavior, success states, email delivery, CRM handoffs, hidden fields, and the path from user action to lead."],
          ["GA4/GTM tracking and conversion events", "Add or verify analytics, conversion events, pixels, tag placement, form tracking, and the measurement checks needed before launch."],
          ["Schema, metadata, sitemap, robots, and internal links", "Add the boring SEO basics AI often skips: titles, descriptions, headings, schema, sitemap support, robots rules, canonicals, and internal links."],
          ["Deployment, build, environment variable, and hosting issues", "Trace local-vs-live failures, missing env vars, build errors, host configuration, SSL, domains, and deployment assumptions."],
          ["API, webhook, CRM, and database connections", "Debug payloads, endpoints, authentication, missing fields, webhooks, database calls, and third-party handoffs that need to work reliably."],
          ["Accessibility basics and real UX checks", "Check keyboard flow, labels, contrast, focus states, readable structure, button behavior, and the practical UX details generated output can miss."],
          ["Performance, assets, scripts, and bundle weight", "Clean up oversized assets, duplicate scripts, unused code, layout shift, heavy bundles, loading behavior, and performance drag."],
          ["Error handling, validation, and edge cases", "Add practical handling for failed submissions, missing data, broken responses, invalid input, loading states, and real-world user behavior."],
          ["Security basics and suspicious generated code", "Review risky snippets, exposed secrets, unsafe client-side assumptions, dependency choices, form handling, and obvious security hygiene issues."],
          ["Maintainability and future editing", "Improve file structure, naming, comments where helpful, reusable components, content organization, and the path for future updates."]
        ]
      },
      {
        h2: "Common vibe-code failure patterns",
        cards: [
          ["Looks done but cannot launch", "The page appears polished, but routing, forms, tracking, metadata, hosting, or environment variables are incomplete."],
          ["Works locally but breaks live", "Local preview works, then deployment fails because build settings, env vars, API URLs, redirects, or host assumptions are wrong."],
          ["Forms do not create leads", "Generated forms may validate in the UI but fail email delivery, CRM handoff, webhook payloads, spam protection, or success-state tracking."],
          ["Auth, database, or API assumptions are fragile", "AI-generated code can mix client-side assumptions, missing error handling, exposed values, or incomplete endpoint behavior."],
          ["SEO basics are missing", "Generated pages often skip useful titles, descriptions, canonical behavior, schema, sitemap routes, internal links, headings, and crawlable content."],
          ["Code keeps getting harder to change", "Prompted edits can duplicate components, create dead files, add conflicting styles, and make future updates riskier than they need to be."]
        ]
      },
      {
        h2: "AI can build fast. Cleanup still takes judgment.",
        presentation: "judgment-contrast",
        body:
          "AI tools are useful for momentum, prototypes, landing pages, and fast builds. Production cleanup tests the assumptions that generated output leaves behind.",
        contrast: [
          {
            label: "Fast start",
            heading: "What AI is good at",
            items: ["First drafts and prototypes", "Layout and component scaffolding", "Repetitive code and content structure", "Getting an idea into a working preview"]
          },
          {
            label: "Dependable launch",
            heading: "What cleanup adds",
            items: ["Real forms, lead delivery, and error states", "Routing, metadata, schema, sitemap, and redirects", "Accessibility, mobile behavior, and performance", "Environment, security, maintainability, and deployment checks"]
          }
        ],
        outcome: "Keep the useful momentum. Replace untested assumptions with evidence and a safer release path."
      },
      {
        h2: "AI tools this work can support",
        presentation: "tool-map",
        body:
          "The useful question is not which logo made the first draft. It is which layers now need to work together.",
        toolGroups: [
          ["AI builders and coding assistants", ["ChatGPT", "Codex", "Lovable", "Bolt", "Cursor", "Replit", "v0", "GitHub Copilot"]],
          ["Frameworks and front ends", ["Svelte", "React", "JavaScript", "Static sites"]],
          ["CMS and commerce", ["WordPress", "Shopify", "WooCommerce"]],
          ["Delivery and connected systems", ["APIs", "Databases", "Auth", "Hosting", "Deployment platforms"]]
        ],
        note: "This is practical cleanup for AI-assisted website work, not official platform support or a partnership claim."
      },
      {
        h2: "Related support paths",
        cards: [
          ["AI Website QA", "Use this when you want a scoped pre-launch review and prioritized findings before deciding what should be changed.", "/ai-development-oversight/ai-website-qa/", "View AI Website QA"],
          ["Website Fixes", "Use this when the AI-built site has visible bugs, broken layouts, JavaScript errors, forms, modals, embeds, or mobile issues.", "/services/website-fixes/", "View Website Fixes"],
          ["Technical SEO Implementation", "Use this when generated output needs metadata, headings, schema, sitemap support, crawl cleanup, or internal links.", "/services/technical-seo-implementation/", "View Technical SEO Implementation"],
          ["Analytics & Tracking", "Use this when GA4, GTM, pixels, conversion events, form tracking, or reporting needs to be added or verified.", "/services/analytics-tracking/", "View Analytics & Tracking"],
          ["Site Speed Cleanup", "Use this when generated assets, scripts, layout shift, rendering, or bundle weight make the site slow or unstable.", "/services/site-speed-performance/", "View Site Speed Cleanup"],
          ["API & Integration Work", "Use this when forms, CRMs, APIs, webhooks, auth, databases, or third-party data handoffs need debugging.", "/services/api-integrations/", "View API & Integration Work"],
          ["Production Debugging", "Use this when the problem only shows up on the live site, in the browser console, after deployment, or under real user flow.", "/skills/production-debugging/", "View Production Debugging"],
          ["Performance Engineering", "Use this when performance needs deeper review across scripts, assets, rendering, cache, and Core Web Vitals signals.", "/skills/performance-engineering/", "View Performance Engineering"],
          ["Schema & Structured Data", "Use this when the generated site needs structured data that matches real visible content and search intent.", "/skills/schema-structured-data/", "View Schema & Structured Data"],
          ["Cloudflare, DNS & SSL", "Use this when deployment, domain, redirect, SSL, cache, or Cloudflare behavior is part of the launch problem.", "/skills/cloudflare-dns-ssl/", "View Cloudflare, DNS & SSL"]
        ]
      },
      {
        h2: "Send the URL and what feels broken",
        presentation: "handoff-board",
        body:
          "You do not need to diagnose everything first. A useful handoff gives enough context to reproduce the problem and choose the safest first step.",
        handoff: [
          ["01", "Public URL", "The page or route where the problem is visible."],
          ["02", "Expected result", "What a visitor, editor, or connected system should be able to do."],
          ["03", "Current symptom", "What happens instead, including screenshots or error text if useful."],
          ["04", "Build context", "Repo or builder link, the AI tool used, and the platform or framework."],
          ["05", "Launch context", "Anything known about hosting, deployment, environment values, or recent changes."]
        ],
        handoffNote: "No technical diagnosis required. Start with what you can see; the quote defines the next practical step."
      }
    ],
    faqs: [
      ["What does an AI-built website checker review?", "A useful check follows the important user paths and looks at responsive layouts, navigation, forms and lead delivery, browser errors, tracking, search basics, accessibility, performance, integrations, deployment behavior, and maintainability. The exact checklist should match the site and the agreed scope."],
      ["Can you check an AI-built website for free?", "The first quote is free. Send the public URL and describe what concerns you. I can use that context to scope the work, but a detailed audit, repository review, private-system check, or hands-on diagnosis is paid work only after we agree on the scope and cost."],
      ["Can you fix a website built with ChatGPT or Codex?", "Yes. AI-assisted sites can be reviewed and cleaned up when the URL, repo, generated files, or builder context are available."],
      ["Can you clean up an AI-built WordPress website?", "Yes. The review can cover generated theme or plugin code, page-builder output, custom snippets, forms, templates, responsive behavior, performance, SEO basics, and conflicts with the existing WordPress setup."],
      ["Can you clean up an AI-built Shopify website?", "Yes. Shopify work can include generated Liquid, theme sections, storefront scripts, product and collection templates, tracking, app interactions, responsive issues, and conversion-path cleanup."],
      ["Can you clean up a Lovable, Bolt, Cursor, Replit, or v0 project?", "Yes. These are common AI-built website examples. The work can include layout fixes, routing, deployment, auth, forms, tracking, SEO basics, API or database connections, and maintainability improvements."],
      ["What should I send before you look at it?", "Send the URL, repo or builder link if available, what tool helped build it, what should happen, what is happening instead, and any deployment or environment notes."],
      ["Can you make an AI-built site faster?", "Often, yes. Generated sites can carry oversized assets, duplicate scripts, unused code, layout shift, and bundle weight that can be reviewed and cleaned up."],
      ["Can you add tracking, forms, schema, or SEO basics?", "Yes. GA4/GTM tracking, form flow, metadata, schema, sitemap support, robots rules, internal links, and launch checks are common cleanup tasks."],
      ["Can you help if I do not understand the code AI generated?", "Yes. You do not need to diagnose the code first. Send what you have and the visible problem, and the first step is to identify the safest cleanup path."],
      ["Do you rebuild everything from scratch?", "Not by default. The first move is to inspect what exists, keep what is useful, and clean up the parts that are fragile, missing, broken, or risky."]
    ],
    related: ["website-fixes", "technical-seo-implementation", "analytics-tracking", "site-speed-performance", "api-integrations", "react-static-sites"]
  },
  {
    slug: "agency-overflow",
    title: "Agency Overflow Web Support | The Web Guy",
    meta: "Need extra hands for client-site work? Get scoped agency overflow support for WordPress, technical SEO, landing pages, QA, and website fixes.",
    h1: "Agency Overflow Web Support",
    eyebrow: "Agency Overflow",
    intro:
      "Hourly or project-based production support for marketing agencies, SEO agencies, web shops, freelancers, and small teams that have more website work than available hands.",
    cta: "Add Agency Overflow Help",
    audience:
      "This is for agencies that need reliable execution on existing work: WordPress updates, SEO implementation, landing pages, technical cleanup, QA fixes, tracking, and client-site troubleshooting without hiring full-time.",
    audienceHeading: "Overflow production for busy teams",
    sections: [
      {
        h2: "Overflow work without hiring full-time",
        body:
          "Agency overflow works best when tasks are concrete: a list of page edits, an SEO implementation queue, a landing page brief, a site-speed cleanup task, tracking fixes, or a client site that needs someone comfortable getting into the code/CMS.",
        bullets: [
          "SEO implementation support",
          "WordPress production support",
          "Landing page production",
          "Technical cleanup",
          "Website QA and fixes",
          "White-label friendly support"
        ]
      },
      {
        h2: "What agencies can hand off",
        cards: [
          ["SEO implementation", "Metadata, headings, redirects, schema, internal links, crawl cleanup, and audit recommendations that need site changes."],
          ["WordPress production", "Page edits, builder cleanup, plugin troubleshooting, child theme edits, form work, and client-requested updates."],
          ["Landing pages", "Service pages, campaign pages, paid traffic pages, local SEO pages, tracking, CTAs, and responsive cleanup."],
          ["Technical QA", "Broken layouts, mobile issues, forms, scripts, embeds, speed notes, crawl issues, and launch cleanup."],
          ["Tracking and integrations", "GA4, GTM, pixels, webhooks, CRM handoff, APIs, forms, and measurement troubleshooting."],
          ["Automation support", "Crawlers, checkers, reporting helpers, audit workflows, data cleanup scripts, and internal production tools."]
        ]
      },
      {
        h2: "Agency handoff details that keep work moving",
        cards: [
          ["Task queue context", "URLs, screenshots, audit rows, ticket IDs, priority order, client constraints, and acceptance notes make overflow work faster."],
          ["Access boundaries", "Clarify whether work happens in staging, production, WordPress admin, Git, hosting, GTM, GA4, Shopify, WooCommerce, or another platform."],
          ["Review workflow", "Define whether the agency wants direct implementation, staging review, pull-request style notes, screenshots, or a plain status summary."],
          ["White-label expectations", "State whether The Web Guy stays fully behind the agency, can appear in technical systems, or should avoid client-facing communication."],
          ["Blocker reporting", "Useful updates name what changed, what was found, what is blocked, what access is missing, and what should happen next."],
          ["Scope discipline", "Hourly or project-based overflow is strongest for specific production tasks, not unlimited support disguised as a single vague ticket."]
        ]
      },
      {
        h2: "Agency overflow usually touches these lanes",
        cards: [
          ["SEO implementation backlog", "Agency work often starts with audit notes that need metadata, headings, schema, redirects, and internal links implemented.", "/services/technical-seo-implementation/", "View SEO implementation"],
          ["WordPress production", "Client-site updates, theme fixes, page builder cleanup, and plugin issues often move through WordPress support.", "/services/wordpress-support/", "View WordPress support"],
          ["Landing page production", "Campaign pages, local pages, paid traffic pages, CTAs, tracking, and launch QA can be handed off as focused page work.", "/services/landing-pages/", "View landing page help"],
          ["Automation and tools", "Recurring QA, crawl checks, data cleanup, and reporting helpers can become lightweight internal tools for the agency workflow.", "/services/automation-internal-tools/", "View automation support"]
        ]
      },
      {
        h2: "Communication expectations",
        body:
          "The Web Guy is a good fit when you have a task list, reasonable access, clear priorities, and want plain updates: what was changed, what was found, what is blocked, and what should happen next. It is not a fit for unlimited flat-rate work, fuzzy retainers with no task owner, or a schedule full of meetings instead of production."
      }
    ],
    related: ["wordpress-support", "technical-seo-implementation", "landing-pages", "automation-internal-tools"]
  },
  {
    slug: "ecommerce-support",
    title: "Ecommerce Website Support | The Web Guy",
    meta: "Get technical ecommerce support for Shopify, WooCommerce, BigCommerce, product data, schema, tracking, feeds, templates, and integrations.",
    h1: "Ecommerce Website Support",
    eyebrow: "Ecommerce Support",
    intro:
      "Technical ecommerce cleanup for Shopify, WooCommerce, BigCommerce, product data, schema, tracking, feeds, templates, theme edits, forms, and integrations.",
    cta: "Fix Ecommerce Issues",
    audience:
      "This is not full enterprise ecommerce consulting. It is practical technical help for ecommerce sites where storefront behavior, product data, templates, analytics, search visibility, or integrations need attention.",
    audienceHeading: "Practical ecommerce cleanup",
    sections: [
      {
        h2: "Ecommerce issues The Web Guy helps with",
        body:
          "Ecommerce problems often cross layers. A product template issue can affect conversion, structured data, Merchant Center visibility, tracking, page speed, and internal linking. The useful work is tracing the issue across the store, not treating it like a single isolated card.",
        bullets: [
          "Shopify and Liquid support",
          "WooCommerce support",
          "BigCommerce support where relevant",
          "Product data and catalog cleanup",
          "Product schema and structured data",
          "Google Merchant Center support",
          "Tracking and analytics cleanup"
        ]
      },
      {
        h2: "Common ecommerce tasks",
        cards: [
          ["Shopify and Liquid", "Theme edits, Liquid template issues, collection/page behavior, product detail cleanup, schema support, and front-end fixes."],
          ["WooCommerce", "Product display issues, WordPress integration problems, plugin conflicts, template cleanup, speed review, and tracking support."],
          ["BigCommerce", "Front-end cleanup, catalog/template issues, product data review, tracking support, and technical SEO implementation."],
          ["Product data", "CSV/product cleanup, missing metadata, product relationships, catalog structure, internal links, and large-inventory technical SEO."],
          ["Merchant Center and schema", "Product schema, feed visibility issues, product attributes, structured data errors, and search visibility support."],
          ["Tracking and integrations", "GA4 ecommerce events, GTM, pixels, forms, APIs, webhooks, feeds, and third-party integrations."]
        ]
      },
      {
        h2: "Ecommerce cleanup connects to",
        cards: [
          ["Shopify and Liquid", "Theme behavior, product templates, collection pages, and Liquid cleanup connect ecommerce support to Shopify implementation work.", "/skills/shopify-plus-liquid/", "View Shopify and Liquid help"],
          ["Product data and feeds", "Merchant Center issues, product attributes, schema, and feed quality often need product data cleanup.", "/skills/google-merchant-center-product-data/", "View product data help"],
          ["Ecommerce tracking", "Purchase events, product data, checkout behavior, and conversion reporting often require analytics and tracking support.", "/services/analytics-tracking/", "View tracking support"],
          ["API integrations", "Feeds, CRMs, webhook handoffs, inventory tools, and ecommerce data flows can move the work into API integration support.", "/services/api-integrations/", "View API integration help"]
        ]
      },
      {
        h2: "Conversion and UX fixes",
        body:
          "Sometimes ecommerce cleanup is about the basics: product pages loading slowly, forms not working, CTAs buried, collection pages confusing users, tracking missing conversions, or scripts making the store feel heavy. Hourly or project-based support is a practical way to start fixing the highest-impact problems first."
      }
    ],
    related: ["analytics-tracking", "api-integrations", "site-speed-performance", "website-fixes"]
  },
  {
    slug: "analytics-tracking",
    title: "Analytics and Tracking Support | The Web Guy",
    meta: "Get help with GA4, Google Tag Manager, conversion tracking, form events, pixels, campaign tracking, and analytics cleanup.",
    h1: "Analytics and Tracking Support",
    eyebrow: "Analytics & Tracking",
    intro:
      "GA4, Google Tag Manager, pixels, form tracking, conversion tracking, event verification, campaign tracking, ecommerce tracking, and cleanup when the numbers cannot be trusted.",
    cta: "Fix Tracking",
    audience:
      "This is for businesses and agencies that need tracking installed, cleaned up, verified, or debugged. The goal is not a pretty report. The goal is knowing whether important user actions are being measured correctly.",
    audienceHeading: "Tracking that needs verification",
    sections: [
      {
        h2: "When your data cannot be trusted",
        body:
          "Tracking breaks quietly. Forms change. Thank-you pages disappear. GTM containers get messy. Events fire twice. Pixels never load. Ecommerce events miss data. Campaign URLs are inconsistent. The result is a dashboard nobody fully trusts.",
        bullets: [
          "GA4 support",
          "Google Tag Manager support",
          "Form and conversion tracking",
          "Pixel and script placement",
          "Event verification",
          "Campaign tracking",
          "Ecommerce tracking support"
        ]
      },
      {
        h2: "Tracking support tasks",
        cards: [
          ["GA4 setup and cleanup", "Events, conversions, page views, form interactions, click tracking, ecommerce events, and basic account hygiene."],
          ["Google Tag Manager", "Tags, triggers, variables, preview testing, duplicate cleanup, container review, and safer script placement."],
          ["Forms and conversions", "Contact forms, quote forms, thank-you pages, hidden fields, CRM handoff, lead source capture, and notification checks."],
          ["Pixels and scripts", "Ad pixels, remarketing tags, chat widgets, third-party scripts, and placement that does not wreck the page."],
          ["Campaign tracking", "UTM cleanup, paid campaign tracking, landing page measurement, source/medium consistency, and practical QA."],
          ["Debugging and verification", "Browser tools, preview modes, event inspection, network checks, and clear notes about what fires and what does not."]
        ]
      },
      {
        h2: "Tracking problems usually connect to",
        cards: [
          ["GA4 and GTM integrity", "When events are missing, duplicated, or mislabeled, the work becomes measurement integrity across GA4 and Tag Manager.", "/skills/ga4-gtm-measurement-integrity/", "View GA4/GTM help"],
          ["Disconnected systems", "If leads, dashboards, CRMs, or ecommerce numbers disagree, start by mapping the flow from action to destination.", "/blog/website-data-systems-not-connecting/", "Read the data flow guide"],
          ["API handoffs", "Forms, CRMs, webhooks, hidden fields, and payload issues can make tracking work overlap with integrations.", "/services/api-integrations/", "View API integration help"],
          ["AI-built cleanup", "AI-generated forms and pages often need GA4/GTM events, conversion checks, and lead-flow verification before launch.", "/services/ai-built-website-cleanup/", "View AI-built website cleanup"],
          ["Landing page measurement", "Campaign pages need forms, click tracking, conversion events, UTMs, and verification before they launch.", "/services/landing-pages/", "View landing page help"]
        ]
      },
      {
        h2: "Install, troubleshoot, and verify",
        body:
          "The useful tracking work is not just dropping in a snippet. It is making sure the snippet fires in the right place, sends the right data, avoids duplicates, and reflects the action the business actually cares about."
      }
    ],
    related: ["ai-built-website-cleanup", "landing-pages", "technical-seo-implementation", "ecommerce-support", "website-fixes"]
  },
  {
    slug: "api-integrations",
    title: "Website Integration Help for REST APIs, Webhooks, Forms, and CRMs | The Web Guy",
    meta: "Need website integration help for REST APIs or webhooks? Get practical support for forms, CRM connections, ecommerce integrations, data cleanup, tracking handoffs, and automation.",
    h1: "Website Integration Help for REST APIs, Webhooks, Forms, and CRMs",
    eyebrow: "API & Integrations",
    intro:
      "If you searched website integration help for REST APIs, webhooks, forms, CRMs, CMS platforms, ecommerce systems, scripts, feeds, background jobs, tracking handoffs, or you are asking whether the API supports REST and webhooks cleanly, this page covers the practical debugging and implementation work behind those handoffs.",
    cta: "Connect Systems",
    audience:
      "This is not enterprise platform architecture. It is useful contract help when a website needs to send, receive, clean up, test, or automate data between tools.",
    audienceHeading: "Systems that need to connect",
    sections: [
      {
        h2: "Connect the pieces that keep breaking",
        body:
          "A form should create a lead. A webhook should hit the right endpoint. A REST API payload should be tested before production. A product feed should include the right data. A background job should not silently fail. These are practical integration problems.",
        bullets: [
          "REST API support",
          "Webhooks",
          "Forms to CRM or email systems",
          "Ecommerce integrations",
          "Data cleanup",
          "Postman testing",
          "Scripts and automation"
        ]
      },
      {
        h2: "Common integration work",
        cards: [
          ["REST APIs", "API requests, JSON payloads, authentication issues, error responses, endpoint testing, and practical debugging."],
          ["Webhooks", "Webhook payload review, delivery failures, endpoint behavior, logging, retries, and handoff between systems."],
          ["Forms and CRMs", "Lead forms, quote forms, hidden fields, email systems, CRM submissions, campaign source capture, and validation."],
          ["Ecommerce integrations", "Product data, feeds, order-related workflows, Shopify/WooCommerce/BigCommerce support, and tracking handoff."],
          ["Data cleanup", "CSV and JSON formatting, MySQL review, data normalization, duplicate cleanup, import/export prep, and product data repair."],
          ["Automation", "CRON jobs, scripts, API-based workflows, reporting helpers, QA checks, and repeatable website operations."]
        ]
      },
      {
        h2: "Integration work often touches",
        cards: [
          ["Website integration help", "When the problem starts as a broken handoff between a website action and another system, this narrower page maps the visitor action, payload, destination, response, and measurement layer.", "/services/website-integration-help/", "View website integration help"],
          ["Webhook implementation", "When the issue is payload format, authentication, endpoint behavior, or logging, the work maps to API and webhook integration skills.", "/skills/rest-api-webhook-integrations/", "View webhook skills"],
          ["Ecommerce data", "Product feeds, order flows, checkout data, and catalog updates connect integrations to ecommerce support.", "/services/ecommerce-support/", "View ecommerce support"],
          ["Tracking and events", "Form submissions, conversion events, hidden fields, and CRM handoffs often need analytics verification too.", "/services/analytics-tracking/", "View tracking support"],
          ["Internal web tools", "Recurring integration checks, watched signals, comparison windows, and scheduled reporting often move this work into internal web tools instead of one-off fixes.", "/services/automation-internal-tools/", "View internal web tools"],
          ["AI-built cleanup", "Generated apps and AI-built sites often need API, webhook, database, auth, and environment variable issues traced before they are usable.", "/services/ai-built-website-cleanup/", "View AI-built website cleanup"],
          ["Production debugging", "Silent failures, bad responses, and scripts that work only sometimes need debugging inside the real production flow.", "/skills/production-debugging/", "View debugging help"]
        ]
      },
      {
        h2: "Error handling and troubleshooting",
        body:
          "Good integration work includes checking what happens when something fails. The Web Guy can help test payloads in Postman, inspect responses, review logs, and explain what needs to change so the workflow is less fragile."
      }
    ],
    related: ["website-integration-help", "ai-built-website-cleanup", "automation-internal-tools", "analytics-tracking", "ecommerce-support", "website-fixes"]
  },
  {
    slug: "security-hosting-reliability",
    title: "Website Security, Hosting and Reliability Support | The Web Guy",
    meta: "Get practical website reliability support for DNS, SSL, Cloudflare, hosting, backups, WordPress hardening, suspicious scripts, and stability fixes.",
    h1: "Website Security, Hosting and Reliability Support",
    eyebrow: "Security & Reliability",
    intro:
      "Practical reliability support for DNS, SSL, Cloudflare, hosting, cPanel, backups, WordPress hardening, suspicious scripts, caching issues, redirects, and stability problems.",
    cta: "Stabilize the Site",
    audience:
      "This is website reliability and hardening support, not a claim to be a cybersecurity firm. The focus is practical cleanup, risk reduction, troubleshooting, and keeping the site stable enough to do its job.",
    audienceHeading: "Stability, hosting, and reliability help",
    sections: [
      {
        h2: "Keep the site stable",
        body:
          "Some website problems live below the page: DNS records, SSL certificates, Cloudflare settings, hosting limits, cache rules, redirects, suspicious scripts, plugin risk, backups, and server behavior. When those layers are unstable, the visible site suffers.",
        bullets: [
          "DNS and SSL support",
          "Cloudflare support",
          "Hosting and cPanel support",
          "WordPress hardening",
          "Backups and recovery planning",
          "Suspicious script cleanup support",
          "Practical reliability fixes"
        ]
      },
      {
        h2: "Reliability support tasks",
        cards: [
          ["DNS and SSL", "Record cleanup, SSL/TLS issues, redirect behavior, domain changes, certificate problems, and launch checks."],
          ["Cloudflare", "Cache behavior, DNS proxying, SSL mode, redirect rules, page rules, headers, and troubleshooting edge-related problems."],
          ["Hosting and cPanel", "cPanel/WHM, Linux hosting, Apache/Nginx behavior, file structure, backups, logs, and configuration review."],
          ["WordPress hardening", "Updates, plugin/theme risk review, access cleanup, suspicious files, admin exposure, and practical hardening steps."],
          ["Backups and recovery", "Backup review, basic recovery planning, safer update workflows, and reducing avoidable production surprises."],
          ["Stability fixes", "Intermittent errors, cache conflicts, redirect loops, suspicious scripts, slow hosting symptoms, and site reliability notes."]
        ]
      },
      {
        h2: "Reliability issues usually connect to",
        cards: [
          ["Cloudflare, DNS and SSL", "DNS records, proxy behavior, SSL mode, cache rules, redirects, and edge settings often need dedicated Cloudflare and DNS support.", "/skills/cloudflare-dns-ssl/", "View Cloudflare support"],
          ["Website fixes", "Reliability issues often show up as broken pages, redirect loops, mixed content warnings, missing assets, or forms that suddenly fail.", "/services/website-fixes/", "View website fixes"],
          ["WordPress support", "Plugin risk, old themes, suspicious files, update workflow, and admin cleanup often pull reliability work back into WordPress support.", "/services/wordpress-support/", "View WordPress support"],
          ["Performance cleanup", "Caching, hosting limits, scripts, and server behavior can connect reliability support to page speed cleanup.", "/services/site-speed-performance/", "View speed cleanup"]
        ]
      },
      {
        h2: "What this service is not",
        body:
          "This is not a guarantee of complete protection, incident response for major breaches, or enterprise security consulting. It is practical website support for the stability and hardening issues that many small business, WordPress, and marketing sites actually face."
      }
    ],
    related: ["website-fixes", "wordpress-support", "ongoing-webmaster-support", "site-speed-performance"]
  },
  {
    slug: "automation-internal-tools",
    title: "Website Automation & Internal Tools | The Web Guy",
    meta: "Automate repetitive website work with crawlers, SEO QA scripts, reporting tools, dashboards, scheduled jobs, data cleanup, APIs, and tracking checks.",
    h1: "Web Services Automation and Internal Web Tools",
    eyebrow: "Automation",
    intro:
      "If you searched web services automation or internal web tools, this page covers crawlers, checkers, SEO QA scripts, reporting helpers, dashboards, CRON jobs, scheduled reports, watched signals, comparison windows, JSON/CSV cleanup, API-based workflows, and internal tools for repetitive web operations.",
    cta: "Automate Web Work",
    audience:
      "This service is for agencies, site owners, ecommerce teams, and marketing teams that keep repeating the same website tasks by hand: checking pages, cleaning product data, reviewing audit output, validating tracking, comparing crawl results, or building reports manually.",
    audienceHeading: "Built for repetitive web operations",
    audienceItems: [
      "SEO teams checking crawl issues",
      "Agencies reviewing page updates",
      "Ecommerce teams cleaning product data",
      "Marketing teams validating tracking",
      "Site owners repeating monthly reporting",
      "Teams comparing exports, dashboards, or spreadsheets"
    ],
    sections: [
      {
        h2: "Stop repeating the same web tasks manually",
        body:
          "If a task has a repeatable input and a repeatable output, it may be worth automating. That could mean web services automation for recurring checks, a crawler that reviews pages, a script that cleans CSV data, a dashboard that summarizes issues, a scheduled report with watched signals, or a job that compares snapshots and watches for changes.",
        bullets: [
          "Crawlers and checkers",
          "SEO QA scripts",
          "Reporting helpers",
          "Dashboards",
          "CRON jobs",
          "JSON, CSV, and data formatting",
          "API-based workflows"
        ]
      },
      {
        h2: "Internal tools for web operations",
        cards: [
          ["Crawlers and checkers", "Page checks, metadata checks, link checks, analytics presence, schema validation support, and issue detection.", "", "", "crawler-checker"],
          ["SEO QA scripts", "Audit helpers, crawl output processing, title/meta review, internal-link checks, redirect checks, and recurring QA tasks.", "", "", "seo-qa"],
          ["Reporting helpers", "CSV cleanup, JSON formatting, data summaries, trend checks, campaign data prep, and practical reporting automation.", "", "", "reporting-helper"],
          ["Dashboards", "Lightweight internal views for task queues, issue lists, scoring, status, crawl deltas, and operational visibility.", "", "", "dashboard-tool"],
          ["CRON jobs", "Scheduled checks, recurring imports, alerts, cleanup scripts, feed handling, and background processing.", "", "", "cron-job"],
          ["API workflows", "Webhook handlers, REST API calls, payload normalization, data handoff, and automation between site tools.", "", "", "api-workflow"]
        ]
      },
      {
        h2: "Automation projects often start from",
        cards: [
          ["Web services automation", "Use this narrower path when recurring website operations need scheduled reports, comparison windows, watched signals, recommendations, and practical next actions.", "/services/web-services-automation/", "View web services automation"],
          ["Website integration help", "Recurring CRM/API/webhook checks often start as website integration help, then become a small internal tool or monitored handoff once the workflow is understood.", "/services/api-integrations/", "View website integration help"],
          ["Crawl and link analysis", "A crawler, checker, or QA script can turn recurring crawl exports and internal link reviews into repeatable work.", "/skills/crawl-analysis-internal-linking/", "View crawl analysis help"],
          ["Programmatic SEO", "Data-driven pages, metadata patterns, scalable internal links, and page generation often need automation thinking.", "/skills/programmatic-seo/", "View programmatic SEO"],
          ["API and webhooks", "Internal tools often need REST APIs, webhook handlers, payload cleanup, logging, and scheduled data movement.", "/skills/rest-api-webhook-integrations/", "View API/webhook skills"],
          ["Product data cleanup", "CSV cleanup, feed checks, Merchant Center issues, and ecommerce data repair are good candidates for lightweight tools.", "/skills/google-merchant-center-product-data/", "View product data help"]
        ]
      },
      {
        h2: "When automation is worth it",
        body:
          "Automation is useful when it saves time, reduces mistakes, or makes a recurring problem visible. It is not worth building a tool for everything. The Web Guy can help decide whether a script, dashboard, or simple process change is the practical move."
      }
    ],
    related: ["web-services-automation", "api-integrations", "technical-seo-implementation", "analytics-tracking", "agency-overflow"]
  },
  {
    slug: "ongoing-webmaster-support",
    title: "Ongoing Webmaster Support | The Web Guy",
    meta: "Need recurring website help without a full-time webmaster? Get scoped support for updates, WordPress, technical SEO, tracking, fixes, and cleanup.",
    h1: "Ongoing Webmaster Support",
    eyebrow: "Webmaster Support",
    intro:
      "A webmaster without hiring full-time: website updates, page edits, WordPress support, technical SEO tasks, tracking fixes, speed cleanup, small improvements, and recurring technical support.",
    cta: "Get Ongoing Webmaster Support",
    audience:
      "This is for businesses and teams that have regular web work but not enough to justify a full-time hire. Use a few hours when needed, set monthly hours if helpful, and keep the backlog from turning into a junk drawer.",
    audienceHeading: "Ongoing web work without a full-time hire",
    sections: [
      {
        h2: "A webmaster without hiring full-time",
        body:
          "Most sites need steady attention: updates, page edits, redirects, forms, tracking, speed cleanup, SEO implementation, plugin issues, content cleanup, and small improvements. Hourly or project-based webmaster support gives you a practical way to keep those tasks moving.",
        bullets: [
          "Website updates and page edits",
          "WordPress support",
          "Technical SEO tasks",
          "Tracking fixes",
          "Speed and cleanup tasks",
          "Small improvements",
          "Monthly support examples"
        ]
      },
      {
        h2: "Monthly support examples",
        cards: [
          ["Content and page updates", "New pages, copy edits, images, menus, landing pages, embeds, forms, and cleanup tasks."],
          ["Technical support", "Broken layouts, plugin issues, CSS/JS/PHP fixes, redirects, tracking scripts, and troubleshooting."],
          ["SEO implementation", "Metadata, headings, schema support, internal links, crawl fixes, page cleanup, and audit recommendations."],
          ["Tracking and analytics", "GA4/GTM checks, form events, pixels, conversion tracking, campaign tracking, and data QA."],
          ["Performance cleanup", "Images, scripts, plugin bloat, layout shift, caching review, and practical speed improvements."],
          ["Reliability support", "DNS, SSL, Cloudflare, hosting, backups, WordPress hardening, and stability improvements."]
        ]
      },
      {
        h2: "Ongoing support usually includes",
        cards: [
          ["WordPress support", "Monthly webmaster work often includes content updates, plugin issues, theme cleanup, page builder edits, and WordPress SEO tasks.", "/services/wordpress-support/", "View WordPress support"],
          ["Performance engineering", "Recurring support can include speed checks, script cleanup, image review, layout shift fixes, and practical Core Web Vitals work.", "/skills/performance-engineering/", "View performance help"],
          ["Cloudflare and reliability", "DNS, SSL, cache behavior, redirects, backups, and hosting stability often belong in ongoing website support.", "/skills/cloudflare-dns-ssl/", "View reliability skills"],
          ["Measurement integrity", "GA4/GTM, form events, pixels, campaign tracking, and lead reporting need periodic verification as the site changes.", "/skills/ga4-gtm-measurement-integrity/", "View measurement help"]
        ]
      },
      {
        h2: "Hourly or project-based support expectations",
        body:
          "An agreed scope works well for ongoing contract support when tasks are clear and communication is practical. The Web Guy can provide plain updates on what changed, what was found, what is blocked, and what should happen next."
      }
    ],
    related: ["wordpress-support", "website-fixes", "technical-seo-implementation", "analytics-tracking", "site-speed-performance"]
  },
  {
    slug: "react-static-sites",
    title: "React and Static Site Help | The Web Guy",
    meta: "Get lightweight front-end help with React components, static sites, JavaScript fixes, forms, modals, embeds, and SEO-friendly page structure.",
    h1: "React and Static Site Help",
    eyebrow: "Front-End Help",
    intro:
      "Lightweight front-end work for static sites, React components, JavaScript cleanup, forms, modals, embeds, SEO-friendly page structure, and performance-minded builds.",
    cta: "Get Front-End Help",
    audience:
      "This is for teams that need practical front-end work without turning every page into a large application. Sometimes the right answer is plain HTML/CSS/JS. Sometimes it is a small component. Sometimes it is a static site that stays fast and easy to maintain.",
    audienceHeading: "Lightweight front-end work without bloat",
    sections: [
      {
        h2: "Lightweight front-end work",
        body:
          "Not every website needs a heavy framework. The Web Guy can help with focused front-end tasks: fixing components, cleaning up JavaScript, building static pages, improving layout, adding forms, wiring embeds, and keeping pages readable for users and search engines.",
        bullets: [
          "React components and fixes",
          "Static site builds",
          "JavaScript cleanup",
          "Forms, modals, embeds",
          "SEO-friendly front-end structure",
          "Performance-minded builds"
        ]
      },
      {
        h2: "Common front-end tasks",
        cards: [
          ["React components", "Component fixes, props/state issues, layout cleanup, embed behavior, forms, modals, and small UI improvements."],
          ["Static sites", "Fast multi-page static sites, service pages, landing pages, lightweight assets, and simple maintainable structure."],
          ["JavaScript cleanup", "Broken interactions, console errors, duplicated scripts, event handlers, front-end bugs, and safer script placement."],
          ["Forms and embeds", "Contact forms, modals, iframes, third-party scripts, tracking snippets, maps, videos, and external widgets."],
          ["SEO structure", "Semantic HTML, one H1, clean headings, metadata, internal links, accessible buttons, and crawlable page content."],
          ["Performance", "Lean CSS, stable layout, careful script use, responsive behavior, and avoiding front-end weight where it is not needed."]
        ]
      },
      {
        h2: "Front-end work connects to",
        cards: [
          ["Performance engineering", "Static and React work should stay lean: stable layout, careful scripts, compressed assets, and predictable page rendering.", "/skills/performance-engineering/", "View performance engineering"],
          ["Landing pages", "Many front-end requests are really service pages, campaign pages, local pages, or paid traffic pages that need to launch cleanly.", "/services/landing-pages/", "View landing page help"],
          ["Tracking verification", "Forms, modals, buttons, embeds, and client-side events need GA4/GTM checks when conversion data matters.", "/skills/ga4-gtm-measurement-integrity/", "View measurement help"],
          ["API and webhook work", "Static forms, lightweight tools, and front-end widgets sometimes need REST APIs, webhooks, or data handoffs behind them.", "/skills/rest-api-webhook-integrations/", "View API/webhook skills"]
        ]
      },
      {
        h2: "When a lightweight build makes sense",
        body:
          "A lightweight build makes sense when the goal is a fast service site, a focused landing page, a simple tool, or a small front-end feature. If the site needs a CMS or ecommerce platform, that is a different conversation. The goal is to choose the smallest useful approach."
      }
    ],
    related: ["landing-pages", "website-fixes", "site-speed-performance", "api-integrations"]
  }
].map(applyEditorialService);

export function serviceUrl(slug) {
  return `/services/${slug}/`;
}
