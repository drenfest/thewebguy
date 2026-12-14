import { test } from "node:test";
import assert from "node:assert/strict";
import { readSitemap, siteOrigin } from "../../scripts/sitemap-reader.mjs";

const local = "http://127.0.0.1:4194";
const xml = (root, body) => `<?xml version="1.0" encoding="UTF-8"?>
<${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</${root}>`;
const index = (...urls) => xml("sitemapindex", urls.map(url => `<sitemap><loc>${url}</loc></sitemap>`).join("\n"));
const page = url => xml("urlset", `<url><loc>${url}</loc><lastmod>2026-08-30</lastmod></url>`);

function fixture(files) {
  return async (url, options) => {
    assert.equal(options.redirect, "manual");
    assert.equal(new URL(url).origin, local);
    const body = files[new URL(url).pathname];
    assert(body, "Unexpected fetch: " + url);
    return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
  };
}

test("published child locations resolve on the local server and only page URLs reach consumers", async () => {
  const request = fixture({
    "/sitemap.xml": index(siteOrigin + "/pages-sitemap.xml", siteOrigin + "/blog-sitemap.xml"),
    "/pages-sitemap.xml": page(siteOrigin + "/"),
    "/blog-sitemap.xml": page(siteOrigin + "/blog/a-guide/")
  });
  const pages = await readSitemap(local, { request });
  assert.deepEqual([...pages.keys()], ["/", "/blog/a-guide/"]);
  assert.deepEqual(pages.get("/blog/a-guide/"), { filename: "blog-sitemap.xml", lastmod: "2026-08-30" });
});

test("a flat sitemap needs explicit compatibility mode", async () => {
  const request = fixture({ "/sitemap.xml": page(siteOrigin + "/") });
  await assert.rejects(readSitemap(local, { request }), /expected sitemapindex/);
  assert.deepEqual([...(await readSitemap(local, { request, allowFlat: true })).keys()], ["/"]);
});

test("foreign targets and child redirects cannot change the audit origin", async () => {
  const request = fixture({ "/sitemap.xml": index("https://other.example/pages-sitemap.xml") });
  await assert.rejects(readSitemap(local, { request }), /Invalid child sitemap location/);
  const redirect = async (url, options) => url.endsWith("/sitemap.xml")
    ? fixture({ "/sitemap.xml": index(siteOrigin + "/pages-sitemap.xml") })(url, options)
    : Response.redirect("https://other.example/", 302);
  await assert.rejects(readSitemap(local, { request: redirect }), /pages-sitemap.xml: HTTP status/);
});

test("duplicates, nested indexes, missing locs and noncanonical page URLs fail the audit", async () => {
  const child = siteOrigin + "/pages-sitemap.xml";
  await assert.rejects(readSitemap(local, { request: fixture({ "/sitemap.xml": index(child, child) }) }), /Duplicate child/);
  for (const [body, problem] of [
    [page(siteOrigin + "/"), /Duplicate sitemap URL/],
    [index(child), /expected urlset/],
    [xml("urlset", "<url></url>"), /malformed/],
    [page(siteOrigin + "/blog/article"), /invalid canonical page/],
    [page(siteOrigin + "/blog/article/?test=1"), /invalid canonical page/]
  ]) {
    const request = fixture({
      "/sitemap.xml": index(child, siteOrigin + "/blog-sitemap.xml"),
      "/pages-sitemap.xml": page(siteOrigin + "/"),
      "/blog-sitemap.xml": body
    });
    await assert.rejects(readSitemap(local, { request }), problem);
  }
});
