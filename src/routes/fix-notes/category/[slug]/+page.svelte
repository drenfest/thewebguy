<script>
  import { updates } from "$lib/data/editorial-updates.js";
  import Hero from "$lib/components/Hero.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import ArchiveGuidance from "$lib/components/ArchiveGuidance.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import FixNoteList from "$lib/components/FixNoteList.svelte";
  import { fixNoteCategoryUrl } from "$lib/data/content.js";
  import { breadcrumbSchema, fixNoteListSchema, schemaList } from "$lib/data/schema.js";

  let { data } = $props();
  const category = $derived(data.category);
  const categoryPath = $derived(fixNoteCategoryUrl(category.slug));
  const breadcrumbs = $derived([
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Web Fixes", href: "/fix-notes/", title: "View all Web Fixes" },
    { label: category.label, title: `Current Web Fixes category: ${category.label}` }
  ]);
  const seoSchema = $derived(schemaList(
    breadcrumbSchema(breadcrumbs, categoryPath),
    fixNoteListSchema(category.notes, categoryPath)
  ));
</script>

<Seo
  title={category.metaTitle || `${category.label} Web Fixes | The Web Guy`}
  description={category.metaDescription || `${category.label} Web Fixes from The Web Guy. ${category.description}`}
  schema={seoSchema}
/>

<main class="work-archive">
  <Hero compact>
    <div class="fix-note-category-hero">
    <div class="fix-note-category-hero__inner">
      <p class="eyebrow">Web Fixes</p>
      <h1>{category.h1 || `${category.label} Web Fixes`}</h1>
      <p>{category.description}</p>
    </div>
  </div>
  </Hero>

  <Breadcrumbs items={breadcrumbs} />
  <ArchiveGuidance path={categoryPath} />

  <section class="section section-effect section-effect--signals section-effect--low">
    <SectionHeading
      eyebrow="Related Web Fixes"
      h2={category.heading || `Recent ${category.label} notes`}
      body="Short work notes from related cleanup, debugging, implementation, and support tasks."
    />
    {#if updates.noteCategories[category.slug]?.links.length}
      <h3>Related Shopify work</h3>
      <ul>{#each updates.noteCategories[category.slug].links as link}<li><a class="text-link" href={link.href} title={`Explore ${link.text} website support`}>{link.text}</a></li>{/each}</ul>
    {/if}
    <FixNoteList notes={category.notes} currentCategorySlug={category.slug} />
  </section>

  <CtaBand
    heading="Have a similar issue?"
    copy="Send the URL and a short description of what needs fixed."
    label="Get a Free Quote"
  />
</main>

<style>
  .fix-note-category-hero__inner {
    width: min(860px, 100%);
  }

  .fix-note-category-hero h1 {
    max-width: 780px;
    margin: 0;
    color: var(--ink);
    font-size: clamp(2.25rem, 5vw, 4.4rem);
    line-height: 1;
  }

  .fix-note-category-hero p:not(.eyebrow) {
    max-width: 720px;
    margin: 18px 0 0;
    color: var(--muted);
    font-size: clamp(1.05rem, 1.5vw, 1.22rem);
    line-height: 1.66;
  }
</style>
