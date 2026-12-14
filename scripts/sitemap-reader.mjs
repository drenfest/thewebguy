import assert from "node:assert/strict";

export const siteOrigin = "https://thewebguy.app";

// Parse the two XML formats emitted by this site. Reject unexpected entries
// rather than silently leaving pages out of an audit or submission.
function entries(xml, root, tag, filename) {
  const document = xml.trim().replace(/^<\?xml\s[^?]*\?>\s*/, "");
  const start = new RegExp("^<" + root + "\\s+xmlns=[\"']http://www.sitemaps.org/schemas/sitemap/0\\.9[\"']\\s*>");
  const end = "</" + root + ">";
  assert(start.test(document) && document.endsWith(end), filename + ": expected " + root);
  const body = document.replace(start, "").slice(0, -end.length).trim();
  const entry = new RegExp("<" + tag + ">\\s*<loc>\\s*([^<\\s]+)\\s*</loc>\\s*(?:<lastmod>\\s*([^<\\s]+)\\s*</lastmod>\\s*)?</" + tag + ">", "g");
  const items = [...body.matchAll(entry)];
  assert(items.length && !body.replace(entry, "").trim(), filename + ": empty or malformed " + root);
  return items;
}

export async function readSitemap(origin, { canonicalOrigin = siteOrigin, headers, allowFlat = false, request = fetch } = {}) {
  const target = new URL(origin);
  assert(target.href === target.origin + "/" && (target.origin === siteOrigin ||
    (["http:", "https:"].includes(target.protocol) && ["localhost", "127.0.0.1", "[::1]"].includes(target.hostname))),
    "Expected The Web Guy or a local server origin");
  assert(canonicalOrigin === siteOrigin || canonicalOrigin === target.origin, "Invalid canonical origin");

  async function load(filename) {
    // Child locs always use the published origin. Fetch only validated pathnames
    // through the supplied server, and never follow an unexpected redirect.
    const response = await request(target.origin + "/" + filename, { headers, redirect: "manual" });
    assert.equal(response.status, 200, filename + ": HTTP status");
    assert.match(response.headers.get("content-type") || "", /^(?:application|text)\/xml\b/i, filename + ": XML content type");
    return response.text();
  }

  const index = await load("sitemap.xml");
  const children = new Set();
  if (allowFlat && /<urlset\s/.test(index)) {
    children.add("sitemap.xml");
  } else {
    for (const [, loc] of entries(index, "sitemapindex", "sitemap", "sitemap.xml")) {
      const filename = new URL(loc).pathname.slice(1);
      assert(/^[a-z0-9-]+-sitemap\.xml$/.test(filename) && loc === canonicalOrigin + "/" + filename,
        "Invalid child sitemap location: " + loc);
      assert(!children.has(filename), "Duplicate child sitemap: " + filename);
      children.add(filename);
    }
  }

  const pages = new Map();
  for (const filename of children) {
    const xml = filename === "sitemap.xml" ? index : await load(filename);
    for (const [, loc, lastmod] of entries(xml, "urlset", "url", filename)) {
      const path = new URL(loc).pathname;
      assert(/^\/(?:[a-z0-9-]+\/)*$/.test(path) && loc === canonicalOrigin + path,
        filename + ": invalid canonical page location: " + loc);
      assert(!pages.has(path), "Duplicate sitemap URL: " + path);
      pages.set(path, { filename, lastmod });
    }
  }
  return pages;
}
