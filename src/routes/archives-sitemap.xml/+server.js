import { childSitemap } from "../sitemap.xml/xml.js";

export function GET() {
  return childSitemap("archives-sitemap.xml");
}
