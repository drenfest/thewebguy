// Only the examples for the current URL are returned by the route loader.
export const serviceExamples = {
  "wordpress-migration-services": {
    "label": "WordPress migration planning",
    "heading": "What needs to move with your WordPress site?",
    "intro": "The first question I ask is what you want to keep. A host change can leave your design alone. Leaving a site builder may mean recreating the way you edit a page, even if it looks the same on screen.",
    "groups": [
      {
        "heading": "Keeping the site you have",
        "items": [
          {
            "id": "help-plan-the-move-around-your-busiest-page",
            "heading": "Plan the move around your busiest page",
            "copy": "Pick the page you’d hate to lose. If it brings in quotes, I want to check the form, the message the visitor sees and where the inquiry lands. That gives us a useful test for the new site before we switch traffic.",
            "expanded": true
          },
          {
            "id": "help-transfer-wordpress-to-another-host",
            "heading": "Transfer WordPress to another host",
            "copy": "Keep the old hosting account active while we check a copy on the new server. Agree on how to copy new entries before changing DNS. Decide who will make the switch and when to return to the old host.",
            "expanded": false
          },
          {
            "id": "help-preserve-the-links-people-already-use",
            "heading": "Preserve the links people already use",
            "copy": "For a WordPress SEO migration, start with the pages that bring in search traffic. If /repairs/ becomes /services/repairs/, the old link should take visitors straight there. I check the destination, its canonical URL and internal links, then watch for missed addresses after launch if monitoring is included.",
            "expanded": false
          },
          {
            "id": "help-move-from-wordpress-com-to-self-hosted-wordpress",
            "heading": "Move from WordPress.com to self-hosted WordPress",
            "copy": "Tell me which theme and features you rely on. A post export can leave out the layout you built around the posts. We can compare a representative article, its images and the signup form before deciding how much to rebuild.",
            "expanded": false
          },
          {
            "id": "help-move-a-multisite-network",
            "heading": "Move a multisite network",
            "copy": "A network with mapped domains needs a list of sites, owners and shared plugins. Tell me whether you’re moving the whole network or separating one site so I can check what depends on the others.",
            "expanded": false
          },
          {
            "id": "help-bring-over-just-the-blog",
            "heading": "Bring over just the blog",
            "copy": "A few recent posts and one older article with galleries make a useful sample. Check authors, publication dates, image links and categories before importing the rest into a site that already has content.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Moving into WordPress from another platform",
        "items": [
          {
            "id": "help-wix-pages-and-forms",
            "heading": "Wix pages and forms",
            "copy": "For a Wix to WordPress migration, choose one page with a form and one with a layout you want to keep. I can use those examples to estimate the rebuild and map the old addresses to the new pages.",
            "expanded": true
          },
          {
            "id": "help-squarespace-galleries-and-articles",
            "heading": "Squarespace galleries and articles",
            "copy": "If your Squarespace blog and portfolio share images, include one of each. We’ll need a way to keep captions, image order and article links intact. Mention any newsletter signup that needs to keep working.",
            "expanded": false
          },
          {
            "id": "help-hubspot-landing-pages",
            "heading": "HubSpot landing pages",
            "copy": "Which parts of HubSpot will you keep? Moving a landing page into WordPress can leave the form and CRM in HubSpot. A useful acceptance test checks the lead record and campaign source as well as the page.",
            "expanded": false
          },
          {
            "id": "help-joomla-articles-and-extensions",
            "heading": "Joomla articles and extensions",
            "copy": "Bring an example from each major article category and flag any pages built by an extension. A searchable directory, for example, needs a separate plan for how people will find and update its entries.",
            "expanded": false
          },
          {
            "id": "help-weebly-content-and-embeds",
            "heading": "Weebly content and embeds",
            "copy": "Identify which text and images you have copies of. A booking widget or embedded map may still depend on a separate provider. List those accounts by name so we can scope the replacement page.",
            "expanded": false
          },
          {
            "id": "help-webflow-collections",
            "heading": "Webflow collections",
            "copy": "Show me a collection entry and the listing that links to it. We can use the fields on those screens to plan what an editor should see in WordPress and how each published address should work.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Changing page builders inside WordPress",
        "items": [
          {
            "id": "help-wpbakery-to-elementor",
            "heading": "WPBakery to Elementor",
            "copy": "Count the different layouts, then look for reusable rows and shortcodes inside them. Rebuilding one page in a copy of the site can reveal which sections still depend on WPBakery.",
            "expanded": true
          },
          {
            "id": "help-divi-to-elementor",
            "heading": "Divi to Elementor",
            "copy": "Start with a page that uses a global Divi module. Check what happens to every page using that module, then review mobile spacing and make a sample edit before switching the remaining layouts.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "The old address and its replacement keep sending visitors back to each other.",
        "text": "Redirect loops after a move",
        "href": "/services/wordpress-redirect-loops/",
        "title": "Explore WordPress redirect troubleshooting"
      },
      {
        "context": "The site is staying put and you only need a template, form or plugin changed.",
        "text": "WordPress support for an existing site",
        "href": "/services/wordpress-support/",
        "title": "WordPress support for an existing site from The Web Guy"
      },
      {
        "href": "/fix-notes/migrated-site-content-between-domains-without-rebuild/",
        "title": "See a content transfer between domains in the project notes",
        "context": "In this smaller move I checked the transferred content at its destination. Redirects and metadata were separate follow-up work.",
        "text": "See a content transfer between domains"
      }
    ]
  },
  "woocommerce-product-import": {
    "label": "WooCommerce catalog imports",
    "heading": "What should the first WooCommerce import prove?",
    "intro": "For a first pass, use a simple product, an item with options and a product that already exists in the store. Use sample data with private fields removed. Those three cases usually tell us more than the row count alone.",
    "groups": [
      {
        "heading": "Match the catalog to the storefront",
        "items": [
          {
            "id": "help-create-new-products-or-update-existing-ones",
            "heading": "Create new products or update existing ones",
            "copy": "If SKU MUG-12 already exists, should this row change the price, replace the description or leave the product alone? I use that decision to define the matching rules. The sample result should account for new, updated, skipped and rejected rows.",
            "expanded": true
          },
          {
            "id": "help-upload-variable-products-in-bulk",
            "heading": "Upload variable products in bulk",
            "copy": "A shirt with two colors and three sizes could have six combinations. Decide which ones you sell, give each its own stock code and connect it to the parent shirt. Then check the size picker, price and stock for a real combination.",
            "expanded": false
          },
          {
            "id": "help-import-products-with-images",
            "heading": "Import products with images",
            "copy": "Identify the cover photo and the gallery order in the source file. If an image is missing, check whether the store could retrieve the file and whether it attached to the correct product or variation.",
            "expanded": false
          },
          {
            "id": "help-find-products-missing-after-import",
            "heading": "Find products missing after import",
            "copy": "Look up a missing SKU in the admin area. If the product exists there, check publication status, catalog visibility and stock settings. If it’s missing there too, the import report should tell us which row to investigate.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Prepare the file or recurring feed",
        "items": [
          {
            "id": "help-start-with-an-excel-workbook",
            "heading": "Start with an Excel workbook",
            "copy": "A code like 00124 can lose its first two zeros in a spreadsheet. Keep identifiers as text and check decimal prices against the original before saving a CSV for WooCommerce.",
            "expanded": true
          },
          {
            "id": "help-map-a-supplier-s-xml-feed",
            "heading": "Map a supplier’s XML feed",
            "copy": "Send the field names and an anonymized example of an item with options. Decide how to handle a missing item in the next feed. A temporary omission could otherwise remove a product you still sell.",
            "expanded": false
          },
          {
            "id": "help-schedule-a-csv-import",
            "heading": "Schedule a CSV import",
            "copy": "Agree on which fields the supplier controls. A nightly stock update should leave your edited descriptions alone. Test the same file twice to catch duplicates and decide who should see a failed import report.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Moving products from another store",
        "items": [
          {
            "id": "help-import-shopify-products-into-woocommerce",
            "heading": "Import Shopify products into WooCommerce",
            "copy": "A Shopify handle can group several rows for one product. I check how options, SKUs and image rows fit together before mapping those rows to WooCommerce products and variations. Orders and customer accounts need their own scope.",
            "expanded": true
          },
          {
            "id": "help-bigcommerce-categories-and-options",
            "heading": "BigCommerce categories and options",
            "copy": "Include an item assigned to multiple categories. A choice that changes inventory may need a variation, while a text personalization field may need a different solution. Flag both in the sample.",
            "expanded": false
          },
          {
            "id": "help-etsy-listings",
            "heading": "Etsy listings",
            "copy": "Use your own listing export and choose a product with multiple options. Compare the option names and photo order with the Etsy listing. Tell me if the buyer also enters a custom name or message.",
            "expanded": false
          },
          {
            "id": "help-square-inventory",
            "heading": "Square inventory",
            "copy": "If Square tracks stock in several places, decide which location supplies the online store. Match one variation by its identifier and compare available quantities before allowing an import to change stock.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Records outside the product catalog",
        "items": [
          {
            "id": "help-customer-records",
            "heading": "Customer records",
            "copy": "Decide whether returning shoppers need an account, order history or both. For a quote, a field list and approximate customer count are enough. Keep personal records out of the inquiry.",
            "expanded": true
          },
          {
            "id": "help-coupon-codes",
            "heading": "Coupon codes",
            "copy": "Check the expiry date, usage limit and excluded products on a sample coupon. Try one eligible basket and one excluded basket in a test store before carrying over the rest.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "Your source catalog is in WooCommerce and the destination is Shopify.",
        "text": "Moving in the other direction to Shopify",
        "href": "/services/shopify-migration-services/",
        "title": "Explore Shopify store migration planning"
      },
      {
        "context": "The variation is correct in the catalog but shows the wrong option in the cart.",
        "text": "WooCommerce store support",
        "href": "/services/woocommerce-support/",
        "title": "WooCommerce store support from The Web Guy"
      },
      {
        "href": "/fix-notes/corrected-repetitive-shopify-collection-titles/",
        "title": "See a catalog title cleanup on Shopify in the project notes",
        "context": "A collection title cleanup illustrates a separate check after data changes. I compared the saved titles with what the Shopify theme displayed.",
        "text": "See a catalog title cleanup on Shopify"
      }
    ]
  },
  "woocommerce-emails-not-sending": {
    "label": "WooCommerce email troubleshooting",
    "heading": "Which WooCommerce email is missing?",
    "intro": "The order screen is the best place to start. Find one affected order, note its status and check whether the store, the customer or both missed a message. Leave names and payment details out of the example.",
    "groups": [
      {
        "heading": "Where the message should have gone",
        "items": [
          {
            "id": "help-the-order-exists-but-the-email-never-arrives",
            "heading": "The order exists but the email never arrives",
            "copy": "First check which change in order status should have triggered the message. Then look for a matching send attempt and the mail provider’s response. A successful handoff still leaves the question of what reached the inbox.",
            "expanded": true
          },
          {
            "id": "help-staff-stopped-receiving-new-order-alerts",
            "heading": "Staff stopped receiving new order alerts",
            "copy": "If customers still get receipts, check the recipient for the store’s new order notice. A former employee’s address or an old shared mailbox can explain why orders keep coming in while the packing team hears nothing.",
            "expanded": false
          },
          {
            "id": "help-a-buyer-was-charged-and-has-no-confirmation",
            "heading": "A buyer was charged and has no confirmation",
            "copy": "Check the order and payment records before asking anyone to pay again. If they agree, confirm the buyer’s address privately and trace that order’s email. A missing receipt alone tells you very little about the charge.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Which event should have sent it?",
        "items": [
          {
            "id": "help-the-invoice-never-arrived",
            "heading": "The invoice never arrived",
            "copy": "Was someone supposed to send an invoice manually, or did the customer expect an automatic receipt? Check the order notes for the action the team actually took before changing general mail settings.",
            "expanded": true
          },
          {
            "id": "help-the-completed-order-email-is-missing",
            "heading": "The completed order email is missing",
            "copy": "Compare a shipped order with the status recorded in WooCommerce. A fulfillment tool may mark a shipment as sent while the store still shows the order as processing. That difference matters for the completion message.",
            "expanded": false
          },
          {
            "id": "help-the-processing-email-is-missing",
            "heading": "The processing email is missing",
            "copy": "Look at the sequence of statuses immediately after payment. If the order moved straight to completed, check which message the customer should receive for that product before treating it as a delivery failure.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "A payment appears on the buyer’s side but the store has no matching order.",
        "text": "Troubleshoot a failed checkout",
        "href": "/services/woocommerce-checkout-error-fix/",
        "title": "Explore WooCommerce checkout support"
      },
      {
        "context": "Account messages and contact form notices have also stopped arriving.",
        "text": "Investigate other missing WordPress emails",
        "href": "/services/wordpress-email-delivery/",
        "title": "Explore WordPress email delivery"
      },
      {
        "href": "/fix-notes/repaired-form-mail-routing-and-customer-confirmation-mapping/",
        "title": "See how customer and staff form emails were separated in the project notes",
        "context": "In a quote form repair, I checked the owner notification and customer address mapping separately. The send log alone couldn’t establish inbox receipt.",
        "text": "See how customer and staff form emails were separated"
      }
    ]
  },
  "wordpress-email-delivery": {
    "label": "WordPress email delivery",
    "heading": "Where does WordPress email stop?",
    "intro": "Pick one missing message and one that arrived. The difference can tell us whether to start with a plugin, the sending account or the receiving mailbox.",
    "groups": [
      {
        "heading": "Sending from the site",
        "items": [
          {
            "id": "help-wordpress-has-stopped-sending-emails",
            "heading": "WordPress has stopped sending emails",
            "copy": "Compare a registration message with an inquiry from the website. If both disappear, I look at the sending method they share. If only the inquiry is missing, the form’s notification settings are a better starting point.",
            "expanded": true
          },
          {
            "id": "help-set-up-wp-mail-smtp",
            "heading": "Set up WP Mail SMTP",
            "copy": "Which mailbox should visitors recognize, and which provider is allowed to send for it? I check the sender and reply address separately. After setup, a useful test includes a real site action and a reply to the message it generates.",
            "expanded": false
          },
          {
            "id": "help-the-wp-mail-smtp-test-email-fails",
            "heading": "The WP Mail SMTP test email fails",
            "copy": "Keep the error wording and time of the attempt. Remove mailbox names and account details. A rejected sender calls for a different check than a connection that never reached the provider.",
            "expanded": false
          },
          {
            "id": "help-microsoft-365-rejects-the-message",
            "heading": "Microsoft 365 rejects the message",
            "copy": "Tell me whether WordPress sends as an individual or a shared mailbox. The Microsoft 365 administrator can confirm whether the connected account has permission to send as that address.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Failures limited to certain recipients",
        "items": [
          {
            "id": "help-messages-go-missing-in-gmail",
            "heading": "Messages go missing in Gmail",
            "copy": "Compare one Gmail delivery with a message sent to another provider at the same time. If the sender received a rejection, the reason in that notice is more useful than a screenshot of an empty inbox.",
            "expanded": true
          },
          {
            "id": "help-only-addresses-on-your-own-domain-fail",
            "heading": "Only addresses on your own domain fail",
            "copy": "If mail reaches an outside inbox but misses the office, check where the website host delivers mail for your domain. An old local mailbox can still be involved after the team moves to another provider.",
            "expanded": false
          },
          {
            "id": "help-new-users-miss-the-registration-email",
            "heading": "New users miss the registration email",
            "copy": "Does the account exist in WordPress? If it does, compare the welcome message with a password reset for a test account. A membership plugin may handle the first message separately.",
            "expanded": false
          },
          {
            "id": "help-an-administrator-is-missing-a-notice",
            "heading": "An administrator is missing a notice",
            "copy": "Identify the notice first. Confirming a change of site email and notifying the current administrator about a new user are different actions. Check which address each one was meant to reach.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "The form itself shows an error or fails before it records the inquiry.",
        "text": "Repair a WordPress contact form",
        "href": "/services/contact-form-not-working-wordpress/",
        "title": "Explore WordPress form repair"
      },
      {
        "context": "Only the store’s order notifications are missing. Account messages still arrive.",
        "text": "Trace missing WooCommerce receipts",
        "href": "/services/woocommerce-emails-not-sending/",
        "title": "Explore WooCommerce email troubleshooting"
      },
      {
        "href": "/fix-notes/fixed-contact-form-email-delivery-authenticated-sending/",
        "title": "See a form email delivery repair in the project notes",
        "context": "This form failed on submission. I tested an authenticated sending route and checked that the public form could submit successfully afterward.",
        "text": "See a form email delivery repair"
      }
    ]
  },
  "shopify-migration-services": {
    "label": "Shopify store migration planning",
    "heading": "What changes when you move to Shopify?",
    "intro": "A customer may have an order in progress, a saved link to a product and a gift card balance on the day you change stores. Pick a few examples like those before deciding what the move needs to cover.",
    "groups": [
      {
        "heading": "Plan the switch",
        "items": [
          {
            "id": "help-decide-what-has-to-work-on-opening-day",
            "heading": "Decide what has to work on opening day",
            "copy": "Start with the catalog, active orders and customer access. Some history may only need to stay available to staff. I can review a redacted sample and separate the data transfer from the theme work, redirects and app replacements.",
            "expanded": true
          },
          {
            "id": "help-migrate-from-woocommerce-to-shopify",
            "heading": "Migrate from WooCommerce to Shopify",
            "copy": "Choose a product with variations and an order that hasn’t shipped. Map the options and quantities, then decide where the team will fulfill that order. Check the last transactions on the old store before the new one starts taking payments.",
            "expanded": false
          },
          {
            "id": "help-connect-or-transfer-the-domain",
            "heading": "Connect or transfer the domain",
            "copy": "Pointing the storefront at Shopify and transferring your domain registration are separate decisions. Identify who manages DNS and business email before any switch. Keep a copy of the existing records and agree on a way back.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Bring over the pages people use",
        "items": [
          {
            "id": "help-squarespace-products-and-collections",
            "heading": "Squarespace products and collections",
            "copy": "Which collection links do you still use in email or ads? Match them to their Shopify destinations and check the image order and variant selection on a sample product before moving the rest.",
            "expanded": true
          },
          {
            "id": "help-moving-a-wix-store",
            "heading": "Moving a Wix store",
            "copy": "Pick a product that uses custom choices, a discount or a booking feature. If part of the purchase depends on a Wix app, we need to identify its replacement and cost before agreeing on the move.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "Products are already in Shopify and the remaining work is how the theme displays them.",
        "text": "Shopify theme and Liquid changes",
        "href": "/services/shopify-liquid-support/",
        "title": "Explore Shopify Liquid support"
      },
      {
        "context": "The new store will run on WooCommerce and the source file comes from Shopify.",
        "text": "Moving products into WooCommerce",
        "href": "/services/woocommerce-product-import/",
        "title": "Explore WooCommerce catalog imports"
      },
      {
        "href": "/fix-notes/redesigned-shopify-collection-page-in-draft-theme/",
        "title": "See a Shopify collection redesign in a draft theme in the project notes",
        "context": "A draft theme review caught a collection handle mismatch before launch. The work note covers the collection layout and preview checks.",
        "text": "See a Shopify collection redesign in a draft theme"
      }
    ]
  },
  "wordpress-redirect-loops": {
    "label": "WordPress redirect troubleshooting",
    "heading": "Where does WordPress start sending you in circles?",
    "intro": "The first useful clue is the address that repeats. Copy the public path and tell me whether the loop starts before sign-in, after sign-in or only on one page. Remove private query strings and sign-in links.",
    "groups": [
      {
        "heading": "Read the pattern",
        "items": [
          {
            "id": "help-wordpress-keeps-returning-to-the-login-screen",
            "heading": "WordPress keeps returning to the login screen",
            "copy": "Can visitors still read the site? If so, I compare your sign-in address with the one WordPress sends you back to. A change of hostname can affect where the browser keeps the login session.",
            "expanded": true
          },
          {
            "id": "help-the-address-switches-between-http-and-https",
            "heading": "The address switches between HTTP and HTTPS",
            "copy": "The site, the host and a proxy can each redirect a visitor. I trace the first jump back to HTTP and check which service made that decision before changing a rule.",
            "expanded": false
          },
          {
            "id": "help-just-one-site-loops-on-a-multisite-network",
            "heading": "Just one site loops on a multisite network",
            "copy": "Compare the affected site with a working one on the same network. Include the public domain and the path where the loop begins. A network-wide change could disturb the sites that still work.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Trace the last change",
        "items": [
          {
            "id": "help-the-loop-started-after-a-migration",
            "heading": "The loop started after a migration",
            "copy": "Old and new servers may both have rules for the same address. I compare the two sets of redirects and check which host is answering before deciding where to correct the loop.",
            "expanded": true
          },
          {
            "id": "help-the-site-address-changed",
            "heading": "The site address changed",
            "copy": "If the old domain sends people to the new one and the new site sends them back, keep an example of each address. Check the saved site URL alongside the redirect map, including any www change.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "The move is still ahead and you need to pair existing pages with new destinations.",
        "text": "Plan a WordPress migration",
        "href": "/services/wordpress-migration-services/",
        "title": "Explore WordPress migration planning"
      },
      {
        "context": "More than one site or hostname started behaving differently after a hosting change.",
        "text": "Hosting and DNS support",
        "href": "/services/security-hosting-reliability/",
        "title": "Explore Website hosting and reliability"
      },
      {
        "href": "/fix-notes/implemented-redirect-map-for-reported-broken-urls/",
        "title": "See a redirect map for broken links in the project notes",
        "context": "For a list of broken URLs, I kept the existing rules, resolved unclear destinations and tested groups of similar addresses after the changes.",
        "text": "See a redirect map for broken links"
      }
    ]
  },
  "wordpress-403-forbidden": {
    "label": "WordPress 403 troubleshooting",
    "heading": "What does the 403 stop you from doing?",
    "intro": "A 403 means a request was refused. The next useful detail is which request. Note the time, page and action that failed so the site owner or host can match it to a record.",
    "groups": [
      {
        "heading": "Identify the affected action",
        "items": [
          {
            "id": "help-visitors-see-403-forbidden",
            "heading": "Visitors see 403 Forbidden",
            "copy": "Does the homepage open while a particular page fails? Compare the public addresses and note whether the problem affects everyone or only a signed-in role. That narrows the investigation before anyone changes access.",
            "expanded": true
          },
          {
            "id": "help-the-dashboard-refuses-access",
            "heading": "The dashboard refuses access",
            "copy": "Tell me if the login screen loads and whether the error appears immediately after sign-in or only on one admin screen. A user who can edit a post but cannot open settings may simply have a different role.",
            "expanded": false
          },
          {
            "id": "help-elementor-opens-but-saving-fails",
            "heading": "Elementor opens but saving fails",
            "copy": "Keep a copy of your unsaved text. Record whether preview, update or both return the error. One page failing to save gives us a different starting point from an editor that never loads.",
            "expanded": false
          },
          {
            "id": "help-an-image-returns-a-403",
            "heading": "An image returns a 403",
            "copy": "Compare the file address for a missing image with a working image on the same page. A thumbnail can still load while the larger version fails. Include which size is missing.",
            "expanded": false
          },
          {
            "id": "help-the-error-page-mentions-cloudflare",
            "heading": "The error page mentions Cloudflare",
            "copy": "If the screen shows a request reference or Ray ID, keep it with the timestamp and time zone. The site owner can use that information to check where the refusal occurred and keep unrelated protections in place.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "context": "The editor fails with a different message or a blank screen.",
        "text": "Other WordPress errors",
        "href": "/services/wordpress-troubleshooting/",
        "title": "Explore WordPress troubleshooting"
      },
      {
        "context": "The host needs to review an access event or a broader interruption.",
        "text": "Hosting and website security help",
        "href": "/services/security-hosting-reliability/",
        "title": "Explore Website hosting and reliability"
      },
      {
        "href": "/fix-notes/allowed-form-embed-wordpress-security-without-broad-bypass/",
        "title": "See a form access issue traced to a firewall rule in the project notes",
        "context": "In this case a form editor received a 403. The repair was limited to the affected form action, with the rest of the protection left in place.",
        "text": "See a form access issue traced to a firewall rule"
      }
    ]
  },
  "shopify-liquid-support": {
    "tip": "Before changing a shared template, pick a second product that should stay as it is. Compare both products in the draft theme, including the item that lands in the cart. If the option itself is missing from the catalog, check the transfer first.",
    "label": "Shopify Liquid support",
    "heading": "Which part of the Shopify theme needs to change?",
    "intro": "Pick one product or collection I can use as a test. If the change should appear on only a few pages, tell me which other pages share the layout and need to stay as they are.",
    "groups": [
      {
        "heading": "Products, collections and the cart",
        "items": [
          {
            "id": "help-shopify-product-page-customization",
            "heading": "Shopify product page customization",
            "copy": "Suppose a shopper picks a blue jacket in medium. The photo and price should match that choice, and the cart should contain the same size and color. I check that whole sequence when changing a product template.",
            "expanded": true
          },
          {
            "id": "help-a-custom-collection-template",
            "heading": "A custom collection template",
            "copy": "A seasonal collection might need a banner and buying guide above the products. A separate template lets the team edit that content while keeping ordinary collections compact. Check filters and sorting on both layouts.",
            "expanded": false
          },
          {
            "id": "help-changes-to-the-cart-page",
            "heading": "Changes to the cart page",
            "copy": "If you need a gift note, decide whether it belongs to one item or the whole order. A useful test changes quantities, returns to the cart and checks that the right note survives through checkout.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Theme choices and shared areas",
        "items": [
          {
            "id": "help-customizing-the-dawn-theme",
            "heading": "Customizing the Dawn theme",
            "copy": "Share the Dawn version and the section you want to change. I check what the editor already supports before quoting code changes. A draft theme gives you a place to try the controls on desktop and mobile.",
            "expanded": false
          },
          {
            "id": "help-what-affects-the-cost-of-a-custom-shopify-theme",
            "heading": "What affects the cost of a custom Shopify theme?",
            "copy": "Changing a single section takes a different estimate from designing product, collection and cart templates together. The number of unique layouts, editor controls and app dependencies matters more than the number of products.",
            "expanded": false
          },
          {
            "id": "help-header-navigation",
            "heading": "Header navigation",
            "copy": "For a new menu, show me the longest label and the deepest category. On a phone, a shopper should be able to open that branch, go back and still reach the cart.",
            "expanded": false
          },
          {
            "id": "help-footer-links-and-signups",
            "heading": "Footer links and signups",
            "copy": "Which links should your team be able to change? I check the policy links and newsletter form on both short and long pages. Then I check how they fit on a phone.",
            "expanded": false
          },
          {
            "id": "help-shopify-email-templates",
            "heading": "Shopify email templates",
            "copy": "Order emails can need their own edits even when the storefront already has the right branding. Choose the message first, then review a sample with a discount, a long product name and a working order link.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Move a store to Shopify",
        "href": "/services/shopify-migration-services/",
        "title": "Explore Shopify store migration planning"
      },
      {
        "text": "Investigate a drop in store conversions",
        "href": "/services/ecommerce-support/",
        "title": "Explore Ecommerce support"
      }
    ]
  },
  "contact-form-not-working-wordpress": {
    "tip": "Give a test entry a distinctive subject and note the time. If the office alert arrives but the visitor confirmation doesn’t, trace those two notifications separately. If the editor refuses to save your changes, record the error before trying another mail setting.",
    "label": "WordPress form repair",
    "heading": "Which WordPress form stopped sending email?",
    "intro": "A visitor can see a thank-you message while your team gets nothing. If the form keeps entries, look for one at the time of the inquiry. Then use the plugin name to narrow the next check.",
    "groups": [
      {
        "heading": "Notification settings by plugin",
        "items": [
          {
            "id": "help-contact-form-7",
            "heading": "Contact Form 7",
            "copy": "In the Mail tab, compare the recipient with the inbox your team monitors. The sender should be an address your site can send from. Put the visitor’s address in Reply-To so a response goes back to the person who asked.",
            "expanded": true
          },
          {
            "id": "help-wpforms",
            "heading": "WPForms",
            "copy": "If you have a saved entry, compare the choices in it with the rules for each notification. An inquiry about repairs might take a different route from an estimate request, even on the same form.",
            "expanded": false
          },
          {
            "id": "help-elementor-forms",
            "heading": "Elementor forms",
            "copy": "Check what follows submission. A redirect can show the thank-you page even when the email action is missing or points to an old recipient. Identify the form on the published page, especially if a popup contains another copy.",
            "expanded": false
          },
          {
            "id": "help-gravity-forms",
            "heading": "Gravity Forms",
            "copy": "Compare the entry with the event that starts the notification. A message tied to payment completion may wait after the entry is saved. Check any conditions on that message before changing the mail service.",
            "expanded": false
          },
          {
            "id": "help-divi-contact-forms",
            "heading": "Divi contact forms",
            "copy": "If the message arrives empty, compare the field IDs with the placeholders in the message pattern. If nothing arrives, check the recipient saved in the live module first.",
            "expanded": false
          },
          {
            "id": "help-forminator",
            "heading": "Forminator",
            "copy": "Look for the submission if storage is enabled, then check which email notification its answers qualify for. Include the form name if several pages use similar forms.",
            "expanded": false
          },
          {
            "id": "help-ninja-forms",
            "heading": "Ninja Forms",
            "copy": "Check which email action sends the staff alert. A field containing the visitor’s email belongs on a customer reply, while the alert needs a route to the team handling inquiries.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Troubleshoot site-wide WordPress email",
        "href": "/services/wordpress-email-delivery/",
        "title": "Explore WordPress email delivery"
      },
      {
        "text": "Investigate a 403 while saving a form",
        "href": "/services/wordpress-403-forbidden/",
        "title": "Explore WordPress 403 troubleshooting"
      }
    ]
  },
  "woocommerce-checkout-error-fix": {
    "tip": "Keep the payment reference and the order status together in your own records. If both show the purchase succeeded and only the confirmation is missing, move on to the notification check before asking the buyer to try again.",
    "label": "WooCommerce checkout support",
    "heading": "When WooCommerce checkout fails for only some buyers",
    "intro": "The quickest way to narrow a checkout issue is to compare one cart that works with one that fails. Keep the products the same while you change a single condition in a test store.",
    "groups": [
      {
        "heading": "Payments and wallets",
        "items": [
          {
            "id": "help-stripe-shows-a-payment-problem",
            "heading": "Stripe shows a payment problem",
            "copy": "If a customer sees an error after paying, compare the WooCommerce order with the Stripe payment status before anyone tries again. A successful charge paired with a pending order calls for a check of the payment update reaching the store.",
            "expanded": true
          },
          {
            "id": "help-apple-pay-fails-while-cards-work",
            "heading": "Apple Pay fails while cards work",
            "copy": "Does the Apple Pay button disappear or does the payment fail after the wallet opens? Include the device, browser and page where it happens. I compare the wallet path with an ordinary card checkout using an agreed test setup.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Shipping and coupons",
        "items": [
          {
            "id": "help-a-shipping-zone-misses-an-address",
            "heading": "A shipping zone misses an address",
            "copy": "Try two sample postal codes on different sides of the delivery boundary. Check which zone each matches and whether that zone offers the expected method. An overlapping region can make a valid address look unsupported.",
            "expanded": false
          },
          {
            "id": "help-one-shipping-class-changes-the-rate",
            "heading": "One shipping class changes the rate",
            "copy": "Compare a basket with a standard item, one with a bulky item and a mixed basket. Tell me how the combined charge should work so I can check the calculation against your shipping rules.",
            "expanded": false
          },
          {
            "id": "help-the-coupon-applies-but-shipping-stays-on-the-order",
            "heading": "The coupon applies but shipping stays on the order",
            "copy": "A discount and free shipping can have different conditions. Check the method available in that zone and whether the coupon qualifies. Test the basket just above and just below any minimum spend.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Find a missing order email",
        "href": "/services/woocommerce-emails-not-sending/",
        "title": "Explore WooCommerce email troubleshooting"
      },
      {
        "text": "WooCommerce store changes",
        "href": "/services/woocommerce-support/",
        "title": "WooCommerce store changes from The Web Guy"
      }
    ]
  },
  "ecommerce-support": {
    "tip": "When a drop starts on the day a catalog changes, compare an affected product with one left untouched. Follow the same size, price and stock count through to the cart. That comparison helps separate an import mistake from a checkout problem.",
    "label": "Ecommerce support",
    "heading": "Where are Shopify shoppers dropping out?",
    "intro": "A low conversion rate can come from several different problems. I start by checking whether a completed order appears in the report you’re using.",
    "groups": [
      {
        "heading": "Follow a purchase from product to receipt",
        "items": [
          {
            "id": "help-orders-and-analytics-disagree",
            "heading": "Orders and analytics disagree",
            "copy": "Compare paid orders and purchase events for the same dates and time zone. If orders are steady while reported purchases fall, look at event collection and consent behavior before redesigning the storefront.",
            "expanded": true
          },
          {
            "id": "help-shopify-conversion-rate-optimization",
            "heading": "Shopify conversion rate optimization",
            "copy": "Choose a product with traffic and compare the steps people take on mobile and desktop. If shoppers pick a size but rarely add it to the cart, test the selector and button together. One change at a time makes the result easier to interpret.",
            "expanded": false
          },
          {
            "id": "help-shopify-checkout-optimization",
            "heading": "Shopify checkout optimization",
            "copy": "If shoppers reach checkout and leave after entering an address, try that delivery region with a sample cart. I check shipping options and costs first, then confirm which checkout changes your plan and apps allow.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Import a WooCommerce catalog",
        "href": "/services/woocommerce-product-import/",
        "title": "Explore WooCommerce catalog imports"
      },
      {
        "text": "Plan a Shopify migration",
        "href": "/services/shopify-migration-services/",
        "title": "Explore Shopify store migration planning"
      },
      {
        "text": "Review product feed problems",
        "href": "/skills/google-merchant-center-product-data/",
        "title": "Explore Google Merchant Center product data"
      }
    ]
  },
  "google-merchant-center-product-data": {
    "tip": "When an imported price looks wrong, compare the same item in the supplier file, store and feed. The first place the value changes tells you which update to investigate. Match the currency and variation before comparing amounts.",
    "label": "Google Merchant Center product data",
    "heading": "A Shopify listing and a Merchant Center notice need different checks",
    "intro": "Start with the exact wording in Merchant Center. It matters whether the issue affects one variant, a group of products or the entire account.",
    "groups": [
      {
        "heading": "Product information and account notices",
        "items": [
          {
            "id": "help-trace-a-shopify-product-through-the-google-shopping-feed",
            "heading": "Trace a Shopify product through the Google Shopping feed",
            "copy": "Pick a variant with its own price or stock level. Compare its item ID, submitted values and landing page with the option a shopper actually sees selected. A sale price on another variant can make a quick visual check misleading.",
            "expanded": true
          },
          {
            "id": "help-an-account-suspension-mentions-misrepresentation",
            "heading": "An account suspension mentions misrepresentation",
            "copy": "Keep the notice and review the business identity, contact information, returns and costs shown through checkout. I can scope website or feed corrections where the information conflicts. Google decides whether to reinstate the account.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Ecommerce store support",
        "href": "/services/ecommerce-support/",
        "title": "Explore Ecommerce support"
      },
      {
        "text": "Shopify product template changes",
        "href": "/services/shopify-liquid-support/",
        "title": "Explore Shopify Liquid support"
      },
      {
        "text": "Check WooCommerce import fields",
        "href": "/services/woocommerce-product-import/",
        "title": "Review WooCommerce product import mapping for SKUs, prices and stock"
      }
    ]
  },
  "security-hosting-reliability": {
    "tip": "For a hosting ticket, include the last time the page worked, the time zone and a second public page that still opens. If the problem started during a move, mention whether the new address repeats or stops with a refusal. Those leave different records for support to check.",
    "label": "Website hosting and reliability",
    "heading": "What changed before the site stopped working?",
    "intro": "A missing domain, an unreadable database and a browser warning need different information. The exact message helps me identify who can investigate it.",
    "groups": [
      {
        "heading": "Recovery and secure connections",
        "items": [
          {
            "id": "help-wordpress-reports-database-corruption",
            "heading": "WordPress reports database corruption",
            "copy": "Keep the affected installation and the last known good backup separate. Before restoring anything, identify orders, inquiries or posts added since that backup. A recovery plan needs to account for those newer records.",
            "expanded": true
          },
          {
            "id": "help-the-browser-shows-dns-probe-finished-nxdomain",
            "heading": "The browser shows DNS_PROBE_FINISHED_NXDOMAIN",
            "copy": "Compare the address with and without www. If just one fails, note which one and who manages DNS. The browser needs to find the correct host before WordPress can serve the page.",
            "expanded": false
          },
          {
            "id": "help-mixed-content-after-a-switch-to-https",
            "heading": "Mixed content after a switch to HTTPS",
            "copy": "The page can open securely while an old image or script still points to HTTP. I trace the request back to its template, saved content or external provider, then check the page again for missing features.",
            "expanded": false
          },
          {
            "id": "help-the-browser-says-your-connection-is-not-private",
            "heading": "The browser says your connection is not private",
            "copy": "Stop before entering any information. Send the public hostname and error wording, including whether the warning is on the main site or a subdomain. I check which certificate that address presents.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Plan a WordPress host change",
        "href": "/services/wordpress-migration-services/",
        "title": "Explore WordPress migration planning"
      },
      {
        "text": "Resolve a redirect loop",
        "href": "/services/wordpress-redirect-loops/",
        "title": "Explore WordPress redirect troubleshooting"
      },
      {
        "text": "Check a 403 access error",
        "href": "/services/wordpress-403-forbidden/",
        "title": "Explore WordPress 403 troubleshooting"
      }
    ]
  },
  "wordpress-troubleshooting": {
    "tip": "Save the exact wording of the first error. If you can view the page, edit it and save successfully but never receive the expected notice, follow the message next. A refusal during the save needs a different check from a missing email afterward.",
    "label": "WordPress troubleshooting",
    "heading": "What were you doing when WordPress failed?",
    "intro": "If you can still open part of the site, tell me which action fails first. A public page that loads while the editor times out gives me a place to start.",
    "groups": [
      {
        "heading": "Site outages and updates",
        "items": [
          {
            "id": "help-the-site-broke-after-a-php-upgrade",
            "heading": "The site broke after a PHP upgrade",
            "copy": "Include the last working PHP version, the new one and the first page that failed. A compatible test copy lets me check the theme and plugins before changing the live environment.",
            "expanded": true
          },
          {
            "id": "help-502-bad-gateway",
            "heading": "502 Bad Gateway",
            "copy": "If the public site and dashboard both show a 502, record when it started and whether it clears between attempts. The host can compare that time with failures between the web server and the application.",
            "expanded": false
          },
          {
            "id": "help-503-service-unavailable",
            "heading": "503 Service Unavailable",
            "copy": "Check whether a planned update or a host incident was underway. If the error keeps returning after the work ended, note the pattern and which pages are affected.",
            "expanded": false
          },
          {
            "id": "help-504-gateway-timeout",
            "heading": "504 Gateway Timeout",
            "copy": "A timeout that appears only when saving a large page or exporting a report points to a specific task. Include how long the task ran and whether the change appeared afterward. Repeating it could run the same job twice.",
            "expanded": false
          },
          {
            "id": "help-wordpress-stays-in-scheduled-maintenance",
            "heading": "WordPress stays in scheduled maintenance",
            "copy": "A brief maintenance screen during an update can be expected. If the message persists, identify the last update in progress and whether the dashboard still opens before attempting another update.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Uploads and installation errors",
        "items": [
          {
            "id": "help-413-request-entity-too-large",
            "heading": "413 Request Entity Too Large",
            "copy": "If a small file uploads and a larger one fails, note both file sizes. The limit may sit at the host or a proxy before WordPress sees the file.",
            "expanded": false
          },
          {
            "id": "help-failed-to-write-file-to-disk",
            "heading": "Failed to write file to disk",
            "copy": "Check whether a second, small image also fails. I compare storage availability with the folder WordPress is trying to use and check for a recent hosting change.",
            "expanded": false
          },
          {
            "id": "help-missing-a-temporary-folder",
            "heading": "Missing a temporary folder",
            "copy": "An upload needs somewhere to land before it reaches the media library. If this error started after moving hosts, the server’s temporary storage location is worth checking first.",
            "expanded": false
          },
          {
            "id": "help-installation-failed-because-wordpress-could-not-create-a-directory",
            "heading": "Installation failed because WordPress could not create a directory",
            "copy": "Copy the folder name from the error and say whether the install was for a plugin or theme. I check the destination and available space before making any permission changes.",
            "expanded": false
          },
          {
            "id": "help-destination-folder-already-exists",
            "heading": "Destination folder already exists",
            "copy": "An earlier installation may have left files behind. Identify the installed version and any custom changes before replacing the folder. Deleting it immediately could remove work you need.",
            "expanded": false
          },
          {
            "id": "help-the-link-you-followed-has-expired",
            "heading": "The link you followed has expired",
            "copy": "Did the message appear after uploading a theme or after leaving the editor open? Preserve unsaved work and note the package size or time away. Those details help distinguish a failed upload from an expired session.",
            "expanded": false
          }
        ]
      },
      {
        "heading": "Publishing and editing",
        "items": [
          {
            "id": "help-a-scheduled-post-missed-its-publication-time",
            "heading": "A scheduled post missed its publication time",
            "copy": "Compare the time shown in WordPress with the time you expected in your location. If they agree, check whether other scheduled tasks ran and whether a manual post publishes correctly.",
            "expanded": false
          },
          {
            "id": "help-a-published-page-returns-a-404",
            "heading": "A published page returns a 404",
            "copy": "Open the published address in a signed-out window and compare it with the link in the menu. If several pages fail together, the common permalink rules deserve a closer look.",
            "expanded": false
          },
          {
            "id": "help-divi-says-your-save-has-failed",
            "heading": "Divi says your save has failed",
            "copy": "Copy your unsaved changes first. Tell me whether the failure affects one layout or every edit and whether a smaller change on a test copy saves successfully.",
            "expanded": false
          },
          {
            "id": "help-an-elementor-update-failed",
            "heading": "An Elementor update failed",
            "copy": "Record which update stopped and the versions still shown for Elementor and Pro, if installed. If the update finished but the page looks wrong, include the public URL and the affected section.",
            "expanded": false
          }
        ]
      }
    ],
    "links": [
      {
        "text": "Trace a WordPress redirect loop",
        "href": "/services/wordpress-redirect-loops/",
        "title": "Explore WordPress redirect troubleshooting"
      },
      {
        "text": "Investigate a WordPress 403",
        "href": "/services/wordpress-403-forbidden/",
        "title": "Explore WordPress 403 troubleshooting"
      },
      {
        "text": "Check WordPress email delivery",
        "href": "/services/wordpress-email-delivery/",
        "title": "Explore WordPress email delivery"
      }
    ]
  }
};
