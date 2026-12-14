<script>
  import Seo from "$lib/components/Seo.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import FixNoteList from "$lib/components/FixNoteList.svelte";
  import {
    fixNoteCategories,
    fixNoteCategoryUrl,
    sortedFixNotes
  } from "$lib/data/content.js";
  import { breadcrumbSchema, fixNoteListSchema, schemaList } from "$lib/data/schema.js";

  const breadcrumbs = [
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Web Fixes", title: "Current page: Web Fixes" }
  ];
  const seoSchema = schemaList(
    breadcrumbSchema(breadcrumbs, "/fix-notes/"),
    fixNoteListSchema(sortedFixNotes, "/fix-notes/")
  );
</script>

<Seo
  title="Web Fixes | Real Website Work | The Web Guy"
  description="Short work notes from website cleanup, debugging, implementation, and support tasks by The Web Guy."
  schema={seoSchema}
/>

<main>
  <section class="section fix-notes-archive-hero section-effect section-effect--grid section-effect--low">
    <div class="fix-notes-archive-hero__inner">
      <p class="eyebrow">Real website work</p>
      <h1>Web Fixes</h1>
      <p>
        Real website problems, the changes made, and what was checked afterward. Browse by the issue or platform that matches your project.
      </p>
      <div class="hero-actions">
        <a class="button button-primary" href="#work-notes" title="Search website repair and implementation work notes">Search work notes</a>
        <a class="button" href="#work-categories" title="Browse website repair and implementation categories">Browse work types</a>
      </div>
      <details class="fix-notes-reading-note">
        <summary>How to read dates and billed amounts</summary>
        <p class="fix-notes-archive-hero__billing-note">
        Client details are anonymized. Billed amounts are historical examples of the stated scope, not current quotes.
        Bundled charges are labeled, and unverified amounts are left unpriced. Dates on newly added notes are publication dates, not client work dates.
        </p>
      </details>
    </div>
  </section>

  <Breadcrumbs items={breadcrumbs} />

  <section id="work-categories" class="section soft-section fix-notes-categories section-effect section-effect--traces section-effect--low">
    <SectionHeading
      eyebrow="Browse by category"
      h2="Find Web Fixes by practical work type"
      body="Use the categories to jump into cleanup notes by site issue, support path, platform, or implementation type."
    />
    <div class="fix-notes-categories__grid">
      {#each fixNoteCategories as category}
        <a href={fixNoteCategoryUrl(category.slug)} title={`View ${category.label} Web Fixes`}>
          <span>{category.notes.length} {category.notes.length === 1 ? "note" : "notes"}</span>
          <strong>{category.label}</strong>
          <em>{category.description}</em>
        </a>
      {/each}
    </div>
  </section>

  <section id="work-notes" class="section fix-notes-latest section-effect section-effect--grid section-effect--low">
    <SectionHeading
      eyebrow="Latest Web Fixes"
      h2="Latest practical work notes"
      body="Search for an issue or platform, or browse twelve notes at a time. Newest publication dates appear first."
    />
    <FixNoteList notes={sortedFixNotes} showCategoryNav={false} pageSize={12} searchable />
  </section>

  <CtaBand
    heading="Have a similar issue?"
    copy="Send the URL and a short description of what needs fixing."
    label="Get a Free Quote"
  />
</main>

<style>
  .fix-notes-archive-hero__inner {
    width: min(860px, 100%);
  }

  .fix-notes-archive-hero h1 {
    max-width: 720px;
    margin: 0;
    color: var(--ink);
    font-size: clamp(2.55rem, 6vw, 5rem);
    line-height: 0.98;
  }

  .fix-notes-archive-hero p:not(.eyebrow) {
    max-width: 760px;
    margin: 18px 0 0;
    color: var(--muted);
    font-size: clamp(1.08rem, 1.7vw, 1.28rem);
    line-height: 1.68;
  }

  .fix-notes-reading-note { margin-top: 30px; }
  .fix-notes-reading-note summary { font-size: 1rem; }
  #work-notes, #work-categories { scroll-margin-top: 100px; }

  .fix-notes-categories__grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
  }

  .fix-notes-categories__grid a {
    display: grid;
    gap: 8px;
    min-width: 0;
    padding: 18px;
    border: 1px solid rgba(8, 112, 82, 0.18);
    border-radius: 0;
    background: var(--panel);
    color: inherit;
    text-decoration: none;
    box-shadow: none;
  }

  .fix-notes-categories__grid a:hover,
  .fix-notes-categories__grid a:focus-visible {
    border-color: rgba(48, 199, 149, 0.52);
    transform: translateY(-1px);
  }

  .fix-notes-categories__grid span {
    color: var(--accent-dark);
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.1;
    text-transform: uppercase;
  }

  .fix-notes-categories__grid strong {
    color: var(--ink);
    font-size: 1.05rem;
    line-height: 1.2;
  }

  .fix-notes-categories__grid em {
    color: var(--muted);
    font-size: 0.9rem;
    font-style: normal;
    line-height: 1.46;
  }

  @media (max-width: 1060px) {
    .fix-notes-categories__grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .fix-notes-categories__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
