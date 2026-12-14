import { childSitemap } from "../sitemap.xml/xml.js";

export function GET() {
  return childSitemap("sites-for-sale-sitemap.xml");
}
