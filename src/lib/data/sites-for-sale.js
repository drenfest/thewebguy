import { updates } from "./editorial-updates.js";
export function siteForSaleUrl(slug) {
  return `/sites-for-sale/${slug}/`;
}

// Live Search Console CSV export captured September 30, 2026.
// Totals are summed from Chart.csv, not the privacy-filtered query table.
// Average position is the aggregate displayed by Search Console.
// Local source: reports/demo-snapshots/2026-09-30/
const hammernestSearchSnapshot = {
  property: "sc-domain:hammernest.net",
  searchType: "Web",
  capturedDate: "2026-09-30",
  capturedLabel: "September 30, 2026",
  startDate: "2026-09-01",
  endDate: "2026-09-28",
  periodLabel: "September 1–28, 2026 · 28 days",
  clicks: 5,
  impressions: 1844,
  averagePosition: 25.8
};

const hammernestImpressions = hammernestSearchSnapshot.impressions.toLocaleString("en-US");
const hammernestCtr = `${(100 * hammernestSearchSnapshot.clicks / hammernestSearchSnapshot.impressions).toFixed(2)}%`;
const hammernestAskingPrice = "Early acquisition from $4,800";

// Search Console report read December 10, 2026. Impressions and CTR are
// the rounded values displayed by the report, not inferred exact totals.
const roofKingSearchSnapshot = {
  property: "sc-domain:roofkingco.com",
  searchType: "Web",
  capturedDate: "2026-12-10",
  capturedLabel: "December 10, 2026",
  startDate: "2026-11-11",
  endDate: "2026-12-08",
  periodLabel: "November 11–December 8, 2026 · 28 days",
  clicks: 98,
  impressionsDisplay: "64.6K",
  ctrDisplay: "0.2%",
  averagePosition: 22.4
};

export const sitesForSale = [
  {
    slug: "hammernest-handyman",
    name: "HammerNest Handyman",
    shortName: "HammerNest",
    type: "Local-service website",
    category: "WordPress",
    status: "In Progress",
    statusSlug: "in-progress",
    isAvailable: true,
    askingPrice: hammernestAskingPrice,
    liveUrl: "https://hammernest.net/",
    liveLabel: "Visit Live Site",
    market: "Freeport, IL and nearby handyman market",
    availabilityNote: "Live on hammernest.net and available for acquisition, with a dated Search Console snapshot showing its early search visibility.",
    cardSummary: "A live handyman brand with service hubs, local pages, estimate intake, CRM tracking, and a real public launch already in place.",
    heroSummary:
      "A complete local handyman website asset built to become a lead-generation system, not just a brochure. The sale includes the structure, content depth, CRM intake, tracking layer, and technical base that would normally take a buyer weeks to assemble from scratch.",
    screenshots: [
      {
        src: "/images/sites-for-sale/hammernest-home-live-fullpage.png",
        width: 1265, height: 9283,
        thumbnail: { src: "/images/sites-for-sale/hammernest-home-card.webp", width: 1152, height: 648 },
        preview: { src: "/images/sites-for-sale/hammernest-home-preview.avif", width: 608, height: 4462 },
        alt: "HammerNest homepage with home repair services and an estimate request form",
        label: "Live homepage screenshot"
      },
      {
        src: "/images/sites-for-sale/hammernest-estimate-live-fullpage.png",
        width: 1265, height: 8333,
        preview: { src: "/images/sites-for-sale/hammernest-estimate-preview.avif", width: 608, height: 4005 },
        alt: "HammerNest estimate page with options to start a repair request or browse services",
        label: "Live estimate page screenshot"
      }
    ],
    badges: ["Single-sale asset", "CRM included", "UTM tracking", "Local SEO structure"],
    quickStats: [
      ["Core pages", "12"],
      ["Service pages", "18"],
      ["Area pages", "12"],
      ["Problem pages", "10"],
      ["Custom blocks", "20"],
      ["Status", "In Progress"]
    ],
    lighthouse: {
      performance: 98,
      accessibility: 100,
      bestPractices: 100,
      seo: 100,
      source: "Live desktop Lighthouse CLI run on hammernest.net on July 24, 2026."
    },
    searchConsole: {
      label: "Search Console",
      value: `${hammernestImpressions} impressions · ${hammernestSearchSnapshot.clicks} clicks`,
      detail: "Google web search totals for hammernest.net. These are search impressions and clicks, not verified leads or customers. This is a saved snapshot of early search visibility, not a continuously updating report.",
      snapshot: hammernestSearchSnapshot,
      metrics: [
        ["Search clicks", String(hammernestSearchSnapshot.clicks)],
        ["Impressions", hammernestImpressions],
        ["Click-through rate", hammernestCtr],
        ["Average position", String(hammernestSearchSnapshot.averagePosition)]
      ]
    },
    traffic: {
      label: "Traffic / leads",
      value: "Live, early-stage history",
      detail: "The CRM, tracking, and UTM capture are live, but the listing is not yet using early lead or traffic numbers as sales proof."
    },
    lastOptimizationDate: "July 24, 2026",
    proofBar: [
      ["Asking price", hammernestAskingPrice],
      ["Current state", "In Progress"],
      ["Search impressions · Sep 1–28", hammernestImpressions],
      ["Lead backend", "CRM + local tracking"],
      ["Lighthouse", "98 / 100 / 100 / 100"],
      ["Last optimization", "July 24, 2026"]
    ],
    buyerHook:
      "This is the kind of live asset a local operator, investor, or agency can acquire while the public history is still early and the underlying content depth and lead systems are already done.",
    sections: [
      {
        title: "What makes this saleable",
        items: [
          "Custom WordPress build for a real handyman-service positioning rather than a generic contractor shell.",
          "Service-hub architecture, individual service pages, problem-intent pages, and area pages already mapped and written.",
          "Estimate request flow with thank-you routing, local CRM capture, follow-up fields, and owner notification support.",
          "Tracking layer for UTMs, CTA clicks, phone/text taps, service-card clicks, gallery clicks, and form behavior.",
          "The live homepage and live estimate flow are already public on hammernest.net.",
          "Built to be sold once, then expanded, relocated, or refined after acquisition."
        ]
      },
      {
        title: "Public page architecture",
        items: [
          "Core pages: Home, About, Services, Request Estimate, Service Areas, Projects, Pricing / How Estimates Work, FAQ, Contact, Thank You, Privacy Policy, Terms of Service, and attribution.",
          "Parent service hubs: Handyman Services, Home Repair Services, Property Maintenance, and Small Home Improvement Projects.",
          "Individual services include drywall repair, door repair, deck repair, fence repair, shelving, TV mounting, fixture installs, punch-list work, appliance hookup help, and more.",
          "Problem-first pages cover repair-intent searches such as fixing a broken door, drywall damage, inspection repair lists, small jobs, and same-week repair help.",
          "Area pages already cover a 12-location local market footprint."
        ]
      },
      {
        title: "Backend and systems included",
        items: [
          "Admin-only CRM plugin with lead list, lead detail, notes, status updates, follow-up dates, estimated value fields, and CSV export.",
          "Lead capture includes name, email, phone, contact preference, service requested, urgency, message, photo upload support, source page, landing page, referrer, and UTM fields.",
          "Tracking plugin records local events and can forward into GA4 when configured.",
          "Optimizer plugin support is already part of the project stack.",
          "The seeded page system and reusable editor records make content updates practical after handoff."
        ]
      },
      {
        title: "What the buyer receives",
        items: [
          "Exclusive rights to the HammerNest site asset and its public-facing design system.",
          "The full page library and content structure already built into the project.",
          "The internal linking and local-service architecture already planned into the site.",
          "The estimate intake workflow, CRM backend, and tracking setup already connected into the build.",
          "Transfer help plus follow-up implementation scope for launch, edits, relocation, or expansion."
        ]
      },
      {
        title: "What happens after acquisition",
        items: [
          "Brand, phone, contact details, and target service areas can be updated after transfer.",
          "Additional services, locations, or photo proof can be added as scoped follow-up work.",
          "Search Console history, GA4 history, and live lead history are now starting to compound on the public domain.",
          "The buyer can keep The Web Guy on to monitor, improve, and expand the asset instead of rebuilding it."
        ]
      }
    ]
  },
  {
    slug: "roof-king",
    name: "Roof King & Restoration",
    shortName: "Roof King",
    type: "Roofing and exterior-service website",
    category: "Astro",
    status: "Sold",
    statusSlug: "sold",
    isAvailable: false,
    askingPrice: "$1,000",
    metaTitle: "Roof King: Website Sold for $1,000 | The Web Guy",
    metaDescription: "Roof King website sold for $1,000. Review the Astro build, live screenshots, public page inventory, and dated Lighthouse and Search Console metrics.",
    liveUrl: "https://www.roofkingco.com/",
    liveLabel: "Visit Live Site",
    market: "Columbus and surrounding Ohio service markets",
    availabilityNote: "Sold for $1,000. This is an archive example of a completed website sale and is no longer available for acquisition.",
    cardSummary: "A sold Astro website for roofing and exterior services, with service and product pages, local landing pages, project photography, articles, and inspection-booking links.",
    heroSummary: "Roof King & Restoration brings together a roofing and exterior-service website with a structured service and product catalog, Ohio location pages, project galleries, educational articles, and inspection-booking links. The site sold for $1,000 and remains here as an example of delivered work.",
    screenshots: [
      {
        src: "/images/sites-for-sale/roof-king-homepage.webp",
        width: 1200, height: 9166,
        thumbnail: { src: "/images/sites-for-sale/roof-king-home-card.webp", width: 1152, height: 648 },
        preview: { src: "/images/sites-for-sale/roof-king-home-preview.avif", width: 608, height: 4644 },
        alt: "Roof King homepage featuring roofing and siding services in Columbus, Ohio",
        label: "Live homepage captured December 10, 2026"
      }
    ],
    badges: ["Sold for $1,000", "Astro + Svelte", "Service and product catalog", "Local SEO structure"],
    quickStats: [
      ["Public sitemap URLs", "511"],
      ["Product-section URLs", "309"],
      ["Blog-section URLs", "41"],
      ["Project-section URLs", "16"],
      ["Framework", "Astro + Svelte"],
      ["Status", "Sold"]
    ],
    lighthouse: {
      performance: 86,
      accessibility: 97,
      bestPractices: 100,
      seo: 92,
      source: "Live desktop homepage Lighthouse CLI run on www.roofkingco.com, December 10, 2026. A single lab snapshot, not a sitewide or mobile score."
    },
    searchConsole: {
      label: "Search Console",
      value: "64.6K impressions · 98 clicks",
      detail: "Google web search for the roofkingco.com domain over the stated period. Impressions and CTR use the report's rounded display values. This is a current domain snapshot, not traffic or leads attributable solely to the new build or a measurement taken at the time of sale.",
      snapshot: roofKingSearchSnapshot,
      metrics: [
        ["Search clicks", "98"],
        ["Impressions · rounded", "64.6K"],
        ["Click-through rate · rounded", "0.2%"],
        ["Average position", "22.4"]
      ]
    },
    traffic: {
      label: "Traffic / leads",
      value: "Search visibility recorded; leads not disclosed",
      detail: "The Search Console panel records search activity. Verified website sessions, completed inspection bookings, lead totals and customer revenue are not included in this public snapshot."
    },
    lastOptimizationLabel: "Metrics captured",
    lastOptimizationDate: "December 10, 2026",
    proofBar: [
      ["Sold for", "$1,000"],
      ["Current state", "Sold"],
      ["Public sitemap URLs", "511"],
      ["Search clicks · 28 days", "98"],
      ["Lighthouse · desktop", "86 / 97 / 100 / 92"],
      ["Metrics captured", "December 10, 2026"]
    ],
    buyerHook: "The archive pairs the confirmed $1,000 sale price with current measurements from the public website and its domain search report. Dates and measurement scope are shown beside the metrics.",
    sections: [
      {
        title: "What the website includes",
        items: [
          "An Astro website with Svelte components for interactive features.",
          "Roofing, commercial roofing, storm damage, siding, gutters, windows, decks and insulation service content.",
          "A browsable product catalog and local service-area pages for Ohio markets.",
          "Project photography, educational articles, FAQs and inspection-booking links."
        ]
      },
      {
        title: "Measured page inventory",
        items: [
          "The public sitemap contained 511 URLs when captured on December 10, 2026.",
          "That inventory included 309 product-section URLs, 41 blog-section URLs and 16 project-section URLs.",
          "These are sitemap URL counts, including section hubs where present, rather than counts of unique products, articles or completed jobs.",
          "The private reporting dashboard is outside the public sitemap inventory."
        ]
      },
      {
        title: "Sale and archive status",
        items: [
          "The website sold for $1,000 and is not available for acquisition.",
          "The live screenshot and metrics were captured after the sale and may change as the owner continues to update the website.",
          "A similar website would be a separately scoped project rather than a resale of this asset."
        ]
      }
    ]
  },
  {
    slug: "modemind",
    name: "ModeMind",
    shortName: "ModeMind",
    type: "Private workflow app",
    category: "App",
    status: "Sold",
    statusSlug: "sold",
    isAvailable: false,
    askingPrice: "$5,500",
    liveUrl: "https://modemind.app/",
    liveLabel: "Visit Live App",
    market: "Private local-first productivity product",
    availabilityNote: "Archive example only. The original asset is sold and no longer available for acquisition.",
    metaDescription: "Explore the sold ModeMind app and its operating modes, local storage, timers and exports. See how the product worked at the time of sale.",
    cardSummary: "A sold archive example showing the level of product depth behind these listings: local-first storage, structured operating modes, timers, exports, and private continuity.",
    heroSummary:
      "ModeMind stays in the catalog as proof that the inventory is not limited to brochure sites. It was a private workflow product built around local-first storage, operational modes, timer logic, and continuity between sessions.",
    screenshots: [
      {
        src: "/images/sites-for-sale/modemind-live-fullpage.png",
        width: 1265, height: 712,
        alt: "ModeMind live work mode screen screenshot",
        label: "Live work mode screenshot"
      }
    ],
    badges: ["Sold", "Local-first", "Private data", "Cloudflare-ready"],
    quickStats: [
      ["Operating modes", "12"],
      ["Session continuity", "Built in"],
      ["Attachment storage", "IndexedDB"],
      ["Export controls", "Included"],
      ["Status", "Sold"],
      ["Category", "App archive"]
    ],
    lighthouse: {
      performance: 100,
      accessibility: 100,
      bestPractices: 100,
      seo: 100,
      source: "Live desktop Lighthouse CLI run on modemind.app on July 24, 2026."
    },
    searchConsole: {
      label: "Search Console",
      value: "Not applicable",
      detail: "This is a private product archive item rather than a public SEO asset."
    },
    traffic: {
      label: "Traffic / usage",
      value: "Private / not disclosed",
      detail: "The archive page shows product depth, not buyer-specific traffic or usage history."
    },
    lastOptimizationDate: "July 24, 2026",
    proofBar: [
      ["Status", "Sold"],
      ["Search visibility", "Not applicable"],
      ["Performance", "100"],
      ["Accessibility", "100"],
      ["Best practices", "100"],
      ["SEO", "100"]
    ],
    buyerHook:
      "ModeMind proves the catalog can include purposeful internal tools and products, not just service websites. It is here as a sold archive marker, not an active listing.",
    sections: [
      {
        title: "What the product included",
        items: [
          "Twelve predefined operating modes instead of one flat task backlog.",
          "Mode-specific focus and recovery timers.",
          "One active microtask per session plus a reset flow.",
          "Session notes, recurring blocks, and private reports.",
          "Local browser storage for records and IndexedDB for attachments.",
          "Export and deletion controls for ownership and privacy."
        ]
      },
      {
        title: "Why it stands out",
        items: [
          "The product model was about state, transitions, and workflow boundaries, not generic task management.",
          "Private data stayed local instead of requiring a hosted account architecture.",
          "The codebase supports a modern deployment path while preserving a local-first product stance.",
          "It shows the quality bar for custom internal tools and personal operating systems."
        ]
      },
      {
        title: "Archive status",
        items: [
          "ModeMind is sold and is not available as a resale asset.",
          "The page exists to demonstrate product depth and previous successful asset delivery.",
          "A similar tool would be a separate commissioned build, not a clone of the sold product."
        ]
      }
    ]
  }
];

for (const asset of sitesForSale) {
  const patch = updates.static[`/sites-for-sale/${asset.slug}/`];
  if (patch?.title) asset.metaTitle = patch.title;
  if (patch?.meta) asset.metaDescription = patch.meta;
  if (asset.slug === "hammernest-handyman") {
    asset.cardSummary = updates.static["/sites-for-sale/"].copy["HammerNest inventory description"];
    asset.heroSummary = patch.copy["Opening description"];
    for (const section of asset.sections || []) {
      if (section.items) section.items = section.items.map((item) => item.includes("starting to compound") ? patch.copy["After-acquisition statement"] : item);
    }
  }
}
export const siteForSaleMap = Object.fromEntries(sitesForSale.map((site) => [site.slug, site]));
