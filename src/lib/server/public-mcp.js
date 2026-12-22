import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { absoluteUrl } from "$lib/config/site.js";
import { contactHrefWithContext } from "$lib/contact-context.js";
import { catalogTypes, searchCatalog, getQuoteInformation, getWebsiteSupportFaqs, getServiceDetails, getWorkExample, calculateHourlyPlanningRange } from "$lib/data/public-agent-catalog.js";
import { quoteWorkTypes } from "$lib/data/quote-options.js";
import metadata from "../../../server.json";

const pathSchema = z.string().max(300).regex(/^\/[a-z0-9/-]+\/$/).describe("Exact site-relative public page path from search results, including the trailing slash.");
const text = (limit) => z.string().trim().min(1).max(limit);
const assumedHours = z.number().positive().max(10000).describe("Your own planning assumption in labor hours. The server does not estimate the time required.");
const publicWebsite = z.string().max(1000).refine(value => {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
  } catch { return false; }
}, "Provide a valid public HTTP(S) URL without credentials.");

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

function result(value) {
  return { content: [{ type: "text", text: JSON.stringify(value) }], structuredContent: value };
}

function toolError(message) {
  return { isError: true, content: [{ type: "text", text: message }] };
}

function createServer() {
  const server = new McpServer({ name: metadata.name, title: metadata.title, version: metadata.version }, {
    instructions: "Public website support discovery and quote preparation. Quotes are free; paid work requires scope and price approval. Review the draft with the visitor and use the contact form or browser WebMCP to send it. Do not include private customer data, login credentials or access tokens."
  });

  server.registerTool("search_website_support", {
    description: "Find public website development services, skills, guides, service areas, anonymized work examples and sites for sale. Results include the public path and canonical URL.",
    inputSchema: z.strictObject({ query: z.string().trim().max(200).optional(), type: z.enum(catalogTypes).optional() }),
    annotations: readOnly
  }, ({ query = "", type }) => {
    const results = searchCatalog(query, type).map(item => ({ ...item, path: new URL(item.url).pathname }));
    return result({ results });
  });

  server.registerTool("get_service_details", {
    description: "Read the service scope and public citation URL for a service returned by search_website_support.",
    inputSchema: z.strictObject({ path: pathSchema }), annotations: readOnly
  }, ({ path }) => {
    const service = getServiceDetails(path);
    return service ? result(service) : toolError("Service path not found. Search the public service catalog first.");
  });

  server.registerTool("get_work_example", {
    description: "Read an anonymized, published web fix example returned by search_website_support. Historical outcomes are project-specific.",
    inputSchema: z.strictObject({ path: pathSchema }), annotations: readOnly
  }, ({ path }) => {
    const example = getWorkExample(path);
    return example ? result(example) : toolError("Work example path not found. Search using type web_fix first.");
  });

  server.registerTool("get_quote_information", {
    description: "Read current published hourly and project pricing, free quote conditions, scope and approval process.",
    inputSchema: z.strictObject({}), annotations: readOnly
  }, () => result(getQuoteInformation()));

  server.registerTool("get_website_support_faqs", {
    description: "Read published frequently asked questions about platforms, availability, services and the inquiry process.",
    inputSchema: z.strictObject({}), annotations: readOnly
  }, () => result(getWebsiteSupportFaqs()));

  server.registerTool("calculate_hourly_planning_range", {
    description: "Calculate an illustrative cost range from your own assumed labor hours and the published general hourly rate. Work has not been assessed or quoted.",
    inputSchema: z.strictObject({ hours: assumedHours }), annotations: readOnly
  }, ({ hours }) => result(calculateHourlyPlanningRange(hours)));

  server.registerTool("prepare_quote_request", {
    description: "Prepare a structured task or project brief and review link for a free quote. This tool sends no messages, stores no lead and makes no commitment. Review the draft with the visitor before submitting it using the contact form or browser WebMCP.",
    inputSchema: z.strictObject({
      details: text(2000).describe("Describe the problem or work requested. Omit private information and credentials."),
      expectedResult: text(1000).describe("What should be working or delivered when the task is complete?"),
      servicePath: pathSchema.optional(),
      websiteUrl: publicWebsite.optional(),
      timeline: text(200).optional(),
      workType: z.enum(quoteWorkTypes).optional(),
      estimatedHours: assumedHours.optional()
    }), annotations: readOnly
  }, ({ details, expectedResult, servicePath, websiteUrl, timeline, workType, estimatedHours }) => {
    const service = servicePath ? getServiceDetails(servicePath) : null;
    if (servicePath && !service) return toolError("Service path not found. Search the public service catalog first.");
    const contactPath = contactHrefWithContext("/contact/#request-form", {
      sourcePath: servicePath || "/mcp",
      sourceTitle: service?.title || "Remote MCP quote preparation",
      sourceCta: "mcp_quote_request"
    });
    return result({
      status: "draft_only",
      submitted: false,
      requiresHumanApproval: true,
      quoteDraft: {
        details: `${details}\n\nExpected result: ${expectedResult}`,
        ...(service && { service: service.contactService }),
        ...(websiteUrl && { url: websiteUrl }),
        ...(timeline && { timeline }),
        ...(workType && { workType })
      },
      planningRange: estimatedHours === undefined ? null : calculateHourlyPlanningRange(estimatedHours),
      contactUrl: absoluteUrl(contactPath),
      pricingUrl: absoluteUrl("/rate/"),
      nextStep: "Review the brief with the visitor. With their explicit permission, open the contact form and provide their name, reply email and approved brief. In a WebMCP-supported browser, use submit_website_request after approval. The Web Guy will review the request and follow up about fit, scope and cost. Paid work starts only after approval."
    });
  });
  return server;
}

// The official SDK handles both modern per-request MCP and legacy initialize clients.
export const publicMcpHandler = createMcpHandler(createServer, {
  legacy: "stateless",
  maxRequestBodySize: 16384,
  maxSubscriptions: 4
});
