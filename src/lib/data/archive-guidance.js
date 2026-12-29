// Each entry belongs to the canonical archive path used in the content date index.
export const archiveGuidance = {
  "/blog/tag/embeds-iframes/": {
    topic: "Embedded content",
    heading: "Why does the calendar disappear on a phone?",
    intro: "A blank booking area and a calendar with its last row cut off can look similar. A quick comparison tells you which part of the page to investigate.",
    checks: [
      ["Open the booking link directly", "Try the provider’s public link on the same phone. If it also fails there, record the browser, time and missing step for the provider."],
      ["Compare the frame with the page", "If the calendar works on its own, check whether the page scrolls sideways. A fixed width can push the controls off screen. A fixed height can hide the final button after a date is selected."],
      ["Test a second visit", "Choose a date, go back and change it, then rotate the phone. Check that the frame resizes and the next button stays reachable each time."]
    ],
    next: {
      label: "See how I restored a missing embed",
      href: "/fix-notes/restored-an-embed-loader-and-repaired-its-responsive-styling/",
      title: "Read how a missing embed loader and mobile display issues were repaired"
    }
  },
  "/blog/tag/themes/": {
    topic: "WordPress templates",
    heading: "Find the template behind a layout change",
    intro: "When the same heading or sidebar moves on several pages, the quickest clue is often what those pages share. Pick one affected page and one that still looks right.",
    checks: [
      ["Compare the page settings", "Note the content type, assigned template and page builder on both URLs. A change limited to product pages gives you a much smaller area to check."],
      ["Locate the shared section", "Look for the heading in the page content, the site editor’s template parts and any builder display rules. Record which one supplies the visible text."],
      ["Check the reach of the edit", "Preview the proposed change on a staging copy. Revisit both original URLs and one page with a long heading to catch unintended wrapping."]
    ],
    next: {
      label: "Explore WordPress theme development",
      href: "/skills/wordpress-theme-development/",
      title: "Review WordPress theme development for template overrides and reusable page sections"
    }
  },
  "/blog/tag/woocommerce/": {
    topic: "Store configuration",
    heading: "When one product breaks WooCommerce checkout",
    intro: "If buyers can order a simple product but get stuck with a particular size, bundle or subscription, start with the item that changes the outcome.",
    checks: [
      ["Build a comparison cart", "Use a test store and the same delivery postcode. Try a product that works, the affected item alone, then both together. Record which combination changes the available options."],
      ["Check the exact variation", "Open the selected size or color in WooCommerce. Confirm its price, stock status, weight and shipping class. A variation can have different settings from the parent product."],
      ["Match the failure to a rule", "If a shipping rate or payment method disappears, review the rules for that cart total, destination and product type. Retest the original combinations after each change."]
    ],
    next: {
      label: "Get help with WooCommerce configuration",
      href: "/services/woocommerce-support/",
      title: "Explore WooCommerce support for product settings, store extensions and checkout issues"
    }
  },
  "/blog/tag/checkout/": {
    topic: "Customer experience",
    heading: "What was the last step the shopper could finish?",
    intro: "A shopper who says “I couldn’t pay” may have lost the delivery options, missed a validation message or reached an empty confirmation screen. The last visible change is useful evidence.",
    checks: [
      ["Before payment", "Use a test cart to check the address fields, shipping estimate and coupon. On a phone, close the keyboard and look for a message above the visible part of the form."],
      ["After pressing the order button", "Record the time and the exact message. If the screen stalled, check the store’s order list and the payment provider’s transaction record before asking anyone to retry."],
      ["After an order appears", "Check the order status, confirmation page and receipt separately. A missing email with a completed order gives the support team a specific delivery problem to investigate."]
    ],
    next: {
      label: "Trace a WooCommerce checkout error",
      href: "/services/woocommerce-checkout-error-fix/",
      title: "Get help tracing WooCommerce cart, payment and order confirmation errors"
    }
  },
  "/blog/tag/technical-seo/": {
    topic: "URL inspection",
    heading: "Follow one URL from the first click to the final page",
    intro: "Suppose a service moved to a new address and search results still show the old one. Check how the site points visitors and search engines to that service.",
    checks: [
      ["Start at the source link", "Copy the destination from a navigation link or related article. If it still uses the previous address, note which template or article needs updating."],
      ["Follow the redirects", "Record each address and response code. Check that the old URL reaches the intended service directly and that the destination loads successfully for a signed-out visitor."],
      ["Compare the published signals", "For a page intended to appear in search, compare the final URL with its canonical link and sitemap entry. Check for an unintended noindex directive and repeat on a sibling page that uses the same template."]
    ],
    next: {
      label: "See a redirect map put into practice",
      href: "/fix-notes/implemented-redirect-map-for-reported-broken-urls/",
      title: "Read how reported broken URLs were mapped, redirected and tested"
    }
  },
  "/blog/tag/seo-audit/": {
    topic: "Prioritizing fixes",
    heading: "Turn an audit row into a task someone can verify",
    intro: "A report might flag hundreds of missing titles. A developer needs to know which pages matter, where the title comes from and what a successful change looks like.",
    checks: [
      ["Group findings by cause", "Take a few affected URLs from each page type. If every service page uses the same empty title field, one template change may resolve a large part of the list."],
      ["Describe the expected result", "For one example page, write the intended title and where it should appear. Include a page with a custom title that the change must preserve."],
      ["Define the follow-up check", "Save the original URL list. After release, check the rendered titles on both examples, rerun the same report and record any pages that still need individual edits."]
    ],
    next: {
      label: "Plan an SEO audit implementation",
      href: "/services/seo-audit-implementation/",
      title: "Get help prioritizing, implementing and verifying SEO audit recommendations"
    }
  },
  "/blog/tag/crawl-analysis/": {
    topic: "Internal discovery",
    heading: "A page is in the sitemap. Can a visitor reach it?",
    intro: "Suppose your sitemap lists a furnace repair page, but a customer starting at Home can only find the general heating page. A crawl that starts with every sitemap URL can miss that gap. Compare the pages reachable by links with the addresses in your sitemap.",
    checks: [
      ["Start from the homepage", "Run a link crawl of your site with sitemap discovery turned off. Keep the domain, page limits and JavaScript settings in your notes so you can reproduce the result."],
      ["Compare the missing addresses", "Match the linked URLs against the sitemap. For each gap, check redirects, alternate URL formats and crawl exclusions before marking the page as unlinked."],
      ["Trace a customer’s route", "On the heating page, link the description of furnace repairs to the repair page. Follow the link from Home through Heating, then repeat the crawl. Check the referring URLs in the new report. A card title and a button on the same page still count as one source."]
    ],
    next: {
      label: "Review an internal linking repair",
      href: "/fix-notes/cleaned-up-crawl-paths-google-slow-to-index/",
      title: "See how weak crawl paths and internal links were improved for slow-to-index pages"
    }
  },
  "/blog/tag/automation/": {
    topic: "Recurring reports",
    heading: "Make a weekly website check safe to rerun",
    intro: "A useful change report tells you what happened since the last complete run. A timeout halfway through a crawl can otherwise make hundreds of healthy pages look missing.",
    checks: [
      ["Choose a stable identifier", "For a redirect report, keep the original requested URL as the row key. Store the final destination and response code separately so a changed destination remains visible."],
      ["Keep the last complete snapshot", "Save the start time, expected inputs and completion status. If a run stops early, flag it for review and keep the previous successful run as the comparison point."],
      ["Run the same input twice", "Check that a retry leaves one result per source URL and sends no duplicate alerts. Then change one test destination and confirm that the report identifies that URL."]
    ],
    next: {
      label: "Plan a repeatable reporting workflow",
      href: "/services/web-services-automation/",
      title: "Explore automation for recurring website checks, reports and data handoffs"
    }
  },
  "/blog/tag/emergency-support/": {
    topic: "WordPress recovery",
    heading: "What to collect while a site is down",
    intro: "A clear incident note can save time when several people are trying to restore a site. Start with the customer action that stopped working and the last time someone saw it succeed.",
    checks: [
      ["Identify the affected area", "Check the homepage, one interior page and the normal sign-in screen. Record which ones load, the exact error and the time zone. Remove private details from screenshots."],
      ["Preserve the recovery options", "Pause unrelated edits and ask the host which backups are available. If the site takes orders or bookings, identify any new records created since the last backup before choosing a restore point."],
      ["Agree on how to confirm recovery", "Give one person the original failing URL and the steps to repeat. After access returns, check that same action as a signed-out visitor and confirm the expected result reaches its destination."]
    ],
    next: {
      label: "Request WordPress emergency support",
      href: "/services/wordpress-emergency-support/",
      title: "Review WordPress emergency support for outages, critical errors and recovery"
    }
  },
  "/blog/category/wordpress-cms/": {
    topic: "Publishing checks",
    heading: "Why does the editor show a change that visitors can’t see?",
    intro: "Imagine you’ve updated the opening hours in WordPress. The preview looks right, yet a customer still sees the old hours. Work through the publishing path before making the edit again.",
    checks: [
      ["Confirm the published version", "Check the page address, revision time and publication status. A saved draft, scheduled change or second page with a similar title can explain the difference."],
      ["Compare two visitor views", "Open the published address in a private window and on another device. Note whether the old hours appear in the page body, header or footer. Each area may have a separate editor."],
      ["Verify the public copy", "Once you know which content source changed, refresh the affected page cache if needed. Recheck the public URL and a second page that displays the same hours."]
    ],
    next: {
      label: "Get help tracing a WordPress publishing issue",
      href: "/services/wordpress-troubleshooting/",
      title: "Explore WordPress troubleshooting for editor, template and public page differences"
    }
  },
  "/blog/category/seo-pages-ai/": {
    topic: "Page planning",
    heading: "Does a new service need its own page?",
    intro: "Draft a short brief before adding a page to the site. A useful test is whether someone arriving from search would need different information to decide what to do next.",
    checks: [
      ["Name the visitor’s task", "Write down a real question from a customer. Someone with a broken contact form needs a way to describe the failure. Someone planning a new form needs to choose fields and where inquiries should go."],
      ["Check the closest existing page", "List the answers it already gives. A missing example may fit in a paragraph. A different process, audience and request form may justify a separate page."],
      ["Plan how people will find it", "Choose a relevant page that can link to the new material. If you use an AI draft, verify each service claim against the actual offer and test the request link before publishing."]
    ],
    next: {
      label: "See how a service brief became a page",
      href: "/fix-notes/built-accessible-service-page-custom-imagery-schema/",
      title: "Read about building a responsive service page with custom imagery and structured data"
    }
  },
  "/blog/category/ai-development/": {
    topic: "Development review",
    heading: "How to review a feature built with AI",
    intro: "Pick a small feature and describe the result in terms a customer can verify. A quote form, for example, should create one request and tell the visitor what happened.",
    checks: [
      ["Walk through the successful case", "Send a clearly marked test request in a test environment. Follow it from the browser to the stored record and destination inbox. Check every field against what you entered."],
      ["Try a failed save", "Have the developer simulate an unavailable destination in the test environment. Check that the message is accurate, the visitor’s work survives and a retry creates only one request."],
      ["Ask for a small change", "Have the person maintaining the site add a field and update its validation. Record the files, settings and tests involved. This shows what the next change will cost in effort."]
    ],
    next: {
      label: "Explore a human review of AI-built code",
      href: "/ai-development-oversight/ai-code-review/",
      title: "Review AI-assisted code for feature behavior, error handling and maintainability"
    }
  },
  "/blog/category/ecommerce-checkout/": {
    topic: "Purchase reporting",
    heading: "Why do the store and analytics show different sales?",
    intro: "Start with one completed test order that you can identify in each system. Keep the order ID, currency, total and time zone together so you can follow the same purchase from checkout to reporting.",
    checks: [
      ["Set the comparison rules", "Check the date range and time zone in both reports. Decide how to handle refunds, canceled orders, tax, shipping and discounts before comparing totals."],
      ["Trace one purchase event", "For a test session with analytics consent, check whether the purchase event contains the store’s transaction ID, amount and currency. Note where the values first differ."],
      ["Check for repeat events", "Reopen the confirmation page for the test order. If another purchase event fires, record its transaction ID. Compare the events with the number of completed orders before changing the tracking setup."]
    ],
    next: {
      label: "Investigate a conversion tracking mismatch",
      href: "/services/conversion-tracking-troubleshooting/",
      title: "Get help tracing missing or duplicate ecommerce purchase events and conversion reports"
    }
  },
  "/fix-notes/category/ai-website-cleanup/": {
    topic: "Maintenance check",
    heading: "Can you change one detail across the whole page?",
    intro: "Try a small edit on a copy of an AI-built page. Changing a service name often reveals which headings, buttons and sections were copied by hand and which share a single source.",
    checks: [
      ["Map the repeated content", "Pick one service and mark each place its name or destination appears. Include the mobile menu, card links and final request button. Keep a screenshot of the original page."],
      ["Edit the shared source", "Update the name in the place a future editor would expect to find it. List any copies that still need individual changes. Group the ones that should always change together."],
      ["Try a longer label", "Use a realistic longer service name on the test page. Check the heading order, button wrapping and reading order on a narrow screen, then follow every updated link."]
    ],
    next: {
      label: "Plan cleanup for an existing AI-built site",
      href: "/services/ai-built-website-cleanup/",
      title: "Explore AI website cleanup for reusable sections, mobile layouts and site navigation"
    }
  }
};
