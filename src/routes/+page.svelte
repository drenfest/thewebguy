<script>
  import Seo from "$lib/components/Seo.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import WorkLogRepair from "$lib/components/WorkLogRepair.svelte";
  import LivingCta from "$lib/components/LivingCta.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import FaqList from "$lib/components/FaqList.svelte";
  import RecentFixesCarousel from "$lib/components/RecentFixesCarousel.svelte";
  import RecentGuides from "$lib/components/RecentGuides.svelte";
  import LocationExplorer from "$lib/components/LocationExplorer.svelte";
  import QuoteStart from "$lib/components/QuoteStart.svelte";
  import HomepageProblemTabs from "$lib/components/HomepageProblemTabs.svelte";
  import { problemGuideItems } from "$lib/data/problem-guide.js";
  import HomepageSkillsTabs from "$lib/components/HomepageSkillsTabs.svelte";
  import { engineeringSkills } from "$lib/data/engineering-skills.js";
  import { faqs } from "$lib/data/faqs.js";
  import { blogPosts, blogUrl, fixNotes } from "$lib/data/content.js";
  import { publishedDateForUrl } from "$lib/data/content-dates.js";
  import { breadcrumbSchema, faqSchema, organizationSchema, schemaList, serviceCatalogFromPages, websiteSchema } from "$lib/data/schema.js";
  import { coreServicePages } from "$lib/data/services.js";

  const breadcrumbs = [{ label: "Home", title: "Current page: The Web Guy homepage" }];
  const servicePages = coreServicePages;
  const homepageFaqs = faqs.slice(0, 6);
  const blogPostOrder = new Map(blogPosts.map((post, index) => [post.slug, index]));
  const recentBlogPosts = [...blogPosts]
    .sort((a, b) => {
      const dateSort = publishedDateForUrl(blogUrl(b.slug)).localeCompare(publishedDateForUrl(blogUrl(a.slug)));
      if (dateSort) return dateSort;
      return (blogPostOrder.get(b.slug) ?? 0) - (blogPostOrder.get(a.slug) ?? 0);
    })
    .slice(0, 4);

  const homepageSchemaServiceSlugs = new Set([
    "website-fixes",
    "wordpress-support",
    "technical-seo-implementation",
    "landing-pages",
    "analytics-tracking",
    "ecommerce-support"
  ]);
  const homepageSchemaServices = servicePages.filter((service) => homepageSchemaServiceSlugs.has(service.slug));
  const homeSchema = schemaList(
    organizationSchema(),
    websiteSchema(),
    serviceCatalogFromPages(homepageSchemaServices, "/"),
    breadcrumbSchema(breadcrumbs, "/"),
    faqSchema(homepageFaqs)
  );
  const homeRepair = fixNotes.find(note => note.slug === "repaired-recaptcha-loading-without-disabling-page-optimization");

</script>

<Seo
  title="The Web Guy | SEO Developer, WordPress Help & Website Fixes"
  description="Work directly with a developer to fix your website, handle WordPress and technical SEO, or review AI-built code. Start with a free quote."
  schema={homeSchema}
/>

<main>
  <Hero eyebrow="The Web Guy" h1="Get Your Website Working the Way It Should." intro="Broken forms, WordPress trouble, SEO work that never gets implemented, or an AI build that needs a second look. Work directly with a developer to get the next step scoped, fixed, and checked." showCapabilityLinks={false} />

  {#if homeRepair}
    <WorkLogRepair note={homeRepair} />
  {/if}

  <Breadcrumbs items={breadcrumbs} />

  <HomepageProblemTabs items={problemGuideItems} />

  <RecentFixesCarousel />

  <LivingCta
    sectionId="ai-review-cta"
    eyebrow="AI Code Review & Cleanup"
    heading="AI Built It."
    highlight="Get a Human to Review and Fix It."
    copy="Already building with ChatGPT, Codex, Claude Code, Cursor, Lovable, Bolt, or another AI tool? Get a vibe code review, hands-on cleanup, and the checks your website needs before launch."
    label="Explore AI Code Review & Cleanup"
    primaryHref="/ai-development-oversight/"
    secondaryLabel="See what a vibe code review covers"
    secondaryHref="/ai-development-oversight/ai-code-review/"
    detailHeading="Have something ready for review?"
    detailCopy="Start with a focused code review, AI code cleanup, pre-launch website QA, or recurring release review. You receive prioritized findings and a practical next step within an agreed scope."
    note=""
    compact={false}
  />



  <RecentGuides posts={recentBlogPosts} />

  <HomepageSkillsTabs items={engineeringSkills} />



  <LocationExplorer />

  <QuoteStart />

  <section id="faqs" aria-label="Frequently asked questions">
    <FaqList items={homepageFaqs} featured={true} showLinks={true} />
  </section>
</main>

<style>
  :global(#recent-fixes + #ai-review-cta.twg-cta) {
    padding-top: clamp(16px, 2vw, 24px);
    border-top: 0;
  }
</style>
