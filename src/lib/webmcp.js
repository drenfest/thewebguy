import { MIN_CONTACT_FORM_AGE_MS } from "$lib/contact-context.js";

export function getModelContext() {
  return typeof document === "undefined" ? undefined : document.modelContext ?? navigator.modelContext;
}

// Chrome's original preview exposed the context on navigator. Current versions
// use document.modelContext and an AbortSignal to manage tool lifetimes.
export function registerWebMcpTools(tools) {
  const context = getModelContext();
  if (typeof context?.registerTool !== "function") return () => {};

  const controller = new AbortController();
  const registrations = tools.map(async (tool) => {
    try {
      await context.registerTool(tool, { signal: controller.signal });
      if (controller.signal.aborted) context.unregisterTool?.(tool.name);
    } catch (error) {
      if (!controller.signal.aborted) console.warn(`WebMCP registration failed: ${tool.name}`, error);
    }
  });
  context.waitForToolsUntil?.(Promise.allSettled(registrations));

  return () => {
    controller.abort();
    // Older previews require explicit cleanup.
    if (typeof context.unregisterTool === "function") {
      for (const tool of tools) {
        try { context.unregisterTool(tool.name); } catch { /* Already removed. */ }
      }
    }
  };
}

export const emptyInputSchema = { type: "object", properties: {}, additionalProperties: false };

export const inquiryFields = {
  name: { type: "string", description: "Your name", minLength: 1, maxLength: 4000 },
  email: { type: "string", description: "Your email address for a reply", format: "email", maxLength: 4000 },
  details: { type: "string", description: "The task, problem, or project goal and expected result. Exclude passwords, API keys and private customer data.", minLength: 1, maxLength: 4000 },
  url: { type: "string", description: "Website or relevant page URL, if available", maxLength: 4000 },
  timeline: { type: "string", description: "Desired timing or deadline", maxLength: 4000 }
};

export function inquiryTool({ name, description, additionalFields = {}, execute }) {
  const fields = { ...inquiryFields, ...additionalFields };
  return {
    name,
    description,
    inputSchema: {
      type: "object",
      properties: {
        ...fields,
        confirmed: { type: "boolean", description: "True only after the visitor has reviewed the details and authorized sending the request to The Web Guy." }
      },
      required: ["name", "email", "details", "confirmed"],
      additionalProperties: false
    },
    annotations: { readOnlyHint: false, consequentialHint: true },
    async execute(input = {}, { signal } = {}) {
      if (signal?.aborted) return { ok: false, message: "The request was cancelled." };
      if (input.confirmed !== true) return { ok: false, message: "Please obtain the visitor's permission to send the request." };
      const values = {};
      for (const [key, schema] of Object.entries(fields)) {
        const value = input[key] ?? "";
        if (typeof value !== "string" || value.length > (schema.maxLength ?? 4000) || (schema.enum && value && !schema.enum.includes(value))) {
          return { ok: false, message: `Invalid ${key}. Please use the supplied field options and limits.` };
        }
        values[key] = value.trim();
      }
      if (!values.name || !values.email || !values.details) return { ok: false, message: "Name, email and project details are required." };
      if (values.url && !/^https?:\/\//i.test(values.url)) return { ok: false, message: "Provide a full HTTP or HTTPS website URL." };
      return execute(values, signal);
    }
  };
}

export async function waitForContactFormAge(loadedAt) {
  const remaining = MIN_CONTACT_FORM_AGE_MS - (Date.now() - Number(loadedAt));
  if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining));
}
