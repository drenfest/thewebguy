<script>
  import { updates } from "$lib/data/editorial-updates.js";
  import Seo from "$lib/components/Seo.svelte";
  import ListingPreview from "./ListingPreview.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import InlineLeadForm from "$lib/components/InlineLeadForm.svelte";
  import { staticHeroImages } from "$lib/data/hero-images.js";
  import { sitesForSale, siteForSaleUrl } from "$lib/data/content.js";
  import { breadcrumbSchema, itemListSchema, schemaList } from "$lib/data/schema.js";

  const breadcrumbs = [
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Sites For Sale", title: "Current page: Sites For Sale" }
  ];

  const seoSchema = schemaList(
    breadcrumbSchema(breadcrumbs, "/sites-for-sale/"),
    itemListSchema({
      id: "/sites-for-sale/",
      name: "Sites for sale inventory",
      description: "Single-sale website and app assets from The Web Guy with real screenshots, measured proof, and detail pages for each listing.",
      items: sitesForSale.map((site) => ({
        name: site.name,
        description: site.cardSummary,
        url: siteForSaleUrl(site.slug)
      }))
    })
  );

  const inventoryHighlights = [
    ["One buyer per build", "Each site or app sells once. The buyer receives the original project."],
    ["Full-page previews", "Scroll through the actual website or app before you ask about a purchase."],
    ["Connected systems", "Check which forms, tracking tools and customer workflows come with the build."],
    ["Dated results", "Review the Lighthouse report and any available search data alongside their capture dates."]
  ];

  const availability = [
    ["All listings", sitesForSale],
    ["Available", sitesForSale.filter(site => site.isAvailable)],
    ["Sold", sitesForSale.filter(site => site.statusSlug === "sold")]
  ];
  let selected = $state(0);

  const statusLegend = [
    { label: "In Progress", className: "status--progress", copy: "Built and available for early acquisition before the history fully matures." },
    { label: "For Sale", className: "status--sale", copy: "Live inventory that is ready for acquisition now." },
    { label: "Sold", className: "status--sold", copy: "Archive proof of previous asset delivery, not active inventory." }
  ];

  function statusClass(site) {
    if (site.statusSlug === "sold") return "status--sold";
    if (site.statusSlug === "for-sale") return "status--sale";
    return "status--progress";
  }
</script>

<Seo
  title="Websites and Web Apps for Sale | The Web Guy"
  description={updates.static["/sites-for-sale/"].meta}
  schema={seoSchema}
/>

<main class="inventory">
  <Hero
    eyebrow="Single-sale digital assets"
    h1="Sites For Sale"
    intro={updates.static["/sites-for-sale/"].copy["Opening paragraph"]}
    cta="Ask About Buying a Site"
    ctaHref="#inventory-inquiry"
    secondary="Browse listings"
    secondaryHref="#listings"
    showCapabilityLinks={false}
    image={staticHeroImages.services}
  />

  <Breadcrumbs items={breadcrumbs} />

  <section class="section inventory-list" id="listings">
    <SectionHeading eyebrow="Current inventory" h2="Browse the builds" body="Each site or app sells once. Explore what’s available or see the work behind a past sale." />
    <div class="inventory-controls">
      <div class="capture-tabs" role="group" aria-label="Filter listings by availability">
        {#each availability as [label, items], index}
          <button type="button" aria-pressed={selected === index} onclick={() => selected = index}>
            {label} <span>{items.length}</span>
          </button>
        {/each}
      </div>
      <span role="status">{availability[selected][1].length} {availability[selected][1].length === 1 ? "listing" : "listings"}</span>
    </div>

    <div class="listing-grid">
      {#each sitesForSale as site}
        <article class="inventory-item" hidden={!availability[selected][1].includes(site)}>
          <div class="listing-media">
            <ListingPreview {site} />
            <dl class="listing-facts">
              {#each site.quickStats.slice(0, 4) as [label, value]}
                <div><dt>{label}</dt><dd>{value}</dd></div>
              {/each}
            </dl>
          </div>
          <div class="listing-body">
            <div class="listing-topline">
              <span class={`status-pill ${statusClass(site)}`}>{site.status}</span>
              <strong>{site.askingPrice}</strong>
            </div>
            <p class="eyebrow">{site.type}</p>
            <h3><a href={siteForSaleUrl(site.slug)} title={`Review the ${site.name} build, features and status`}>{site.name}</a></h3>
            <p class="listing-market">{site.market}</p>
            <p>{site.cardSummary}</p>
            <div class="listing-badges">
              {#each site.badges as badge}<span>{badge}</span>{/each}
            </div>
            <div class="listing-proof">
              <div>
                <strong>Lighthouse</strong>
                <p>{site.lighthouse.performance} / {site.lighthouse.accessibility} / {site.lighthouse.bestPractices} / {site.lighthouse.seo}</p>
                <small>Performance / Accessibility / Best practices / SEO</small>
              </div>
              <div>
                <strong>{site.searchConsole.label}</strong>
                <p>{site.searchConsole.value}</p>
                {#if site.searchConsole.snapshot}
                  <small>{site.searchConsole.snapshot.periodLabel}</small>
                  <small>Captured <time datetime={site.searchConsole.snapshot.capturedDate}>{site.searchConsole.snapshot.capturedLabel}</time></small>
                {/if}
              </div>
            </div>
            <div class="listing-actions">
              <a class="button button-primary" href={siteForSaleUrl(site.slug)} title={`View ${site.name} listing details and performance reports`}>View Site Details <span aria-hidden="true">→</span></a>
              <a class="button button-secondary" href={site.liveUrl} target="_blank" rel="noreferrer" title={`${site.liveLabel} — ${site.name}`}>{site.liveLabel} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
      {/each}
      {#if !availability[selected][1].length}<p>No listings match this filter.</p>{/if}
    </div>
  </section>

  <section class="section soft-section inventory-guide">
    <div>
      <SectionHeading eyebrow="Listing guide" h2="What’s included in a build?" />
      <div class="inventory-highlights">
        {#each inventoryHighlights as [title, copy], index}
          <div>
            <span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        {/each}
      </div>
    </div>
    <div class="inventory-legend">
      <h3>Availability</h3>
      {#each statusLegend as item}
        <div><span class={`status-pill ${item.className}`}>{item.label}</span><p>{item.copy}</p></div>
      {/each}
    </div>
  </section>

  <InlineLeadForm
    id="inventory-inquiry"
    eyebrow="Inventory inquiry"
    heading="Ask about buying a site"
    intro="Tell me which listing interests you and what you need to know about ownership transfer, launch support, rebranding, or a similar commissioned build."
    sourcePath="/sites-for-sale/"
    sourceTitle="Sites For Sale Inventory"
    sourceType="site_inventory"
    sourceCta="inventory_inline_inquiry"
    service="Website asset acquisition"
    workType="Site purchase inquiry"
    detailsLabel="Which site are you interested in?"
    detailsPlaceholder="Name the listing and ask about the purchase, included assets, transfer process, launch support, or a similar custom build."
    urlLabel="Your company or current website (optional)"
    submitText="Send Purchase Inquiry"
    successText="Your purchase inquiry was submitted. I will review it and follow up with availability and the appropriate next step."
  />
</main>
