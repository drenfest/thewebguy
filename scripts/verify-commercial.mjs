// Run only against a local release with a test measurement ID. Block all third-party hosts.
import { createServer } from "node:http";
import { once } from "node:events";
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";

process.env.PUBLIC_GA_MEASUREMENT_ID = "G-LOCALONLY";
const { handler } = await import("../build/handler.js");
const server = createServer(handler);
server.listen(0,"127.0.0.1");
await once(server,"listening");
const root = new URL("http://127.0.0.1:" + server.address().port);
let browser;
try {
  browser = await chromium.launch({ headless:true });
  const page = await browser.newPage({viewport:{width:1280,height:840}});
  const errors = [];
  const network = [];
  const chatRequests = [];
  page.on("pageerror",error=>errors.push(error.message));
  await page.route("**/*",route=>{
    const url = new URL(route.request().url());
    if (/(^|\.)tawk\.to$/.test(url.hostname)) chatRequests.push(url.hostname);
    if (url.origin === root.origin && !url.pathname.startsWith("/api/")) return route.continue();
    if (url.hostname==="www.googletagmanager.com") {
      network.push(url.pathname);
      return route.fulfill({contentType:"application/javascript",body:"/* local tag stub */"});
    }
    return route.abort();
  });
  const events = name=>page.evaluate(key=>(window.dataLayer||[]).filter(e=>e[0]==="event" && e[1]===key).map(e=>e[2]),name);
  await page.goto(root.href+"?utm_source=agency&utm_medium=partner_outreach&utm_campaign=qa&email=private%40example.test",{waitUntil:"domcontentloaded",timeout:15000});
  const grant = page.getByRole("button",{name:"Allow analytics",exact:true});
  await grant.waitFor({timeout:6000});
  assert.equal(network.length,0);
  assert.equal((await events("page_view")).length,0);
  await grant.click();
  await page.waitForFunction(()=>window.dataLayer?.some(e=>e[1]==="page_view"));
  const original = await page.evaluate(()=>performance.timeOrigin);
  const visible = page.locator('a[href^="/contact/"]:visible').first();
  await visible.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.dataLayer.some(e=>e[1]==="cta_impression"));
  await visible.click();
  await page.waitForURL(url=>url.pathname==="/contact/");
  await page.waitForFunction(()=>window.dataLayer.filter(x=>x[1]==="page_view").length===2);
  assert.equal(await page.evaluate(()=>performance.timeOrigin),original);
  await page.locator("form.contact-form input[name=name]").first().focus();
  await page.locator("form.contact-form input[name=email]").first().focus();
  await page.locator("form.contact-form input[name=name]").first().focus();
  await page.goBack();
  await page.waitForFunction(()=>window.dataLayer.filter(x=>x[1]==="page_view").length>=3);
  const views = await events("page_view");
  assert.deepEqual(views.map(e=>e.page_path),["/","/contact/","/"]);
  assert.equal(views[1].page_referrer,root.href);
  assert.equal(views[1].session_utm_campaign,"qa");
  assert.equal(network.length,1);
  assert.equal((await events("generate_lead")).length,0);
  const impressions = await events("cta_impression");
  assert.ok(impressions.length);
  const clicks=await events("cta_interaction");
  assert.equal(clicks.length,1);
  assert.ok(impressions.some(row=>row.cta_id===clicks[0].cta_id));
  const steps=await events("funnel_step");
  assert.equal(steps.filter(s=>s.funnel_step==="start").length,1);
  assert.equal((await events("journey_entry")).length,1);
  assert(!JSON.stringify(views).includes("private"));
  // The previous widget loaded on an idle callback after the five-second layout delay.
  await page.waitForTimeout(7600);
  assert.deepEqual(chatRequests, []);
  assert.equal(await page.locator('.live-chat-preview, iframe[src*="tawk.to"]').count(), 0);
  assert.deepEqual(errors,[]);
  const declined = await browser.newPage();
  await declined.route("**/*",route=>new URL(route.request().url()).origin===root.origin ? route.continue() : route.abort());
  await declined.goto(root.href);
  await declined.getByRole("button",{name:"Decline",exact:true}).click({timeout:6000});
  assert.equal(await declined.evaluate(()=>document.querySelectorAll('script[src*="googletagmanager"]').length),0);
  console.log("PASS: isolated browser, permission gating, one initial view, one SvelteKit navigation, back, referrer, campaign, CTA impression and form milestones.");
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
}
