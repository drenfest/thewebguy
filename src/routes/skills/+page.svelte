<script>
  import Seo from "$lib/components/Seo.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import SummaryLinkGrid from "$lib/components/SummaryLinkGrid.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import TopicalLinks from "$lib/components/TopicalLinks.svelte";
  import ContextualSupport from "$lib/components/ContextualSupport.svelte";
  import InternalLinkCopy from "$lib/components/InternalLinkCopy.svelte";
  import ProofPanel from "$lib/components/ProofPanel.svelte";
  import { skillPages, skillUrl } from "$lib/data/content.js";
  import { staticHeroImages } from "$lib/data/hero-images.js";
  import { skillsHubProof } from "$lib/data/proof.js";
  import { breadcrumbSchema, schemaList, skillListSchema } from "$lib/data/schema.js";

  const breadcrumbs = [
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Skills", title: "Current page: Technical web skills" }
  ];
  const seoSchema = schemaList(
    breadcrumbSchema(breadcrumbs, "/skills/"),
    skillListSchema(skillPages, "/skills/")
  );

  const groups = [
    ["Platforms", ["shopify-plus-liquid", "wordpress-plugin-development", "wordpress-theme-development"]],
    ["Performance and reliability", ["performance-engineering", "production-debugging", "cloudflare-dns-ssl"]],
    ["SEO, data, and measurement", ["ga4-gtm-measurement-integrity", "programmatic-seo", "schema-structured-data", "crawl-analysis-internal-linking", "google-merchant-center-product-data"]],
    ["Integrations", ["rest-api-webhook-integrations"]]
  ];

  function summariesFor(slugs) {
    return slugs
      .map((slug) => skillPages.find((skill) => skill.slug === slug))
      .filter(Boolean)
      .map((skill) => ({
        label: skill.eyebrow,
        title: skill.h1,
        copy: skill.intro,
        bullets: [...(skill.problems || []).slice(0, 2), ...(skill.tasks || []).slice(0, 2)].slice(0, 4),
        href: skillUrl(skill.slug),
        linkLabel: `View ${skill.eyebrow}`
      }));
  }

  const directory = groups.map(([label, slugs]) => ({ label, items: summariesFor(slugs) }));
  let topic = $state("");
  let search = $state("");
  const results = $derived(directory.filter(group => !topic || group.label === topic).map(group => ({
    ...group,
    items: group.items.filter(item => [item.label, item.title, item.copy, ...item.bullets].join(" ").toLowerCase().includes(search.trim().toLowerCase()))
  })).filter(group => group.items.length));
  const matches = $derived(results.reduce((count,group) => count + group.items.length, 0));

  const skillHubLinks = [
    {
      label: "WordPress build path",
      title: "WordPress Theme Development",
      href: "/skills/wordpress-theme-development/",
      copy: "Use this when the work touches PHP templates, child themes, Elementor cleanup, mobile layouts, CSS, JavaScript, or SEO structure."
    },
    {
      label: "Debugging path",
      title: "Production Debugging",
      href: "/skills/production-debugging/",
      copy: "Use this when a real site has broken forms, scripts, APIs, tracking, CMS behavior, or browser-console errors that need tracing."
    },
    {
      label: "Measurement path",
      title: "GA4 & GTM Measurement Integrity",
      href: "/skills/ga4-gtm-measurement-integrity/",
      copy: "Use this when events, conversions, form tracking, ecommerce data, tags, triggers, or campaign reporting need verification."
    },
    {
      label: "Integration path",
      title: "REST API & Webhook Integrations",
      href: "/skills/rest-api-webhook-integrations/",
      copy: "Use this when forms, CRMs, ecommerce systems, CMS tools, payloads, or background jobs need to connect without becoming fragile."
    },
    {
      label: "SEO systems path",
      title: "Programmatic SEO",
      href: "/skills/programmatic-seo/",
      copy: "Use this when scalable pages, metadata patterns, schema, internal links, crawl paths, or data cleanup support SEO implementation."
    },
    {
      label: "Speed path",
      title: "Performance Engineering",
      href: "/skills/performance-engineering/",
      copy: "Use this when slow pages, script bloat, layout shift, cache behavior, hosting limits, or platform weight need a practical review."
    }
  ];
  const skillHubContextualItems = skillHubLinks.slice(0, 4).map((item) => ({
    title: item.title,
    href: item.href,
    titleAttr: `View ${item.title} from the skills hub`,
    copy: item.copy
  }));
  const skillHubInlineParagraphs = [
    [
      "Use ",
      { text: "WordPress Theme Development", href: "/skills/wordpress-theme-development/", title: "View WordPress theme development support for templates, child themes, CSS, JavaScript, and layout cleanup" },
      " when the problem lives in templates, layouts, CSS, JavaScript, or page-builder output. Use ",
      { text: "Production Debugging", href: "/skills/production-debugging/", title: "View production debugging support for live website bugs, scripts, forms, APIs, and tracking" },
      " when the site behavior has to be traced through the real browser, CMS, scripts, hosting, and third-party tools."
    ],
    [
      "For measurement work, start with ",
      { text: "GA4 & GTM Measurement Integrity", href: "/skills/ga4-gtm-measurement-integrity/", title: "View GA4 and Google Tag Manager measurement integrity support" },
      ". For forms, CRMs, ecommerce systems, payloads, and background jobs, use ",
      { text: "REST API & Webhook Integrations", href: "/skills/rest-api-webhook-integrations/", title: "View REST API and webhook integration support" },
      "."
    ]
  ];
</script>

<Seo
  title="Technical Web Skills Behind The Web Guy"
  description="Explore the practical production skills behind The Web Guy, including WordPress engineering, Shopify Plus, performance, debugging, GA4/GTM, APIs, programmatic SEO, and Cloudflare support."
  schema={seoSchema}
/>

<main class="skills-page">
  <Hero
    eyebrow="Technical implementation skills"
    h1="Technical Web Skills for WordPress, SEO, Tracking, APIs, and Performance"
    intro="These are practical production skills used to fix, stabilize, speed up, automate, measure, and improve websites. They support website fixes, improvements, and launch reviews."
    cta="Send a Technical Issue"
    image={staticHeroImages.skills}
  />

  <Breadcrumbs items={breadcrumbs} />

  <section class="section skill-directory section-effect--signals">
    <div class="directory-tools">
      <SectionHeading eyebrow="Skill directory" h2="Find the skill behind the fix." />
      <label>
        <span class="sr-only">Search technical web skills</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
        <input type="search" placeholder="Search skills, platforms or tasks" bind:value={search} />
      </label>
    </div>
    <div class="skill-filter" role="group" aria-label="Filter skills by topic">
      {#each ["", ...directory.map(group => group.label)] as label}
        <button type="button" aria-pressed={topic === label} onclick={() => topic = label}>{label || "All skills"}</button>
      {/each}
    </div>
    <p class="skill-count" role="status">{matches ? matches + (matches === 1 ? " skill" : " skills") : "No matching skills. Try a different term or category."}</p>
    {#if !matches}<button class="button" type="button" onclick={() => { topic = ""; search = ""; }}>Clear filters</button>{/if}
    {#each results as group (group.label)}
      <section class="skill-group">
        <h2>{group.label}</h2>
        <SummaryLinkGrid className="summary-link-grid summary-link-grid--compact" items={group.items} />
      </section>
    {/each}
  </section>

  <ProofPanel proof={skillsHubProof} />
  <section class="section"><p>Know the business task but not the technical cause? <a class="text-link" href="/services/" title="Browse website repair and development services">View Website Services</a> or <a class="text-link" href="/contact/" title="Request a free quote for your website problem">send the problem for a quote</a>.</p></section>
</main>

<style>
  .directory-tools { display:flex; align-items:center; justify-content:space-between; gap:24px; }
  .directory-tools :global(.section-heading) { margin-bottom:0; }
  label { position:relative; width:min(100%,390px); flex-shrink:0; display:block; }
  label svg { position:absolute; left:14px; top:calc(50% - 10px); color:#9cc9dc; }
  .directory-tools input { padding-left:46px; font-size:16px; }
  .skill-filter { display:flex; flex-wrap:wrap; gap:8px; margin-top:26px; }
  .skill-filter button { border:1px solid #304857; background:#0c1924; color:#c2d7e5; border-radius:6px; font-size:14px; line-height:1.4; padding:11px 16px; min-height:44px; box-shadow:none; white-space:normal; }
  .skill-filter button:hover { border-color:var(--accent); }
  .skill-filter button[aria-pressed=true] { background:var(--accent-dark); color:#102431; border-color:var(--accent-dark); }
  .skill-directory .skill-count { margin:16px 0 0; font:12px/1.6 var(--font-mono); }
  .skill-group { margin-top:clamp(30px,4vw,58px); }
  .skill-group h2 { font-size:clamp(25px,2.5vw,36px); letter-spacing:-.04em; margin:0 0 24px; }
  @media(max-width:930px) { .directory-tools { flex-direction:column; align-items:start; } }
</style>
