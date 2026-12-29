<script>
  import { updates } from "$lib/data/editorial-updates.js";
  import ListingPreview from "../ListingPreview.svelte";
  import ScreenshotGallery from "../ScreenshotGallery.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import InlineLeadForm from "$lib/components/InlineLeadForm.svelte";
  import { siteForSaleUrl } from "$lib/data/content.js";
  import { breadcrumbSchema, schemaList, webPageSchema } from "$lib/data/schema.js";

  let { data } = $props();
  const site = $derived(data.site);

  const breadcrumbs = $derived([
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Sites For Sale", href: "/sites-for-sale/", title: "View all sites for sale" },
    { label: site.name, title: `Current page: ${site.name}` }
  ]);

  const pagePath = $derived(siteForSaleUrl(site.slug));
  const seoSchema = $derived(schemaList(
    breadcrumbSchema(breadcrumbs, pagePath),
    webPageSchema({
      title: `${site.name} | Sites For Sale`,
      description: site.cardSummary,
      url: pagePath
    })
  ));

  const statusClass = $derived(site.statusSlug === "sold" ? "status--sold" : site.statusSlug === "for-sale" ? "status--sale" : "status--progress");
</script>

<Seo
  title={site.metaTitle || `${site.name} | Sites For Sale | The Web Guy`}
  description={site.metaDescription || site.cardSummary}
  schema={seoSchema}
/>

<main class="inventory inventory-detail">
  <Hero wide>
    <div class="listing-hero">
      <div class="listing-body">
        <div class="listing-topline">
          <span class={`status-pill ${statusClass}`}>{site.status}</span>
          <strong>{site.askingPrice}</strong>
        </div>
        <p class="eyebrow">{site.type}</p>
        <h1>{site.name}</h1>
        <p class="listing-market">{site.market}</p>
        <p>{site.heroSummary}</p>
        <p class="listing-note">{site.availabilityNote}</p>
        <div class="listing-actions">
          <a class="button button-primary" href="#site-inquiry" title={site.isAvailable ? `Ask about buying ${site.name}` : `Request a custom build similar to ${site.name}`}>
            {site.isAvailable ? "Ask About Buying" : "Request a Similar Build"} <span aria-hidden="true">→</span>
          </a>
          <a class="button button-secondary" href={site.liveUrl} target="_blank" rel="noreferrer" title={`${site.liveLabel} — ${site.name}`}>{site.liveLabel} <span aria-hidden="true">↗</span></a>
          <a class="text-link" href="/sites-for-sale/" title="Back to the inventory of websites and apps for sale">Back to Inventory</a>
        </div>
      </div>

      <div class="listing-media">
        <ListingPreview {site} detail />
        <div class="listing-badges">
          {#each site.badges as badge}<span>{badge}</span>{/each}
        </div>
      </div>
    </div>
  </Hero>
  <Breadcrumbs items={breadcrumbs} />

  <section class="section listing-summary" aria-label="Listing highlights">
    <dl class="listing-facts">
      {#each site.proofBar as [label, value]}
        <div><dt>{label}</dt><dd>{value}</dd></div>
      {/each}
    </dl>
  </section>

  <section id="screenshots" class="section soft-section listing-screens">
    <SectionHeading eyebrow="Visual preview" h2={`Inside ${site.shortName}`} body="Scroll through the captured page or expand the screenshot for a closer look." />
    {#key site.slug}<ScreenshotGallery {site} />{/key}
  </section>

  <section class="section section-effect section-effect--traces section-effect--low">
    <SectionHeading eyebrow="Measured proof" h2={updates.static[`/sites-for-sale/${site.slug}/`]?.copy?.["Performance section heading"] || "Recorded performance and search visibility"} body={site.buyerHook} />
    <div class="metrics-grid">
      <article class="metric-panel">
        <h3>Lighthouse snapshot</h3>
        <dl class="score-grid">
          {#each [["Performance", site.lighthouse.performance], ["Accessibility", site.lighthouse.accessibility], ["Best practices", site.lighthouse.bestPractices], ["SEO", site.lighthouse.seo]] as [label, score]}
            <div>
              <dt>{label}</dt>
              <dd class:score-review={score < 90}>
                <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke-width="5">
                  <circle cx="50" cy="50" r="45" stroke="#213949" />
                  <circle cx="50" cy="50" r="45" stroke="currentColor" pathLength="100" stroke-dasharray={score+' 100'} stroke-linecap="round" transform="rotate(-90 50 50)" />
                </svg>
                {score}<span class="sr-only"> out of 100</span>
              </dd>
            </div>
          {/each}
        </dl>
        <p>{site.lighthouse.source}</p>
      </article>

      <article class="metric-panel">
        <h3>{site.searchConsole.label}</h3>
        {#if site.searchConsole.snapshot}
          <p class="snapshot-period">{site.searchConsole.snapshot.periodLabel}</p>
          <dl class="search-metrics">
            {#each site.searchConsole.metrics as [label, value]}
              <div>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            {/each}
          </dl>
          <p class="snapshot-meta">Snapshot captured <time datetime={site.searchConsole.snapshot.capturedDate}>{site.searchConsole.snapshot.capturedLabel}</time></p>
        {:else}
          <strong class="metric-emphasis">{site.searchConsole.value}</strong>
        {/if}
        <p>{site.searchConsole.detail}</p>
      </article>

      <article class="metric-panel">
        <h3>{site.traffic.label}</h3>
        <strong class="metric-emphasis">{site.traffic.value}</strong>
        <p>{site.traffic.detail}</p>
      </article>

      <article class="metric-panel">
        <h3>{site.lastOptimizationLabel || "Last optimization date"}</h3>
        <strong class="metric-emphasis">{site.lastOptimizationDate}</strong>
        <p>{site.availabilityNote}</p>
      </article>
    </div>
  </section>

  <section class="section soft-section listing-build">
    <div class="listing-stat-summary">
      <SectionHeading eyebrow="Build details" h2="What’s inside the project" />
      <dl class="stat-list">
        {#each site.quickStats as [label, value]}<div><dt>{label}</dt><dd>{value}</dd></div>{/each}
      </dl>
      {#if site.slug === "hammernest-handyman"}
        <p>For another local service website, compare the service pages and search history in the <a class="text-link" href={siteForSaleUrl("roof-king")} title="Review the sold Roof King roofing website, page inventory and search performance">sold Roof King listing</a>.</p>
      {/if}
    </div>
    <div class="listing-breakdown">
      {#each site.sections as section, index}
        <details open={index === 0}>
          <summary><span>{String(index+1).padStart(2,"0")}</span>{section.title}</summary>
          <ul class="check-list">
            {#each section.items as item}<li>{item}</li>{/each}
          </ul>
        </details>
      {/each}
    </div>
  </section>

  <InlineLeadForm
    id="site-inquiry"
    eyebrow={site.isAvailable ? "Acquisition inquiry" : "Commission a similar build"}
    heading={site.isAvailable ? `Ask about buying ${site.name}` : `Want a project like ${site.name}?`}
    intro={site.isAvailable
      ? "Ask about availability, the transfer scope, launch support, rebranding, expansion, or anything else you need to evaluate the purchase."
      : "This asset is no longer available, but you can describe the market, features, and systems you want in a separately commissioned build."}
    sourcePath={pagePath}
    sourceTitle={`${site.name} | Sites For Sale`}
    sourceType="site_for_sale_detail"
    sourceCta="listing_inline_inquiry"
    service={site.isAvailable ? `Purchase inquiry: ${site.name}` : `Similar build inquiry: ${site.name}`}
    workType={site.isAvailable ? "Site purchase inquiry" : "Commissioned website build"}
    detailsLabel={site.isAvailable ? "What would you like to know about this asset?" : "What would you want in a similar build?"}
    detailsPlaceholder={site.isAvailable
      ? "Ask about the purchase, included assets, transfer process, launch support, rebranding, or expansion options."
      : "Describe your market, required pages, lead systems, integrations, and launch goals."}
    urlLabel="Your company or current website (optional)"
    submitText={site.isAvailable ? "Send Purchase Inquiry" : "Request a Similar Build"}
    successText={site.isAvailable
      ? `Your inquiry about ${site.name} was submitted. I will review it and follow up with availability and the next step.`
      : `Your request for a project like ${site.name} was submitted. I will review the details and follow up about scope.`}
  />
</main>
