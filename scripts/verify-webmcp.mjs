// Run against a local app with Chrome installed: node scripts/verify-webmcp.mjs http://127.0.0.1:4199
import assert from "node:assert/strict";
import { chromium } from "playwright";

const target = new URL(process.argv[2] || "http://127.0.0.1:4199");
assert(["localhost", "127.0.0.1", "[::1]"].includes(target.hostname), "Use a local verification server");
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--enable-experimental-web-platform-features", "--enable-blink-features=WebMCP"] });

try {
  const page = await browser.newPage();
  const submitted = [];
  let responseMode = "success";
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin !== target.origin) return route.abort();
    if (url.pathname.replace(/\/$/, "") !== "/api/contact") return route.continue();
    submitted.push(route.request().postDataJSON());
    const response = responseMode === "failure" ? { status: 502, json: { message: "Delivery failed." } }
      : responseMode === "filtered" ? { json: { ok: true, mode: "filtered" } }
      : { json: { ok: true, mode: "gmail-api-email", clientOps: "created" } };
    return route.fulfill(response);
  });

  async function waitForTool(name) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const names = await page.evaluate(async () => (await document.modelContext?.getTools?.())?.map(tool => tool.name) || []);
      if (names.includes(name)) return;
      await page.waitForTimeout(250);
    }
    assert.fail(`Tool was not discoverable: ${name}`);
  }
  async function execute(name, input = {}) {
    await waitForTool(name);
    const result = await page.evaluate(async ({ name, input }) => {
      const tools = await document.modelContext.getTools();
      return document.modelContext.executeTool(tools.find(tool => tool.name === name), input);
    }, { name, input });
    return typeof result === "string" ? JSON.parse(result) : result;
  }
  const brief = { name: "Local Test", email: "local-test@example.com", details: "Fix the broken WordPress form.", url: "https://example.com/contact/", timeline: "This week", confirmed: true };

  await page.goto(`${target.origin}/services/wordpress-support/`);
  const search = await execute("search_website_support", { query: "WordPress", type: "service" });
  assert(search.results.some(item => item.url.endsWith("/services/wordpress-support/")), "Service search returns relevant public pages");
  const pricing = await execute("get_quote_information");
  assert(pricing.pricing.some(item => item.rate.includes("$70") && item.rate.includes("$90")), "Pricing is sourced from the quote page");
  assert((await execute("get_current_page")).url.endsWith("/services/wordpress-support/"));
  assert((await execute("get_website_support_faqs")).questions.length > 0);

  await execute("open_website_request");
  await page.waitForURL("**/contact/**");
  await waitForTool("submit_website_request");
  assert.equal((await execute("submit_website_request", { ...brief, confirmed: false })).ok, false);
  assert.equal(submitted.length, 0, "An unapproved inquiry sends nothing");
  assert.equal((await execute("submit_website_request", { ...brief, email: "invalid" })).ok, false);
  assert.equal(submitted.length, 0, "Invalid form input sends nothing");

  responseMode = "failure";
  assert.equal((await execute("submit_website_request", brief)).ok, false);
  assert.equal(await page.locator('[name="details"]').inputValue(), brief.details, "Failed delivery preserves the brief");
  responseMode = "success";
  assert.equal((await execute("submit_website_request", brief)).ok, true);
  assert.equal(submitted.at(-1).sourcePagePath, "/services/wordpress-support/");
  assert.equal(submitted.at(-1).sourceCta, "webmcp_quote_request");
  assert.equal(submitted.at(-1).service, "WordPress Support");
  assert.equal(submitted.at(-1).details, brief.details);
  assert.equal((await execute("submit_website_request", brief)).ok, false);
  assert.equal(submitted.length, 2, "A delivered inquiry cannot be resubmitted from the form");

  await page.locator('a[href="/rate/"]').first().evaluate(link => link.click());
  await page.waitForURL("**/rate/");
  await waitForTool("submit_page_inquiry");
  assert(!(await page.evaluate(async () => (await document.modelContext.getTools()).map(tool => tool.name))).includes("submit_website_request"), "Contact-only tool is removed on navigation");
  responseMode = "filtered";
  assert.equal((await execute("submit_page_inquiry", brief)).ok, false, "Filtered requests never claim delivery");
  assert.equal(submitted.at(-1).sourcePagePath, "/rate/");

  await page.goto(`${target.origin}/sites-for-sale/`);
  responseMode = "success";
  assert.equal((await execute("submit_page_inquiry", { ...brief, details: "I am interested in buying a site." })).ok, true);
  assert.equal(submitted.at(-1).sourcePagePath, "/sites-for-sale/");
  assert.equal(submitted.at(-1).workType, "Site purchase inquiry");

  console.log("PASS: native WebMCP discovery, service search, pricing, FAQs, navigation, consent, validation, delivery failure/retry, source tracking, duplicate prevention, form tool cleanup and inline inquiries.");
} finally {
  await browser.close();
}
