// Engineering skill content from the supplied cutaway reference.
export const engineeringSkills = [
  {
    "label": "Website Fixes",
    "skillLabel": "Production Debugging",
    "title": "Find the failing layer before changing the site.",
    "intro": "Trace browser errors, server responses, CMS output and third-party dependencies to reproduce the original failure. Compare working and failing paths before deciding where to intervene.",
    "scope": [
      "Inspect console errors, network requests and server logs.",
      "Compare cache, configuration and live markup across environments.",
      "Reproduce form, script and integration failures."
    ],
    "advantages": [
      "Targets the responsible layer instead of rewriting unrelated code.",
      "Preserves working behavior and narrows the change.",
      "Retests the action that originally failed."
    ],
    "deliverable": "A scoped repair with an explanation of the cause, the changes made and the verification results.",
    "skillHref": "/skills/production-debugging/",
    "serviceHref": "/services/website-fixes/",
    "steps": [
      "Browser",
      "Application",
      "Server",
      "Response"
    ]
  },
  {
    "label": "WordPress Support",
    "skillLabel": "WordPress Plugin Development",
    "title": "Extend WordPress without fighting the platform.",
    "intro": "Build or modify features through WordPress extension points, separating site-specific behavior from the theme. Custom plugins can connect forms, admin workflows, APIs and WooCommerce functionality.",
    "scope": [
      "Work with hooks, filters, shortcodes and REST endpoints.",
      "Validate permissions, inputs and output handling.",
      "Check plugin and theme interactions on affected pages."
    ],
    "advantages": [
      "Keeps custom behavior separate from presentation where practical.",
      "Reduces dependence on edits to third-party plugin files.",
      "Makes the intended workflow easier to test and maintain."
    ],
    "deliverable": "A targeted extension or repair with its dependencies and affected workflows documented.",
    "skillHref": "/skills/wordpress-plugin-development/",
    "serviceHref": "/services/wordpress-support/",
    "steps": [
      "WordPress core",
      "Hooks",
      "Plugin",
      "Feature"
    ]
  },
  {
    "label": "Technical SEO",
    "skillLabel": "Crawl Analysis & Internal Linking",
    "title": "Make important pages easier to discover and understand.",
    "intro": "Translate crawl findings into template, navigation and internal-link improvements. Examine URL relationships, redirects and indexing signals before implementing changes.",
    "scope": [
      "Find broken destinations, redirect chains and orphaned URLs.",
      "Review canonical signals, crawl paths and contextual links.",
      "Validate changed templates and sample affected pages."
    ],
    "advantages": [
      "Connects audit findings to specific implementation work.",
      "Prioritizes crawl access and useful page relationships.",
      "Avoids treating every crawler warning as equally important."
    ],
    "deliverable": "Implemented improvements and a record of the checks performed, without promising rankings or indexing.",
    "skillHref": "/skills/crawl-analysis-internal-linking/",
    "serviceHref": "/services/technical-seo-implementation/",
    "steps": [
      "Discovery",
      "Internal links",
      "Page intent",
      "Index signals"
    ]
  },
  {
    "label": "Landing Pages",
    "skillLabel": "Performance Engineering",
    "title": "Build a landing page that stays usable under real conditions.",
    "intro": "Review the browser rendering path, asset loading and interaction behavior alongside the page’s conversion goal. Make implementation choices that balance presentation, functionality and performance.",
    "scope": [
      "Inspect critical resources, image sizes and script execution.",
      "Check layout shifts and interaction responsiveness.",
      "Verify mobile layout, links and conversion paths."
    ],
    "advantages": [
      "Focuses on real bottlenecks rather than cosmetic score changes.",
      "Preserves the interactions visitors need to complete.",
      "Tests page behavior at representative viewport sizes."
    ],
    "deliverable": "A launch-ready implementation within scope, with performance findings and remaining tradeoffs explained.",
    "skillHref": "/skills/performance-engineering/",
    "serviceHref": "/services/landing-pages/",
    "steps": [
      "Assets",
      "Render",
      "Interaction",
      "Ready"
    ]
  },
  {
    "label": "Analytics & Tracking",
    "skillLabel": "GA4 / GTM Measurement Integrity",
    "title": "Measure the action, not just the tag.",
    "intro": "Follow a real visitor interaction from the page through tag triggers, event parameters and the receiving analytics system. Check missing or duplicate signals before treating reported numbers as reliable.",
    "scope": [
      "Review data-layer events, tag triggers and variables.",
      "Test conversion paths using preview and debug tools.",
      "Check consent behavior, duplicate sources and event parameters."
    ],
    "advantages": [
      "Separates tag execution from actual conversion measurement.",
      "Identifies unintended duplication and missing events.",
      "Connects tracking checks to the business action."
    ],
    "deliverable": "A documented measurement setup or repair with test evidence and any remaining reporting limitations.",
    "skillHref": "/skills/ga4-gtm-measurement-integrity/",
    "serviceHref": "/services/analytics-tracking/",
    "steps": [
      "Visitor action",
      "Data layer",
      "Tag manager",
      "Analytics"
    ]
  },
  {
    "label": "Ecommerce Support",
    "skillLabel": "Shopify Plus & Liquid",
    "title": "Connect storefront templates to the right product data.",
    "intro": "Work within Shopify’s Liquid templates, sections and product data to improve storefront behavior. Inspect the rendered output and relevant shopping paths rather than assuming a theme edit is correct.",
    "scope": [
      "Review Liquid sections, templates and product metafields.",
      "Check responsive product and collection output.",
      "Verify affected cart links, tracking and product metadata."
    ],
    "advantages": [
      "Uses reusable theme structures where appropriate.",
      "Keeps product presentation aligned with catalog data.",
      "Tests the affected shopping journey after implementation."
    ],
    "deliverable": "A scoped storefront change with the affected templates and customer-facing checks recorded.",
    "skillHref": "/skills/shopify-plus-liquid/",
    "serviceHref": "/services/ecommerce-support/",
    "steps": [
      "Product data",
      "Liquid",
      "Storefront",
      "Cart"
    ]
  }
];
