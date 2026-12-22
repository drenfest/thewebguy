// Run against the local site only. All tool calls are read-only.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import http from "node:http";

const target = new URL(process.argv[2] || "http://127.0.0.1:4199");
assert(["localhost", "127.0.0.1", "[::1]"].includes(target.hostname), "Use a local verification server");
const endpoint = new URL("/mcp", target);
const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
const clientInfo = { name: "thewebguy-verification", version: "1.0.0" };
const modern = "2026-07-28";
const legacy = "2025-11-25";
let id = 0;

async function post(body, extra = {}) {
  return fetch(endpoint, { method: "POST", headers: { ...headers, ...extra }, body: JSON.stringify(body), redirect: "manual", signal: AbortSignal.timeout(20000) });
}

async function decode(response) {
  const body = await response.text();
  if (response.headers.get("content-type")?.includes("text/event-stream")) {
    const event = body.split(/\r?\n/).find(line => line.startsWith("data: "));
    assert(event, `Missing MCP SSE result: ${body}`);
    return JSON.parse(event.slice(6));
  }
  return JSON.parse(body);
}

function modernRequest(method, params = {}) {
  return {
    body: { jsonrpc: "2.0", id: ++id, method, params: { ...params, _meta: {
      "io.modelcontextprotocol/protocolVersion": modern,
      "io.modelcontextprotocol/clientInfo": clientInfo,
      "io.modelcontextprotocol/clientCapabilities": {}
    } } },
    extra: { "MCP-Protocol-Version": modern, "Mcp-Method": method, ...(params.name && { "Mcp-Name": params.name }) }
  };
}

async function request(method, params = {}, version = modern) {
  const { body, extra } = version === modern ? modernRequest(method, params) : {
    body: { jsonrpc: "2.0", id: ++id, method, params }, extra: { "MCP-Protocol-Version": version }
  };
  const response = await post(body, extra);
  const decoded = await decode(response);
  assert.equal(decoded.id, body.id);
  return { response, decoded };
}

async function success(method, params, version) {
  const { response, decoded } = await request(method, params, version);
  assert.equal(response.status, 200, JSON.stringify(decoded));
  assert.match(response.headers.get("cache-control"), /no-store/);
  assert(!decoded.error, JSON.stringify(decoded));
  return decoded.result;
}

async function call(name, args = {}, version = modern) {
  return success("tools/call", { name, arguments: args }, version);
}

const initialize = await success("initialize", { protocolVersion: legacy, capabilities: {}, clientInfo }, legacy);
assert.equal(initialize.protocolVersion, legacy);
assert.equal(initialize.serverInfo.name, "io.github.drenfest/thewebguy");
const initialized = await post({ jsonrpc: "2.0", method: "notifications/initialized" }, { "MCP-Protocol-Version": legacy });
assert.equal(initialized.status, 202);
assert.equal(await initialized.text(), "");
const discovery = await success("server/discover");
assert(discovery.supportedVersions.includes(modern));

const expectedNames = ["search_website_support", "get_service_details", "get_work_example", "get_quote_information", "get_website_support_faqs", "calculate_hourly_planning_range", "prepare_quote_request"];
for (const version of [modern, legacy]) {
  const { tools } = await success("tools/list", {}, version);
  assert.deepEqual(tools.map(tool => tool.name).sort(), [...expectedNames].sort());
  assert(tools.every(tool => tool.annotations.readOnlyHint && tool.annotations.destructiveHint === false));
  assert(tools.every(tool => tool.inputSchema.additionalProperties === false));
  const quote = await call("get_quote_information", {}, version);
  assert(quote.structuredContent.pricing.some(item => item.rate.includes("$70") && item.rate.includes("$90")));
}

const services = (await call("search_website_support", { query: "wordpress", type: "service" })).structuredContent.results;
const service = services.find(item => item.path === "/services/wordpress-support/");
assert(service?.url.endsWith(service.path));
const details = (await call("get_service_details", { path: service.path })).structuredContent;
assert.equal(details.contactService, "WordPress Support");
assert(details.summary && details.topics.length);
const examples = (await call("search_website_support", { type: "web_fix" })).structuredContent.results;
const example = (await call("get_work_example", { path: examples[0].path })).structuredContent;
assert(example.result && example.url === examples[0].url);
assert((await call("get_website_support_faqs")).structuredContent.questions.length);

const range = (await call("calculate_hourly_planning_range", { hours: 2.5 })).structuredContent;
assert.equal(range.minimum, 175);
assert.equal(range.maximum, 225);
assert.equal(range.assumedHours, 2.5);

const input = { details: "Synthetic verification: repair a broken form.", expectedResult: "Valid form submissions show confirmation.", servicePath: service.path, websiteUrl: "https://example.invalid/contact/", timeline: "This week", workType: "One-time fix", estimatedHours: 2 };
const draft = (await call("prepare_quote_request", input)).structuredContent;
assert.equal(draft.status, "draft_only");
assert.equal(draft.submitted, false);
assert.equal(draft.requiresHumanApproval, true);
assert.equal(draft.quoteDraft.service, "WordPress Support");
assert(draft.quoteDraft.details.includes(input.expectedResult));
assert.equal(draft.quoteDraft.url, input.websiteUrl);
assert.equal(draft.planningRange.minimum, 140);
assert.equal(draft.planningRange.maximum, 180);
assert.equal(new URL(draft.contactUrl).searchParams.get("source_cta"), "mcp_quote_request");
assert(!draft.contactUrl.includes(encodeURIComponent(input.details)), "Private scope must never be embedded in the review URL");
const noHours = (await call("prepare_quote_request", { details: input.details, expectedResult: input.expectedResult })).structuredContent;
assert.equal(noHours.planningRange, null, "No invented hours or price");

for (const [name, args] of [
  ["calculate_hourly_planning_range", { hours: -1 }],
  ["calculate_hourly_planning_range", { hours: "2" }],
  ["get_service_details", { path: "/local/intake/" }],
  ["get_service_details", { path: "/api/contact/" }],
  ["get_work_example", { path: "/local/" }],
  ["prepare_quote_request", { ...input, email: "test@example.invalid" }],
  ["prepare_quote_request", { ...input, websiteUrl: "file:///private" }],
  ["prepare_quote_request", { ...input, websiteUrl: "https://user:password@example.invalid" }],
  ["prepare_quote_request", { ...input, details: "x".repeat(2001) }],
  ["prepare_quote_request", { ...input, servicePath: "/local/intake/" }],
  ["prepare_quote_request", { details: "", expectedResult: "Test" }],
  ["submit_website_request", input]
]) {
  const { decoded } = await request("tools/call", { name, arguments: args });
  assert(decoded.error || decoded.result?.isError, `Unexpected success for ${name}: ${JSON.stringify(args)}`);
}

const read = modernRequest("tools/list");
assert.equal((await post(read.body, { ...read.extra, Origin: "https://attacker.invalid" })).status, 403);
assert.equal((await post(read.body, { ...read.extra, "Mcp-Method": "tools/call" })).status, 400);
assert.equal((await post({ ...read.body, params: { ...read.body.params, padding: "x".repeat(17000) } }, read.extra)).status, 413);
assert.equal((await post(read.body, { ...read.extra, Accept: "text/plain" })).status, 406);
assert.equal((await fetch(endpoint, { redirect: "manual" })).status, 405);
const badHost = await new Promise((resolve, reject) => {
  const req = http.request(endpoint, { method: "POST", headers: { ...headers, ...read.extra, Host: "attacker.invalid" } }, response => {
    response.resume(); resolve(response.statusCode);
  });
  req.once("error", reject);
  req.end(JSON.stringify(read.body));
});
assert.equal(badHost, 403);

const metadata = await fetch(new URL("/server.json", target)).then(response => response.json());
assert.deepEqual(metadata, JSON.parse(await readFile(new URL("../server.json", import.meta.url), "utf8")));
assert(metadata.description.length <= 100);
assert.equal(metadata.remotes[0].url, "https://thewebguy.app/mcp");
const short = await fetch(new URL("/llms.txt", target)).then(response => response.text());
const full = await fetch(new URL("/llms-full.txt", target)).then(response => response.text());
assert(Buffer.byteLength(short) < 8000 && Buffer.byteLength(short) > 2000);
assert(short.indexOf("https://thewebguy.app/mcp") < 2500 && short.indexOf("$70") < 1000);
assert(full.length > 400000 && full.includes("Historical charge:"));
for (const text of [short, full]) assert(text.includes("submit_website_request") && text.includes("/llms-full.txt"), "Discovery guidance is missing");

// Exercise the request budget using only loopback GETs at the end of the suite.
let limited = false;
for (let attempt = 0; attempt < 181; attempt++) {
  const response = await fetch(endpoint);
  await response.text();
  if (response.status === 429) {
    assert.equal(response.headers.get("retry-after"), "60");
    limited = true;
    break;
  }
}
assert(limited, "Public request budget was not enforced");
console.log("PASS: modern and legacy MCP, seven public read-only tools, scope and pricing, invalid inputs, host/origin, header and body limits, discovery files, metadata and request budget.");
