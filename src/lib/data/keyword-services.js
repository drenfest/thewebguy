import { coreServicePages } from "./services.js";
import { applyEditorialService } from "./editorial-updates.js";

export const keywordLandingSpecs = [
  {
    slug: "wordpress-help",
    title: "WordPress Help | The Web Guy",
    meta: "Get practical WordPress help for broken pages, plugin issues, Elementor cleanup, forms, theme edits, and small website tasks.",
    h1: "WordPress Help",
    eyebrow: "WordPress Help",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "general WordPress help when the issue is not cleanly scoped yet",
    problems: ["A WordPress page changed or broke", "A plugin, theme, form, or page builder is acting strange", "The task list is too technical for a nontechnical site owner"],
    tasks: ["Review the WordPress issue", "Trace likely theme, plugin, builder, CSS, JavaScript, or hosting causes", "Make practical fixes or document the next move"],
    related: ["wordpress-support", "website-fixes", "ongoing-webmaster-support", "wordpress-troubleshooting"],
    skills: ["wordpress-theme-development", "wordpress-plugin-development", "production-debugging"]
  },
  {
    slug: "wordpress-website-support",
    title: "WordPress Website Support | The Web Guy",
    meta: "Hourly or project-based WordPress website support for existing business sites, page edits, plugin issues, forms, SEO implementation, cleanup, and recurring tasks.",
    h1: "WordPress Website Support",
    eyebrow: "WordPress Website Support",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "support for existing WordPress business sites that need steady technical attention",
    problems: ["The site needs regular updates and fixes", "Small WordPress tasks keep piling up", "The site needs someone technical who can work inside the existing setup"],
    tasks: ["Handle WordPress page and content updates", "Fix forms, layouts, plugins, and theme issues", "Support SEO, tracking, speed, and recurring cleanup tasks"],
    related: ["wordpress-support", "ongoing-webmaster-support", "website-maintenance-for-agencies", "website-fixes"],
    skills: ["wordpress-theme-development", "ga4-gtm-measurement-integrity", "performance-engineering"]
  },
  {
    slug: "wordpress-maintenance",
    title: "WordPress Maintenance Help | The Web Guy",
    meta: "Get practical WordPress maintenance help for updates, backups context, plugin checks, content changes, security cleanup, and recurring website support.",
    h1: "WordPress Maintenance Help",
    eyebrow: "WordPress Maintenance",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "maintenance tasks that keep an existing WordPress site stable and easier to manage",
    problems: ["Plugins, themes, and content need regular attention", "Maintenance tasks are mixed with bug fixes and small edits", "Updates need review instead of blind automatic changes"],
    tasks: ["Review plugin, theme, and content-update needs", "Handle practical maintenance tasks and small fixes", "Identify risks around backups, staging, cache, forms, and tracking"],
    related: ["ongoing-webmaster-support", "wordpress-support", "security-hosting-reliability", "site-speed-performance"],
    skills: ["wordpress-plugin-development", "cloudflare-dns-ssl", "performance-engineering"]
  },
  {
    slug: "wordpress-troubleshooting",
    title: "WordPress Troubleshooting Service | The Web Guy",
    meta: "WordPress problems with no clear cause? Get diagnosis-first help for plugin, theme, builder, form, PHP, script, cache, and update issues.",
    h1: "WordPress Troubleshooting Service",
    eyebrow: "WordPress Troubleshooting",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "WordPress issues that need diagnosis before the right fix is obvious",
    problems: ["The symptom is visible but the cause is unclear", "The problem started after updates, cache changes, or content edits", "WordPress admin settings do not match front-end behavior"],
    tasks: ["Reproduce the issue", "Inspect plugin, theme, builder, cache, console, and server clues", "Fix the issue or narrow it to the right technical layer"],
    related: ["wordpress-support", "website-fixes", "fix-wordpress-issue", "wordpress-plugin-conflict-help"],
    skills: ["production-debugging", "wordpress-plugin-development", "wordpress-theme-development"]
  },
  {
    slug: "fix-wordpress-issue",
    title: "Fix WordPress Issues | The Web Guy",
    meta: "Need help with a WordPress issue? Get scoped developer help for broken pages, forms, plugins, Elementor, theme behavior, scripts, and site errors.",
    h1: "Fix WordPress Issues",
    eyebrow: "Fix WordPress Issue",
    cluster: "WordPress support",
    anchorSlug: "website-fixes",
    intent: "one-off WordPress problems that need a practical fix path",
    problems: ["Something on the WordPress site stopped working", "A page, form, menu, plugin, or layout is broken", "The site owner needs help without a full support plan"],
    tasks: ["Start with the URL and symptom", "Find the likely WordPress layer", "Apply the fix or explain the blocker clearly"],
    related: ["website-fixes", "wordpress-support", "wordpress-troubleshooting", "fix-broken-wordpress-site"],
    skills: ["production-debugging", "wordpress-theme-development", "wordpress-plugin-development"]
  },
  {
    slug: "fix-broken-wordpress-site",
    guideDetail: {
      heading: "Are your WordPress components, widgets, or menus failing?",
      copy: "A page can look complete while individual controls are unusable. These symptoms help distinguish an interaction problem from a broken embed or navigation layout.",
      items: [
        {
          heading: "Interactive components stop responding",
          symptoms: "Tabs, accordions, buttons, popups, or custom controls do not open, close, or update when clicked.",
          possibleIssues: "A JavaScript exception, a missing dependency, duplicated event handlers, or scripts running before the component is ready."
        },
        {
          heading: "Embedded widgets are blank or incomplete",
          symptoms: "A booking tool, map, video, form embed, or third-party widget is missing, clipped, or stuck loading.",
          possibleIssues: "A failed external request, consent settings, blocked iframe content, an embed-code change, or container sizing."
        },
        {
          heading: "Menus fail on mobile or hide their links",
          symptoms: "The hamburger button does nothing, dropdowns disappear, links sit behind another layer, or visitors cannot scroll the open menu.",
          possibleIssues: "Click-handler conflicts, stacking order, breakpoint styles, focus behavior, or overflow rules that trap or hide navigation."
        }
      ]
    },
    title: "Fix a Broken WordPress Site | The Web Guy",
    meta: "WordPress site broken after an update or change? Get help reproducing the failure, tracing the cause, and planning a safe repair. Start with a free quote.",
    h1: "Fix a Broken WordPress Site",
    eyebrow: "Broken WordPress Site",
    cluster: "WordPress support",
    anchorSlug: "website-fixes",
    intent: "broken WordPress sites where a visible or functional problem needs triage",
    intro:
      "Help for WordPress sites that suddenly show broken layouts, failed forms, white screens, plugin conflicts, checkout trouble, PHP errors, script problems, or other visible issues that need careful triage.",
    cta: "Get Broken WordPress Help",
    audience:
      "This page is for site owners, agencies, and teams with a WordPress problem that needs someone to reproduce the symptom, check recent changes, inspect the likely layer, and make or recommend the safest next fix.",
    audienceHeading: "WordPress problems that need triage",
    problems: ["A WordPress page or feature broke", "The site shows errors or blank screens", "A business-critical form, checkout, or page is affected"],
    tasks: ["Triage the broken behavior", "Check recent changes, plugins, themes, PHP, cache, and scripts", "Stabilize the issue or define the safest next step"],
    sections: [
      {
        h2: "Broken WordPress problems this page targets",
        body:
          "Use this page when a WordPress site has a visible or functional failure and the first job is to understand what changed. The problem might be a plugin update, theme conflict, cache issue, PHP error, form failure, broken layout, checkout problem, or script conflict.",
        bullets: ["A page, form, menu, checkout, or key feature stopped working", "The site shows errors, blank screens, or strange front-end behavior", "A recent plugin, theme, PHP, content, or cache change may be involved", "The safest next step is not obvious yet"]
      },
      {
        h2: "What can be checked first",
        cards: [
          ["Recent changes", "Review plugin, theme, WordPress, PHP, cache, content, hosting, or deployment changes near the time the site broke."],
          ["Front-end symptoms", "Check broken layouts, missing assets, JavaScript errors, failed forms, console warnings, and mobile-specific behavior."],
          ["WordPress layers", "Inspect plugin conflicts, theme output, page builder sections, shortcodes, PHP notices, admin behavior, and cache mismatches."],
          ["Recovery path", "Stabilize what can be fixed safely, identify access or hosting blockers, and document when backup restore, staging, or developer-level repair is the better move."]
        ]
      },
      {
        h2: "WordPress symptoms and possible causes",
        intro: "The visible symptom helps narrow the investigation. These are possible causes to test, not diagnoses to assume before the affected page and action are checked.",
        symptoms: [
          {
            heading: "A blank page or critical error",
            symptoms: "The public site, wp-admin, or a specific page stops loading, sometimes immediately after an update.",
            possibleIssues: "A PHP error, incompatible plugin or theme code, exhausted server resources, or a hosting configuration change."
          },
          {
            heading: "Buttons, menus, or widgets stop responding",
            symptoms: "Clicks do nothing, a popup will not open, a mobile menu stays closed, or a feature only works while logged in.",
            possibleIssues: "A JavaScript error, missing assets, script-loading order, a cache mismatch, or a blocked browser request."
          },
          {
            heading: "A form says sent, but the lead goes missing",
            symptoms: "The success message appears, but no email or CRM record arrives.",
            possibleIssues: "Notification settings, mail delivery, a failed integration request, field mapping, or a scheduled delivery job. A successful submit message does not establish which handoff failed."
          },
          {
            heading: "The layout breaks on mobile",
            symptoms: "Text is clipped, sections overlap, scrolling skips content, or controls disappear at smaller widths.",
            possibleIssues: "Theme or page-builder styles, fixed dimensions, overflow rules, or scripts that calculate the wrong viewport size."
          },
          {
            heading: "Edits do not appear on the live page",
            symptoms: "The editor shows the change, but visitors keep seeing an older version.",
            possibleIssues: "A page cache, CDN cache, stale generated files, or a rebuild that did not include the affected URL."
          },
          {
            heading: "A cart or checkout stops working",
            symptoms: "Products will not stay in the cart, checkout loops, or an order cannot be placed.",
            possibleIssues: "Session handling, cached commerce pages, validation, payment responses, or an extension changing the checkout request."
          }
        ]
      },
      {
        h2: "Related broken WordPress support paths",
        cards: [
          ["Website Fixes", "Use this when the WordPress problem appears as a broken layout, failed script, bad form, mobile issue, or visible website bug.", "/services/website-fixes/", "View Website Fixes"],
          ["WordPress Support", "Use this when the fix belongs in themes, plugins, Elementor, page builders, content, admin settings, or recurring WordPress cleanup.", "/services/wordpress-support/", "View WordPress Support"],
          ["WordPress Emergency Support", "Use this when a key page, checkout, form, or public feature is down and needs triage before a longer cleanup plan.", "/services/wordpress-emergency-support/", "View Emergency Support"],
          ["White Screen Fix", "Use this when the site or admin is blank, fatal errors are likely, or recovery needs extra caution.", "/services/wordpress-white-screen-of-death-fix/", "View White Screen Help"]
        ]
      },
      {
        h2: "How to hand off broken WordPress work",
        body:
          "Send the URL, what broke, what should happen, when it started, recent plugin/theme/content/hosting changes, screenshots, and any access notes. If the issue affects leads, checkout, SEO, tracking, or a live campaign, include that priority up front."
      }
    ],
    related: ["website-fixes", "wordpress-support", "wordpress-emergency-support", "wordpress-white-screen-of-death-fix"],
    skills: ["production-debugging", "cloudflare-dns-ssl", "wordpress-plugin-development"]
  },
  {
    slug: "wordpress-emergency-support",
    guideDetail: {
      heading: "Which customer or staff action is broken?",
      copy: "An emergency can affect one critical action even while the homepage still loads. These are examples of failures I can investigate and the systems that may be involved.",
      items: [
        {
          heading: "Account recovery is broken",
          symptoms: "Password-reset emails never arrive, reset links are rejected, or customers are trapped in a login loop.",
          possibleIssues: "Mail delivery, expired tokens, cached account pages, or a security or membership plugin changing the recovery flow."
        },
        {
          heading: "Customers cannot place orders",
          symptoms: "Place order returns an error, checkout never finishes, or payment and order status disagree.",
          possibleIssues: "Checkout validation, session handling, gateway responses, or extensions modifying the order request."
        },
        {
          heading: "A form submits but its email never arrives",
          symptoms: "The visitor sees success, but the expected notification is absent from the inbox.",
          possibleIssues: "Notification rules, outgoing mail configuration, a mail-provider rejection, or spam filtering. I distinguish the saved submission from the email handoff."
        },
        {
          heading: "The CRM no longer receives form fills",
          symptoms: "WordPress saves the form entry, but the connected lead system has no matching record.",
          possibleIssues: "Expired authorization, changed field mapping, a rejected API request, or a stopped delivery queue or scheduled task."
        },
        {
          heading: "Add to cart is not working",
          symptoms: "Products do not enter the cart, the count stays unchanged, or the cart becomes empty on the next page.",
          possibleIssues: "A failed browser request, a plugin interaction, session cookies, or cache behavior affecting cart state."
        },
        {
          heading: "The site or admin is unavailable",
          symptoms: "Visitors see a critical error, the site redirects unexpectedly, or staff cannot access WordPress.",
          possibleIssues: "A PHP failure, hosting or DNS problems, a security restriction, or a compromise. The recovery approach depends on the available access and backup state."
        }
      ]
    },
    title: "WordPress Emergency Support | The Web Guy",
    meta: "WordPress emergency support for broken pages, white screens, failed forms, checkout issues, plugin conflicts, and urgent website problems.",
    h1: "WordPress Emergency Support",
    eyebrow: "WordPress Emergency Support",
    cluster: "WordPress support",
    anchorSlug: "website-fixes",
    intent: "urgent WordPress problems where the first useful move matters more than a long proposal",
    intro:
      "24/7 emergency intake for WordPress outages, white screens, broken checkout, failed forms, update failures, and serious production bugs. Emergency inquiries receive an initial response target within two hours through the contact form or live chat; that response target is not a two-hour repair guarantee.",
    cta: "Request Emergency WordPress Help",
    audience:
      "Use emergency support when a live WordPress problem is blocking customers, leads, orders, access, or a business-critical page. Send the affected URL, the visible symptom, when it started, and any recent update, deployment, plugin, theme, PHP, hosting, or code change.",
    audienceHeading: "Urgent WordPress problems that need a fast first response",
    problems: ["The site is down, blank, or failing publicly", "A form, checkout, page, or key feature stopped working", "An update, conflict, code failure, or reliability incident needs urgent triage"],
    tasks: ["Assess the affected path and business impact", "Review recent changes and likely WordPress failure points", "Respond with the safest repair, stabilization, or access plan"],
    sections: [
      {
        h2: "WordPress problems that qualify for emergency intake",
        body:
          "Emergency support is for urgent production problems where delay can affect sales, leads, access, reliability, or customer trust. The first step is to reproduce the failure, understand the business impact, and avoid making a fragile site worse.",
        bullets: [
          "Site outages, major failures, white screens, and broken public pages",
          "Failed contact forms, broken checkout, or other revenue and lead-flow problems",
          "Plugin or theme conflicts and failures after WordPress, PHP, code, or deployment changes",
          "Serious production bugs, security or reliability incidents, and other time-sensitive website failures"
        ]
      },
      {
        h2: "Emergency intake and response expectations",
        cards: [
          ["24/7 emergency intake", "Send an emergency request at any time through the existing contact form or live chat."],
          ["Two-hour emergency response target", "Emergency inquiries target an initial response within two hours so the problem, access, and next safe step can be assessed."],
          ["Standard working hours", "Standard business hours are Monday through Friday, 9:00 AM–7:00 PM Central Time."],
          ["General inquiry response target", "Non-emergency inquiries target a response within 24 hours."],
          ["Response is not resolution", "The two-hour target covers the initial response, not a promise that every issue will be repaired within two hours or the same day."],
          ["What affects the repair path", "Access, backups, hosting, third-party systems, incident severity, and the condition of the existing code can change what is safe and how long repair takes."]
        ]
      },
      {
        h2: "Related urgent WordPress support paths",
        cards: [
          ["Website Fixes", "Use this when the problem is a visible layout, form, script, embed, or mobile issue that does not require emergency intake.", "/services/website-fixes/", "View Website Fixes"],
          ["Fix a Broken WordPress Site", "Use this when a WordPress failure needs structured troubleshooting and the cause is not clear yet.", "/services/fix-broken-wordpress-site/", "View Broken WordPress Help"],
          ["WordPress Support", "Use the broader WordPress page for updates, theme or plugin work, page builders, cleanup, and non-emergency support.", "/services/wordpress-support/", "View WordPress Support"],
          ["Security, Hosting & Reliability", "Use this when the incident involves DNS, SSL, hosting, security, uptime, backups, or infrastructure reliability.", "/services/security-hosting-reliability/", "View Reliability Support"]
        ]
      },
      {
        h2: "Before you request emergency WordPress help",
        intro: "If you can safely create a current backup through WordPress or your host, do that before reaching out. If access is unavailable or the backup fails, contact me with that limitation rather than making more changes to the live site.",
        cards: [
          [
            "Preserve a current backup if you can",
            "Back up both files and the database, or ask your host for a snapshot. Keep existing backups as well. Do not restore an older copy over newer orders, form entries, or content while trying to diagnose the problem."
          ],
          [
            "Know what makes the issue urgent",
            "Examples include a public outage or critical error, customers unable to place orders, a lead form losing inquiries, account access blocking customers or staff, or suspicious redirects and visible signs of a compromise. State which business activity is currently blocked."
          ],
          [
            "Be ready to share the failure details",
            "Have the affected URLs, exact error or screenshot, approximate start time, recent updates or deployments, and a short description of expected versus actual behavior. Note whether the issue affects everyone or only certain devices, accounts, or actions."
          ],
          [
            "Know the access and recovery options",
            "Be ready to identify who controls WordPress, hosting, DNS, backups, staging, and the code repository where relevant. Mention which access still works and the date of the latest usable backup. Arrange credentials securely after contact; do not put passwords or payment details in the initial message."
          ]
        ]
      }
    ],
    related: ["website-fixes", "fix-broken-wordpress-site", "wordpress-support", "security-hosting-reliability"],
    skills: ["production-debugging", "cloudflare-dns-ssl", "wordpress-plugin-development"]
  },
  {
    slug: "wordpress-white-screen-of-death-fix",
    title: "WordPress White Screen of Death Fix | The Web Guy",
    meta: "Get help with WordPress white screen of death issues, fatal errors, plugin conflicts, PHP problems, theme issues, and recovery planning.",
    h1: "WordPress White Screen of Death Fix Help",
    eyebrow: "White Screen Fix",
    cluster: "WordPress support",
    anchorSlug: "website-fixes",
    intent: "WordPress white screen or fatal-error situations that need careful troubleshooting",
    problems: ["The site or admin loads as a blank screen", "A plugin, theme, PHP version, or update may have triggered a fatal error", "The site needs recovery without making the problem worse"],
    tasks: ["Review the failure context", "Check likely plugin, theme, PHP, and hosting causes", "Recover access or define the safest restoration path"],
    related: ["wordpress-emergency-support", "fix-broken-wordpress-site", "wordpress-troubleshooting", "security-hosting-reliability"],
    skills: ["production-debugging", "wordpress-plugin-development", "cloudflare-dns-ssl"]
  },
  {
    slug: "woocommerce-checkout-error-fix",
    title: "WooCommerce Checkout Error Fix Help | The Web Guy",
    meta: "WooCommerce checkout not working? Get help diagnosing checkout errors, payment, shipping, tax, cart, coupon, and order failures. Start with a free quote.",
    h1: "WooCommerce Checkout Error Fix Help",
    eyebrow: "WooCommerce Checkout Fix",
    cluster: "Ecommerce support",
    anchorSlug: "ecommerce-support",
    intent: "WooCommerce checkout failures that can block revenue or corrupt ecommerce tracking",
    intro:
      "Help for WooCommerce checkout problems that affect orders, payments, shipping, taxes, coupons, cart behavior, purchase tracking, or customer trust. The work starts by reproducing the checkout path and narrowing the issue before changing production.",
    cta: "Fix WooCommerce Checkout",
    audience:
      "This page is for WooCommerce stores, agencies, and ecommerce teams dealing with checkout failures, stuck loading states, payment errors, shipping/tax problems, plugin conflicts, tracking mismatches, or cart behavior that blocks purchases.",
    audienceHeading: "Revenue-blocking WooCommerce checkout problems",
    problems: ["Checkout fails, reloads, or shows confusing errors", "Payment, shipping, tax, coupon, or cart behavior is broken", "Purchase tracking does not match orders"],
    tasks: ["Reproduce the checkout path", "Check WooCommerce plugins, payment settings, scripts, and conflicts", "Verify order flow and tracking after changes"],
    sections: [
      {
        h2: "WooCommerce checkout symptoms this page targets",
        body:
          "Checkout problems are high-priority because they can stop revenue and corrupt reporting at the same time. The useful first step is to name the exact failure: the button spins, checkout reloads, payment fails, cart empties, shipping never calculates, coupon logic breaks, or the order succeeds but tracking does not match.",
        bullets: [
          "Checkout button spins, does nothing, or never completes",
          "Payment gateway errors, declined-payment confusion, or missing payment methods",
          "Checkout redirects to an empty cart or reloads without creating an order",
          "Shipping, tax, coupon, or address validation blocks legitimate customers",
          "JavaScript errors, AJAX failures, plugin conflicts, or cache/session problems",
          "Purchase events, revenue, or product data do not match real WooCommerce orders"
        ]
      },
      {
        h2: "What gets checked first",
        intro: "Seeing an internal server error at checkout? Send the exact message, the step where it appeared, and when it happened. Leave out customer and payment details.",
        cards: [
          ["Reproduce the checkout path", "Test product, cart, checkout, payment option, shipping/tax calculation, order creation, thank-you state, and customer/admin notifications."],
          ["Inspect JavaScript and network errors", "Check console errors, failed AJAX requests, blocked scripts, plugin assets, checkout fragments, and theme or optimization conflicts."],
          ["Review plugin and gateway context", "Look at recent WooCommerce, payment gateway, shipping, tax, coupon, cache, security, and checkout plugin changes."],
          ["Check cache and session behavior", "Review cache exclusions, checkout/cart cookies, CDN behavior, optimization plugins, and stale checkout assets."],
          ["Verify tracking after the fix", "Confirm GA4/GTM purchase events, pixels, revenue, transaction IDs, and product data after checkout works again."],
          ["Document production risk", "Flag when staging, backups, gateway support, hosting logs, or vendor escalation are safer than blind production changes."]
        ]
      },
      {
        h2: "Related WooCommerce checkout support paths",
        cards: [
          ["WooCommerce Support", "Use this when checkout trouble is part of a broader WooCommerce store cleanup involving products, templates, plugins, speed, or WordPress behavior.", "/services/woocommerce-support/", "View WooCommerce Support"],
          ["Ecommerce Support", "Use this when checkout issues overlap with product data, schema, ecommerce tracking, storefront UX, feeds, or integrations.", "/services/ecommerce-support/", "View Ecommerce Support"],
          ["Conversion Tracking Troubleshooting", "Use this when orders are completing but GA4, GTM, pixels, Google Ads, or ecommerce reports do not match revenue.", "/services/conversion-tracking-troubleshooting/", "View Conversion Tracking"],
          ["WordPress Plugin Conflict Help", "Use this when a plugin update, cache plugin, payment plugin, security plugin, or checkout extension appears to trigger the failure.", "/services/wordpress-plugin-conflict-help/", "View Plugin Conflict Help"],
          ["Production Debugging", "Use this when the issue only appears on the live checkout flow, under a real browser, or after a recent deployment or plugin update.", "/skills/production-debugging/", "View Production Debugging"]
        ]
      },
      {
        h2: "How to hand off WooCommerce checkout work",
        body:
          "Send the store URL, affected product or cart path, exact checkout error, payment/shipping method involved, recent plugin/theme/cache changes, whether orders are being created, and whether tracking or revenue reports disagree. Do not send live payment details in the first message."
      }
    ],
    related: ["ecommerce-support", "woocommerce-support", "wordpress-support", "conversion-tracking-troubleshooting"],
    skills: ["ga4-gtm-measurement-integrity", "wordpress-plugin-development", "production-debugging"]
  },
  {
    slug: "contact-form-not-working-wordpress",
    title: "Contact Form Not Working in WordPress? | The Web Guy",
    meta: "Fix WordPress contact forms that do not send, submit, redirect, track, or pass leads into email, CRM, GA4, or Google Tag Manager.",
    h1: "Contact Form Not Working in WordPress?",
    eyebrow: "WordPress Form Fixes",
    cluster: "WordPress support",
    anchorSlug: "website-fixes",
    intent: "WordPress form problems where leads, notifications, redirects, or tracking fail",
    problems: ["The form says success but no lead arrives", "Notifications, SMTP, spam protection, or CRM handoffs are failing", "GA4 or GTM does not record the form conversion correctly"],
    tasks: ["Test the full form path", "Check form plugin settings, mail delivery, scripts, redirects, and tracking", "Verify the lead destination and conversion event"],
    related: ["website-fixes", "analytics-tracking", "wordpress-support", "conversion-tracking-troubleshooting"],
    skills: ["ga4-gtm-measurement-integrity", "production-debugging", "rest-api-webhook-integrations"]
  },
  {
    slug: "elementor-layout-broken",
    title: "Elementor Layout Broken? WordPress Help | The Web Guy",
    meta: "Get help fixing broken Elementor layouts, mobile spacing, overlapping sections, CSS conflicts, page builder issues, and WordPress template problems.",
    h1: "Elementor Layout Broken? WordPress Help",
    eyebrow: "Elementor Layout Help",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "Elementor and page-builder layouts that look wrong after edits, updates, or responsive changes",
    problems: ["Sections overlap or spacing looks wrong", "The mobile layout no longer matches the intended design", "Theme CSS, widgets, cache, or builder settings are fighting the page"],
    tasks: ["Inspect the affected Elementor sections", "Check responsive settings, CSS, theme output, cache, and plugin behavior", "Clean up the layout without rebuilding the whole site by default"],
    related: ["wordpress-support", "website-fixes", "wordpress-troubleshooting", "wordpress-website-support"],
    skills: ["wordpress-theme-development", "production-debugging", "performance-engineering"]
  },
  {
    slug: "wordpress-plugin-conflict-help",
    guideDetail: {
      heading: "Keep the features your site depends on",
      copy: "Disabling a plugin can remove the symptom and also remove a needed feature. I test the interaction so the fix can address settings, asset loading, hooks, or compatibility without treating a permanent shutdown as the finished repair."
    },
    title: "WordPress Plugin Conflict Help | The Web Guy",
    meta: "Get developer help diagnosing and fixing WordPress plugin conflicts affecting forms, checkout, layouts, admin behavior, JavaScript, performance, updates, or site stability.",
    h1: "Fix WordPress Plugin Conflicts Without Breaking Your Site",
    eyebrow: "Plugin Conflict Help",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "plugin conflicts where updates or overlapping plugins break site behavior",
    intro:
      "WordPress plugin conflict help for diagnosing the conflicting plugin, finding whether the failure is PHP, JavaScript, database, theme, cache, or settings related, and repairing the broken functionality safely.",
    cta: "Fix the Plugin Conflict",
    audience:
      "This page is for site owners, agencies, and WordPress teams that need to fix a WordPress plugin conflict without blindly disabling production features. The work starts with the affected URL, the symptom, recent changes, and which business path is at risk, then decides whether the issue stays configuration-level or needs WordPress plugin developer help.",
    audienceHeading: "WordPress plugin conflicts that need careful triage",
    problems: ["A plugin update changed behavior", "Two plugins appear to fight over scripts, styles, forms, checkout, or admin features", "Forms, checkout, menus, editors, or wp-admin fail after a plugin change", "Disabling plugins randomly is too risky"],
    tasks: ["Review the affected behavior and recent updates", "Isolate likely plugin, theme, cache, PHP, database, or JavaScript conflicts", "Repair settings, exclusions, hooks, templates, or code where practical", "Regression test the business path that broke"],
    sections: [
      {
        h2: "Plugin conflict symptoms this page targets",
        body:
          "A WordPress plugin conflict usually shows up as a visible, functional, or admin change after an update or new plugin install. The useful first step is to identify the broken user path and the components that changed before disabling production features.",
        bullets: [
          "Errors after plugin updates, WordPress core updates, theme updates, or PHP version changes",
          "Blank screens, fatal errors, wp-admin failures, or inaccessible editor screens",
          "Forms, popups, checkout, menus, filters, or buttons stop working",
          "Features work only when another plugin is disabled",
          "Layout, CSS, page builder, or shortcode output changes after an update",
          "JavaScript errors appear on pages that load specific plugin assets",
          "Slowdowns, timeouts, database warnings, or performance drops after a plugin change",
          "Caching, optimization, security, or consent plugins interfere with front-end behavior"
        ]
      },
      {
        h2: "What I check before turning plugins off",
        intro: "First, reproduce the failed action on a specific page: a form, checkout step, editor screen, menu, or scheduled task. Record what should happen, what actually happens, and which WordPress, plugin, theme, PHP, or cache change came immediately before it. Then compare the relevant PHP log, browser console, and network requests. When the issue can be reproduced safely, test one suspected interaction at a time on staging or another controlled copy. Retest the original user action after the smallest fix.",
        afterHeading: "A compatibility fix may be smaller than replacing a plugin",
        afterParagraphs: [
          [
            "For example, when a WordPress form or embed changes systems, a small compatibility layer built through ",
            {
              text: "custom WordPress plugin development",
              href: "/skills/wordpress-plugin-development/"
            },
            " can preserve existing shortcodes and update the output without editing every saved page. The right fix depends on the behavior that actually failed."
          ]
        ],
        cards: [
          ["Back up and use staging when possible", "Avoid blind production testing when the failure affects leads, checkout, wp-admin, SEO pages, or revenue-critical functionality."],
          ["Reproduce the symptom", "Name the URL, action, expected behavior, broken behavior, browser/device, and when the problem started before changing plugin settings."],
          ["Check logs and browser evidence", "Review PHP errors, server logs, browser console errors, failed requests, plugin notices, and database warnings before guessing."],
          ["Isolate plugins and theme safely", "Test likely plugin pairs, theme compatibility, PHP version compatibility, cache behavior, and optimization settings in a controlled order."],
          ["Repair the narrow cause", "Adjust settings, exclusions, script order, hooks, template output, compatibility shims, or plugin-specific configuration before escalating."],
          ["Regression test the business path", "Retest the form, checkout, page, admin workflow, tracking event, or visitor action that was broken, not just the plugin settings screen."]
        ]
      },
      {
        h2: "Common WordPress plugin conflict categories",
        bullets: [
          "Caching and optimization plugins changing script order, deferred JavaScript, CSS aggregation, or stale assets",
          "Security plugins blocking AJAX, REST API requests, file access, login behavior, or admin actions",
          "Page builders and theme plugins fighting over markup, responsive settings, widgets, or shortcode output",
          "WooCommerce extensions overlapping checkout, cart fragments, payment gateways, shipping, coupons, or order hooks",
          "Form plugins and spam tools breaking validation, SMTP handoff, redirects, reCAPTCHA, or CRM submissions",
          "PHP version conflicts, duplicate functionality, old snippets, and plugins that do not support the current WordPress stack"
        ]
      },
      {
        h2: "Plugin conflict repair examples",
        cards: [
          ["Checkout button stopped working", "Conflict: optimization plugin deferred a WooCommerce script after an update. Fix: exclude checkout assets from defer/combine, clear cache, and verify cart-to-order flow."],
          ["Form submits but no lead arrives", "Conflict: spam/security settings blocked the form plugin handoff. Fix: review logs, adjust allowed requests, confirm email/CRM delivery, and retest tracking."],
          ["Admin editor fails after update", "Conflict: page builder and plugin asset version mismatch. Fix: isolate the plugin pair, update compatibility settings, and regression test editor output."]
        ]
      },
      {
        h2: "Related WordPress conflict paths",
        cards: [
          ["WordPress Troubleshooting", "Use this when the symptom is unclear and needs broader WordPress diagnosis across plugins, themes, cache, PHP, and admin behavior.", "/services/wordpress-troubleshooting/", "View WordPress Troubleshooting"],
          ["Fix a WordPress Issue", "Use this when the plugin conflict is part of a one-off WordPress repair request.", "/services/fix-wordpress-issue/", "View WordPress Issue Help"],
          ["WooCommerce Checkout Error Fix", "Use this when plugin conflicts affect cart, checkout, payments, shipping, tax, coupons, or purchase tracking.", "/services/woocommerce-checkout-error-fix/", "View Checkout Fix Help"],
          ["Production Debugging", "Use this when console errors, network requests, scripts, cache, or live browser behavior need inspection.", "/skills/production-debugging/", "View Production Debugging"],
          ["WordPress Theme Development", "Use this when the conflict changes template output, child-theme CSS, responsive layout, builder markup, or theme JavaScript.", "/skills/wordpress-theme-development/", "View Theme Development"],
          ["WordPress Plugin Development", "Use this when the conflict requires WordPress plugin developer help, plugin-level code review, hooks, filters, shortcodes, or custom functionality changes.", "/skills/wordpress-plugin-development/", "View Plugin Development"]
        ]
      },
      {
        h2: "How to hand off a plugin conflict",
        body:
          "Send the affected URL, what broke, what should happen, recent plugin/theme/core/PHP/cache changes, plugin names involved if known, screenshots or recordings, and whether the issue affects leads, checkout, SEO pages, tracking, or admin access."
      }
    ],
    related: ["wordpress-support", "wordpress-troubleshooting", "fix-wordpress-issue", "woocommerce-checkout-error-fix"],
    skills: ["wordpress-plugin-development", "production-debugging", "wordpress-theme-development"],
    faqs: [
      ["How do I fix a WordPress plugin conflict?", "Start by identifying the symptom, recent changes, affected URL, and business impact. Then isolate the plugin, theme, cache, PHP, JavaScript, or setting involved before changing production."],
      ["How do I identify the conflicting plugin?", "Compare recent updates with the failing feature, check logs and browser errors, test likely plugin pairs safely, and verify whether the failure follows a specific plugin asset, hook, shortcode, or setting."],
      ["Should I disable every plugin to test?", "Not on a live site unless you understand the risk. Staging, backups, browser evidence, logs, and controlled tests are safer than randomly disabling production features."],
      ["What if wp-admin is inaccessible?", "The recovery path may need hosting file access, logs, plugin folder isolation, backups, or database review before normal dashboard troubleshooting is possible."],
      ["Can cache look like a plugin conflict?", "Yes. Cache and optimization plugins can serve stale assets, change script order, combine files, or hide the effect of a real plugin change."],
      ["Can plugin conflicts break forms or checkout?", "Yes. Form, checkout, security, cache, optimization, payment, and tracking plugins often overlap around scripts, redirects, validation, and user actions."],
      ["What should I send first?", "Send the URL, symptom, expected behavior, when it started, recent updates, plugin names if known, and screenshots or a recording."]
    ]
  },
  {
    slug: "wordpress-developer-for-small-tasks",
    title: "WordPress Developer for Small Tasks | The Web Guy",
    meta: "Small WordPress task? Get scoped developer help for page edits, plugin fixes, Elementor cleanup, forms, SEO implementation, and technical updates.",
    h1: "WordPress Developer for Small Tasks",
    eyebrow: "Small WordPress Tasks",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "small WordPress tasks that need a developer but not a large project",
    problems: ["The task is too technical for the site owner", "The agency or team has small WordPress tickets piling up", "A full rebuild or package would be overkill"],
    tasks: ["Handle focused WordPress edits", "Fix small theme, plugin, layout, form, and content issues", "Provide plain status updates and next steps"],
    related: ["hourly-wordpress-developer", "wordpress-support", "ongoing-webmaster-support", "agency-overflow"],
    skills: ["wordpress-theme-development", "wordpress-plugin-development", "production-debugging"]
  },
  {
    slug: "hourly-wordpress-developer",
    title: "Hourly WordPress Developer | The Web Guy",
    meta: "Hourly or project-based WordPress developer support for existing sites, small tasks, technical fixes, SEO implementation, page cleanup, plugins, and agency overflow.",
    h1: "Hourly WordPress Developer",
    eyebrow: "Hourly WordPress Developer",
    cluster: "WordPress support",
    anchorSlug: "wordpress-support",
    intent: "hourly or project-based WordPress development support when task-based help is a better fit than a package",
    problems: ["You need WordPress work without a large project wrapper", "Tasks vary across pages, plugins, themes, SEO, tracking, and fixes", "You want clear hourly or project-based pricing and plain updates"],
    tasks: ["Review and prioritize the task list", "Work through WordPress fixes, updates, cleanup, and implementation tasks", "Document what changed, what was found, and what remains"],
    related: ["wordpress-developer-for-small-tasks", "wordpress-support", "agency-overflow-developer", "ongoing-webmaster-support"],
    skills: ["wordpress-theme-development", "wordpress-plugin-development", "ga4-gtm-measurement-integrity"]
  },
  {
    slug: "seo-audit-implementation",
    title: "SEO Audit Implementation | The Web Guy",
    meta: "Turn SEO audit recommendations into live website changes: metadata, headings, schema, redirects, internal links, crawl fixes, and technical QA.",
    h1: "SEO Audit Implementation",
    eyebrow: "SEO Audit Implementation",
    cluster: "Technical SEO",
    anchorSlug: "technical-seo-implementation",
    intent: "SEO audit notes that need implementation inside the actual site",
    problems: ["The audit is done but the fixes are not live", "The spreadsheet includes technical tasks the marketing team cannot safely do", "Recommendations need CMS, template, redirect, schema, or tracking work"],
    tasks: ["Review audit notes and priority URLs", "Implement metadata, headings, internal links, schema, redirects, and crawl fixes", "Verify changes where practical"],
    related: ["technical-seo-implementation", "technical-seo-developer", "schema-implementation-service", "agency-overflow"],
    skills: ["schema-structured-data", "crawl-analysis-internal-linking", "programmatic-seo"]
  },
  {
    slug: "technical-seo-developer",
    title: "SEO Developer | Technical SEO Implementation Services",
    meta: "Need technical SEO implementation? Get developer help with crawl/indexing, canonicals, redirects, schema, JavaScript rendering, and Search Console fixes.",
    h1: "SEO Developer for Technical SEO and Ranking Support",
    eyebrow: "Technical SEO Developer",
    cluster: "Technical SEO",
    anchorSlug: "technical-seo-implementation",
    intent: "technical SEO tasks that require code, CMS, templates, redirects, or structured data support",
    intro:
      "SEO developer services for implementing technical SEO fixes in WordPress, Shopify, and custom websites. Get help with crawl and indexing problems, schema, canonicals, redirects, internal links, JavaScript rendering, Core Web Vitals, CMS templates, Search Console issues, and ranking support for pages that already earn impressions but need better execution.",
    cta: "Get SEO Developer Help",
    audience:
      "This page is for SEO teams, agencies, marketers, and site owners who already know what needs to change but need an SEO developer who can touch the CMS, templates, redirects, schema, page structure, internal links, tracking, or crawl blockers without turning the request into a full rebuild. It also fits pages that already have query signal and need one best-fit term supported more clearly through headings, internal links, templates, or snippet alignment. Request a free quote; it helps when you can send the URL, issue, and priority pages up front.",
    audienceHeading: "Technical SEO fixes that need developer execution",
    problems: ["SEO recommendations need code-aware implementation instead of another audit", "Templates, JavaScript, schema, redirects, internal links, or crawl paths need cleanup", "The team needs ranking support on pages that already have query signal but weak intent match, snippet fit, or internal-link support"],
    tasks: ["Resolve crawl and indexing blockers in canonicals, redirects, robots, sitemaps, status codes, and Search Console coverage", "Implement schema, headings, metadata, internal-link modules, breadcrumbs, and CMS template changes inside the live site", "Strengthen one best-fit term on pages already earning multiple related queries before splitting intent into new pages"],
    detailHeading: "How I Diagnose and Prioritize Technical SEO Problems",
    detailBody:
      "Use this table to sort technical SEO work by evidence, implementation layer, and next action before changing templates, redirects, schema, or internal links.",
    detailCaption:
      "Search Console and crawl evidence should point to a specific problem, the implementation layer that needs work, and the result to verify after the change.",
    limitsHeading: "What's Included and What Requires Separate Work",
    relatedWorkHeading: "Related Website Development Services",
    sections: [
      {
        h2: "Technical SEO tasks that can be implemented",
        body:
          "An SEO developer is useful when the recommendation cannot be completed by editing a title field alone. The implementation work usually lives in templates, navigation, redirects, canonical logic, schema output, JavaScript rendering, internal links, crawl paths, Search Console validation, and performance or verification layers.",
        bullets: [
          "Crawl and indexing cleanup: status codes, canonicals, robots, sitemap support, and crawl-path blockers",
          "Template and on-page implementation: title, heading, metadata, page structure, breadcrumbs, and reusable internal-link placement",
          "Structured data that matches visible content and real business context",
          "JavaScript rendering, route output, hydration, and front-end behavior that affects crawlability or indexation",
          "WordPress, Shopify, and CMS template fixes when SEO changes need code, fields, snippets, app/plugin settings, or deployments",
          "Search Console error resolution and validation support for indexed/not-indexed, duplicate, canonical, redirect, or submitted URL issues"
        ]
      },
      {
        h2: "Examples of SEO developer implementation work",
        cards: [
          ["Problem: approved audit items never left the spreadsheet", "Implementation: update CMS templates, titles, headings, schema, canonicals, redirects, and internal-link placements in one prioritized pass. Result: the recommendations become crawlable live changes instead of a handoff backlog."],
          ["Problem: service pages earn impressions from several related terms but sit too low to click", "Implementation: choose the best-fit target term based on intent match, position, and page role, then align headings, snippet copy, and contextual links around that term. Result: stronger ranking support before snippet testing or new-page creation becomes the focus."],
          ["Problem: JavaScript rendering, routing, or template output hides what search engines need", "Implementation: review rendered HTML, crawl paths, metadata, canonical output, schema placement, and hydration behavior. Result: the SEO issue is fixed at the layer causing it instead of patched in copy only."]
        ]
      },
      {
        h2: "SEO Developer vs. SEO Consultant",
        body:
          "An SEO consultant usually defines strategy, audits the site, and prioritizes recommendations. An SEO developer turns approved recommendations into live changes by modifying templates, redirects, schema, CMS fields, JavaScript output, internal-link modules, APIs, plugins, and deployment files. Use this page when the plan is clear enough to implement and the blocker is technical execution."
      },
      {
        h2: "Internal-link and cannibalization checks",
        bullets: [
          "Make this the primary page for SEO developer and technical SEO development intent",
          "Use Technical SEO Implementation as the parent for broader audit, schema, redirect, and crawl implementation requests",
          "Use SEO Audit Implementation when the main query is about turning a finished audit into live changes",
          "Add contextual anchors like SEO developer, technical SEO development, and SEO implementation services from the homepage, service hub, WordPress development pages, speed pages, and relevant technical SEO articles",
          "On pages already earning multiple related terms, support the single best-fit term first instead of diluting the page with every close variant",
          "Avoid creating thin duplicate SEO developer pages unless a query shows distinct intent, enough substance, and a parent page already earning related signal"
        ]
      },
      {
        h2: "Related SEO implementation paths",
        cards: [
          ["Technical SEO Implementation", "Use the parent service when the work includes broader metadata, headings, redirects, schema, internal links, and crawl cleanup.", "/services/technical-seo-implementation/", "View Technical SEO"],
          ["SEO Audit Implementation", "Use this when the audit is already done and the main need is moving recommendations into the live site.", "/services/seo-audit-implementation/", "View SEO Audit Implementation"],
          ["Website Fixes", "Use this when SEO work overlaps broken layouts, scripts, forms, or front-end behavior that keeps the page from working normally.", "/services/website-fixes/", "View Website Fixes"],
          ["Analytics & Tracking", "Use this when the SEO implementation also needs event verification, GA4/GTM cleanup, or cleaner reporting around key actions.", "/services/analytics-tracking/", "View Analytics & Tracking"],
          ["Schema Implementation Service", "Use this when structured data is the main technical SEO gap.", "/services/schema-implementation-service/", "View Schema Implementation"],
          ["Crawl Analysis & Internal Linking", "Use this skill path when page topology, internal-link support, orphan pages, and crawl paths are the core issue.", "/skills/crawl-analysis-internal-linking/", "View Crawl Analysis"]
        ]
      },
      {
        h2: "How to hand off SEO developer implementation work",
        body:
          "Send the priority URLs, audit notes, target queries if available, CMS or platform context, crawl exports or screenshots, implementation constraints, and the result you need verified. The strongest handoff separates must-fix items from ideas that still need strategy, and it starts with the pages where rankings, leads, or crawl value matter most."
      }
    ],
    midPageCta: {
      afterSectionIndex: 1,
      heading: "Need an SEO developer who can show the internal-link logic first?",
      copy: "The TopoRank case study shows how I use crawl topology, semantic clusters, and contextual link support before changing templates, schema, redirects, or internal links on live pages.",
      label: "Get SEO Developer Help",
      secondaryLabel: "View the TopoRank Case Study",
      secondaryHref: "/blog/topological-relevance-vector-seo/"
    },
    related: ["technical-seo-implementation", "seo-audit-implementation", "website-fixes", "analytics-tracking"],
    skills: ["schema-structured-data", "crawl-analysis-internal-linking", "production-debugging"],
    faqs: [
      ["What does an SEO developer do?", "An SEO developer implements technical SEO recommendations inside the actual site: templates, schema, metadata, headings, redirects, internal links, crawl controls, JavaScript output, and platform-specific fixes."],
      ["Is this different from an SEO audit?", "Yes. An audit identifies recommendations. SEO developer work turns the approved recommendations into live website changes and checks the result."],
      ["Can this help WordPress or Shopify?", "Yes. WordPress, Shopify, static sites, Svelte/React-style front ends, and template-driven sites can all need SEO developer help."],
      ["Can you create new SEO pages from query data?", "Yes, when the query deserves its own useful page. The better path is to create child pages for distinct intent and link them from the parent cluster instead of making thin duplicates."],
      ["What should I send first?", "Send priority URLs, audit notes, target queries, platform context, crawl exports if available, and what needs to be implemented or verified."]
    ]
  },
  {
    slug: "schema-implementation-service",
    title: "Schema Implementation Service | The Web Guy",
    meta: "Get schema implementation help for service pages, FAQs, articles, products, local pages, organization markup, WordPress, Shopify, and technical SEO.",
    h1: "Schema Implementation Service",
    eyebrow: "Schema Implementation",
    cluster: "Technical SEO",
    anchorSlug: "technical-seo-implementation",
    intent: "structured data recommendations that need to be added, cleaned up, or validated",
    problems: ["Schema is missing, duplicated, outdated, or mismatched", "SEO notes mention FAQ, service, local, product, article, or organization markup", "Plugin output needs review or template-level schema needs implementation"],
    tasks: ["Review current structured data output", "Implement practical schema that matches visible page content", "Validate and document structured data changes"],
    related: ["technical-seo-implementation", "seo-audit-implementation", "ecommerce-support", "technical-seo-developer"],
    skills: ["schema-structured-data", "google-merchant-center-product-data", "programmatic-seo"]
  },
  {
    slug: "website-integration-help",
    title: "Website Integration Help | The Web Guy",
    meta: "Website integration help when forms, webhooks, APIs, CRMs, ecommerce, or tracking handoffs fail. Trace the break and start with a free quote.",
    h1: "Website Integration Help",
    eyebrow: "Website Integration Help",
    cluster: "API and integration support",
    anchorSlug: "api-integrations",
    heroImageSlug: "website-integration-help",
    intent: "website integration issues where forms, CRMs, APIs, webhooks, ecommerce systems, tracking, or data handoffs need practical debugging",
    intro:
      "Website integration help for the messy middle between a public site and the systems around it: forms that should create leads, webhooks that should reach another tool, ecommerce data that should stay clean, tracking that should verify the action, and scripts that should fail loudly instead of silently.",
    cta: "Get Integration Help",
    audience:
      "This page is for business sites, agencies, ecommerce teams, and marketers who know the website needs to connect to something else but need help tracing where the handoff breaks: browser, form plugin, API payload, webhook endpoint, CRM, tracking tool, import/export, or scheduled job.",
    audienceHeading: "Website handoffs that need practical troubleshooting",
    problems: ["A form submits but the lead does not reach the CRM, inbox, or automation", "A webhook, API request, feed, or script fails without a clear explanation", "Website data, tracking, and reporting disagree after a user action"],
    tasks: ["Map the website handoff from user action to destination", "Inspect payloads, responses, logs, field names, redirects, and failure states", "Repair or document the smallest practical integration fix"],
    sections: [
      {
        h2: "Website integration problems this page targets",
        body:
          "Use this page when the website action is only one piece of the job. A visitor fills out a form, starts checkout, clicks a booking link, submits a quote request, downloads a file, or triggers an embedded tool, and then another system is supposed to receive or measure that action.",
        bullets: [
          "Forms to CRM, email, spreadsheet, webhook, or automation tool handoffs",
          "REST API requests, JSON payloads, authentication, and response handling",
          "Webhook delivery, endpoint behavior, missing fields, retries, and logs",
          "Ecommerce product, order, cart, feed, or purchase-data handoffs",
          "GA4, GTM, pixels, hidden fields, and source tracking around integrations",
          "CSV, JSON, import/export, and scheduled script cleanup for website data"
        ]
      },
      {
        h2: "What gets checked before changing the integration",
        cards: [
          ["The visitor action", "Confirm the form, checkout, button, embed, or user path actually runs on the page and is not blocked by JavaScript, validation, cache, or a broken redirect."],
          ["The payload", "Review submitted fields, hidden campaign fields, JSON shape, required values, timestamps, IDs, empty fields, and values that changed after a form or template edit."],
          ["The destination", "Check the CRM, endpoint, inbox, webhook receiver, ecommerce platform, dashboard, or automation tool for rejected, delayed, duplicated, or partially accepted records."],
          ["The response", "Inspect status codes, API errors, validation messages, authentication failures, CORS behavior, rate limits, timeouts, and whether the site handles failure clearly."],
          ["The measurement layer", "Verify whether GA4, GTM, pixels, conversion tags, and reporting events match the real handoff instead of counting page views or failed submissions."],
          ["The recovery path", "Document what can be fixed in the website, what belongs to the receiving tool, and what needs logging, retry logic, field cleanup, or vendor escalation."]
        ]
      },
      {
        h2: "Common website integration repair paths",
        cards: [
          ["Form-to-CRM repair", "Fix field names, hidden fields, validation, redirects, webhook destinations, notifications, duplicate submissions, and source data capture."],
          ["Webhook debugging", "Review payload shape, endpoint URL, authentication, delivery logs, retry behavior, response codes, and what the receiving system expects."],
          ["API request cleanup", "Test requests in Postman-style flows, confirm auth, parse responses, handle errors, normalize data, and avoid silent failures."],
          ["Ecommerce data handoff", "Trace order, product, checkout, feed, purchase event, or inventory data when storefront behavior and reports do not agree."],
          ["Tracking and attribution handoff", "Keep UTM values, source fields, thank-you states, GA4/GTM events, and ad-platform conversions aligned with the real user action."],
          ["Reporting workflow repair", "Clean CSV/JSON exports, scheduled checks, dashboards, and recurring reports when website data has to be usable outside the site."]
        ]
      },
      {
        h2: "Related integration support paths",
        cards: [
          ["API & Integrations", "Use the parent service when the request is broader than one handoff or includes multiple systems.", "/services/api-integrations/", "View API & Integrations"],
          ["REST API & Webhook Integrations", "Use this skill path when payloads, endpoints, authentication, retries, and logs are the core technical layer.", "/skills/rest-api-webhook-integrations/", "View API/Webhook Skills"],
          ["Automation & Internal Tools", "Use this when the handoff should become a scheduled report, checker, dashboard, cleanup script, or repeatable workflow.", "/services/automation-internal-tools/", "View Automation"],
          ["Analytics & Tracking", "Use this when conversion events, pixels, source fields, and reporting must be verified alongside the integration.", "/services/analytics-tracking/", "View Analytics & Tracking"],
          ["Website Data Systems Not Connecting", "Use this article when the symptom is that forms, tracking, APIs, CRMs, and reports disagree.", "/blog/website-data-systems-not-connecting/", "Read Data Systems Guide"]
        ]
      },
      {
        h2: "How to hand off website integration work",
        body:
          "Send the page URL, the user action, where the data should go, what currently happens, sample non-sensitive payload details if available, recent changes, destination tool names, and any test record timestamps. Do not send private customer data in the first message."
      }
    ],
    related: ["api-integrations", "automation-internal-tools", "analytics-tracking", "contact-form-not-working-wordpress", "conversion-tracking-troubleshooting"],
    skills: ["rest-api-webhook-integrations", "production-debugging", "ga4-gtm-measurement-integrity"],
    faqs: [
      ["What counts as website integration help?", "Anything where the website needs to send, receive, measure, clean, or verify data with another system: forms, CRMs, APIs, webhooks, ecommerce platforms, tracking tools, feeds, dashboards, or scripts."],
      ["Can you fix forms that do not reach a CRM?", "Yes. The work usually checks the page action, form plugin, hidden fields, webhook/API payload, CRM response, redirects, notifications, and tracking events."],
      ["Can you troubleshoot webhooks?", "Yes. Payload shape, endpoint behavior, authentication, status codes, delivery logs, retries, and receiving-system expectations can be reviewed."],
      ["Can this include tracking?", "Yes. Integrations often need GA4, GTM, pixels, hidden fields, source data, and conversion events checked so reports match real actions."],
      ["What should I send first?", "Send the URL, user action, destination system, what should happen, what happens now, recent changes, and any safe test timestamps or error messages."]
    ]
  },
  {
    slug: "web-services-automation",
    title: "Web Services Automation | The Web Guy",
    meta: "Web services automation help for crawlers, scheduled reports, SEO QA checks, API workflows, dashboards, data cleanup, tracking checks, and recurring website operations.",
    h1: "Web Services Automation",
    eyebrow: "Web Services Automation",
    cluster: "Automation and internal tools",
    anchorSlug: "automation-internal-tools",
    heroImageSlug: "web-services-automation",
    intent: "repeatable website, SEO, tracking, reporting, integration, and data tasks that can be automated without building an oversized platform",
    intro:
      "Web services automation for recurring website work that should not depend on someone remembering to export, compare, clean, paste, check, and summarize the same data by hand every week.",
    cta: "Automate Web Work",
    audience:
      "This page is for agencies, marketers, site owners, ecommerce teams, and operators who have recurring web tasks with repeatable inputs and outputs: crawl checks, Search Console tracking, report comparisons, form QA, API checks, product data cleanup, dashboard prep, or scheduled website operations.",
    audienceHeading: "Recurring web tasks that need structure",
    problems: ["Website checks and reports are being repeated manually", "SEO, analytics, API, form, or ecommerce data needs comparison over time", "The team needs a script, checker, dashboard, or scheduled workflow instead of another spreadsheet chore"],
    tasks: ["Define the repeatable input and output", "Build a practical script, checker, dashboard, or scheduled workflow", "Document what the automation watches, recommends, and flags as gaps"],
    sections: [
      {
        h2: "Web services automation problems this page targets",
        body:
          "Automation is strongest when the task already has a pattern. The work may not need a full application. It may need a small crawler, a Search Console report, a dashboard, a CSV normalizer, a scheduled API check, or a daily summary that shows what changed and what needs attention.",
        bullets: [
          "Search Console, analytics, crawl, and ranking-style report comparisons",
          "SEO QA checks for titles, meta descriptions, headings, schema, internal links, redirects, and indexation clues",
          "Form, tracking, GTM, conversion, and thank-you path verification",
          "REST API, webhook, feed, and data-handoff checks",
          "CSV, JSON, product feed, and import/export cleanup",
          "Dashboards, scheduled summaries, alerts, and operational status reports"
        ]
      },
      {
        h2: "What useful automation needs before code",
        cards: [
          ["A stable question", "Define what the automation should answer: what changed, what broke, what improved, what needs review, or what should be done next."],
          ["A repeatable input", "Use a file export, API response, crawl output, report, sitemap, database table, webhook, form result, or page list that can be collected consistently."],
          ["A clear comparison window", "Decide whether the report compares yesterday, last week, last month, last quarter, last year, or a custom campaign period."],
          ["A decision rule", "Name the thresholds that matter: new impressions, lost clicks, CTR drops, position movement, broken links, missing events, failed forms, or stale pages."],
          ["A human-readable output", "Summaries should include recommendations, watched signals, gaps, confidence, and the next practical action, not just raw rows."],
          ["A maintenance path", "Automations should explain what failed, what data was missing, and what access or source changed so they can be trusted over time."]
        ]
      },
      {
        h2: "Common web services automation builds",
        cards: [
          ["Search Console reporting", "Track page/query impressions, clicks, CTR, position, new terms, lost terms, and URL opportunities across daily, weekly, monthly, quarterly, and yearly windows."],
          ["SEO QA crawlers", "Check page titles, meta descriptions, headings, canonicals, schema, internal links, status codes, sitemap inclusion, and content gaps."],
          ["Tracking QA checks", "Verify whether GA4/GTM scripts, conversion events, pixels, forms, and thank-you paths still exist after page or template changes."],
          ["Integration monitors", "Check API endpoints, webhook responses, feed freshness, payload fields, scheduled jobs, and failure logs before silent issues pile up."],
          ["Data cleanup scripts", "Normalize CSV/JSON, repair product data, compare exports, dedupe rows, prepare imports, and create readable exception reports."],
          ["Internal dashboards", "Turn recurring status, crawl, SEO, tracking, ecommerce, or workflow data into a small dashboard or report that makes decisions easier."]
        ]
      },
      {
        h2: "Related automation support paths",
        cards: [
          ["Automation & Internal Tools", "Use the parent service when the automation request spans several operational workflows.", "/services/automation-internal-tools/", "View Automation"],
          ["API & Integrations", "Use this when the automation depends on APIs, webhooks, payloads, authentication, or data moving between systems.", "/services/api-integrations/", "View API & Integrations"],
          ["Website Integration Help", "Use this when the recurring issue starts as a broken handoff between a site action and another tool.", "/services/website-integration-help/", "View Website Integration Help"],
          ["Programmatic SEO", "Use this when automation supports page generation, scalable templates, crawlable internal links, schema, or data-driven SEO pages.", "/skills/programmatic-seo/", "View Programmatic SEO"],
          ["Crawl Analysis & Internal Linking", "Use this when automation needs to inspect crawl paths, orphan pages, internal links, page groups, or site topology.", "/skills/crawl-analysis-internal-linking/", "View Crawl Analysis"]
        ]
      },
      {
        h2: "How to hand off web services automation work",
        body:
          "Send the recurring task, input source, expected output, comparison windows, current manual process, sample export if safe, required decisions, and what should happen when data is missing. A good first version can often be smaller than a dashboard and more useful than a one-time report."
      }
    ],
    related: ["automation-internal-tools", "api-integrations", "website-integration-help", "analytics-tracking", "technical-seo-implementation"],
    skills: ["programmatic-seo", "crawl-analysis-internal-linking", "rest-api-webhook-integrations", "ga4-gtm-measurement-integrity"],
    faqs: [
      ["What is web services automation?", "Practical automation for recurring website operations: reports, crawlers, QA checks, API workflows, dashboards, data cleanup, scheduled jobs, and alerts."],
      ["Can automation compare Search Console results over time?", "Yes. A useful report can compare impressions, clicks, CTR, and average position by page and query against yesterday, last week, last month, last quarter, and last year when data is available."],
      ["Does this need a full app?", "Not always. Many useful automations start as a script, scheduled report, small dashboard, or structured JSON summary before becoming a larger tool."],
      ["Can this include recommendations?", "Yes. The report should name what it is watching, what changed, likely reasons, gaps, confidence, and the next action instead of only listing numbers."],
      ["What should I send first?", "Send the recurring task, data source, comparison window, current manual process, desired output, and decisions the automation should support."]
    ]
  },
  {
    slug: "ga4-gtm-setup-help",
    title: "GA4 and GTM Setup Help | The Web Guy",
    meta: "Get GA4 and Google Tag Manager setup help for form events, conversions, pixels, ecommerce tracking, button clicks, and measurement verification.",
    h1: "GA4 and GTM Setup Help",
    eyebrow: "GA4 / GTM Setup Help",
    cluster: "Analytics and tracking",
    anchorSlug: "analytics-tracking",
    intent: "GA4 and Google Tag Manager setup that needs practical implementation and testing",
    intro:
      "GA4 and Google Tag Manager setup help for websites that need practical event tracking, form tracking, conversion setup, ecommerce measurement, pixels, and verification instead of a container full of untested tags.",
    cta: "Set Up GA4 and GTM",
    audience:
      "This page is for site owners, agencies, and marketing teams that need GA4/GTM events implemented and tested for real actions: form submissions, phone clicks, CTA clicks, thank-you pages, ecommerce events, pixels, and campaign landing pages.",
    audienceHeading: "GA4 and GTM setup that needs verification",
    problems: ["GA4 or GTM is installed but events are missing or unclear", "Forms, buttons, phone clicks, ecommerce, or pixels need tracking", "The business needs reporting it can trust"],
    tasks: ["Review the current GA4/GTM setup", "Create or clean up practical events and conversions", "Test user actions and document what fires"],
    sections: [
      {
        h2: "GA4 and GTM setup tasks this page targets",
        body:
          "A tracking setup is not finished when the tag is installed. It is finished when the important user actions fire once, send the right parameters, avoid duplicate events, and can be checked in GA4, GTM preview mode, DebugView, ad platforms, or reporting dashboards.",
        bullets: [
          "GA4 event setup and conversion/key event configuration",
          "Google Tag Manager tags, triggers, variables, and container cleanup",
          "Form submission tracking for standard, AJAX, embedded, and CRM forms",
          "Phone clicks, email clicks, CTA clicks, downloads, and thank-you page events",
          "Google Ads, Meta, and other pixel placement where appropriate",
          "Ecommerce events, purchase data, transaction IDs, and product parameters"
        ]
      },
      {
        h2: "Common form and conversion tracking setups",
        cards: [
          ["Standard form submissions", "Use GTM form triggers when the form fires a real submit event and validation can be checked safely."],
          ["AJAX and embedded forms", "Use success messages, custom events, data layer pushes, postMessage listeners, or DOM visibility checks when the form does not reload the page."],
          ["Thank-you pages", "Use URL-based conversion events when the site reliably redirects after a successful lead or purchase action."],
          ["WordPress form plugins", "Track Contact Form 7, Gravity Forms, Elementor forms, WPForms, WooCommerce events, or other plugin behavior based on how the actual page fires."],
          ["CRM and third-party forms", "Handle HubSpot, Zoho, GoHighLevel, Typeform, Calendly, booking widgets, and other embedded tools when the event does not live inside ordinary page markup."],
          ["Campaign pages", "Check UTMs, hidden fields, landing page events, button clicks, form success states, and ad-platform conversion tags before launch."]
        ]
      },
      {
        h2: "GA4 and GTM setup support paths",
        cards: [
          ["Analytics & Tracking", "Use the main tracking service when the request includes broader analytics cleanup, campaign tracking, pixels, or reporting QA.", "/services/analytics-tracking/", "View Analytics & Tracking"],
          ["Conversion Tracking Troubleshooting", "Use this when events are missing, duplicated, firing on the wrong action, or not matching real leads or orders.", "/services/conversion-tracking-troubleshooting/", "View Conversion Troubleshooting"],
          ["Contact Form Not Working", "Use this when the form itself is failing, not sending leads, not redirecting, or not handing data to a CRM or inbox.", "/services/contact-form-not-working-wordpress/", "View WordPress Form Fixes"],
          ["GA4/GTM Measurement Integrity", "Use this skill path when the issue needs deeper event QA, container cleanup, DebugView checks, or documentation of what fires.", "/skills/ga4-gtm-measurement-integrity/", "View Measurement Integrity"],
          ["Landing Pages", "Use this when tracking needs to be part of a new service page, campaign page, paid traffic page, or lead-generation launch.", "/services/landing-pages/", "View Landing Pages"]
        ]
      },
      {
        h2: "How to hand off GA4 and GTM setup work",
        body:
          "Send the website URL, the actions that should count as conversions, any GA4/GTM access notes, forms or buttons to track, ad platforms involved, existing measurement problems, and whether there is a thank-you page, success message, CRM handoff, or ecommerce checkout flow."
      }
    ],
    related: ["analytics-tracking", "conversion-tracking-troubleshooting", "contact-form-not-working-wordpress", "ecommerce-support"],
    skills: ["ga4-gtm-measurement-integrity", "production-debugging", "rest-api-webhook-integrations"]
  },
  {
    slug: "conversion-tracking-troubleshooting",
    title: "Conversion Tracking Troubleshooting | The Web Guy",
    meta: "Conversion tracking not matching real leads or sales? I troubleshoot GA4, GTM, forms, pixels, ecommerce events, and reporting. Start with a free quote.",
    h1: "Conversion Tracking Troubleshooting",
    eyebrow: "Conversion Tracking Troubleshooting",
    cluster: "Analytics and tracking",
    anchorSlug: "analytics-tracking",
    intent: "tracking setups where conversions are missing, duplicated, or untrustworthy",
    intro:
      "Troubleshooting for conversion tracking that does not match reality: missing GA4 events, duplicate GTM tags, broken Google Ads conversions, unreliable pixels, ecommerce mismatches, forms that submit without events, and reports nobody trusts.",
    cta: "Troubleshoot Conversions",
    audience:
      "This page is for businesses and agencies that already have tracking installed but cannot trust the numbers. The work maps the user action, tests what fires, checks what data is sent, and identifies why reports disagree with real leads or orders.",
    audienceHeading: "Conversion data that does not match real actions",
    problems: ["Conversions do not match real leads or orders", "GA4, GTM, pixels, forms, or ecommerce events are missing or duplicated", "Reports disagree with what users actually did"],
    tasks: ["Map the conversion path", "Test tags, triggers, forms, thank-you pages, pixels, and ecommerce events", "Document what fires, what fails, and what should change"],
    sections: [
      {
        h2: "Conversion tracking symptoms this page targets",
        body:
          "Conversion tracking can fail while the website appears to work. The form submits, the checkout completes, or the button is clicked, but GA4, GTM, Google Ads, Meta, a CRM, or a reporting dashboard does not show the same story.",
        bullets: [
          "GA4 conversions/key events are missing, duplicated, or assigned to the wrong action",
          "Google Ads conversions show zero, delayed, or inconsistent results",
          "GTM preview mode shows tags firing too often, too late, or not at all",
          "Form submissions do not match CRM records, inbox leads, or thank-you states",
          "Pixels fire on page view instead of real conversion actions",
          "Ecommerce revenue, product data, or transaction IDs do not match orders"
        ]
      },
      {
        h2: "What conversion troubleshooting checks",
        cards: [
          ["The actual user path", "Map the route from landing page to action: form submit, click, phone call, checkout, thank-you page, CRM record, or ad platform event."],
          ["GTM tags and triggers", "Review tag firing rules, trigger conditions, variables, event names, duplicate containers, hard-coded snippets, and publish state."],
          ["GA4 event data", "Check event names, parameters, DebugView, key event configuration, attribution context, and whether the action is visible in realtime testing."],
          ["Google Ads and pixels", "Check conversion IDs, labels, conversion linker, redirect timing, imported GA4 events, duplicate pixels, and platform-specific tag behavior."],
          ["Forms and hidden fields", "Test whether the form actually submits, captures source data, redirects correctly, and passes data to inboxes, CRMs, or webhooks."],
          ["Ecommerce purchase data", "Verify transaction IDs, revenue, currency, item arrays, checkout events, order confirmation behavior, and duplicate purchase prevention."]
        ]
      },
      {
        h2: "Related conversion troubleshooting paths",
        cards: [
          ["Analytics & Tracking", "Use the main service when the issue includes broader GA4, GTM, pixel, campaign, or ecommerce tracking cleanup.", "/services/analytics-tracking/", "View Analytics & Tracking"],
          ["GA4 and GTM Setup Help", "Use this when tracking needs to be created or rebuilt, not just debugged.", "/services/ga4-gtm-setup-help/", "View GA4/GTM Setup"],
          ["Contact Form Not Working", "Use this when the conversion issue may actually be a broken form, failed notification, SMTP issue, CRM handoff, or redirect problem.", "/services/contact-form-not-working-wordpress/", "View Form Fixes"],
          ["WooCommerce Checkout Error Fix", "Use this when purchase tracking problems are tied to a checkout flow, gateway issue, cart behavior, or WooCommerce order path.", "/services/woocommerce-checkout-error-fix/", "View Checkout Fixes"],
          ["GA4/GTM Measurement Integrity", "Use this skill path when the work needs careful event QA, DebugView review, and documentation of what fires where.", "/skills/ga4-gtm-measurement-integrity/", "View Measurement Integrity"]
        ]
      },
      {
        h2: "How to hand off conversion tracking troubleshooting",
        body:
          "Send the URL, the conversion action, the platform where it looks wrong, what real-world lead or order count you expect, recent form/page/checkout changes, and any GA4, GTM, Google Ads, Meta, CRM, or ecommerce access notes."
      }
    ],
    related: ["analytics-tracking", "ga4-gtm-setup-help", "contact-form-not-working-wordpress", "woocommerce-checkout-error-fix"],
    skills: ["ga4-gtm-measurement-integrity", "production-debugging", "rest-api-webhook-integrations"]
  },
  {
    slug: "agency-overflow-developer",
    title: "Agency Overflow Developer | The Web Guy",
    meta: "Need extra developer capacity for client work? Get scoped overflow support for WordPress, technical SEO, landing pages, tracking, QA, and ecommerce.",
    h1: "Agency Overflow Developer",
    eyebrow: "Agency Overflow Developer",
    cluster: "Agency support",
    anchorSlug: "agency-overflow",
    intent: "agency production backlogs that need a technical developer without hiring full-time",
    intro:
      "Hourly or project-based overflow developer help for agencies with client-site tickets that need practical execution: WordPress production, SEO implementation, landing pages, QA fixes, tracking cleanup, ecommerce support, and small technical tasks.",
    cta: "Add Overflow Developer Help",
    audience:
      "This page is for agencies, consultants, and small web or SEO teams that already have strategy, clients, and task lists, but need a technical person to move implementation work through the queue without hiring full-time.",
    audienceHeading: "Agency production work that needs another technical pair of hands",
    problems: ["Client-site tickets are backing up", "SEO, WordPress, tracking, QA, and landing page tasks need technical execution", "The agency needs someone who can take a clear task and move it forward"],
    tasks: ["Work from the agency task queue", "Handle WordPress, SEO, tracking, page, ecommerce, and QA tasks", "Return plain handoff notes and blockers"],
    sections: [
      {
        h2: "Agency overflow developer tasks this page targets",
        body:
          "Overflow work is strongest when the agency already knows the client goal and needs implementation help. The work can start from tickets, spreadsheet rows, screenshots, audit notes, Loom videos, CMS access, staging links, or a prioritized task list.",
        bullets: [
          "WordPress page edits, theme cleanup, plugin troubleshooting, and page builder fixes",
          "SEO audit implementation: metadata, headings, schema, redirects, internal links, and crawl cleanup",
          "Landing page buildout, campaign page edits, form setup, and launch QA",
          "GA4/GTM tracking checks, conversion events, pixels, and reporting cleanup",
          "Ecommerce support for WooCommerce, Shopify, product templates, feeds, and checkout-adjacent issues",
          "Client-site QA fixes, broken layouts, mobile issues, scripts, embeds, and production debugging"
        ]
      },
      {
        h2: "How the agency handoff works best",
        cards: [
          ["Clear ticket or task list", "Provide the URL, desired outcome, priority, affected page, acceptance notes, and any client constraints."],
          ["Access and environment notes", "Clarify CMS, hosting, staging, deployment, cache, Git, plugin, agency tool, or approval workflow before production changes."],
          ["Plain status updates", "Expect concise notes on what changed, what was found, what is blocked, and what needs review."],
          ["Review-ready output", "Return changes in a state the agency can review, approve, hand off, or translate into client-facing language."],
          ["White-label-friendly boundaries", "Work can stay behind the agency process when communication, ownership, and client visibility are clear."],
          ["No fake unlimited support", "Hourly or project-based overflow works for defined production tasks, not unbounded scope hidden inside a support bucket."]
        ]
      },
      {
        h2: "Agency overflow developer support paths",
        cards: [
          ["Agency Overflow", "Use the main service page for broader overflow support across WordPress, SEO, landing pages, tracking, QA, and cleanup.", "/services/agency-overflow/", "View Agency Overflow"],
          ["White Label WordPress Support", "Use this when the work is WordPress-heavy and needs to stay inside agency communication boundaries.", "/services/white-label-wordpress-support/", "View White Label WordPress"],
          ["Website Support for Agencies", "Use this when the agency backlog spans many platforms, tasks, client sites, and technical symptoms.", "/services/website-support-for-agencies/", "View Website Support for Agencies"],
          ["Hourly WordPress Developer", "Use this when the work is mostly WordPress execution without a large project wrapper.", "/services/hourly-wordpress-developer/", "View Hourly WordPress Developer"],
          ["Technical SEO Implementation", "Use this when the agency needs crawl, schema, metadata, redirects, or internal-link recommendations implemented.", "/services/technical-seo-implementation/", "View Technical SEO"]
        ]
      },
      {
        h2: "What to send before assigning overflow work",
        body:
          "Send the task list, client-site URLs, priority order, access process, staging or production rules, deadline, approval workflow, and the level of notes needed after each task. If the work is white-label, state the communication boundary up front."
      }
    ],
    related: ["agency-overflow", "white-label-wordpress-support", "website-support-for-agencies", "hourly-wordpress-developer"],
    skills: ["production-debugging", "wordpress-theme-development", "ga4-gtm-measurement-integrity"]
  },
  {
    slug: "white-label-wordpress-support",
    guideDetail: {
      heading: "Staging, Git, and a dated record of the work",
      copy: "I make changes reviewable before release and document what was delivered. The exact workflow fits the agency's repository, hosting, and approval process.",
      items: [
        {
          heading: "Test the implementation on staging",
          copy: "When a staging environment is available, I reproduce the issue and test the change there before proposing a production release. I note differences such as payment test modes, integrations, or caching that still require a production check."
        },
        {
          heading: "Keep Git changes focused",
          copy: "For projects managed in Git, I keep the implementation in focused commits or a reviewable branch. The diff identifies the files and behavior changed, so your team can review, approve, and trace the release without unrelated edits mixed in."
        },
        {
          heading: "Show before-and-after screenshots",
          copy: "I capture the affected page or interface before and after the change, using matching views where practical. The handoff pairs those screenshots with the change description and the checks performed, rather than relying on a completion message alone."
        },
        {
          heading: "Build a timeline across releases",
          copy: "Dated screenshots, commit references where available, and completion notes create a chronological record of the site. Your agency can see what changed in each release, revisit earlier decisions, and review progress over time."
        }
      ]
    },
    title: "White Label WordPress Development & Support | The Web Guy",
    meta: "White-label WordPress development and support for agencies needing full builds, themes, plugins, WooCommerce, migrations, integrations, SEO implementation, fixes, and ongoing technical execution.",
    h1: "White Label WordPress Development and Support",
    eyebrow: "White Label WordPress Development",
    cluster: "Agency support",
    anchorSlug: "agency-overflow",
    intent: "agency-friendly WordPress development and support where technical delivery stays behind the agency brand",
    intro:
      "Complete behind-the-scenes WordPress execution for agencies: full site builds, themes, plugins, WooCommerce, migrations, landing pages, integrations, fixes, SEO implementation, tracking, performance, and production QA. Work can be one-off or ongoing and delivered under the agency's client-facing brand.",
    cta: "Add White Label Development Help",
    audience:
      "This page is for agencies that own the strategy and client relationship but need a technical delivery partner to build, extend, repair, migrate, optimize, or support WordPress sites. The work can stay fully behind the scenes, with agency-branded reports and deliverables when that is part of the handoff.",
    audienceHeading: "A technical WordPress delivery partner behind the agency brand",
    problems: ["A complete client build or technical workstream needs delivery capacity", "WordPress, WooCommerce, SEO, tracking, integration, or production tasks are backing up", "The agency needs one-off or recurring execution with clear white-label boundaries"],
    tasks: ["Deliver full builds and scoped technical projects", "Handle ongoing WordPress and WooCommerce execution", "Return agency-ready status, QA, blockers, and branded deliverables"],
    sections: [
      {
        h2: "How agencies use white-label WordPress development",
        body:
          "An agency can hand off a complete technical workstream or a defined slice of production. The Web Guy works from the agency's strategy, requirements, designs, audit, tickets, or acceptance criteria while the agency keeps the client relationship and decides how the work is presented.",
        bullets: [
          "Build complete WordPress sites, landing pages, themes, child themes, templates, and custom functionality",
          "Develop or customize plugins, WooCommerce stores, checkout flows, product experiences, APIs, and webhooks",
          "Migrate sites and handle launch, staging, production cleanup, performance work, and QA",
          "Implement technical and on-site SEO, metadata, schema, redirects, internal links, and page structure",
          "Implement analytics, GTM, conversion tracking, forms, pixels, and measurement QA",
          "Take on one-off scoped projects, recurring production work, or ongoing development and support"
        ]
      },
      {
        h2: "How white-label delivery stays agency-ready",
        cards: [
          ["Agency-owned client relationship", "The agency defines whether The Web Guy remains fully behind the scenes or joins limited technical conversations."],
          ["Agency-branded output", "Reports, completion notes, QA records, and other agreed deliverables can use the agency's branding instead of The Web Guy branding."],
          ["One-off or ongoing", "Use the same technical delivery model for a defined build, a difficult ticket, a recurring queue, or an ongoing client workstream."],
          ["Review-ready handoff", "Agree on acceptance criteria, staging or production rules, screenshots, test evidence, status format, and who approves the work."],
          ["Technical execution boundary", "The Web Guy implements the technical work. Upstream marketing research and strategy remain with the agency unless separately scoped."],
          ["Real capacity and timing", "Scope, access, risk, priority, and availability determine scheduling; the service does not promise unlimited capacity or guaranteed turnaround."]
        ]
      },
      {
        h2: "Related white-label WordPress support paths",
        cards: [
          ["Agency Overflow", "Use the main agency page when work spans SEO, landing pages, tracking, ecommerce, QA, and website fixes beyond WordPress.", "/services/agency-overflow/", "View Agency Overflow"],
          ["Agency Overflow Developer", "Use this when the agency needs a technical developer for mixed implementation tasks across client websites.", "/services/agency-overflow-developer/", "View Overflow Developer"],
          ["Website Maintenance for Agencies", "Use this when recurring support, updates, checks, and smaller client-site tasks need a steady technical owner.", "/services/website-maintenance-for-agencies/", "View Agency Maintenance"],
          ["WordPress Support", "Use the main WordPress service page when the request does not need white-label boundaries or agency-specific handoff.", "/services/wordpress-support/", "View WordPress Support"],
          ["Technical SEO Implementation", "Use this when agency SEO recommendations need WordPress implementation instead of another report.", "/services/technical-seo-implementation/", "View SEO Implementation"]
        ]
      },
      {
        h2: "WordPress development that fits your agency's delivery process",
        body: "When your team has sold the work but implementation is blocking delivery, I can take on a defined WordPress task without taking over the client relationship. The work can cover plugin hooks, forms, templates, and front-end behavior, with the changes and tests documented for your reviewer. Your agency keeps control of client communication, approvals, and release decisions."
      },
      {
        h2: "How to hand off white-label WordPress work",
        body:
          "Send the client-site URL, task list, agency expectations, access notes, staging or production rules, screenshots or audit notes, deadline, and how you want blockers and completion notes returned. State any NDA, white-label, or client-contact boundary before work starts."
      }
    ],
    related: ["agency-overflow", "agency-overflow-developer", "website-maintenance-for-agencies", "wordpress-support"],
    skills: ["wordpress-theme-development", "wordpress-plugin-development", "production-debugging"]
  },
  {
    slug: "website-maintenance-for-agencies",
    title: "Website Maintenance for Agencies | The Web Guy",
    meta: "Agency website maintenance support for WordPress updates, client-site fixes, QA cleanup, SEO implementation, tracking checks, and recurring technical tasks.",
    h1: "Website Maintenance for Agencies",
    eyebrow: "Agency Website Maintenance",
    cluster: "Agency support",
    anchorSlug: "agency-overflow",
    intent: "recurring agency maintenance tasks across client websites",
    problems: ["Maintenance work is interrupting strategy and client management", "Updates, small fixes, tracking checks, and cleanup tasks need a steady technical owner", "The agency needs practical support without adding payroll"],
    tasks: ["Work through recurring maintenance and support tasks", "Review updates, forms, tracking, pages, and client-site issues", "Flag risks, blockers, and larger repairs"],
    related: ["agency-overflow", "website-support-for-agencies", "white-label-wordpress-support", "ongoing-webmaster-support"],
    skills: ["wordpress-theme-development", "ga4-gtm-measurement-integrity", "cloudflare-dns-ssl"]
  },
  {
    slug: "website-support-for-agencies",
    title: "Website Support for Agencies | The Web Guy",
    meta: "Website support for agencies that need help with WordPress, SEO implementation, tracking, ecommerce, landing pages, QA, and client-site fixes.",
    h1: "Website Support for Agencies",
    eyebrow: "Website Support for Agencies",
    cluster: "Agency support",
    anchorSlug: "agency-overflow",
    intent: "technical website support for agencies with mixed client-site backlogs",
    problems: ["The agency backlog mixes WordPress, SEO, tracking, ecommerce, and QA tasks", "Client work needs implementation support without a full project kickoff", "A technical helper needs to understand the handoff and move"],
    tasks: ["Sort tasks by platform, symptom, and priority", "Implement practical fixes and updates", "Provide agency-friendly notes for review or client handoff"],
    related: ["agency-overflow", "agency-overflow-developer", "website-maintenance-for-agencies", "technical-seo-implementation"],
    skills: ["production-debugging", "ga4-gtm-measurement-integrity", "crawl-analysis-internal-linking"]
  },
  {
    slug: "shopify-liquid-support",
    title: "Shopify Liquid Support | The Web Guy",
    meta: "Get Shopify Liquid support for theme edits, product templates, collection pages, schema, tracking, app cleanup, storefront fixes, and ecommerce support.",
    h1: "Shopify Liquid Support",
    eyebrow: "Shopify Liquid Support",
    cluster: "Ecommerce support",
    anchorSlug: "ecommerce-support",
    intent: "Shopify storefront and Liquid tasks that need technical implementation",
    problems: ["A Shopify theme or Liquid section needs edits", "Product or collection templates need cleanup", "Tracking, schema, apps, or storefront behavior needs technical review"],
    tasks: ["Review Shopify theme and Liquid context", "Support product, collection, section, schema, and tracking tasks", "Fix practical storefront issues without bloating the theme"],
    related: ["ecommerce-support", "analytics-tracking", "site-speed-performance", "technical-seo-implementation"],
    skills: ["shopify-plus-liquid", "ga4-gtm-measurement-integrity", "schema-structured-data"]
  },
  {
    slug: "woocommerce-support",
    guideDetail: {
      heading: "Check more than the order confirmation",
      copy: "Checkout changes can affect payment responses, shipping, tax, coupons, and order data. I check the affected cart-to-order path so a visible success message does not hide a failed payment or an incomplete order."
    },
    title: "WooCommerce Support | The Web Guy",
    meta: "Need technical WooCommerce website help? Get developer support for checkout, product pages, plugins, tracking, schema, product data, and performance.",
    h1: "WooCommerce Support",
    eyebrow: "WooCommerce Support",
    cluster: "Ecommerce support",
    anchorSlug: "ecommerce-support",
    intent: "WooCommerce stores that need one-off fixes, ongoing technical support, or full development work",
    intro:
      "Technical WooCommerce help for one-off fixes, recurring support and development, or larger store projects. The work can cover complete store builds and improvements, checkout and cart, products, themes, plugins, custom functionality, integrations, tracking, performance, technical SEO, and production fixes.",
    cta: "Request WooCommerce Help",
    audience:
      "This page is for store owners, agencies, and ecommerce teams that need a developer across the WooCommerce stack, not only an isolated support ticket. Start with the store, the affected customer or admin path, and whether the need is a single fix, an ongoing workstream, or a larger build.",
    audienceHeading: "WooCommerce work sized to the store and engagement",
    problems: ["A checkout, cart, product, payment, shipping, tax, coupon, or order path is unreliable", "Themes, plugins, custom code, data, integrations, tracking, schema, or performance need technical work", "The store needs recurring development or a larger build instead of a single ticket"],
    tasks: ["Fix a defined WooCommerce problem", "Support recurring store development and maintenance", "Build or improve the complete technical store experience"],
    sections: [
      {
        h2: "Ways to engage for WooCommerce work",
        body:
          "The engagement should match the real store need. A reproducible checkout bug can be a one-off task; a backlog can become recurring development; a new or changing business may need a larger store build or improvement project.",
        bullets: [
          "One-off fixes for a clear store, checkout, product, plugin, data, or tracking problem",
          "Ongoing or recurring support and development across a prioritized WooCommerce backlog",
          "Larger development projects, complete store builds, migrations, redesign implementation, and production cleanup",
          "Maintenance and updates when they are part of the agreed store project or ongoing work"
        ]
      },
      {
        h2: "WooCommerce technical work across the store",
        cards: [
          ["Storefront and product experience", "Build or improve product data, product templates, variations, categories, search, merchandising UI, themes, and front-end behavior.", "/services/woocommerce-product-import/", "Plan a WooCommerce product import"],
          ["Cart, checkout, and orders", "Work on cart logic, checkout fields, coupons, orders, customer flows, payment gateways, shipping rules, and tax behavior.", "/services/woocommerce-emails-not-sending/", "Trace missing WooCommerce order emails"],
          ["Plugins and custom functionality", "Develop or customize plugins, hooks, templates, business rules, admin workflows, and store-specific WordPress functionality."],
          ["Feeds, APIs, and integrations", "Connect product feeds, marketplaces, CRMs, fulfillment tools, analytics systems, APIs, and webhooks."],
          ["Measurement and search implementation", "Implement analytics, ecommerce events, conversion tracking, schema, product data, and technical SEO changes."],
          ["Performance and production reliability", "Troubleshoot conflicts, slow store paths, deployment issues, update failures, production bugs, and front-end or server-side bottlenecks."]
        ]
      },
      {
        h2: "Related WooCommerce support paths",
        cards: [
          ["Ecommerce Support", "Use the main ecommerce service when the work spans WooCommerce, Shopify, feeds, tracking, conversion, or broader store operations.", "/services/ecommerce-support/", "View Ecommerce Support"],
          ["WooCommerce Checkout Error Fix", "Use this for a focused checkout, payment, shipping, tax, coupon, cart, or order failure.", "/services/woocommerce-checkout-error-fix/", "View Checkout Error Help"],
          ["WordPress Support", "Use this when the store problem is primarily a WordPress theme, plugin, admin, update, or hosting issue.", "/services/wordpress-support/", "View WordPress Support"],
          ["Conversion Tracking Troubleshooting", "Use this when orders are working but analytics, revenue, product, or ad-platform data does not match.", "/services/conversion-tracking-troubleshooting/", "View Tracking Troubleshooting"]
        ]
      },
      {
        h2: "WooCommerce checkout symptoms and possible issues",
        intro: "Checkout can fail before payment, during authorization, or after the customer sees a confirmation. I trace the step that breaks and check the related cart, payment, and order behavior.",
        symptoms: [
          {
            heading: "Add to cart does nothing",
            symptoms: "The button spins, the cart count does not change, or the product disappears when the next page loads.",
            possibleIssues: "A failed cart request, a JavaScript conflict, session or cookie handling, or cached cart content."
          },
          {
            heading: "Checkout spins or will not continue",
            symptoms: "The customer cannot move past an address field or the Place order button never completes.",
            possibleIssues: "Hidden validation errors, blocked checkout requests, a timeout, or an extension changing the submitted fields."
          },
          {
            heading: "Payment is rejected or never completes",
            symptoms: "Customers see a gateway error, repeated declines, or a payment page that cannot return to the store.",
            possibleIssues: "The gateway response, authentication settings, an interrupted redirect, or a payment-plugin compatibility problem. A declined card is not automatically a website fault."
          },
          {
            heading: "Shipping, tax, or discounts look wrong",
            symptoms: "Rates are missing, totals change unexpectedly, or a valid coupon is rejected.",
            possibleIssues: "Shipping zones, address matching, tax settings, overlapping discount rules, or an external rate-service response."
          },
          {
            heading: "Payment succeeds but the order is missing or pending",
            symptoms: "The customer has a payment reference, but the store has no matching completed order or shows the wrong status.",
            possibleIssues: "An interrupted order request, a delayed payment notification, or an extension changing order status. Payment and order records need to be compared before another charge is attempted."
          },
          {
            heading: "The order exists but confirmation is missing",
            symptoms: "The store records the purchase, but the customer or store owner receives no confirmation email.",
            possibleIssues: "Order-status triggers, notification settings, outgoing mail delivery, or a mail-provider rejection rather than the checkout button itself."
          }
        ]
      },
      {
        h2: "How to hand off WooCommerce work",
        body:
          "Send the store URL, affected product or customer path, what should happen, what happens now, recent changes, screenshots or order examples, and the plugins, payment, shipping, tax, feed, tracking, or integration context involved. State whether the request is a one-off fix, an ongoing queue, or part of a larger development project."
      }
    ],
    related: ["ecommerce-support", "woocommerce-checkout-error-fix", "wordpress-support", "conversion-tracking-troubleshooting"],
    skills: ["wordpress-plugin-development", "ga4-gtm-measurement-integrity", "schema-structured-data"]
  }
];

export function buildKeywordLandingPage(spec) {
  const anchor = coreServicePages.find((service) => service.slug === spec.anchorSlug) || coreServicePages[0];
  const helpLead = /\bhelp$/i.test(spec.eyebrow) ? spec.eyebrow : `${spec.eyebrow} help`;
  const related = [...new Set((spec.related || [anchor.slug]).filter((slug) => slug !== spec.slug))];
  const anchorScopeDescriptions = {
    "website-fixes": "visible bugs, broken layouts, failed forms, scripts, embeds, and other site behavior that needs repair",
    "wordpress-support": "broader WordPress updates, fixes, cleanup, plugin or theme work, and ongoing technical help",
    "technical-seo-implementation": "crawl cleanup, schema, redirects, headings, metadata, and internal-link implementation",
    "site-speed-performance": "performance diagnosis and cleanup across scripts, images, caching, templates, and hosting",
    "analytics-tracking": "GA4, GTM, conversion events, pixels, form tracking, and measurement verification",
    "api-integrations": "forms, CRMs, APIs, webhooks, ecommerce systems, and reliable data handoffs",
    "ecommerce-support": "storefront, product, checkout-adjacent, tracking, schema, and product-data work",
    "landing-pages": "service, campaign, local, and conversion pages that need to be built or improved",
    "agency-overflow": "mixed client-site backlogs, technical implementation, QA, and behind-the-scenes production help",
    "security-hosting-reliability": "malware, hosting, DNS, SSL, cache, recovery, and reliability work",
    "automation-internal-tools": "repeatable reports, checks, dashboards, imports, APIs, and internal website workflows",
    "ongoing-webmaster-support": "recurring updates, fixes, content changes, tracking checks, and technical upkeep",
    "react-static-sites": "lightweight front-end builds, static pages, components, forms, and JavaScript cleanup"
  };
  const anchorScope = anchorScopeDescriptions[anchor.slug] || anchor.intro;
  return {
    slug: spec.slug,
    title: spec.title,
    meta: spec.meta,
    h1: spec.h1,
    eyebrow: spec.eyebrow,
    intro: spec.intro || `${helpLead} for ${spec.intent}. Start with the URL, the symptom, what should happen instead, and any recent changes that may have triggered it.`,
    cta: spec.cta || "Get a Free Quote",
    guideDetail: spec.guideDetail,
    audience: spec.audience || `This page is for businesses, agencies, and site owners who know the symptom or task but need practical technical help. Start with a free quote based on the URL, context, access limits, and the outcome you want.`,
    audienceHeading: spec.audienceHeading || `${spec.eyebrow} fit`,
    showInHub: false,
    heroImageSlug: spec.heroImageSlug || anchor.slug,
    keywordCluster: spec.cluster,
    clusterAnchor: anchor.slug,
    clusterLinks: related,
    sections: spec.sections || [
      {
        h2: `${spec.eyebrow} problems this page targets`,
        body: `Use this page when the problem is more specific than the main ${anchor.eyebrow.toLowerCase()} page. The goal is to name the issue clearly, route it into the right service path, and avoid turning a small technical task into an oversized project.`,
        bullets: spec.problems
      },
      {
        h2: `${spec.eyebrow} tasks`,
        cards: spec.tasks.map((task) => [task, `${task} as part of practical hourly or project-based website support. The exact fix depends on the site, access, platform, and what can be reproduced safely.`])
      },
      {
        h2: `${spec.eyebrow} related support paths`,
        cards: [
          [anchor.eyebrow, `The main service page for this topic is ${anchor.eyebrow}. Use it when the request is broader than this exact task.`, `/services/${anchor.slug}/`, `View ${anchor.eyebrow}`],
          ...(related.slice(0, 5).map((slug) => {
            const relatedService = coreServicePages.find((service) => service.slug === slug) || keywordLandingSpecs.find((item) => item.slug === slug);
            const title = relatedService?.eyebrow || slug.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" ");
            const relatedContext = relatedService?.intent || relatedService?.intro || `the request also needs ${title.toLowerCase()}`;
            return [title, relatedContext, `/services/${slug}/`, `View ${title}`];
          }))
        ]
      },
      {
        h2: `How to hand off ${spec.eyebrow.toLowerCase()} work`,
        body: `Send the URL, the exact symptom or task, what should happen, what happens now, when it started, and any relevant access notes. If this came from an audit, ticket, screenshot, Loom, crawl export, GA4/GTM issue, or client request, include that context up front.`
      }
    ],
    related,
    skillSlugs: spec.skills || [],
    faqs: spec.faqs || [
      [
        `Is ${spec.eyebrow.toLowerCase()} different from ${anchor.eyebrow.toLowerCase()}?`,
        [
          `${spec.eyebrow} focuses on ${spec.intent}. `,
          { text: anchor.eyebrow, href: `/services/${anchor.slug}/`, title: `View ${anchor.eyebrow}` },
          ` covers ${anchorScope}.`
        ]
      ],
      ["Can this be a one-off task?", "Yes. One-off fixes and small task lists are a strong fit when the issue is clear enough to price hourly or quote as a project."],
      ["What should I send first?", "Send the URL, symptom, expected behavior, recent changes, screenshots or notes, and any access constraints."],
      ["What does it cost?", "Request a free quote. The scope, access requirements, and cost are agreed before paid work begins."]
    ]
  };
}

export const keywordServicePages = keywordLandingSpecs.map(buildKeywordLandingPage).map(applyEditorialService);
