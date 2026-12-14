import { absoluteUrl } from "$lib/config/site.js";
import { sitemapGroups } from "$lib/data/sitemap.js";
import sitemapLastmod from "$lib/data/sitemap-lastmod.json";

const groups = sitemapGroups();

function location(path) {
  const escaped = absoluteUrl(path).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<loc>${escaped}</loc>`;
}

function xmlResponse(root, entries) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</${root}>`;

  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}

export function sitemapIndex() {
  const entries = Object.keys(groups).map((name) => `  <sitemap>${location("/" + name)}</sitemap>`);
  return xmlResponse("sitemapindex", entries);
}

export function childSitemap(filename) {
  const paths = groups[filename];
  const entries = paths.map((path) => {
    const date = sitemapLastmod[path];
    const modified = /^\d{4}-\d{2}-\d{2}$/.test(date) ? `<lastmod>${date}</lastmod>` : "";
    return `  <url>${location(path)}${modified}</url>`;
  });
  return xmlResponse("urlset", entries);
}
