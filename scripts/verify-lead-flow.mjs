// Exercise the real contact endpoint with synthetic environment and mocked Gmail delivery.
// No credentials are loaded and no network requests or emails are sent.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { contactHrefWithContext } from "../src/lib/contact-context.js";

const fakeEnv = {
  TWG_CLIENTOPS_URL: "https://intake.example.test",
  TWG_CLIENTOPS_SERVICE_TOKEN: "local-mock",
  TWG_CLIENTOPS_INTAKE_SECRET: "local-mock",
  CONTACT_EMAIL_PROVIDER: "gmail", CONTACT_TO_EMAIL: "recipient@example.test",
  CONTACT_FROM_EMAIL: "sender@example.test", GMAIL_CLIENT_ID: "test-id",
  GMAIL_CLIENT_SECRET: "test-secret", GMAIL_REFRESH_TOKEN: "test-token", GMAIL_USER_ID: "me"
};
let source = readFileSync(new URL("../src/routes/api/contact/+server.js", import.meta.url), "utf8")
  .replace('from "$lib/contact-context.js"', `from ${JSON.stringify(new URL("../src/lib/contact-context.js",import.meta.url).href)}`)
  .replace('from "@sveltejs/kit"', `from ${JSON.stringify(import.meta.resolve("@sveltejs/kit"))}`)
  .replace('import { env } from "$env/dynamic/private";', `const env = ${JSON.stringify(fakeEnv)};`);
const { POST } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
const originalFetch = globalThis.fetch;
let deliveries = [];
const intakes = [];
let failDelivery = false;
globalThis.fetch = async (url, options) => {
  if (String(url) === "https://intake.example.test/api/v1/intake/leads") {
    intakes.push(JSON.parse(options.body).metadata.commercial);
    return Response.json({record:{id:"test-id"}},{status:201});
  }
  if (String(url) === "https://oauth2.googleapis.com/token") return Response.json({access_token: "test-access", expires_in: 3600});
  assert.match(String(url), /^https:\/\/gmail.googleapis.com\/gmail\/v1\/users\/me\/messages\/send$/);
  if (failDelivery) return Response.json({error: "Simulated delivery failure"}, {status: 500});
  deliveries.push(JSON.parse(options.body));
  return Response.json({id: "synthetic-message"});
};
const payload = {
  name: "Local QA", email: "qa@example.test", details: "Review the changed form and routing behavior.",
  service: "AI Code Review", sourcePagePath: "/ai-development-oversight/ai-code-review/", sourcePageType: "ai_service_detail",
  sourcePageTitle: "AI Code Review", sourceCta: "Get Your AI Build Reviewed", formLoadedAt: String(Date.now() - 5000)
};
function submit(body, address) {
  return POST({request: new Request("http://localhost/api/contact", {method: "POST", body: JSON.stringify(body), headers: {"content-type": "application/json"}}), getClientAddress: () => address});
}
try {
  const href = contactHrefWithContext("/contact/#request-form", {sourcePath: payload.sourcePagePath, sourceTitle: payload.sourcePageTitle, sourceCta: payload.sourceCta});
  const url = new URL(href, "https://thewebguy.app");
  assert.equal(url.searchParams.get("source_type"), "ai_service_detail");
  assert.equal(url.hash, "#request-form");
  const result = await submit(payload, "test-success");
  assert.equal(result.status, 200);
  const delivered = await result.json();
  assert.equal(intakes.length,1);
  assert.equal(delivered.receipt,intakes[0].submissionId);
  assert.deepEqual(Object.keys(intakes[0]),["submissionId"]);
  assert.equal(delivered.mode, "gmail-api-email");
  assert.equal(delivered.request.service, "AI Code Review");
  assert.equal(delivered.request.sourcePagePath, payload.sourcePagePath);
  assert.equal(deliveries.length, 1);
  const mime = Buffer.from(deliveries[0].raw, "base64url").toString();
  assert(mime.includes("qa@example.test"), "Reply-to included");
  assert(mime.includes("AI Code Review") || mime.includes(Buffer.from("AI Code Review").toString("base64")), "Service context included in email");
  assert.equal((await submit(payload, "test-success")).status, 409, "Duplicate not delivered");
  const filtered = await (await submit({...payload, websiteCompany: "bot"}, "test-bot")).json();
  assert.equal(filtered.mode, "filtered");
  assert.equal(deliveries.length, 1, "Honeypot does not send email");
  assert.equal((await submit({...payload, formLoadedAt: String(Date.now())}, "test-fast")).status, 400);
  assert.equal((await submit({...payload, email: ""}, "test-invalid")).status, 400);
  failDelivery = true;
  const savedError = console.error;
  console.error = () => {};
  try { assert.equal((await submit(payload, "test-retry")).status, 502); } finally { console.error = savedError; }
  failDelivery = false;
  assert.equal((await submit(payload, "test-retry")).status, 200, "Failed delivery can be retried");
  assert.equal(deliveries.length, 2);
  console.log("PASS: AI quote context, mocked email delivery, duplicate protection, honeypot, validation, error, and retry. No real email sent.");
} finally {
  globalThis.fetch = originalFetch;
}

// Verify campaign attribution survives the AI landing page -> quote journey.
const originalWindow = globalThis.window;
const originalDocument = globalThis.document;
const storage = new Map();
const local = new Map([["twg.analytics", "yes"]]);
globalThis.window = {
  location: new URL("https://thewebguy.app/ai-development-oversight/?utm_source=linkedin&utm_medium=social&utm_campaign=ai_oversight_launch"),
  localStorage: { getItem: key => local.get(key), removeItem: key => local.delete(key), setItem: (key, value) => local.set(key, value) },
  sessionStorage: { getItem: key => storage.get(key) || null, removeItem: key => storage.delete(key), setItem: (key, value) => storage.set(key, value) }
};
globalThis.document = { title: "AI Development Oversight", referrer: "https://www.linkedin.com/" };
try {
  const analyticsSource = readFileSync(new URL("../src/lib/analytics.js", import.meta.url), "utf8")
    .replace('import { browser } from "$app/environment";', "const browser = true;")
    .replace('import { env } from "$env/dynamic/public";', 'const env = { PUBLIC_GA_MEASUREMENT_ID: "G-LOCALTEST" };');
  const resolvedSource = analyticsSource.replaceAll('from "./commercial', 'from "' + new URL("../src/lib/commercial", import.meta.url).href);
  const analytics = await import(`data:text/javascript;base64,${Buffer.from(resolvedSource).toString("base64")}`);
  assert.equal(analytics.trackPageView(window.location.href, document.title), true);
  assert.equal(analytics.trackPageView(window.location.href, document.title), false);
  window.location = new URL("https://thewebguy.app/contact/");
  document.title = "Get a Free Quote";
  analytics.trackPageView(window.location.href, document.title);
  const context = analytics.inquiryAttribution("AI Code Review", "quote", "test");
  for (const mode of ["filtered", "smtp-email", "smtp-email"]) {
    analytics.verifiedInquiry({ ok: true, mode, receipt: "stub" }, { source_page_path: "/ai-development-oversight/ai-code-review/" }, context);
  }
  analytics.trackEvent("site_search",{search_term:"test@example.org",search_term_length:16,search_results_count:5});
  analytics.trackEvent("faq_question_asked",{faq_question_text:"Private client example",faq_question_length:22});
  const { acquisition, category, stage, trafficSegment } = await import("../src/lib/commercial.js");
  assert.equal(acquisition("organic"),"organic_search");
  assert.equal(acquisition("agency_outreach"),"agency_outreach");
  assert.equal(acquisition("","","","chatgpt.com"),"ai_assistant");
  assert.equal(acquisition("","","","google.com.bad.test"),"referral");
  assert.equal(acquisition("","","","",true),"paid");
  assert.equal(trafficSegment("thewebguy.app","ordinary browser"),"unclassified");
  assert.equal(trafficSegment("thewebguy.app","UptimeRobot"),"monitor");
  assert.equal(trafficSegment("thewebguy.app","browser",true),"automation_signal");
  assert.equal(trafficSegment("thewebguy.app","Googlebot"),"declared_crawler");
  assert.equal(trafficSegment("thewebguy.app","HeadlessChrome"),"automation_signal");
  assert.equal(trafficSegment("thewebguy.app","Googlebot",false,true),"internal");
  assert.equal(trafficSegment("staging.thewebguy.app","HeadlessChrome",true),"qa");
  assert.equal(stage(6,false),"high_intent");
  assert.equal(stage(1,true),"conversion");
  assert.notEqual(category("/services/agency-overflow/"),category("/services/wordpress-support/"));
  const cta = {cta_id:"hero-quote",cta_page:"/contact/",cta_type:"estimate",cta_placement:"hero"};
  analytics.viewCta(cta);
  analytics.viewCta(cta);
  analytics.trackEvent("generate_lead", {email:"test@example.org"});
  analytics.verifiedInquiry({ok:true, mode:"smtp-email",receipt:"other",clientOps:"duplicate"},{},context);
  const events = window.dataLayer.map(args => [...args]);
  assert.equal(events.filter(args=>args[1]==="cta_impression").length,1);
  assert.equal(events.filter(args=>args[1]==="journey_inquiry").length,1);
  assert.equal(events.find(args=>args[1]==="generate_lead")[2].intent_stage,"conversion");
  assert(!JSON.stringify(events).includes("stub"));
  assert.equal(events.filter(([name,key])=>name==="config" && key==="G-LOCALTEST").length,1);
  assert.equal(events.filter(args=>args[1]==="journey_entry").length,1);
  assert(!JSON.stringify(events).includes("test@example.org"));
  assert(!JSON.stringify(events).includes("Private client example"));
  assert(!JSON.stringify(events).includes("utm_source="));
  for(const args of events.filter(x=>x[0]==="event")) assert(Object.keys(args[2]).length<=25);
  analytics.setAnalyticsPermission(false);
  const prior = window.dataLayer.length;
  analytics.trackPageView("https://thewebguy.app/");
  analytics.trackEvent("faq_open", {});
  assert.equal(window.dataLayer.length,prior);
  assert.equal(analytics.inquiryAttribution("","", ""),undefined);
  assert.equal([...storage.keys()].some(key=>key.includes("commercial")),false);
  assert.equal([...local.keys()].some(key=>key.includes("first")),false);
  const pages = events.filter(args => args[1] === "page_view");
  const lead = events.find(args => args[1] === "generate_lead")[2];
  assert.equal(pages.length, 2);
  assert.equal(pages[0][2].page_type, "ai_service_hub");
  assert.equal(pages[1][2].page_type, "contact");
  assert.equal(lead.session_utm_campaign, "ai_oversight_launch");
  assert.equal(lead.landing_page_type, "ai_service_hub");
  assert.equal(lead.source_page_path, "/ai-development-oversight/ai-code-review/");
  assert.equal(events.filter(args => args[1] === "generate_lead").length, 1);
  console.log("PASS: AI page classification, two route page views, campaign attribution, and lead event context. No analytics network requests sent.");
} finally {
  globalThis.window = originalWindow;
  globalThis.document = originalDocument;
}
