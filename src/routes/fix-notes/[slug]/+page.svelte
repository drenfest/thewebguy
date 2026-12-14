<script>
  import Hero from "$lib/components/Hero.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import RelatedFixNotes from "$lib/components/RelatedFixNotes.svelte";
  import RelatedServicesBlock from "$lib/components/RelatedServicesBlock.svelte";
  import {
    fixNoteCategorySlug,
    fixNoteCategoryUrl,
    fixNoteDisplayDate,
    fixNoteLastUpdatedDate,
    fixNoteUrl,
    serviceMap,
    serviceUrl,
    skillMap,
    skillUrl
  } from "$lib/data/content.js";
  import { breadcrumbSchema, fixNoteArticleSchema, schemaList } from "$lib/data/schema.js";
  import { fixNoteUplifts } from "$lib/data/fix-note-uplift.js";
  import InternalLinkCopy from "$lib/components/InternalLinkCopy.svelte";
  import { formatFixNoteCharge } from "$lib/data/fix-note-billing.js";
  import { linkedCopy } from "$lib/data/editorial-updates.js";

  let { data } = $props();
  const note = $derived(data.note);
  const uplift = $derived(fixNoteUplifts[note.slug]);
  const notePath = $derived(fixNoteUrl(note.slug));
  const categorySlug = $derived(fixNoteCategorySlug(note.category));
  const lastUpdatedDate = $derived(fixNoteLastUpdatedDate(note));
  const breadcrumbs = $derived([
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Web Fixes", href: "/fix-notes/", title: "View all Web Fixes" },
    { label: note.title, title: `Current Web Fix: ${note.title}` }
  ]);
  const seoSchema = $derived(schemaList(
    breadcrumbSchema(breadcrumbs, notePath),
    fixNoteArticleSchema(note, notePath)
  ));
  const relatedSupportLinks = $derived((note.relatedServices || []).map((slug) => {
    const service = serviceMap[slug];
    if (service) {
      return {
        label: service.eyebrow || service.h1,
        href: serviceUrl(service.slug),
        title: `View ${service.eyebrow || service.h1}`
      };
    }
    const skill = skillMap[slug];
    if (skill) {
      return {
        label: skill.eyebrow || skill.h1,
        href: skillUrl(skill.slug),
        title: `View ${skill.eyebrow || skill.h1}`
      };
    }
    return null;
  }).filter(Boolean));
</script>

<Seo
  title={note.metaTitle || `${note.title} | The Web Guy`}
  description={note.metaDescription || note.excerpt}
  schema={seoSchema}
/>

<main class="work-note">
  <Hero compact>
    <div class="fix-note-hero">
    <div class="fix-note-hero__inner">
      <a class="fix-note-pill" href={fixNoteCategoryUrl(categorySlug)} title={`View ${note.category} Web Fixes`}>
        {note.category}
      </a>
      <h1>{note.title}</h1>
      <p>{note.excerpt}</p>
      <div class="fix-note-hero__dates">
        <span>Work note by <a href="/about/" title="About Gary Hunt, freelance web developer">Gary Hunt</a></span>
        <time datetime={note.date}>{fixNoteDisplayDate(note)}</time>
        {#if lastUpdatedDate}
          <span>Updated <time datetime={note.lastUpdated}>{lastUpdatedDate}</time></span>
        {/if}
      </div>
    </div>
  </div>
  </Hero>

  <Breadcrumbs items={breadcrumbs} />

  <section class="section fix-note-article-section section-effect section-effect--grid section-effect--low">
    <article class="fix-note-article">
      {#if uplift?.intro && uplift.intro.replace(/\s+/g, " ").trim() !== note.excerpt.replace(/\s+/g, " ").trim() && !note.compact}
      <section class="fix-note-intro">
        <h2>Quick summary</h2>
        <p>{uplift?.intro || note.excerpt}</p>
      </section>
      {/if}

      <section class="fix-note-section fix-note-charge" aria-labelledby="fix-note-charge-heading">
        <div class="fix-note-cost">
          <h2 id="fix-note-charge-heading">What I charged</h2>
          {#if note.billing}
            <p class="fix-note-charge__amount">{formatFixNoteCharge(note.billing)} <span>USD billed</span></p>
          {/if}
        </div>
        <div class="fix-note-scope">
        {#if note.billing}
          <p>{note.billing.scope}</p>
          <p class="fix-note-charge__context">
            {#if note.billing.basis === "bundle"}
              This is the billed amount for the described work block, including its related tasks. It is not a separate price for each task.
            {:else}
              This is the historical itemized charge for this work.
            {/if}
            It is not a current quote or confirmation of payment received. Similar work is quoted for its own scope.
          </p>
        {:else}
          <p>No verified itemized amount is available for this note. I have not estimated a price or assigned another job’s charge to it.</p>
        {/if}
        </div>
      </section>

      {#if !note.compact}
      <section class="fix-note-section">
        <h2>The problem</h2>
        <p>{note.problemSummary}</p>
      </section>

      <section class="fix-note-section">
        <h2>What I checked</h2>
        <ul>
          {#each note.whatIChecked as item}
            <li>{item}</li>
          {/each}
        </ul>
      </section>

      <section class="fix-note-section">
        <h2>What I changed</h2>
        <ul>
          {#each note.whatIChanged as item}
            <li>{item}</li>
          {/each}
        </ul>
      </section>

      <section class="fix-note-section fix-note-result">
        <h2>Result</h2>
        <p>{note.resultSummary}</p>
      </section>

      {#if note.editorialBridge}
        <section class="fix-note-section">
          <h2>How this relates to your project</h2>
          <InternalLinkCopy paragraphs={[linkedCopy(note.editorialBridge, note.editorialLinks)]} />
        </section>
      {:else if uplift}
        <section class="fix-note-section">
          <h2>How this relates to your project</h2>
          <InternalLinkCopy paragraphs={[uplift.bridge]} />
        </section>
      {/if}

      <section class="fix-note-section">
        <h2>What I'd watch next</h2>
        <ul>
          {#each note.whatToWatchNext as item}
            <li>{item}</li>
          {/each}
        </ul>
      </section>

      {#if note.toolsUsed?.length}
        <section class="fix-note-section">
          <h2>Tools used</h2>
          <div class="fix-note-tags">
            {#each note.toolsUsed as tool}
              <span>{tool}</span>
            {/each}
          </div>
        </section>
      {/if}

      {/if}

      {#if data.nextStep}
        <InternalLinkCopy paragraphs={[data.nextStep]} />
      {/if}
      <RelatedServicesBlock {note} />
      <RelatedFixNotes {note} />
    </article>
  </section>

  <CtaBand
    heading="Need help with something similar?"
    copy="Send the page and request a free quote. Diagnostics and implementation are paid work, scoped and agreed first."
    label="Request a Free Quote"
    sourceTitle={note.title}
  />
</main>

<style>
  .fix-note-hero {
    background:
      linear-gradient(135deg, rgba(48, 199, 149, 0.10), rgba(79, 124, 255, 0.05) 48%, transparent),
      linear-gradient(180deg, #101722, #121d2a);
  }

  .fix-note-hero__inner {
    display: grid;
    gap: 16px;
    width: min(920px, 100%);
  }

  .fix-note-pill {
    display: inline-flex;
    width: fit-content;
    align-items: center;
    min-height: 30px;
    padding: 7px 11px;
    border: 1px solid rgba(48, 199, 149, 0.38);
    border-radius: 999px;
    background: rgba(48, 199, 149, 0.13);
    color: var(--accent);
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.1;
    text-decoration: none;
    text-transform: uppercase;
  }

  .fix-note-pill:hover,
  .fix-note-pill:focus-visible {
    border-color: rgba(48, 199, 149, 0.72);
    background: rgba(48, 199, 149, 0.20);
  }

  .fix-note-hero h1 {
    max-width: 900px;
    margin: 0;
    color: var(--white);
    font-size: clamp(2.1rem, 5.5vw, 4.45rem);
    line-height: 1;
  }

  .fix-note-hero p {
    max-width: 780px;
    margin: 0;
    color: #dce5ef;
    font-size: clamp(1.08rem, 1.6vw, 1.28rem);
    line-height: 1.68;
  }

  .fix-note-hero__dates {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    color: #c7d2df;
    font-size: 0.94rem;
    font-weight: 700;
  }
</style>
