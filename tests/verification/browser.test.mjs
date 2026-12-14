import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { capture, installSafety, checkLinks, domSnapshot, screenshotDiff, settle, viewportTiles } from './browser.mjs';
import { evidenceRoot, comparison, hash, writeJson } from './core.mjs';
import { report } from './runner.mjs';

test('Browser evidence detects the intended improvement and independently catches injected regressions', { timeout: 180000 }, async () => {
  let updated = false, realSubmissions = 0, externalRequests = 0;
  const html = () => `<!doctype html><html lang="en"><head><title>Fixture Service | The Web Guy</title><meta name="description" content="Synthetic verification fixture"><link rel="canonical" href="https://thewebguy.app/fixture/"><script type="application/ld+json">{"@type":"Service","name":"Fixture"}</script><style>body{margin:20px;font:18px Arial;color:#152530;background:white}a{color:#064e38}a:focus,summary:focus{outline:3px solid #084f37}section{margin:30px 0}.opening{padding:20px;background:#ecf8f3}input,textarea{display:block}</style></head><body><header><nav aria-label="Main"><a href="/">Home</a> <a href="/contact/">Contact</a></nav></header><main><section class="hero"><h1>Fixture service</h1><a href="/contact/" id="primary-cta">Request a quote</a></section><section class="opening"><h2>What this service includes</h2>${updated ? '' : '<aside class="redundant-quote">Request a quote. Request a quote.</aside>'}<p id="useful-topic">Useful service detail stays.</p></section><section><h2>Questions</h2><details><summary>How does this work?</summary><p>Scope and cost are agreed first.</p></details></section></main><footer>Fixture only, never a customer lead.</footer></body></html>`;
  const server = createServer((req, res) => {
    if (req.method === 'POST') realSubmissions++;
    if (req.url === '/missing/') { res.writeHead(404); res.end('missing'); return; }
    res.writeHead(200, { 'content-type': 'text/html' }); res.end(html());
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const id = `fixture-${Date.now()}`;
  const dir = path.join(evidenceRoot, id);
  const beforeDir = path.join(dir, 'baseline'), afterDir = path.join(dir, 'candidate');
  await mkdir(beforeDir, { recursive: true }); await mkdir(afterDir, { recursive: true });
  const contract = {
    id, page: '/fixture/', section: 'Synthetic opening fixture (not a site improvement)', problem: 'A duplicate quote panel delays service details', change: 'Remove only the fixture duplicate', expectedImprovement: 'Duplicate absent; primary CTA and specific service content preserved', scope: '.opening', sourceFiles: ['src/fixture.svelte'],
    criteria: [{ id: 'duplicate-removed', mustFailBaseline: true }],
    performance: { enabled: false, reason: 'Static fixture verifies gate behavior; actual pages use Lighthouse' },
    async acceptance({ page, check }) { const count = await page.locator('.redundant-quote').count(); check('duplicate-removed', count === 0, `${count} redundant quote panels`); },
    async regression({ page, check, stateCapture }) {
      check('useful-topic-preserved', (await page.locator('#useful-topic').innerText()) === 'Useful service detail stays.', 'Specific service information preserved');
      const summary = page.locator('summary'); await summary.focus(); await page.keyboard.press('Enter');
      check('keyboard-accordion', await page.locator('details').evaluate(el => el.open), 'Accordion opens with Enter');
      await stateCapture('expanded-faq'); await page.keyboard.press('Enter');
      check('keyboard-accordion-close', !(await page.locator('details').evaluate(el => el.open)), 'Accordion closes with Enter');
      await page.locator('#primary-cta').click(); check('primary-cta-functional', new URL(page.url()).pathname === '/contact/', page.url());
    }
  };
  try {
    const before = await capture({ contract, origin, dir: beforeDir });
    updated = true;
    const after = await capture({ contract, origin, dir: afterDir });
    for (const [data, baseline] of [[before, true], [after, false]]) {
      Object.assign(data, { at: new Date().toISOString(), source: { hash: baseline ? 'old-fixture' : 'new-fixture', files: [['src/fixture.svelte', baseline ? 'old' : 'new']] }, contractHash: hash('frozen fixture contract'), environmentHash: hash('same fixture environment') });
      data.links = await checkLinks(data.views[1440].dom.links, origin, '/fixture/');
      await writeJson(path.join(baseline ? beforeDir : afterDir, 'snapshot.json'), data);
    }
    assert.deepEqual(comparison(before, after, contract), []);
    const diffs = await screenshotDiff(beforeDir, afterDir, afterDir);
    assert(diffs.every(x => x.changedPixels > 0));
    const packet = await report(contract, before, after, 'candidate', [], diffs);
    assert.equal(packet.state, 'REVIEW REQUIRED'); assert.equal(packet.results['Visual review'], 'REVIEW REQUIRED');
    assert.equal(packet.results['Performance regression'], 'NOT APPLICABLE');
    assert((await readFile(path.join(afterDir, 'report.html'), 'utf8')).includes('before / after'));
    assert.equal((await checkLinks([{ href: '/missing/' }, { href: '#absent' }], origin, '/fixture/')).filter(x => !x.pass).length, 2);
    const browser = await chromium.launch();
    try {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 360, height: 900 } });
      context.on('request', request => { if (request.url().startsWith('https://example.test')) externalRequests++; });
      const safety = await installSafety(context, origin);
      const page = await context.newPage(); await page.goto(origin + '/fixture/');
      const result = await page.evaluate(async () => {
        const fixture = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'QA', email: 'qa@example.test', details: 'Synthetic test' }) }).then(r => r.json());
        const blocked = await fetch('https://example.test/collect', { method: 'POST', body: 'synthetic' }).then(() => false, () => true);
        return { fixture, blocked };
      });
      assert.equal(result.fixture.ok, true); assert.equal(result.blocked, true); assert.equal(realSubmissions, 0); assert.equal(safety.submissions.length, 1); assert.equal(safety.blocked.length, 1);
      await page.evaluate(() => { const broken = document.createElement('img'); broken.src = '/missing/'; document.body.append(broken); const wide = document.createElement('div'); wide.style.width = '1000px'; wide.style.height = '40px'; wide.textContent = 'Injected visible overflow'; document.body.append(wide); });
      await page.waitForTimeout(100);
      const dom = await domSnapshot(page, '.opening');
      assert(dom.overflow.length > 0); assert(dom.brokenImages.length > 0);
      await context.close();
    } finally { await browser.close(); }
    console.log(`Framework fixture screenshots and differences: ${dir}. Synthetic fixture evidence is not a site improvement.`);
  } finally { await new Promise(resolve => server.close(resolve)); }
});

test('Capture preparation cannot scroll a hidden-overflow hero and conceal its H1', { timeout: 30000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 768, height: 900 } });
    await page.setContent('<main><section class="hero" style="position:relative;height:1100px;overflow:hidden"><h1>Service heading</h1><aside class="hero-panel" style="margin-top:700px;height:250px">Supporting message</aside><div aria-hidden="true" style="position:absolute;top:1800px;height:200px">Decoration</div></section><section style="height:2000px">Context</section></main>');
    await settle(page);
    const metrics = await page.evaluate(() => ({ innerScroll: document.querySelector('.hero').scrollTop, h1: document.querySelector('h1').getBoundingClientRect().top, windowY: window.scrollY }));
    assert.equal(metrics.innerScroll, 0, 'Readiness must not manipulate the product scroll container');
    assert.equal(metrics.windowY, 0); assert(metrics.h1 >= 0, 'The H1 stays visible at document top');
  } finally { await browser.close(); }
});

test('Bounded evidence uses actual viewport positions and overlap to cover a long section', { timeout: 30000 }, async () => {
  const browser = await chromium.launch();
  const dir = path.join(evidenceRoot, 'viewport-tile-self-test', String(Date.now()));
  await mkdir(dir, { recursive: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
    await page.setContent('<main><section id="long" style="content-visibility:auto;contain-intrinsic-size:auto 1000px"><h1>Long fixture</h1><div style="height:2200px">First content</div><h2>Last content remains</h2></section></main>');
    const tiles = await viewportTiles(page, page.locator('#long'), dir, 'long');
    assert(tiles.length >= 3); assert(tiles.every(x => x.height === 900 && x.width === 390));
    assert.equal(tiles[0].scrollY, 0);
    for (let index = 1; index < tiles.length; index++) assert(tiles[index].scrollY - tiles[index - 1].scrollY <= 650, 'At least 250px viewport overlap');
    assert.equal(await page.evaluate(() => window.scrollY), 0, 'Capture restores document position');
  } finally { await browser.close(); }
});

test('Offscreen lazy images become ready without hanging capture or hiding broken assets', { timeout: 30000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.route('**/fixture-image.png', route => route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aOCkAAAAASUVORK5CYII=', 'base64') }));
    await page.setContent('<div style="height:15000px">Fixture whitespace only</div><img alt="Fixture" loading="lazy" src="http://127.0.0.1/fixture-image.png">');
    await settle(page);
    const image = await page.locator('img').evaluate(el => ({ complete: el.complete, width: el.naturalWidth, originalLoading: el.dataset.verificationOriginalLoading }));
    assert(image.complete && image.width > 0); assert.equal(image.originalLoading, 'lazy');
  } finally { await browser.close(); }
});

test('Content-visibility placeholders are realized before full-page evidence is measured', { timeout: 30000 }, async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
    await page.setContent('<main><section style="height:15000px">Fixture spacer</section><section id="deferred" style="content-visibility:auto;contain-intrinsic-size:auto 1000px"><div style="height:123px">Actual fixture content</div></section></main>');
    const before = await page.locator('#deferred').evaluate(el => el.getBoundingClientRect().height);
    assert.equal(before, 1000, 'The fixture must expose the original placeholder problem');
    await settle(page);
    const after = await page.locator('#deferred').evaluate(el => el.getBoundingClientRect().height);
    assert.equal(after, 123, 'Capture uses the actual rendered section height');
  } finally { await browser.close(); }
});
