import { createHash } from "node:crypto";
import { parse } from "parse5";

// Compare the server-rendered page, so a shared data file can change one article
// without marking all its neighbours as updated. Exclude layout chrome and dates
// derived from this very comparison.
export function contentFingerprint(html) {
  const page = { text: [], links: [], images: [], schema: [] };
  let foundMain = false;
  function visit(node, inMain = false) {
    const tag = node.tagName;
    if (tag === "main") foundMain = inMain = true;
    if (node.nodeName === "#text") {
      if (inMain) page.text.push(node.value);
      return;
    }
    const attr = name => node.attrs?.find(a => a.name === name)?.value;
    const children = node.childNodes || [];
    if (tag === "script") {
      if (attr("type") === "application/ld+json") {
        const schema = JSON.parse(children.map(n => n.value).join(""));
        page.schema.push(JSON.stringify(schema, (key, value) => key === "dateModified" ? undefined : value));
      }
      return;
    }
    if (["style", "svg", "canvas", "template", "time"].includes(tag) || attr("aria-hidden") === "true") return;
    if (tag === "title") page.title = children.map(n => n.value).join("");
    if (tag === "meta" && attr("name") === "description") page.description = attr("content");
    if (inMain) {
      // A first update adds a label as well as the <time> element.
      if (tag === "span" && children.some(n => n.tagName === "time") &&
          children.some(n => n.nodeName === "#text" && n.value.trim() === "Updated")) return;
      if (tag === "a" && attr("href")) page.links.push(attr("href"));
      if (tag === "img") page.images.push([attr("src"), attr("alt")]);
    }
    for (const child of children) visit(child, inMain);
  }
  visit(parse(html));
  page.text = page.text.join(" ").replace(/\s+/g, " ").trim();
  if (!foundMain || !page.text || !page.title || !page.schema.length) {
    throw new Error("Missing main content, title or structured data");
  }
  return createHash("sha256").update(JSON.stringify(page)).digest("base64url");
}

export async function renderedFingerprints(paths) {
  const { Server } = await import("../build/server/index.js");
  const { manifest } = await import("../build/server/manifest.js");
  const server = new Server(manifest);
  const origin = "https://thewebguy.app";
  await server.init({ env: { PUBLIC_SITE_URL: origin } });
  const hashes = {};
  for (const path of paths) {
    const response = await server.respond(new Request(origin + path), { getClientAddress: () => "127.0.0.1" });
    if (response.status !== 200) throw new Error(path + " returned " + response.status);
    try {
      hashes[path] = contentFingerprint(await response.text());
    } catch (error) {
      throw new Error("Unable to fingerprint " + path, { cause: error });
    }
  }
  return hashes;
}
