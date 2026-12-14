import { childSitemap } from "../sitemap.xml/xml.js";

export function GET() {
  return childSitemap("blog-sitemap.xml");
}
