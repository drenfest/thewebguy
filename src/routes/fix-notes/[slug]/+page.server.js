import { error } from "@sveltejs/kit";
import { relatedWork } from "$lib/server/related-work.js";
import { fixNoteMap, fixNoteUrl, serviceUrl } from "$lib/data/content.js";

// Keep the reader's next step separate from the historical work and billing record.
const nextSteps = {
  "migrated-site-content-between-domains-without-rebuild": [
    "If the whole site is changing hosts, use the ", "wordpress-migration-services",
    "WordPress migration checklist", " to account for forms, old links and edits made during the move."
  ],
  "corrected-repetitive-shopify-collection-titles": [
    "Moving a catalog to WooCommerce? Check ", "woocommerce-product-import",
    "how to map product import fields", " before a supplier update replaces titles you’ve already edited."
  ],
  "repaired-form-mail-routing-and-customer-confirmation-mapping": [
    "For a store where the team gets the order but the buyer misses the receipt, ", "woocommerce-emails-not-sending",
    "trace the WooCommerce customer notification", " separately from the staff alert."
  ],
  "fixed-contact-form-email-delivery-authenticated-sending": [
    "If password resets and form alerts both go missing, ", "wordpress-email-delivery",
    "check the WordPress email delivery path", " from the original action to the receiving inbox."
  ],
  "redesigned-shopify-collection-page-in-draft-theme": [
    "When collections are moving from another platform, include campaign links and product options in your ", "shopify-migration-services",
    "Shopify migration plan", " before you switch the domain."
  ],
  "implemented-redirect-map-for-reported-broken-urls": [
    "If a replacement address takes you back to the old one, ", "wordpress-redirect-loops",
    "compare the steps in a WordPress redirect loop", " before adding another redirect."
  ],
  "allowed-form-embed-wordpress-security-without-broad-bypass": [
    "If an authorized editor can open a page but can’t save it, use the ", "wordpress-403-forbidden",
    "WordPress 403 access checklist", " to document the refused action for the site owner or host."
  ]
};

export function load({ params }) {
  const note = fixNoteMap[params.slug];
  if (!note) {
    throw error(404, "Web Fix not found");
  }

  const step = nextSteps[params.slug];
  if (step) {
    const [before, slug, text, after] = step;
    return { note, nextStep: [before, { text, href: serviceUrl(slug), title: text }, after] };
  }

  const example = relatedWork[note.slug];
  const target = example && fixNoteMap[example.slug];
  if (!target) return { note, nextStep: null };

  const link = { text: example.text, href: fixNoteUrl(target.slug), title: `Read the Web Fix: ${target.title}` };
  return { note, nextStep: [example.before, link, example.after] };
}
