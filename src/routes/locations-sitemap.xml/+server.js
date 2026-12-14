import { childSitemap } from "../sitemap.xml/xml.js";

export function GET() {
  return childSitemap("locations-sitemap.xml");
}
