import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { siteDate, validateDates } from "./content-date-utils.js";

const registryPath = resolve("src/lib/data/content-dates.json");
const [url, suppliedDate] = process.argv.slice(2);
const date = suppliedDate || siteDate();

if (!url || !/^\/(?:[a-z0-9-]+\/)*$/.test(url)) {
  throw new Error("Usage: npm run content:touch -- /path/ [YYYY-MM-DD]");
}
if (!existsSync(registryPath)) {
  throw new Error("Run npm run generate:sitemap-lastmod before touching a content date.");
}

const registry = JSON.parse(readFileSync(registryPath, "utf8"));
const existing = registry[url];
if (!existing) {
  throw new Error(`Unknown content URL: ${url}`);
}

registry[url] = { ...existing, updated: date };
validateDates(url, registry[url], siteDate());
writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`);
console.log(`Updated ${url} to ${date}.`);
