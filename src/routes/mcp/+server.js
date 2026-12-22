import { hostHeaderValidationResponse, originValidationResponse } from "@modelcontextprotocol/server";
import { siteOrigin } from "$lib/config/site.js";
import { publicMcpHandler } from "$lib/server/public-mcp.js";

// MCP clients must reach the registered endpoint without a redirect on POST.
export const trailingSlash = "never";

const hostname = new URL(siteOrigin).hostname;
const localHosts = ["localhost", "127.0.0.1", "[::1]"];
const publicHosts = [hostname, `www.${hostname}`];
const allowedHosts = [...publicHosts, ...localHosts];

// Small bounded, process-local budget for public discovery requests.
const WINDOW_MS = 60000;
const LIMIT = 180;
const MAX_CLIENTS = 2048;
let windowStart = 0;
let total = 0;
const clients = new Map();

function withinBudget(getClientAddress) {
  const now = Date.now();
  if (now - windowStart >= WINDOW_MS) {
    windowStart = now;
    clients.clear();
    total = 0;
  }
  let key = "unknown";
  try { key = getClientAddress(); } catch { /* Use shared budget if no trusted address is configured. */ }
  if (!clients.has(key) && clients.size >= MAX_CLIENTS) return false;
  const count = clients.get(key) || 0;
  if (count >= LIMIT || total >= 1800) return false;
  clients.set(key, count + 1);
  total++;
  return true;
}

function rejection(status, message, extraHeaders = {}) {
  return Response.json({ jsonrpc: "2.0", error: { code: -32000, message }, id: null }, {
    status, headers: { "Cache-Control": "no-store", ...extraHeaders }
  });
}

async function handle({ request, getClientAddress }) {
  const requestUrl = new URL(request.url);
  const origin = request.headers.get("origin");
  const localRequest = localHosts.includes(requestUrl.hostname);
  // Browser origins must match the canonical HTTPS site or the exact local test origin.
  const allowedOrigins = localRequest ? [requestUrl.origin] : [siteOrigin, `https://www.${hostname}`];
  if (origin && !allowedOrigins.includes(origin)) return rejection(403, "Origin not allowed.");
  const blocked = hostHeaderValidationResponse(request, allowedHosts)
    ?? originValidationResponse(request, localRequest ? localHosts : publicHosts);
  if (blocked) return blocked;
  if (!withinBudget(getClientAddress)) return rejection(429, "Request limit reached. Try again shortly.", { "Retry-After": "60" });
  if (request.method === "POST") {
    const acceptedTypes = (request.headers.get("accept") || "").toLowerCase().split(",").map(value => value.split(";")[0].trim());
    if (!acceptedTypes.includes("application/json") || !acceptedTypes.includes("text/event-stream")) {
      return rejection(406, "MCP clients must accept application/json and text/event-stream.");
    }
  }
  const response = await publicMcpHandler.fetch(request);
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(response.body, { status: response.status, headers });
}

export const POST = handle;
export const GET = handle;
export const DELETE = handle;
