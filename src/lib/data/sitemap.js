import { aiDevelopmentPages, aiDevelopmentUrl } from "./ai-development.js";
import {
  blogCategories, blogCategoryUrl, blogPosts, blogTags, blogTagUrl, blogUrl,
  fixNoteCategories, fixNoteCategoryUrl, fixNotes, fixNoteUrl,
  locationPages, locationUrl, servicePages, serviceUrl,
  sitesForSale, siteForSaleUrl, skillPages, skillUrl
} from "./content.js";

// Keep this module independent of framework aliases and environment variables.
// Both the route handlers and the Node date generator consume these paths.
export function sitemapGroups() {
  return {
    "pages-sitemap.xml": [
      "/", "/services/", aiDevelopmentUrl(), "/blog/", "/fix-notes/",
      "/sites-for-sale/", "/skills/", "/locations/", "/about/", "/rate/",
      "/contact/", "/faq/", "/privacy/", "/terms/"
    ],
    "services-sitemap.xml": [
      ...servicePages.map(({ slug }) => serviceUrl(slug)),
      ...aiDevelopmentPages.map(({ slug }) => aiDevelopmentUrl(slug))
    ],
    "locations-sitemap.xml": locationPages.map(({ slug }) => locationUrl(slug)),
    "skills-sitemap.xml": skillPages.map(({ slug }) => skillUrl(slug)),
    "blog-sitemap.xml": blogPosts.map(({ slug }) => blogUrl(slug)),
    "web-fixes-sitemap.xml": fixNotes.map(({ slug }) => fixNoteUrl(slug)),
    "archives-sitemap.xml": [
      ...blogCategories.map(({ slug }) => blogCategoryUrl(slug)),
      ...blogTags.map(({ slug }) => blogTagUrl(slug)),
      ...fixNoteCategories.map(({ slug }) => fixNoteCategoryUrl(slug))
    ],
    "sites-for-sale-sitemap.xml": sitesForSale.map(({ slug }) => siteForSaleUrl(slug))
  };
}
