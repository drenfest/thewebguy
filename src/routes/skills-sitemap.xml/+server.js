import { childSitemap } from "../sitemap.xml/xml.js";

export function GET() {
  return childSitemap("skills-sitemap.xml");
}
