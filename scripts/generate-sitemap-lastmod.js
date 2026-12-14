import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { fixNotes, fixNoteUrl } from "../src/lib/data/content.js";
import { sitemapGroups } from "../src/lib/data/sitemap.js";
import { revisedDates, siteDate, validateDates } from "./content-date-utils.js";

const root = new URL("../", import.meta.url);
const registryFile = new URL("src/lib/data/content-dates.json", root);
const lastmodFile = new URL("src/lib/data/sitemap-lastmod.json", root);
const fingerprintFile = new URL("scripts/content-fingerprints.json", root);
const today = siteDate();
const existing = JSON.parse(readFileSync(registryFile, "utf8"));
const paths = Object.values(sitemapGroups()).flat();
const catalog = new Set(paths);
if (!paths.length || catalog.size !== paths.length) throw new Error("Empty or duplicate sitemap paths");

function writeJson(file, value) {
  const json = JSON.stringify(value, null, 2) + "\n";
  if (readFileSync(file, "utf8").replaceAll("\r\n", "\n") !== json) writeFileSync(file, json);
}

// Retain established publication dates and file order. New work notes can have
// an explicit historical date. Other new pages start on their first build.
const notes = new Map(fixNotes.map(note => [fixNoteUrl(note.slug), note]));
let registry = Object.fromEntries(Object.entries(existing).filter(([path]) => catalog.has(path)));
for (const path of paths) {
  const note = notes.get(path);
  const published = note?.date || today;
  registry[path] ??= { published, updated: note?.lastUpdated || published };
  validateDates(path, registry[path], today);
  if (note && registry[path].published !== note.date) throw new Error("Check Web Fix publication date for " + path);
}

let rebuild = false;
if (process.argv.includes("--rendered")) {
  const { renderedFingerprints } = await import("./content-fingerprint.js");
  const previous = JSON.parse(readFileSync(fingerprintFile, "utf8"));
  const current = await renderedFingerprints(paths);
  const revised = revisedDates(registry, previous, current, today);
  const changed = paths.filter(path => revised[path].updated !== registry[path].updated);
  if (changed.length) {
    console.log("Updated content dates for " + changed.length + " pages", changed.slice(0, 20));
    registry = revised;
    rebuild = true;
  }
  writeJson(fingerprintFile, current);
}

writeJson(registryFile, registry);
writeJson(lastmodFile, Object.fromEntries(Object.entries(registry).map(([path, dates]) => [path, dates.updated])));
console.log("Checked publication and update dates for " + paths.length + " URLs.");

// The first build contains the old dates. Only rebuild if the rendered content
// actually changed. A fresh process also catches changes to date-sorted archives.
if (rebuild) {
  const pass = Number(process.argv[3] || 1);
  if (pass >= 3) throw new Error("Rendered content dates did not stabilize");
  const options = { cwd: fileURLToPath(root), stdio: "inherit", windowsHide: true };
  execFileSync(process.execPath, ["node_modules/vite/bin/vite.js", "build"], options);
  execFileSync(process.execPath, [fileURLToPath(import.meta.url), "--rendered", String(pass + 1)], options);
}
