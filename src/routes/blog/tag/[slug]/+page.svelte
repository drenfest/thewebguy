<script>
  import { updates, linkedCopy } from "$lib/data/editorial-updates.js";
  import InternalLinkCopy from "$lib/components/InternalLinkCopy.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import ArchiveGuidance from "$lib/components/ArchiveGuidance.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import SummaryLinkGrid from "$lib/components/SummaryLinkGrid.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import { blogCategoryMap, blogCategoryUrl, blogTagUrl, blogUrl } from "$lib/data/content.js";
  import { blogPostListSchema, breadcrumbSchema, schemaList } from "$lib/data/schema.js";
  import { updatedDateForUrl } from "$lib/data/content-dates.js";

  let { data } = $props();
  const tag = $derived(data.tag);
  const editorial = $derived(updates.collections[`/blog/tag/${tag.slug}/`]);
  const tagPath = $derived(blogTagUrl(tag.slug));
  const breadcrumbs = $derived([
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Blog", href: "/blog/", title: "View the website troubleshooting blog" },
    { label: tag.label, title: `Current blog tag: ${tag.label}` }
  ]);
  const seoSchema = $derived(schemaList(
    breadcrumbSchema(breadcrumbs, tagPath),
    blogPostListSchema(tag.posts, tagPath)
  ));
  const sortedPosts = $derived.by(() => {
    const posts = tag.posts || [];
    const blogPostOrder = new Map(posts.map((post, index) => [post.slug, index]));

    return [...posts].sort((left, right) => {
      const leftDate = updatedDateForUrl(blogUrl(left.slug));
      const rightDate = updatedDateForUrl(blogUrl(right.slug));
      const dateSort = rightDate.localeCompare(leftDate);
      if (dateSort) return dateSort;
      return (blogPostOrder.get(right.slug) ?? 0) - (blogPostOrder.get(left.slug) ?? 0);
    });
  });
  const relatedCategories = $derived(Array.from(new Set(tag.posts.map((post) => post.category)))
    .map((slug) => blogCategoryMap[slug])
    .filter(Boolean));
  const summaryItems = $derived(sortedPosts.map((post) => ({
    label: post.problemType || "Blog",
    title: post.title.replace(" | The Web Guy", ""),
    copy: post.summary,
    href: blogUrl(post.slug),
    linkLabel: "Read article"
  })));
</script>

<Seo
  title={tag.metaTitle || `${tag.label} Blog Tag | The Web Guy`}
  description={`${tag.label} posts from The Web Guy. ${tag.description}`}
  schema={seoSchema}
/>

<main class="blog-category-discovery blog-tag-discovery">
  <Hero compact>
    <div class="blog-taxonomy-hero">
    <div class="blog-taxonomy-hero__inner">
      <p class="eyebrow">Blog tag</p>
      <h1>{tag.label}</h1>
      <p>{tag.description}</p>
      <p class="blog-category-actions"><a class="text-link" href="#tag-articles" title="Browse website troubleshooting articles for this topic">Browse {sortedPosts.length} {sortedPosts.length === 1 ? "article" : "articles"} ↓</a> <a class="text-link" href="/blog/#topics" title="Browse all website troubleshooting blog topics">All blog topics</a></p>
      {#if relatedCategories.length}
        <div class="blog-taxonomy-chip-row" aria-label={`${tag.label} related categories`}>
          {#each relatedCategories as category}
            <a href={blogCategoryUrl(category.slug)} title={`View the ${category.label} category`}>{category.label}</a>
          {/each}
        </div>
      {/if}
    </div>
  </div>
  </Hero>

  <Breadcrumbs items={breadcrumbs} />
  <ArchiveGuidance path={tagPath} />

  <section class="section section-effect section-effect--signals section-effect--low" id="tag-articles">
    <SectionHeading
      eyebrow="Tagged posts"
      h2={`${tag.label} troubleshooting posts`}
    />
    <InternalLinkCopy paragraphs={[linkedCopy(Object.values(editorial?.copy || {})[0] || "", editorial?.links || [])]} />
    <SummaryLinkGrid items={summaryItems} className="summary-link-grid summary-link-grid--compact" />
  </section>

  <CtaBand
    heading={editorial?.copy["Final quote-section heading."] || "Need help with this on your website?"}
    copy="Send the URL, what is broken, what should happen instead, and any recent changes."
    label="Get a Free Quote"
    secondaryLabel="View Blog"
    secondaryHref="/blog/"
    sourceTitle={tag.label}
  />
</main>

<style>
  .blog-taxonomy-hero__inner {
    width: min(860px, 100%);
  }

  .blog-taxonomy-hero h1 {
    margin: 0;
    color: var(--ink);
    font-size: clamp(2.25rem, 5vw, 4.4rem);
    line-height: 1;
  }

  .blog-taxonomy-hero p:not(.eyebrow) {
    max-width: 760px;
    margin: 18px 0 0;
    color: var(--muted);
    font-size: clamp(1.05rem, 1.5vw, 1.22rem);
    line-height: 1.66;
  }

  .blog-taxonomy-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 22px;
  }

  .blog-taxonomy-chip-row a {
    display: inline-flex;
    align-items: center;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(16, 76, 115, 0.1);
    color: var(--brand-deep);
    text-decoration: none;
    font-weight: 600;
  }
</style>
