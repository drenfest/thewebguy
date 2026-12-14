// Only the current walkthrough is included in a service page response.
export const serviceGuides = {
  "wordpress-migration-services": {
    label: "Planning a WordPress move",
    heading: "Can you take the site with you?",
    fit: "When the host is changing, I start with a copy of the site and a task you rely on. Can your office still edit a service page and receive an inquiry? When the current builder stays behind, I need to see how you make that edit today. A screenshot tells me how the page looks, but it won’t show me which parts your staff can change.",
    next: ["If a shared layout needs rebuilding, pick a page that uses it and a page that should look different. That pair helps me scope the ", { text: "WordPress theme work", href: "/skills/wordpress-theme-development/", title: "Review WordPress theme development for reusable page layouts" }, " separately from the move."],
    prompts: [
      ["Site", "What stays in place?", "Name the current platform and host. Say whether the domain, email provider or site editor will change."],
      ["Edits", "What changes most often?", "Describe how you update a price, location or team member. Mention other pages that should pick up the edit."],
      ["Switch", "What might arrive during the move?", "List the forms, bookings or orders that can still come in while someone is reviewing the copy."]
    ],
    example: {
      heading: "Follow a quote request across a domain change",
      scenario: "Suppose an old service page at /repairs/ gets most of its visits from a link in a printed brochure. The new site calls that page /services/repair/. Here’s how I’d test the move with the office that answers those inquiries.",
      columns: ["Starting point", "What to compare", "When to pause"],
      rows: [
        ["Brochure link", "Open the printed address, including the old domain. Check the heading and service area on the destination.", "A trip to the home page leaves the visitor looking for the service again. Map this address to the repair page."],
        ["Quote form", "Send an agreed test from the replacement page. Match its reference to the inquiry the office can actually open.", "If the office only sees entries from the old site, keep both sets available until someone accounts for the missing requests."],
        ["Next edit", "Have an editor change the opening hours on a test copy. Check the service page and any shared hours in the footer.", "If one set stays out of date, identify which field controls it before handing the site over."]
      ],
      result: "If the office can’t find the inquiry, I’d keep the old site live. A footer typo could wait. Agree on which issues should delay launch with the person who makes that call."
    },
    review: {
      heading: "What has to pass before the switch?",
      process: "I’d use the same short list on the test copy and again on the public site. Keep the last working version available and name the person who can restore it. If the site takes bookings, record the last one on the old site before comparing the two lists.",
      limit: "Restoring an older copy can leave newer requests behind. Agree on how to collect those entries before anyone switches back. Mailbox transfers and a change of registrar need their own decisions.",
      label: "Launch checks",
      items: [
        "The owner knows where the working backup is and who can restore it.",
        "The most important old links reach the intended pages on the new site.",
        "An editor can make and preview a routine change.",
        "The office can find a test inquiry sent through the public form.",
        "Someone has matched late orders or inquiries across both copies."
      ]
    },
    faq: "WordPress migration questions"
  },
  "woocommerce-product-import": {
    label: "Catalog updates",
    heading: "Which fields should the supplier control?",
    fit: "A product sheet can be right about stock and wrong about what you want customers to read. Before an update, I’d mark the columns the supplier owns and pick an existing product with a description someone on your team has edited. That gives us a way to catch an overwrite in the first test.",
    next: ["If the product looks right in the store but an advertising listing shows an old price, follow the ", { text: "product data into Merchant Center", href: "/skills/google-merchant-center-product-data/", title: "Compare WooCommerce product data with Google Merchant Center listings" }, " before running the import again."],
    prompts: [
      ["Source", "What does one row represent?", "Share column names and a made-up example. Say whether a row describes a whole product, one size or one warehouse."],
      ["Match", "Which code stays the same?", "Name the identifier used in the store and in the file. Mention leading zeros, reused codes or items with no SKU."],
      ["Update", "What should a blank mean?", "Choose an example such as sale price. Tell me whether an empty cell should remove the sale, keep the current price or stop the update."]
    ],
    example: {
      heading: "Map one blue shirt before importing the range",
      scenario: "Imagine a supplier sends a row for a medium blue shirt. Your store already sells that size and a large one. This example translates the supplier’s headings into a plan for a stock update. It assumes each variation has its own stock count.",
      columns: ["Supplier field", "WooCommerce match", "Expected result"],
      rows: [
        ["Style · TEE", "Use TEE to check the parent product that groups the sizes and colors.", "The existing shirt still has one product page. A second shirt should never appear just because a size changed."],
        ["Item · TEE-BLU-M", "Match this SKU to the medium blue variation. Compare its size and color with the source row.", "If the SKU points to a large shirt, set the row aside. Correct the match before writing any quantity."],
        ["Available · 8", "Map the value to stock for that variation, assuming the supplier reports the total available.", "Medium shows 8. A second pass with the same file still shows 8. Large keeps its original quantity."],
        ["Description · blank", "Leave the description column out of this stock update.", "The edited sizing advice and care instructions remain on the product page."]
      ],
      result: "Try the size selector after the sample import. If the stock report looks right but the buyer can’t choose medium blue, check how the variation connects to its parent before processing the rest."
    },
    review: {
      heading: "Can the next file run safely?",
      process: "I’d compare the source rows with products created, updated and skipped on a test copy. If the supplier sends stock every night, we also need to know whether a missing row means “unchanged” or “discontinued.” I’d flag that case for review until the supplier confirms it.",
      limit: "A one-time import ends with a catalog check. Scheduling, failure alerts and responsibility for a stalled feed need to be agreed separately.",
      label: "Sample import checks",
      items: [
        "Every test SKU matches one intended product or variation.",
        "Sizes, photos and available quantities agree on the storefront.",
        "The sample left protected descriptions and prices alone.",
        "Repeating the file produced no extra products or stock.",
        "Skipped rows have a reason and a person assigned to review them."
      ]
    },
    faq: "WooCommerce product import questions"
  },
  "woocommerce-emails-not-sending": {
    label: "Order notifications",
    heading: "Did the order reach the store?",
    fit: "If a buyer reports a charge, check the order list and the payment record before asking them to try again. An order that never reached the store needs a different investigation from a paid order that’s already on the packing list. In the second case, I can follow the particular message that went missing.",
    next: ["When staff can see the order but the warehouse can’t, find out how the warehouse normally gets it. A missing ", { text: "order transfer to a fulfillment system", href: "/services/website-integration-help/", title: "Troubleshoot website integrations that transfer orders to another system" }, " can look like a lost email."],
    prompts: [
      ["Order", "What does the store show?", "Give the order status and approximate time, including the time zone. Keep identifiers, addresses and payment details out of the request."],
      ["Notice", "Who expected a message?", "Distinguish the buyer’s receipt from an alert for the store or a dispatch notice. Tell me which ones arrived."],
      ["Pattern", "Which orders still work?", "Compare payment methods or product types. A subscription renewal may follow a different path from a first purchase."]
    ],
    example: {
      heading: "The packing team got an alert. The buyer got nothing.",
      scenario: "Take a test order for a physical product. The store shows Processing and the staff alert reached the packing inbox. Here’s how I’d trace the customer’s processing email without sending the buyer another copy.",
      columns: ["Checkpoint", "Evidence to look for", "What I’d do next"],
      rows: [
        ["Order history", "Find the time the order entered Processing. Was the customer notification enabled for that event?", "If the order is still awaiting payment, reconcile that status with the payment record first. Changing the status just to trigger mail can also start fulfillment."],
        ["Customer notice", "Look for the customer message at that time in the available mail records. The staff alert has a different recipient.", "If only the staff alert appears, check the customer notification settings and any customization that decides when to send it."],
        ["Receiving inbox", "Match the test recipient and message time to the sending provider’s record. Look for a rejection, delay or acceptance.", "A rejection gives us a reason to investigate. If the receiving system accepted it, look in the test mailbox and its filtered folders before trying a resend."]
      ],
      result: "If both messages arrive but the buyer sees a blank order summary, save a redacted example. The next job is to check the email template and the product details it receives."
    },
    review: {
      heading: "Test the message without repeating the purchase",
      process: "I’d agree on a test recipient for each side, use a controlled order and keep real shipping and billing out of the exercise. Once the affected message works, I’d check a neighboring event too. A repair to the processing email should leave the completion notice available when the package ships.",
      limit: "For a live order, the store owner decides whether the buyer still needs a copy. If the provider reports a delay, a second send could leave them with two confirmations.",
      label: "Order email retest",
      items: [
        "The test order reached the intended status once.",
        "The staff alert went to the agreed store inbox.",
        "The customer mailbox received the right order details.",
        "Replying reaches the team responsible for the order.",
        "No duplicate payment, fulfillment request or unwanted notice appeared."
      ]
    },
    faq: "Questions about missing WooCommerce emails"
  },
  "wordpress-email-delivery": {
    label: "Mail delivery diagnosis",
    heading: "What happened to the last message that worked?",
    fit: "A password reset arrives, but an inquiry from the same site goes missing. That’s a useful comparison. I’d look at what each message uses for its sender and destination before changing the mail service. If both stopped around the same time, the last successful delivery helps narrow the changes worth checking.",
    next: ["If this started when the domain moved, find out who manages its mail records today. I can compare the sending provider’s requirements with the ", { text: "active DNS settings", href: "/skills/cloudflare-dns-ssl/", title: "Review domain DNS settings and hosting changes affecting WordPress mail" }, " while leaving the office mailbox service in place."],
    prompts: [
      ["Event", "What should send the message?", "Name the page or action and the type of notification. A reset link itself should stay private."],
      ["Route", "Who handles outgoing mail?", "If you know the plugin or provider name, include it. Say whether the site recently changed hosts or sending accounts."],
      ["Inbox", "Which destinations are affected?", "Say whether one office mailbox, everybody on your domain or people at several providers are missing mail."]
    ],
    example: {
      heading: "A plugin test arrives, but a quote request disappears",
      scenario: "Imagine the site sends its test email to an administrator and sends quote requests to a shared sales inbox. Two things changed between those tests. The form creates the message and sales receives it. I’d compare them one at a time.",
      columns: ["Test", "What to look for", "What the result tells us"],
      rows: [
        ["Submit the real form", "Use an agreed test entry with a unique subject. Look for the saved inquiry if the form keeps entries, then look for an outgoing notification.", "An entry with no matching send record points back to the notification rules. If logging is off, first establish what we can actually observe."],
        ["Compare destinations", "With permission, direct a test copy to a controlled mailbox and compare it with the shared inbox. Keep the same sender and content.", "If only sales misses the message, ask the mail administrator to trace that copy and check the distribution list or quarantine."],
        ["Reply from sales", "Open the received copy and reply to the controlled test address. Check the address the mail program chooses.", "If the reply goes back to the website, the message arrived but the team still can’t answer the lead. Review the reply address separately."]
      ],
      result: "I’d record the last confirmed step for that subject and time. WordPress can report a successful send while the recipient is still waiting. A copy that someone can open and reply to answers the office’s actual question."
    },
    review: {
      heading: "What should the office be able to confirm?",
      process: "I’d repeat the action that originally failed and compare the result with a message type that already worked. If we change the shared sender, I’d include an account notice in the retest so a form repair doesn’t quietly break another route.",
      limit: "If the evidence stops at a company mail gateway, the next step may belong to the mailbox administrator. A timestamp, time zone and message reference give them something specific to look up.",
      label: "Delivery checks",
      items: [
        "An approved test used the affected page or account action.",
        "The notification used the expected sender and destination.",
        "The provider result and test time are recorded.",
        "Someone opened the message in the intended mailbox and checked the reply address.",
        "A previously working notification still arrives."
      ]
    },
    faq: "WordPress email delivery questions"
  },
  "shopify-migration-services": {
    label: "Store migration planning",
    heading: "Who ships the last order from the old store?",
    fit: "A catalog can look complete while the people packing orders are still working from two lists. Before choosing a launch date, I’d walk through the last sale on your current store and the first sale on Shopify with whoever handles fulfillment. That conversation tells us which records must move and which can stay available for reference.",
    next: ["If staff need to keep using a shipping app, start with how it receives an order and sends tracking back. Check the ", { text: "store integration", href: "/services/api-integrations/", title: "Plan API integrations for store orders and fulfillment updates" }, " before including an app replacement in the estimate."],
    prompts: [
      ["Catalog", "What is hard to sell correctly?", "Name a product with options, a bundle or personalization. Include a public product page and describe how the price changes."],
      ["Orders", "Who handles open purchases?", "Tell me where staff currently find unshipped orders and which system they use for returns. Keep buyer records private."],
      ["Links", "Which old addresses still earn sales?", "Pick a collection linked from a campaign or a product URL printed on packaging. Identify the closest destination in the new store."]
    ],
    example: {
      heading: "Account for a sale made after the catalog export",
      scenario: "Say you export 12 blue mugs at noon. A customer buys 2 from the old store that afternoon. You have one stock location, no returns and no other sales. At the switch, the new store should offer 10 mugs. Where could that number go wrong?",
      columns: ["At the switch", "What could go wrong", "How to reconcile it"],
      rows: [
        ["Product match", "The mug arrives under the right name, but the blue and green options share an old product code.", "Match the blue option to its own inventory record. Check its photo, price and fulfillment code against the original product."],
        ["Stock count", "The original file still says 12. A later stock export already includes the sale, but someone deducts the 2 mugs again.", "Pick one source for the closing quantity. If you use the updated 10, compare it directly with Shopify before making any further adjustment."],
        ["Open order", "Both packing lists contain the same purchase. A second shipping label could go out even with the right stock count.", "Assign one team to ship the order. Keep a reference to the original purchase for tracking, customer questions and any later return."],
        ["Old product link", "An email campaign points to the retired page. Its replacement opens with the green mug selected.", "Follow the old link as a shopper and choose the blue mug. Check the cart line and available quantity before resuming the campaign."]
      ],
      result: "If the warehouse can explain the stock count but can’t identify who owns the open order, I’d hold the switch. A matching product total alone won’t catch a duplicate shipment."
    },
    review: {
      heading: "What would make you postpone opening?",
      process: "I’d agree on a cutoff with the store owner, then reconcile any orders that arrived during the review. Test a typical purchase and a harder one, such as an item with a delivery restriction. Ask the person packing it to locate the right item and the person answering support to find the order.",
      limit: "Historical orders, subscriptions and customer balances depend on the records and tools available. Decide which ones staff need on day one and which can stay in an accessible archive. Confirm transfer options before closing an old account.",
      label: "Store opening checks",
      items: [
        "An option with its own price and stock matches the source record.",
        "Closing stock agrees with sales since the first export.",
        "Each open order has one fulfillment owner.",
        "A controlled purchase reaches the right queue with the intended delivery method.",
        "Staff can find a past purchase and explain how they would handle a return.",
        "A saved campaign link reaches the intended product or collection."
      ]
    },
    faq: "Shopify migration questions"
  },
  "wordpress-redirect-loops": {
    label: "Redirect diagnosis",
    heading: "Does the address repeat or does the page just look the same?",
    fit: "Two sign-in screens can look identical even when the browser took different routes to get there. I start with the first address you opened, where you expected to land and whether you were signed in. That helps separate a public redirect problem from a sign-in that never sticks.",
    next: ["If the page opens but the browser shows a warning about the connection, pause there. A ", { text: "domain and certificate check", href: "/skills/cloudflare-dns-ssl/", title: "Check DNS and SSL certificate issues after a domain change" }, " can explain why the browser stopped before reaching WordPress."],
    prompts: [
      ["Start", "Where does the journey begin?", "Give the public path from the bookmark, menu or search result. Remove private parameters and never send a sign-in link."],
      ["Repeat", "What changes in the address?", "Mention any switch between domains, a www prefix appearing and disappearing or a repeated return to the same public path."],
      ["Timing", "When did it last work?", "Tell me about a recent domain switch, host change or edit to a redirect list. Name one nearby page that still works."]
    ],
    example: {
      heading: "An old service link keeps coming back",
      scenario: "Suppose you rename /repairs/ to /services/repairs/. A bookmark now produces a too many redirects error. Here’s a simplified record of the public addresses a browser might visit. Both paths belong to the same example site.",
      columns: ["Request", "Where it goes", "What that tells us"],
      rows: [
        ["1 · /repairs/", "The old address sends the browser to /services/repairs/.", "That matches the move. Removing this step would strand people using the old bookmark."],
        ["2 · /services/repairs/", "The new address sends the browser back to /repairs/.", "The two instructions disagree. I’d check which layer still treats the old path as the preferred address."],
        ["3 · /repairs/", "The browser reaches the original address and starts the same trip again.", "We have a repeat. Now compare a direct visit to the new path with a visit through the bookmark to narrow the repair."]
      ],
      result: "The intended journey ends with the repair page on screen at /services/repairs/. I’d keep the useful old link, correct the instruction sending people back and update any menu that still takes the long way around."
    },
    review: {
      heading: "Which old links still need to work?",
      process: "I’d start with a public page that fails consistently and one nearby page that opens normally. Compare their paths before and after the agreed change. For a sign-in problem, the owner can repeat the original trip privately and confirm they stay signed in while moving to the next screen.",
      limit: "A host, a delivery network and WordPress can all affect the same address. If another team controls the conflicting instruction, I can give them the route and expected destination. Keep a copy of the original rules until the checks pass.",
      label: "Redirect retest",
      items: [
        "The original bookmark ends at the intended page without repeating.",
        "Opening the destination directly leaves the visitor there.",
        "Internal menu links open the current address.",
        "A neighboring page and a second old link still work.",
        "The affected visitor or authorized editor can finish the original task."
      ]
    },
    faq: "WordPress redirect loop questions"
  },
  "wordpress-403-forbidden": {
    label: "WordPress access checks",
    heading: "Who should be able to make this change?",
    fit: "A customer should be able to read a public page. An editor may need to save that page. Neither task requires access to every setting on the site. I’d ask the owner to confirm the intended action and role before treating an access denial as a fault.",
    next: ["If the editor closes or the page goes blank without an access message, keep a copy of the draft. The ", { text: "Elementor repair guide", href: "/services/elementor-layout-broken/", title: "Investigate Elementor editor and page layout failures" }, " covers problems that can look similar while editing."],
    prompts: [
      ["Page", "What still opens?", "Name the public page or the area of the dashboard. Describe the screen without sharing a private admin link."],
      ["Action", "What brings up the error?", "Describe the last successful step and the button you used next. Say whether you were viewing, uploading, previewing or saving."],
      ["Role", "Who normally does this?", "Give the role and whether the owner expects it to have access. There’s no need to send an account name, password or session details."]
    ],
    example: {
      heading: "An editor can open a page but can’t save it",
      scenario: "Imagine the page still works for visitors. An authorized editor changes the office hours, selects Update and gets a 403. I’d preserve the draft and separate what the visitor can see from what the editor can change.",
      columns: ["Observation", "Useful comparison", "Where the work goes next"],
      rows: [
        ["The public page opens", "Check the published hours against the last approved version. The editor’s unsaved draft may still be visible in another tab.", "Keep a copy of the intended change. Avoid assuming that a working page means the new hours were published."],
        ["The editor sees a refusal", "Confirm the owner expects this role to update this page. Note the time, time zone and any request reference shown on the error screen.", "If editing needs approval, follow the owner’s publishing process. If it should already work, the reference helps the host locate the event."],
        ["The host reports a block", "Compare the host’s timestamp and action with the failed save. A different request from the same visit can be easy to mistake for the error.", "Ask the responsible administrator to review that specific decision. Keep unrelated restrictions in place and agree on a retest before changing anything."]
      ],
      result: "I’d ask the editor to save the approved change once and reopen the page. If the dashboard shows the new hours but visitors still see the old ones, the remaining problem is what gets published or cached."
    },
    review: {
      heading: "Check both sides of the permission change",
      process: "I’d agree with the site owner on one permitted action and one restriction that must stay in place. After the repair, the person who reported the problem should be able to complete their usual task with their usual account. A successful save by an administrator wouldn’t settle an editor’s complaint.",
      limit: "Where the host controls the decision, the useful handoff is a short incident record and the expected behavior. The owner can pass that to support without sharing credentials or the contents of a private form.",
      label: "Access retest",
      items: [
        "The owner confirmed which role should perform the action.",
        "The recorded time and request reference match the failed attempt.",
        "The intended user completed the task with their normal access.",
        "The saved result is visible where the owner expects it.",
        "The owner confirmed that private content remains restricted."
      ]
    },
    faq: "Questions about WordPress 403 errors"
  },
};
