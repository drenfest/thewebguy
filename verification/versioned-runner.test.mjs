import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { environment, classifyCompletedDataStreams, baselineRegressionFailures } from './versioned/runner.mjs';
import { hash, comparison } from '../tests/verification/core.mjs';

test('archived fixture identity is preserved and runtime drift blocks comparison', async (t) => {
  const ids = ['p01-specialist-card-filler', 'p01-hero-catalog-anchor-v2'];
  for (const id of ids) {
    try { await access(`verification-evidence/${id}/baseline/snapshot.json`); }
    catch (error) {
      if (error.code !== 'ENOENT') throw error;
      t.skip('Historical replay requires the separately archived verification evidence');
      return;
    }
  }
  for (const id of ids) {
    const contract = (await import(`./changes/${id}.mjs`)).default;
    const captured = JSON.parse(await readFile(`verification-evidence/${id}/baseline/snapshot.json`));
    assert.equal(hash(captured.environment), captured.environmentHash);
    const currentHash = hash(await environment(contract));
    const candidate = { ...captured, environmentHash: currentHash };
    const driftRejected = comparison(captured, candidate, contract).some(issue => issue.category === 'Evidence' && /conditions changed/.test(issue.message));
    assert.equal(driftRejected, currentHash !== captured.environmentHash);
    const altered = { ...captured, environmentHash: hash({ ...captured.environment, runtimeDrift: true }) };
    assert.ok(comparison(captured, altered, contract).some(issue => issue.category === 'Evidence' && /conditions changed/.test(issue.message)));
  }
});

test('seeded profile has a distinct identity, retains normal motion and the original budget', async () => {
  const contract = (await import('./changes/p01-guide-advice-once-v2.mjs')).default;
  const legacy = await environment(contract);
  const seeded = await environment({ ...contract, performance: { ...contract.performance, fixture: 'seeded-v2' } });
  assert.notEqual(hash(legacy), hash(seeded));
  assert.deepEqual(seeded.performance.budgets, legacy.performance.budgets);
  assert.equal(seeded.performanceProfile.fixture.motion, 'normal — seasonal animation remains enabled');
  assert.equal(seeded.performanceProfile.fixture.randomSeed, 42);
  assert.ok(seeded.harness.some(([file]) => file === 'versioned/performance-seeded.mjs'));
  await assert.rejects(environment({ ...contract, performance: { ...contract.performance, fixture: 'unrecognized' } }), /Unknown performance fixture/);
});

test('Chromium honors the V8 seed across fresh processes and distinguishes another seed', async () => {
  async function sequence(seed) {
    const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--disable-gpu', '--disable-background-networking', '--no-proxy-server', `--js-flags=--random-seed=${seed}`, '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost'] });
    let browser;
    try {
      browser = await chromium.connectOverCDP(`http://127.0.0.1:${chrome.port}`);
      const page = await browser.contexts()[0].newPage();
      return await page.evaluate(() => Array.from({ length: 8 }, () => Math.random()));
    } finally { await browser?.close(); await chrome.kill(); }
  }
  const first = await sequence(42);
  assert.deepEqual(await sequence(42), first);
  assert.deepEqual(await sequence(42), first);
  assert.notDeepEqual(await sequence(43), first);
});

test('only explicitly declared, completely applied HTTP 200 SPA data can be classified; raw failures remain', () => {
  const origin = 'http://127.0.0.1:4287', route = '/blog/example/';
  const url = origin + '/blog/example/__data.json';
  const contract = { completedDataStreamRoutes: [route], completedDataStreamCheckId: 'complete-payload' };
  const failure = { url, error: { errorText: 'net::ERR_ABORTED' } };
  const proof = { url, route, status: 200, method: 'GET', resourceType: 'fetch', contentType: 'application/json', errorText: 'net::ERR_ABORTED', fullPayloadVerified: true, clientNavigationVerified: true, documentFallbackRequests: 0, actualH1: 'Expected guide', expectedH1: 'Expected guide', actualTitle: 'Expected title', expectedTitle: 'Expected title', allSectionHeadingsPresent: true, introParagraphPresent: true, canonicalVerified: true };
  const create = (p = proof, f = failure) => ({ runtime: { failed: [structuredClone(f)], errors: [] }, safety: { completedDataStreams: [structuredClone(p)] } });
  const good = create();
  classifyCompletedDataStreams(good, contract, origin, [{ id: 'complete-payload', pass: true }]);
  assert.equal(good.runtime.failed.length, 0);
  assert.deepEqual(good.runtime.rawFailedRequests, [failure]);
  assert.equal(good.runtime.expectedCompletedDataStreams.length, 1);
  for (const change of [{ status: 500 }, { method: 'POST' }, { resourceType: 'image' }, { contentType: 'text/html' }, { errorText: 'net::ERR_FAILED' }, { fullPayloadVerified: false }, { clientNavigationVerified: false }, { documentFallbackRequests: 1 }, { actualH1: 'Wrong guide' }, { actualTitle: 'Wrong title' }, { allSectionHeadingsPresent: false }, { introParagraphPresent: false }, { canonicalVerified: false }, { route: '/blog/other/' }]) {
    const bad = create({ ...proof, ...change });
    classifyCompletedDataStreams(bad, contract, origin, [{ id: 'complete-payload', pass: true }]);
    assert.equal(bad.runtime.failed.length, 1, JSON.stringify(change));
  }
  for (const f of [{ ...failure, url: origin + '/missing.png' }, { ...failure, url: 'https://other.example/blog/example/__data.json' }, { ...failure, error: { errorText: 'net::ERR_FAILED' } }]) {
    const bad = create(proof, f); classifyCompletedDataStreams(bad, contract, origin, [{ id: 'complete-payload', pass: true }]); assert.equal(bad.runtime.failed.length, 1);
  }
  const missingCheck = create(); classifyCompletedDataStreams(missingCheck, contract, origin, []); assert.equal(missingCheck.runtime.failed.length, 1);
});

test('defect proof cannot authorize editing when baseline regression, runtime, assets or layout failed', () => {
  const snapshot = { views: {}, regression: {} };
  for (const width of [360, 390, 768, 1440]) {
    snapshot.views[width] = { dom: { overflow: [], brokenImages: [] }, runtime: { errors: [], failed: [] }, checks: [{ id: 'http-200', pass: true }] };
    snapshot.regression[width] = [{ id: 'actual-workflow', pass: true }];
  }
  assert.deepEqual(baselineRegressionFailures(snapshot), []);
  for (const inject of [s => s.views[360].runtime.errors.push('JS error'), s => s.views[360].runtime.failed.push({ url: '/failed' }), s => s.views[390].dom.overflow.push('overflow'), s => s.views[768].dom.brokenImages.push('/missing.png'), s => s.regression[1440][0].pass = false]) {
    const bad = structuredClone(snapshot); inject(bad); assert.ok(baselineRegressionFailures(bad).length);
  }
});
