import assert from "node:assert/strict";
import { parse } from "parse5";
import { contactHrefWithContext } from "../src/lib/contact-context.js";
import { serviceMap, serviceUrl, skillMap, skillUrl } from "../src/lib/data/content.js";
import { focusedServices } from "../src/lib/data/focused-services.js";
import { serviceExamples } from "../src/lib/server/service-examples.js";
import { serviceGuides } from "../src/lib/server/service-guides.js";

const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const children = node => node.childNodes || [];
const rawText = node => node.nodeName === "#text" ? node.value : children(node).map(rawText).join("");
const text = node => rawText(node).replace(/\s+/g, " ").trim();
function elements(node, tag) {
  const matches = [];
  function visit(element) {
    if (element.tagName === tag) matches.push(element);
    children(element).forEach(visit);
  }
  visit(node);
  return matches;
}

// Reuse the route audit's local responses. Only inspect rendered markup, never hydration data.
export function verifyServiceExamples(htmlByPath) {
  function main(path) {
    assert(htmlByPath.has(path), `Missing sitemap page ${path}`);
    const [content] = elements(parse(htmlByPath.get(path)), "main");
    assert(content, `Missing main content on ${path}`);
    return content;
  }
  const directory = elements(main("/services/"), "a");
  const selector = elements(main("/contact/"), "select").find(el => attr(el, "name") === "service");
  assert(selector, "Missing service selector on the contact form");
  const options = elements(selector, "option").map(text);
  const incoming = new Set();
  let count = 0;
  for (const [slug, guide] of Object.entries(serviceExamples)) {
    assert.equal(Number(!!serviceMap[slug]) + Number(!!skillMap[slug]), 1, `Ambiguous or missing guide owner: ${slug}`);
    const path = serviceMap[slug] ? serviceUrl(slug) : skillUrl(slug);
    const content = main(path);
    const sections = elements(content, "section").filter(el => attr(el, "aria-labelledby") === "task-examples");
    assert.equal(sections.length, 1, `Expected one examples section on ${path}`);
    const [section] = sections;
    if (guide.tip) assert(text(section).includes(guide.tip), `Missing next step for ${path}`);
    const headings = elements(section, "h2").filter(h => attr(h, "id") === "task-examples");
    assert.deepEqual(headings.map(text), [guide.heading], path);
    assert(text(section).includes(guide.intro), `Missing guide introduction on ${path}`);
    assert.deepEqual(elements(section, "h3").map(text), guide.groups.map(group => group.heading), path);
    const items = guide.groups.flatMap(group => group.items);
    const details = elements(section, "details");
    assert.equal(new Set(items.map(item => item.id)).size, items.length, `Duplicate example ID on ${path}`);
    assert.deepEqual(details.map(d => attr(d, "id")), items.map(item => item.id), path);
    for (const [index, item] of items.entries()) {
      const detail = details[index];
      assert.deepEqual(elements(detail, "summary").map(text), [item.heading], item.id);
      assert.deepEqual(elements(detail, "p").map(text), [item.copy], item.id);
      assert.equal(attr(detail, "open") !== undefined, item.expanded, item.id);
      count++;
    }
    const links = elements(section, "a");
    assert.equal(links.length, guide.links.length, `Contextual links on ${path}`);
    for (const { href, title, text: label } of guide.links) {
      assert(htmlByPath.has(href) && title.trim() && links.some(a =>
        attr(a, "href") === href && attr(a, "title") === title && text(a) === label), `${path} → ${href}`);
      if (path !== href && !serviceMap[slug]?.taskGuide) incoming.add(href);
    }
  }
  for (const { slug, h1, cta, faqs } of focusedServices) {
    const path = serviceUrl(slug);
    assert(serviceExamples[slug] && incoming.has(path), `Missing guide link from an established page to ${path}`);
    assert(directory.some(a => attr(a, "href") === path && attr(a, "title")?.trim()), path);
    assert.equal(options.filter(label => label === h1).length, 1, `Quote selector for ${path}`);
    const content = main(path);
    const { heading, fit, next, example, review, prompts } = serviceGuides[slug];
    const context = serviceExamples[slug].links.map(link => link.context);
    assert.equal(prompts.length, 3, `Project brief for ${path}`);
    const headings = elements(content, "h2").map(text);
    for (const title of [heading, example.heading, review.heading]) assert(headings.includes(title), title);
    const table = elements(content, "table").find(el => attr(el, "aria-label") === example.heading);
    assert(table, `Missing example table on ${path}`);
    assert.deepEqual(elements(table, "tr").slice(1).map(row => text(elements(row, "th")[0])),
      example.rows.map(row => row[0]), path);
    const checklist = elements(content, "section").find(el => attr(el, "id") === "verification-checklist");
    assert(checklist, `Missing checklist on ${path}`);
    assert.deepEqual(elements(checklist, "label").filter(el => elements(el, "input").some(input =>
      attr(input, "type") === "checkbox")).map(text), review.items, path);
    const download = elements(content, "a").find(a => attr(a, "download") === slug + "-checklist.txt");
    assert(download && attr(download, "title") && review.items.every(item =>
      decodeURIComponent(attr(download, "href")).includes(item)), `Checklist download for ${path}`);
    for (const part of next.filter(part => part.href)) {
      assert(htmlByPath.has(part.href) && elements(content, "a").some(a =>
        attr(a, "href") === part.href && attr(a, "title") === part.title && text(a) === part.text), part.href);
    }
    const note = serviceExamples[slug].links.find(link => link.href.startsWith("/fix-notes/"));
    assert(note && elements(main(note.href), "a").some(a =>
      attr(a, "href") === path && attr(a, "title")?.trim()), `Missing work note link back to ${path}`);
    const quote = contactHrefWithContext("/contact/#request-form", { sourcePath: path, sourceTitle: h1, sourceCta: cta });
    assert(elements(content, "a").some(a => attr(a, "href") === quote && attr(a, "title")?.trim()), path);
    const copy = text(content);
    for (const part of [fit, example.scenario, ...example.rows.flat(), example.result,
      ...context, review.process, review.limit]) assert(copy.includes(part), `Missing on ${path}: ${part}`);
    for (const [question, answer] of faqs) assert(copy.includes(question) && copy.includes(answer), question);
  }
  console.log(`PASS: ${count} service examples across ${Object.keys(serviceExamples).length} pages and ${focusedServices.length} focused service quote paths.`);
}
