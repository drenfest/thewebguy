<script>
  import Seo from "$lib/components/Seo.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import FaqList from "$lib/components/FaqList.svelte";
  import CtaBand from "$lib/components/CtaBand.svelte";
  import TopicalLinks from "$lib/components/TopicalLinks.svelte";
  import ContextualSupport from "$lib/components/ContextualSupport.svelte";
  import InternalLinkCopy from "$lib/components/InternalLinkCopy.svelte";
  import { faqs } from "$lib/data/content.js";
  import { staticHeroImages } from "$lib/data/hero-images.js";
  import { breadcrumbSchema, faqSchema, schemaList } from "$lib/data/schema.js";

  const breadcrumbs = [
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "FAQ", title: "Current page: Contract website help FAQ" }
  ];
  const seoSchema = schemaList(
    breadcrumbSchema(breadcrumbs, "/faq/"),
    faqSchema(faqs)
  );
  const faqGroups = [
    {id:"quotes-and-agencies",heading:"Quotes and agency work",items:faqs.slice(0,3)},
    {id:"platform-support",heading:"WordPress and ecommerce platforms",items:faqs.slice(3,8)},
    {id:"search-and-pages",heading:"SEO, landing pages, and performance",items:faqs.slice(8,15)},
    {id:"tracking-and-connections",heading:"Tracking, forms, and integrations",items:faqs.slice(15,19)},
    {id:"working-together",heading:"Ongoing support and getting started",items:faqs.slice(19)}
  ];

  const faqTopicalLinks = [
    {
      label: "Pricing answer",
      title: "How Quotes Work",
      href: "/rate/",
      copy: "Use this for the quote process, task fit, ongoing support, small projects, agency overflow, and what the agreed scope includes."
    },
    {
      label: "Service answer",
      title: "Website Services",
      href: "/services/",
      copy: "Use this when the question is really about which service fits WordPress, fixes, SEO, tracking, ecommerce, APIs, or support."
    },
    {
      label: "WordPress answer",
      title: "WordPress Support",
      href: "/services/wordpress-support/",
      copy: "Use this for questions about themes, plugins, Elementor, page builders, PHP templates, CSS, JavaScript, and WordPress cleanup."
    },
    {
      label: "SEO answer",
      title: "Technical SEO Implementation",
      href: "/services/technical-seo-implementation/",
      copy: "Use this for questions about audit implementation, schema, redirects, crawl cleanup, headings, metadata, and internal links."
    },
    {
      label: "Tracking answer",
      title: "Analytics & Tracking",
      href: "/services/analytics-tracking/",
      copy: "Use this for questions about GA4, GTM, pixels, forms, conversion events, ecommerce measurement, and reporting accuracy."
    },
    {
      label: "Request answer",
      title: "Contact",
      href: "/contact/",
      copy: "Use the request form when the FAQ answered enough and you are ready to send the URL, context, timeline, and desired outcome."
    }
  ];
  const faqContextualItems = faqTopicalLinks.slice(0, 5).map((item) => ({
    title: item.title,
    href: item.href,
    titleAttr: `View ${item.title} from the FAQ page`,
    copy: item.copy
  }));
  const faqInlineParagraphs = [
    [
      "For pricing questions, start with the ",
      { text: "How Quotes Work", href: "/rate/", title: "View the website quote process" },
      ". For routing questions, use ",
      { text: "Website Services", href: "/services/", title: "View all website service options" },
      " before choosing a specific page like ",
      { text: "WordPress Support", href: "/services/wordpress-support/", title: "View WordPress support for themes, plugins, page builders, PHP, CSS, and JavaScript" },
      " or ",
      { text: "Technical SEO Implementation", href: "/services/technical-seo-implementation/", title: "View technical SEO implementation for audit notes, schema, redirects, headings, and internal links" },
      "."
    ],
    [
      "If the question is about GA4, GTM, pixels, forms, or ecommerce measurement, go deeper with ",
      { text: "Analytics & Tracking", href: "/services/analytics-tracking/", title: "View analytics and tracking support for GA4, GTM, pixels, form events, and ecommerce measurement" },
      ". If the FAQ gives enough context and the site is ready to review, use ",
      { text: "Contact", href: "/contact/", title: "Open the website support request form" },
      "."
    ]
  ];
</script>

<Seo
  title="The Web Guy FAQ | Contract Website Help"
  description="Answers about The Web Guy’s quote process, WordPress support, agency overflow, SEO implementation, landing pages, tracking, ecommerce, and ongoing support."
  schema={seoSchema}
/>

<main class="faq-directory">
  <Hero
    compact={true}
    showCapabilityLinks={false}
    eyebrow="Contract website help FAQ"
    h1="The Web Guy FAQ"
    intro="Answers about the quote process, WordPress support, agency overflow, SEO implementation, landing pages, tracking, ecommerce, and ongoing support."
    image={staticHeroImages.faq}
  />
  <Breadcrumbs items={breadcrumbs} />
  <section class="section section-effect section-effect--grid section-effect--low">
    <p>Start with the question that matches your project. Each answer links to the service or quote details when you need more context.</p>
    <nav class="cred-strip" aria-label="FAQ topics">
      {#each faqGroups as group}<a href={`#${group.id}`} title={`Read ${group.heading} website support questions`}>{group.heading}</a>{/each}
      <a href="#ask-a-question" title="Ask a question about website development or support">Ask a question ↘</a>
    </nav>
  </section>
  <section class="section faq-catalog" aria-label="Website support questions and answers">
    <FaqList items={faqs} groups={faqGroups} showLinks />
  </section>
  <CtaBand />
</main>

<style>
  .faq-directory .section:has(.cred-strip) { padding-bottom: 24px; }
  .faq-directory .section.faq-catalog { border: 0; padding-top: 0; }
</style>
