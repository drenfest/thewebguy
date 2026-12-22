import { goto } from "$app/navigation";
import { contactHrefWithContext, contactSourceType } from "$lib/contact-context.js";
import { absoluteUrl } from "$lib/config/site.js";
import { aiDevelopmentHub, aiDevelopmentPages, aiDevelopmentUrl } from "$lib/data/ai-development.js";
import { blogPosts, blogUrl, faqs, fixNotes, fixNoteUrl, locationPages, locationUrl, mainPages, servicePages, serviceUrl, skillPages, skillUrl, sitesForSale, siteForSaleUrl } from "$lib/data/content.js";
import { quotePricing, quoteQuestions } from "$lib/data/quote-options.js";
import { emptyInputSchema, registerWebMcpTools } from "$lib/webmcp.js";

const catalog = [
  ...mainPages.map(([title, path]) => ({ title, path, type: "page" })),
  ...servicePages.map(item => ({ title: item.h1, path: serviceUrl(item.slug), summary: item.meta, type: "service" })),
  ...[aiDevelopmentHub, ...aiDevelopmentPages].map(item => ({ title: item.eyebrow, path: aiDevelopmentUrl(item.slug), summary: item.meta, type: "service" })),
  ...skillPages.map(item => ({ title: item.h1, path: skillUrl(item.slug), summary: item.meta, type: "skill" })),
  ...locationPages.map(item => ({ title: `${item.city}, ${item.state}`, path: locationUrl(item.slug), summary: item.meta, type: "location" })),
  ...blogPosts.map(item => ({ title: item.h1 || item.title, path: blogUrl(item.slug), summary: item.summary || item.meta, type: "guide" })),
  ...fixNotes.map(item => ({ title: item.title, path: fixNoteUrl(item.slug), summary: item.excerpt || item.metaDescription, type: "web_fix" })),
  ...sitesForSale.map(item => ({ title: item.name, path: siteForSaleUrl(item.slug), type: "site_for_sale" }))
];

function publicResult({ path, ...entry }) {
  return { ...entry, url: absoluteUrl(path) };
}

function terms(value) {
  return String(value ?? "").toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
}

function searchCatalog(query, type) {
  const words = [...new Set(terms(query))];
  const matches = catalog.filter(item => !type || item.type === type).map(item => {
    const titleWords = terms(item.title);
    const summaryWords = terms(item.summary);
    const score = words.reduce((total, word) => total + (titleWords.includes(word) ? 4 : 0) + (summaryWords.includes(word) ? 1 : 0), 0);
    return { item, score };
  });
  return matches.filter(match => !words.length || match.score > 0)
    .sort((a, b) => b.score - a.score).slice(0, 12).map(match => publicResult(match.item));
}

function plainText(value) {
  if (Array.isArray(value)) return value.map(plainText).join("");
  return typeof value === "object" ? value?.text || "" : String(value ?? "");
}

export function registerSiteWebMcp() {
  return registerWebMcpTools([
    {
      name: "search_website_support",
      description: "Find relevant website development services, technical skills, service areas, troubleshooting guides, past fixes and sites for sale on The Web Guy website.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Keywords describing the work or topic", maxLength: 200 },
          type: { type: "string", enum: ["service", "skill", "location", "guide", "web_fix", "site_for_sale", "page"] }
        },
        additionalProperties: false
      },
      annotations: { readOnlyHint: true },
      execute: ({ query = "", type } = {}) => ({ results: searchCatalog(query.slice(0, 200), type) })
    },
    {
      name: "get_current_page",
      description: "Identify the current public page and its website support topic.",
      inputSchema: emptyInputSchema,
      annotations: { readOnlyHint: true },
      execute: () => ({
        title: document.title,
        heading: document.querySelector("main h1")?.textContent?.trim() || "",
        description: document.querySelector('meta[name="description"]')?.content || "",
        url: absoluteUrl(location.pathname),
        type: contactSourceType(location.pathname)
      })
    },
    {
      name: "get_quote_information",
      description: "Explain pricing, free quotes, how work is scoped, and when paid website support starts.",
      inputSchema: emptyInputSchema,
      annotations: { readOnlyHint: true },
      execute: () => ({
        pricing: quotePricing.map(([type, rate, description]) => ({ type, rate, description })),
        questions: quoteQuestions.map(([question, answer]) => ({ question, answer })),
        pricingUrl: absoluteUrl("/rate/"),
        contactUrl: absoluteUrl("/contact/")
      })
    },
    {
      name: "get_website_support_faqs",
      description: "Read frequently asked questions about supported platforms, website fixes, SEO, tracking, agency support and the inquiry process.",
      inputSchema: emptyInputSchema,
      annotations: { readOnlyHint: true },
      execute: () => ({ questions: faqs.map(([question, answer, path]) => ({ question, answer: plainText(answer), url: absoluteUrl(path) })) })
    },
    {
      name: "open_website_request",
      description: "Open the free quote and task request form to contact The Web Guy, carrying the current page context. Then use submit_website_request with the visitor's approved contact details and brief.",
      inputSchema: emptyInputSchema,
      async execute() {
        const path = location.pathname;
        const target = contactHrefWithContext("/contact/#request-form", {
          sourcePath: path,
          sourceTitle: document.querySelector("main h1")?.textContent?.trim() || document.title,
          sourceCta: "webmcp_quote_request"
        });
        await goto(target);
        return { ok: true, url: absoluteUrl(target), nextTool: "submit_website_request" };
      }
    }
  ]);
}
