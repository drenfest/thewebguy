import { childSitemap } from "../sitemap.xml/xml.js";

export function GET() {
  return childSitemap("web-fixes-sitemap.xml");
}
