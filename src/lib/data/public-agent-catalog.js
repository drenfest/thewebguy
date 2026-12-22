import { absoluteUrl } from "$lib/config/site.js";
import { aiDevelopmentHub, aiDevelopmentPages, aiDevelopmentUrl } from "$lib/data/ai-development.js";
import { blogPosts, blogUrl, faqs, fixNotes, fixNoteUrl, locationPages, locationUrl, mainPages, servicePages, serviceUrl, skillPages, skillUrl, sitesForSale, siteForSaleUrl } from "$lib/data/content.js";
import { hourlyRateUsd, quotePricing, quoteQuestions } from "$lib/data/quote-options.js";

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

export function searchCatalog(query, type) {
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

export const catalogTypes = ["service", "skill", "location", "guide", "web_fix", "site_for_sale", "page"];

export function getQuoteInformation() {
  return {
    pricing: quotePricing.map(([type, rate, description]) => ({ type, rate, description })),
    questions: quoteQuestions.map(([question, answer]) => ({ question, answer })),
    pricingUrl: absoluteUrl("/rate/"),
    contactUrl: absoluteUrl("/contact/")
  };
}

export function getWebsiteSupportFaqs() {
  return { questions: faqs.map(([question, answer, path]) => ({ question, answer: plainText(answer), url: absoluteUrl(path) })) };
}

// Resolve exact public paths against the site's catalog without fetching caller URLs.
export function getServiceDetails(path) {
  const service = servicePages.find(item => serviceUrl(item.slug) === path);
  const aiService = [aiDevelopmentHub, ...aiDevelopmentPages].find(item => aiDevelopmentUrl(item.slug) === path);
  const item = service || aiService;
  if (!item) return null;
  return {
    title: item.h1 || item.eyebrow,
    url: absoluteUrl(path),
    summary: item.intro,
    audience: item.audience || "",
    topics: (item.sections || []).map(section => section.h2),
    // These are the same labels used by the actual contact form.
    contactService: service ? item.h1 : item.eyebrow
  };
}

export function getWorkExample(path) {
  const note = fixNotes.find(item => fixNoteUrl(item.slug) === path);
  if (!note) return null;
  return {
    title: note.title,
    url: absoluteUrl(path),
    summary: note.excerpt || note.metaDescription,
    problem: note.problemSummary,
    work: note.whatIChanged,
    result: note.resultSummary,
    context: "Published anonymized historical work note. Results and costs vary with each project."
  };
}

export function calculateHourlyPlanningRange(hours) {
  return {
    currency: "USD",
    assumedHours: hours,
    hourlyRate: hourlyRateUsd,
    minimum: Math.round(hours * hourlyRateUsd.minimum * 100) / 100,
    maximum: Math.round(hours * hourlyRateUsd.maximum * 100) / 100,
    basis: "Caller-supplied hours multiplied by the published general hourly range. Subject to scope review, volume pricing and project-based quotes. No labor time, availability or final price has been assessed.",
    pricingUrl: absoluteUrl("/rate/")
  };
}
