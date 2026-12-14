import assert from "node:assert/strict";
import test from "node:test";
import { contentFingerprint } from "../../scripts/content-fingerprint.js";
import { revisedDates, validateDates } from "../../scripts/content-date-utils.js";
import { fixNotes, fixNoteUrl } from "../../src/lib/data/content.js";
import registry from "../../src/lib/data/content-dates.json" with { type: "json" };

function page({ copy = "Checkout", href = "/contact/", summary = "Help with checkout", date = "2026-10-01" } = {}) {
  return '<title>Shop</title><script type="application/ld+json">' +
    JSON.stringify({ "@type": "WebPage", description: summary, dateModified: date }) +
    '</script><main><p class="intro">' + copy + '</p><a href="' + href +
    '">Ask</a><time>' + date + '</time></main><footer>2026</footer>';
}

test("layout, copyright and generated date changes preserve page dates", () => {
  const changed = page({ date: "2026-11-02" }).replace('class="intro"', 'style="color: blue"')
    .replace("2026</footer>", "2027</footer>").replace("</main>", "<span>Updated <time>Nov 2</time></span></main>");
  assert.equal(contentFingerprint(page()), contentFingerprint(changed));
});

test("main copy, destinations and structured content update the affected URL once", () => {
  const original = contentFingerprint(page());
  const old = { published: "2026-08-02", updated: "2026-10-01" };
  const registry = { "/": old, "/unchanged/": old, "/import/": old };
  for (const change of [{copy: "Cart"}, {href: "/services/"}, {summary: "Cart help"}]) {
    const latest = { "/": contentFingerprint(page(change)), "/unchanged/": original, "/import/": original };
    const result = revisedDates(registry, { "/": original, "/unchanged/": original }, latest, "2026-11-02");
    assert.deepEqual(result, { ...registry, "/": { ...old, updated: "2026-11-02" } });
    assert.deepEqual(revisedDates(result, latest, latest, "2026-11-03"), result);
  }
});

test("impossible dates, future dates and updates before publication fail", () => {
  for (const updated of ["2026-02-30", "2026-13-01", "2025-12-31", "2026-01-01"]) {
    assert.throws(() => validateDates("/", { published: "2026-01-10", updated }, "2026-12-14"));
  }
});

test("editorial overrides never desynchronize work note bylines from the registry", () => {
  for (const note of fixNotes) {
    const dates = registry[fixNoteUrl(note.slug)];
    assert.equal(note.date, dates.published, note.slug);
    assert.equal(note.lastUpdated || note.date, dates.updated, note.slug);
  }
});
