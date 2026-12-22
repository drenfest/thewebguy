import { goto } from "$app/navigation";
import { contactHrefWithContext, contactSourceType } from "$lib/contact-context.js";
import { absoluteUrl } from "$lib/config/site.js";
import { emptyInputSchema, registerWebMcpTools } from "$lib/webmcp.js";
import { catalogTypes, searchCatalog, getQuoteInformation, getWebsiteSupportFaqs } from "$lib/data/public-agent-catalog.js";

export function registerSiteWebMcp() {
  return registerWebMcpTools([
    {
      name: "search_website_support",
      description: "Find relevant website development services, technical skills, service areas, troubleshooting guides, past fixes and sites for sale on The Web Guy website.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Keywords describing the work or topic", maxLength: 200 },
          type: { type: "string", enum: catalogTypes }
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
      execute: getQuoteInformation
    },
    {
      name: "get_website_support_faqs",
      description: "Read frequently asked questions about supported platforms, website fixes, SEO, tracking, agency support and the inquiry process.",
      inputSchema: emptyInputSchema,
      annotations: { readOnlyHint: true },
      execute: getWebsiteSupportFaqs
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
