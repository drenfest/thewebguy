// Run against a local dev or preview server: node scripts/verify-quote-routes.mjs http://127.0.0.1:4194
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { aiDevelopmentPages, aiDevelopmentUrl, aiDevelopmentRedirects } from "../src/lib/data/ai-development.js";
import { sitemapGroups } from "../src/lib/data/sitemap.js";
import { archiveGuidance } from "../src/lib/data/archive-guidance.js";
import { readSitemap, siteOrigin } from "./sitemap-reader.mjs";
import { verifyServiceExamples } from "./verify-service-examples.mjs";

const target = new URL(process.argv[2] || "http://127.0.0.1:4194");
assert(["localhost", "127.0.0.1", "[::1]"].includes(target.hostname), "Use a local verification server");
const origin = target.origin;
const get = path => fetch(origin + path, { redirect: "manual" });
const groups = sitemapGroups();
const [sitemap, dates] = await Promise.all([
  readSitemap(origin),
  readFile(new URL("../src/lib/data/content-dates.json", import.meta.url), "utf8").then(JSON.parse)
]);
const paths = [...sitemap.keys()];
assert.deepEqual(new Set(paths), new Set(Object.keys(dates)), "Sitemap and content date registry coverage");
assert.equal(paths.length, Object.values(groups).flat().length, "Sitemap and route catalog coverage");
for (const [filename, routes] of Object.entries(groups)) {
  for (const path of routes) {
    const entry = sitemap.get(path);
    assert.equal(entry?.filename, filename, `${path}: missing or misplaced sitemap URL`);
    const { published, updated } = dates[path];
    for (const date of [published, updated]) {
      assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(Date.parse(date)) &&
        new Date(date).toISOString().slice(0, 10) === date, `${path}: invalid date ${date}`);
    }
    assert(published <= updated, `${path}: modified before publication`);
    assert.equal(entry.lastmod, updated, `${path}: sitemap lastmod`);
  }
}
const articlePaths = new Set([...groups["blog-sitemap.xml"], ...groups["web-fixes-sitemap.xml"]]);
const workNotes = new Set(groups["web-fixes-sitemap.xml"]);
for (const [path, guidance] of Object.entries(archiveGuidance)) {
  assert(groups["archives-sitemap.xml"].includes(path), `${path}: unknown archive`);
  assert(sitemap.has(guidance.next.href), `${path}: missing next step`);
}
const aiPaths = ["/ai-development-oversight/", ...aiDevelopmentPages.map(page => aiDevelopmentUrl(page.slug))];
for (const path of aiPaths) assert(paths.includes(path), `Missing sitemap URL: ${path}`);
const failures = [];
const htmlByPath = new Map();
const pending = [...paths];
async function checkPage(path) {
  const response = await get(path);
  assert.equal(response.status, 200, `${path}: HTTP status`);
  const html = await response.text();
  htmlByPath.set(path, html);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: one H1`);
  assert.match(html, /<title>[^<]+<\/title>/, `${path}: title`);
  assert.match(html, /<meta name="description" content="[^"]+"/, `${path}: description`);
  const canonical = siteOrigin + path;
  const canonicalLinks = (html.match(/<link\b[^>]*>/gi) || []).filter(tag => /\brel=["']canonical["']/i.test(tag));
  assert.equal(canonicalLinks.length, 1, `${path}: exactly one canonical link`);
  assert.equal(canonicalLinks[0].match(/\bhref=["']([^"']*)["']/i)?.[1], canonical, `${path}: canonical`);
  const robots = (html.match(/<meta\b[^>]*>/gi) || []).filter(tag => /\bname=["'](?:robots|googlebot|bingbot)["']/i.test(tag));
  const directives = [response.headers.get("x-robots-tag"), ...robots].join(" ");
  assert.doesNotMatch(directives, /\b(?:noindex|none)\b/i, `${path}: page excluded from indexing`);
  assert(!/\$(?:90|55)\s*\/\s*hr|"price"\s*:\s*"90"/.test(html), `${path}: stale service pricing`);
  const graphs = [...html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(match => JSON.parse(match[1]));
  assert(graphs.length, `${path}: valid JSON-LD`);
  const nodes = graphs.flatMap(graph => graph["@graph"] || graph);
  assert(nodes.some(node => node["@type"] === "WebPage"), `${path}: missing WebPage schema`);
  if (articlePaths.has(path)) {
    assert(nodes.some(node => node["@type"] === "BlogPosting"), `${path}: missing BlogPosting schema`);
  }
  if (workNotes.has(path)) {
    const { published, updated } = dates[path];
    const byline = html.match(/class="fix-note-hero__dates[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] || "";
    const visibleDates = [...byline.matchAll(/<time\b[^>]*datetime="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(visibleDates, [...new Set([published, updated])], `${path}: Web Fix byline dates`);
  }
  if (archiveGuidance[path]) {
    assert(html.includes('class="archive-guidance'), `${path}: missing topic guidance`);
    assert(html.includes(`href="${archiveGuidance[path].next.href}"`), `${path}: missing related link`);
  }
  for (const node of nodes) {
    const type = node["@type"];
    if (!["WebPage", "BlogPosting", "Article"].includes(type)) continue;
    assert.equal(node.dateModified, sitemap.get(path).lastmod, `${path}: ${type} dateModified`);
    if (type !== "WebPage" || node.datePublished) {
      assert.equal(node.datePublished, dates[path].published, `${path}: ${type} datePublished`);
    }
    if (type === "WebPage") assert.equal(node.url, canonical, `${path}: WebPage URL`);
    else assert.equal(node.mainEntityOfPage, canonical, `${path}: ${type} canonical URL`);
  }
  if (aiPaths.includes(path)) {
    assert(nodes.some(node => node["@type"] === "Service"), `${path}: service schema`);
    assert(nodes.some(node => node["@type"] === "BreadcrumbList"), `${path}: breadcrumbs`);
    assert(nodes.some(node => node["@type"] === "FAQPage"), `${path}: FAQ schema`);
    assert(!nodes.some(node => node.aggregateRating), `${path}: no invented ratings`);
    for (const aiPath of aiPaths) assert(html.includes(`href="${aiPath}"`), `${path}: navigation to ${aiPath}`);
    assert(html.includes("source_path="), `${path}: contextual quote links`);
  }
}
await Promise.all(Array.from({length: 4}, async () => {
  while (pending.length) {
    const path = pending.shift();
    try { await checkPage(path); } catch (error) { failures.push(error.message); }
  }
}));
// Follow internal links from the new section and verify in-page anchors.
const linkTargets = new Set();
for (const path of aiPaths) {
  const html = htmlByPath.get(path) || "";
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const url = new URL(href.replaceAll("&amp;", "&"), `${origin}${path}`);
    if (url.hash && url.pathname === path) assert(html.includes(`id="${url.hash.slice(1)}"`), `${path}: missing ${url.hash}`);
    linkTargets.add(url.pathname);
  }
}
for (const path of linkTargets) {
  if (htmlByPath.has(path)) continue;
  const response = await get(path);
  if (!response.ok) failures.push(`Broken internal link: ${path} (${response.status})`);
}
assert.equal((await get("/ai-development-oversight/not-a-service/")).status, 404, "Unknown service must 404");
for (const [oldPath, newPath] of Object.entries(aiDevelopmentRedirects)) {
  assert(!paths.includes(oldPath), `Retired URL in sitemap: ${oldPath}`);
  for (const requestPath of [oldPath, oldPath.slice(0, -1)]) {
    const response = await get(`${requestPath}?utm_source=redirect_test`);
    assert.equal(response.status, 301, `${requestPath}: permanent redirect`);
    assert.equal(response.headers.get("location"), `${newPath}?utm_source=redirect_test`, `${requestPath}: direct canonical and query preserved`);
  }
}
assert.equal((await get("/ai-development/not-a-service/")).status, 404, "Unknown retired service must 404");
const robots = await get("/robots.txt");
assert.equal(robots.status, 200, "robots.txt status");
assert((await robots.text()).includes(`Sitemap: ${siteOrigin}/sitemap.xml`), "robots.txt must advertise the sitemap index");
for (const route of ["/llms.txt", "/llms-full.txt"]) {
  const body = await (await get(route)).text();
  assert(body.includes("/ai-development-oversight/ai-code-review/"), `${route}: new section discovery`);
  assert(!/\$(?:90|55)\/hr/.test(body), `${route}: no old rate`);
}
assert.deepEqual(failures, [], "Route verification failed");
verifyServiceExamples(htmlByPath);
console.log(`PASS: ${paths.length} sitemap pages in ${Object.keys(groups).length} files; ${aiPaths.length} AI routes; ${linkTargets.size} internal targets; indexing, metadata, schema dates, pricing, anchors, discovery files, and unknown-route 404.`);
