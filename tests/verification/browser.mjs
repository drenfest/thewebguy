import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { widths, hash, testRecorder, localUrl } from './core.mjs';

export const browserProfile = {
  height: 900, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'America/Chicago',
  colorScheme: 'light', reducedMotion: 'reduce', serviceWorkers: 'block'
};
export const fixtureVersion = '2026-10-13-v4-window-scroll-viewport-tiles';

export async function installSafety(context, origin, fixture = { mode: 'success' }) {
  const log = { blocked: [], submissions: [] };
  await context.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url());
    if (url.origin !== origin) {
      log.blocked.push({ url: url.origin + url.pathname, method: request.method(), reason: 'external network blocked' });
      await route.abort('blockedbyclient'); return;
    }
    if (url.pathname === '/api/contact' && request.method() === 'POST') {
      log.submissions.push(request.postDataJSON());
      if (fixture.mode === 'error') await route.fulfill({ status: 502, json: { message: 'Synthetic delivery failure. Try again.' } });
      else await route.fulfill({ status: 200, json: { ok: true, mode: 'gmail-api-email', request: { name: 'Verification visitor', email: 'qa@example.test' } } });
      return;
    }
    if (url.pathname === '/api/faq-question' && request.method() === 'POST') {
      log.submissions.push(request.postDataJSON());
      await route.fulfill({ status: 200, json: { ok: true, message: 'Synthetic question received.' } }); return;
    }
    if (!['GET', 'HEAD'].includes(request.method()) || /^\/(api|local)(\/|$)/.test(url.pathname)) {
      log.blocked.push({ url: url.pathname, method: request.method(), reason: 'unapproved local operation blocked' });
      await route.abort('blockedbyclient'); return;
    }
    await route.continue();
  });
  // Seed entropy and time; do not hide branded visuals from captures.
  await context.addInitScript(() => {
    let seed = 20261013;
    Math.random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  });
  return log;
}

export async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Jump-scrolling past lazy images can leave decode() waiting forever. Load them
    // explicitly for visual capture; Lighthouse still measures normal lazy loading.
    const images = Array.from(document.images);
    for (const img of images) {
      img.dataset.verificationOriginalLoading = img.loading;
      img.loading = 'eager';
    }
    await Promise.race([
      Promise.all(images.map(img => img.decode().catch(() => {}))),
      new Promise(resolve => setTimeout(resolve, 10000))
    ]);
    // Realize content-visibility:auto sections and cache their actual intrinsic
    // heights. A full-page screenshot alone can capture estimated placeholders.
    for (const el of document.querySelectorAll('.hero-panel, main > section, main > nav')) {
      // scrollIntoView can scroll overflow:hidden ancestors (including the hero)
      // and conceal their heading. Move ONLY the document viewport.
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 100), left: 0, behavior: 'instant' });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      el.getBoundingClientRect();
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  // Include delayed visual modules in both captures, using identical wait conditions.
  await page.waitForTimeout(7000);
  await page.evaluate(() => document.fonts.ready);
}

async function scrollWindow(page, top) {
  return page.evaluate(async top => {
    window.scrollTo({ top, left: 0, behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return window.scrollY;
  }, top);
}

// A full-page screenshot can leave content-visibility regions unpainted even
// after their heights are realized. Capture real viewport tiles with overlap.
export async function viewportTiles(page, locator, dir, prefix) {
  const initialY = await page.evaluate(() => window.scrollY);
  const measureRegion = () => locator.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return { top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY, heading: el.querySelector('h1,h2,h3')?.textContent?.trim() || el.id || el.tagName, id: el.id };
  });
  let region = await measureRegion();
  await scrollWindow(page, Math.max(0, Math.floor(region.top) - 110));
  region = await measureRegion();
  const captures = [];
  const step = Math.max(200, browserProfile.height - 250);
  let lastY = -1;
  for (let y = Math.max(0, Math.floor(region.top) - 110); y < region.bottom + 90; y += step) {
    const actualY = await scrollWindow(page, y);
    if (actualY === lastY) break;
    const file = `${prefix}-part-${String(captures.length + 1).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(dir, file), fullPage: false, animations: 'disabled' });
    captures.push({ file, scrollY: actualY, width: page.viewportSize().width, height: browserProfile.height, region });
    lastY = actualY;
  }
  await scrollWindow(page, initialY);
  return captures;
}

export async function domSnapshot(page, scope) {
  return page.evaluate(scope => {
    const normalized = s => s.replace(/\s+/g, ' ').trim();
    const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(el => ({ level: el.tagName, text: normalized(el.textContent) }));
    const links = Array.from(document.querySelectorAll('a[href]')).map(el => ({ href: el.getAttribute('href'), text: normalized(el.textContent), inNav: Boolean(el.closest('nav')) }));
    const images = Array.from(document.images).map(el => ({ src: el.getAttribute('src'), alt: el.getAttribute('alt'), complete: el.complete, width: el.naturalWidth }));
    const schema = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(el => {
      try { return JSON.parse(el.textContent); } catch { return { parseError: el.textContent }; }
    });
    const clone = document.body.cloneNode(true);
    clone.querySelectorAll(scope).forEach(el => el.replaceWith(document.createElement('verification-scope')));
    clone.querySelectorAll('script,style').forEach(el => el.remove());
    // Attribute ordering is normalized; preserve classes, links, states, alt text, and text.
    function serialize(node) {
      if (node.nodeType === Node.TEXT_NODE) return normalized(node.textContent);
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      const attrs = Array.from(node.attributes).filter(a => !['style', 'nonce'].includes(a.name)).sort((a, b) => a.name.localeCompare(b.name)).map(a => `${a.name}=${JSON.stringify(a.value)}`).join(' ');
      return `<${node.tagName.toLowerCase()} ${attrs}>${Array.from(node.childNodes).map(serialize).join('')}</${node.tagName.toLowerCase()}>`;
    }
    const vw = document.documentElement.clientWidth;
    const overflow = document.documentElement.scrollWidth > vw + 1 ? Array.from(document.querySelectorAll('body *')).filter(el => {
      const b = el.getBoundingClientRect(), style = getComputedStyle(el);
      return b.width && style.display !== 'none' && style.visibility !== 'hidden' && (b.right > vw + 1 || b.left < -1);
    }).slice(0, 30).map(el => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${String(el.className).replaceAll(' ', '.')}`) : [];
    const h1 = document.querySelector('h1'), h1Box = h1?.getBoundingClientRect(), headerBox = document.querySelector('header')?.getBoundingClientRect();
    const h1Style = h1 && getComputedStyle(h1);
    return {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
      robots: document.querySelector('meta[name="robots"]')?.content || '',
      headings, links, images, schema, outsideScope: serialize(clone), overflow,
      brokenImages: images.filter(x => !x.complete || !x.width).map(x => x.src),
      scopeCount: document.querySelectorAll(scope).length,
      viewportScrollY: window.scrollY,
      h1ViewportVisible: Boolean(h1Box && h1Box.top >= Math.max(0, headerBox?.bottom || 0) && h1Box.bottom <= window.innerHeight && h1Box.left >= 0 && h1Box.right <= vw && h1Style.display !== 'none' && h1Style.visibility === 'visible' && Number(h1Style.opacity) > 0),
      h1Box: h1Box?.toJSON(),
      pageHeight: document.documentElement.scrollHeight,
      forms: Array.from(document.forms).map(el => ({ id: el.id, action: el.getAttribute('action'), fields: Array.from(el.elements).map(e => ({ name: e.name, required: e.required, type: e.type })) }))
    };
  }, scope);
}

export async function accessibility(page, scope) {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  for (const violation of result.violations) for (const node of violation.nodes) {
    node.inScope = await page.evaluate(({ target, scope }) => {
      try { const el = document.querySelector(target[0]); return Boolean(el?.closest(scope) || el?.querySelector(scope)); } catch { return true; }
    }, { target: node.target, scope });
  }
  return { violations: result.violations, incomplete: result.incomplete, passes: result.passes.map(x => x.id) };
}

export async function genericChecks(page, dom, contract, recorder) {
  recorder.check('scope-exists', dom.scopeCount > 0, `${dom.scopeCount} elements match ${contract.scope}`);
  recorder.check('one-h1', dom.headings.filter(x => x.level === 'H1').length === 1, JSON.stringify(dom.headings));
  recorder.check('h1-visible-at-top', dom.viewportScrollY === 0 && dom.h1ViewportVisible, JSON.stringify({ scrollY: dom.viewportScrollY, h1: dom.h1Box }));
  recorder.check('metadata', Boolean(dom.title && dom.description), `title=${dom.title}; description=${dom.description}`);
  recorder.check('canonical', dom.canonical === `https://thewebguy.app${contract.page}`, dom.canonical);
  recorder.check('indexability', !/noindex/i.test(dom.robots), dom.robots || 'default indexable');
  recorder.check('jsonld-valid', dom.schema.length > 0 && dom.schema.every(x => !x.parseError), `${dom.schema.length} JSON-LD blocks`);
  recorder.check('navigation', dom.links.some(x => x.inNav && x.href === '/') && dom.links.some(x => x.inNav && x.href?.startsWith('/contact/')), 'Home and contact paths in navigation');
  await page.keyboard.press('Tab');
  const focus = await page.evaluate(() => {
    const el = document.activeElement, r = el.getBoundingClientRect(), style = getComputedStyle(el);
    return { tag: el.tagName, visible: r.width > 0 && r.height > 0, indicator: style.outlineStyle !== 'none' || style.boxShadow !== 'none' };
  });
  recorder.check('keyboard-entry', focus.tag !== 'BODY' && focus.visible && focus.indicator, JSON.stringify(focus));
  await page.keyboard.press('Escape');
}

export async function capture({ contract, origin, dir }) {
  const browser = await chromium.launch({ headless: true });
  const result = { browserVersion: browser.version(), views: {}, acceptance: {}, regression: {} };
  try {
    for (const width of widths) {
      const context = await browser.newContext({ ...browserProfile, viewport: { width, height: browserProfile.height } });
      const fixture = { mode: 'success' };
      const safety = await installSafety(context, origin, fixture);
      const page = await context.newPage();
      await page.clock.setFixedTime(new Date('2026-10-13T15:00:00Z'));
      const runtime = { errors: [], failed: [], expectedFixtureFailures: [] };
      page.on('pageerror', error => runtime.errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error' && !/^.*Failed to load resource.*status of 502/.test(message.text())) runtime.errors.push(`console.error: ${message.text()}`);
      });
      page.on('requestfailed', request => {
        if (!request.failure()?.errorText.includes('ERR_BLOCKED_BY_CLIENT')) runtime.failed.push({ url: request.url(), error: request.failure() });
      });
      page.on('response', response => {
        if (response.status() >= 400) {
          const item = { url: response.url(), status: response.status() };
          if (new URL(response.url()).pathname === '/api/contact' && fixture.mode === 'error') runtime.expectedFixtureFailures.push(item);
          else runtime.failed.push(item);
        }
      });
      const response = await page.goto(origin + contract.page, { waitUntil: 'networkidle' });
      const recorder = testRecorder();
      recorder.check('http-200', response.status() === 200, `HTTP ${response.status()}`);
      await settle(page);
      const dom = await domSnapshot(page, contract.scope);
      await writeFile(path.join(dir, `dom-${width}.html`), dom.outsideScope);
      await page.screenshot({ path: path.join(dir, `page-${width}.png`), fullPage: false, animations: 'disabled' });
      const captures = { pageTop: `page-${width}.png`, scope: [], context: [], states: {} };
      for (const [index, el] of (await page.locator(contract.scope).all()).entries()) {
        const tiles = await viewportTiles(page, el, dir, `section-${width}-${index}`);
        captures.scope.push({ index, tiles });
        if (tiles[0]) await writeFile(path.join(dir, `section-${width}-${index}.png`), await readFile(path.join(dir, tiles[0].file)));
      }
      if (contract.captureContext !== false) {
        for (const [index, el] of (await page.locator('main > section, main > nav, footer').all()).entries()) {
          captures.context.push({ index, tiles: await viewportTiles(page, el, dir, `context-${width}-${String(index + 1).padStart(2, '0')}`) });
        }
      }
      await scrollWindow(page, 0);
      const axe = await accessibility(page, contract.scope);
      await genericChecks(page, dom, contract, recorder);
      const improvement = testRecorder(), regression = testRecorder();
      const stateCapture = async (name, target = page) => {
        if (!/^[a-z0-9-]+$/.test(name)) throw new Error('State names must be path-safe');
        if (target === page) await page.screenshot({ path: path.join(dir, `state-${width}-${name}.png`), fullPage: false, animations: 'disabled' });
        else {
          const tiles = await viewportTiles(page, target, dir, `state-${width}-${name}`);
          captures.states[name] = tiles;
          if (tiles[0]) await writeFile(path.join(dir, `state-${width}-${name}.png`), await readFile(path.join(dir, tiles[0].file)));
        }
        const scan = await accessibility(page, contract.scope);
        for (const v of scan.violations) {
          const existing = axe.violations.find(x => x.id === v.id);
          if (existing) for (const n of v.nodes) { if (!existing.nodes.some(x => hash(x.target) === hash(n.target))) existing.nodes.push(n); }
          else axe.violations.push(v);
        }
        const stateDom = await domSnapshot(page, contract.scope);
        recorder.check(`state-${name}-overflow`, stateDom.overflow.length === 0, JSON.stringify(stateDom.overflow));
      };
      try { await contract.acceptance({ page, width, check: improvement.check, stateCapture }); }
      catch (error) { improvement.check('acceptance-execution', false, error.stack); }
      try { await contract.regression({ page, context, width, origin, check: regression.check, stateCapture, fixture, safety }); }
      catch (error) { regression.check('regression-execution', false, error.stack); }
      result.views[width] = { dom, captures, accessibility: axe, runtime, safety, checks: recorder.checks };
      result.acceptance[width] = improvement.checks;
      result.regression[width] = regression.checks;
      await context.close();
    }
  } finally { await browser.close(); }
  return result;
}

// Never follow a redirect off loopback, even when an internal link redirects.
export async function safeFetch(url, limit = 8) {
  localUrl(url);
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  if (response.status >= 300 && response.status < 400) {
    if (!limit) throw new Error('Redirect loop');
    const next = new URL(response.headers.get('location'), url);
    if (next.origin !== new URL(url).origin) throw new Error('Internal link redirects outside the isolated server');
    return safeFetch(next.href, limit - 1);
  }
  return response;
}
export async function checkLinks(links, origin, pagePath) {
  const targets = new Map(), results = [], bodies = new Map();
  for (const { href } of links) {
    const url = new URL(href, origin + pagePath);
    if (url.origin === 'https://thewebguy.app') url.host = new URL(origin).host, url.protocol = 'http:';
    if (url.origin !== origin) continue;
    if (/^\/(api|local)(\/|$)/.test(url.pathname)) { results.push({ target: href, pass: false, evidence: 'Private/integration route linked from public page' }); continue; }
    targets.set(url.href, url);
  }
  for (const [target, url] of targets) {
    try {
      const key = url.origin + url.pathname + url.search;
      if (!bodies.has(key)) {
        const response = await safeFetch(key);
        bodies.set(key, { status: response.status, text: await response.text() });
      }
      const { status, text } = bodies.get(key);
      const id = decodeURIComponent(url.hash.slice(1));
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const anchor = !id || new RegExp(`(?:id|name)=["']${escaped}["']`).test(text);
      results.push({ target: url.pathname + url.search + url.hash, pass: status === 200 && anchor, evidence: `HTTP ${status}; anchor=${anchor}` });
    } catch (error) { results.push({ target, pass: false, evidence: error.message }); }
  }
  return results;
}

export async function screenshotDiff(beforeDir, afterDir, reportDir) {
  const { PNG } = await import('pngjs'), { default: pixelmatch } = await import('pixelmatch');
  const results = [];
  for (const width of widths) {
    const b = PNG.sync.read(await readFile(path.join(beforeDir, `page-${width}.png`)));
    const a = PNG.sync.read(await readFile(path.join(afterDir, `page-${width}.png`)));
    const height = Math.max(b.height, a.height), canvasWidth = Math.max(b.width, a.width);
    const pad = source => {
      const dest = new PNG({ width: canvasWidth, height }); dest.data.fill(255);
      PNG.bitblt(source, dest, 0, 0, source.width, source.height, 0, 0); return dest;
    };
    const bb = pad(b), aa = pad(a), diff = new PNG({ width: canvasWidth, height });
    const changed = pixelmatch(bb.data, aa.data, diff.data, canvasWidth, height, { threshold: 0.1 });
    await writeFile(path.join(reportDir, `diff-${width}.png`), PNG.sync.write(diff));
    results.push({ width, beforeHeight: b.height, afterHeight: a.height, changedPixels: changed, ratio: changed / (canvasWidth * height) });
  }
  return results; // Descriptive evidence only; never an improvement verdict.
}
