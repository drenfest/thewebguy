// Focused diagnosis only. Does not change or override any page-gate result.
import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { root, evidenceRoot, sourceManifest, cleanEnv, hash, writeJson } from '../tests/verification/core.mjs';
import { browserProfile, installSafety, settle } from '../tests/verification/browser.mjs';

const source = await sourceManifest();
const built = JSON.parse(await readFile(path.join(evidenceRoot, 'build-manifest.json')));
if (source.hash !== built.source.hash) throw new Error('Fresh verification build required');
const origin = 'http://127.0.0.1:4287';
const dir = path.join(evidenceRoot, 'navigation-diagnostics', new Date().toISOString().replaceAll(':', '-'));
await mkdir(dir, { recursive: true });
const server = spawn(process.execPath, ['tests/verification/server.mjs'], { cwd: root, windowsHide: true, env: { ...cleanEnv(), NODE_ENV: 'production', PORT: '4287', ORIGIN: origin, PUBLIC_SITE_URL: 'https://thewebguy.app', PUBLIC_TAWK_ENABLED: 'false', PUBLIC_GA_MEASUREMENT_ID: '' } });
const trials = [];
let browser;
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Isolated server unavailable')), 15000);
    server.stdout.on('data', data => { if (String(data).includes('VERIFICATION READY')) { clearTimeout(timer); resolve(); } });
    server.on('error', error => { clearTimeout(timer); reject(error); });
    server.on('exit', code => { clearTimeout(timer); reject(new Error(`Server exited ${code}`)); });
  });
  browser = await chromium.launch();
  for (let index = 0; index < 12; index++) {
    const context = await browser.newContext({ ...browserProfile, viewport: { width: 1440, height: 900 } });
    const safety = await installSafety(context, origin);
    const page = await context.newPage();
    await page.clock.setFixedTime(new Date('2026-10-13T15:00:00Z'));
    let phase = 'initial hub load';
    const record = { trial: index + 1, mode: index < 6 ? 'original immediate back/quote sequence' : 'network-idle before back and quote control', checks: [], errors: [], failedRequests: [], dataEvents: [], safety };
    page.on('pageerror', error => record.errors.push(error.message));
    page.on('request', request => { if (request.url().includes('__data.json')) record.dataEvents.push({ event: 'request', phase, currentPage: page.url(), url: request.url(), navigationRequest: request.isNavigationRequest() }); });
    page.on('requestfinished', request => { if (request.url().includes('__data.json')) record.dataEvents.push({ event: 'finished', phase, currentPage: page.url(), url: request.url() }); });
    page.on('requestfailed', request => record.failedRequests.push({ phase, currentPage: page.url(), url: request.url(), error: request.failure() }));
    page.on('response', response => { if (response.status() >= 400) record.failedRequests.push({ url: response.url(), status: response.status() }); });
    const check = (name, pass) => record.checks.push({ name, pass });
    await page.goto(origin + '/services/', { waitUntil: 'networkidle' });
    await settle(page);
    phase = 'keyboard specialist selection';
    const choice = page.locator('main > section:has(.summary-link-grid--compact):has(.section-heading + .section-heading) .summary-link-card a').first();
    await choice.focus(); await page.keyboard.press('Enter');
    await page.waitForURL(url => url.pathname === '/services/wordpress-help/');
    check('specialist H1', await page.locator('h1').textContent() === 'WordPress Help');
    if (index >= 6) await page.waitForLoadState('networkidle');
    phase = 'browser back to hub';
    await page.goBack(); await page.waitForURL(url => url.pathname === '/services/');
    if (index >= 6) await page.waitForLoadState('networkidle');
    phase = 'keyboard quote selection';
    const quote = page.locator('.hero-actions .button-primary');
    await quote.focus(); await page.keyboard.press('Enter');
    await page.waitForURL('**/contact/**');
    const url = new URL(page.url());
    check('quote context and form', url.searchParams.get('source_path') === '/services/' && url.hash === '#request-form' && await page.locator('#request-form').count() === 1);
    phase = 'contact settled';
    await page.waitForLoadState('networkidle');
    await context.close();
    trials.push(record);
  }
} finally { await browser?.close(); server.kill(); }
const result = { sourceHash: source.hash, scriptHash: hash(await readFile(import.meta.filename)), browserProfile, width: 1440, fixedTime: '2026-10-13T15:00:00Z', at: new Date().toISOString(), trials, limitations: ['Focused navigation diagnostic, not a substitute for the unchanged full-page gate or visual review.', 'No form submissions, real integrations or production traffic. Any canceled request remains recorded. Six clean trials cannot prove absence of intermittent behavior.'] };
result.state = trials.length === 12 && trials.every(x => x.checks.every(c => c.pass) && !x.errors.length && !x.failedRequests.length && !x.safety.submissions.length) && (await sourceManifest()).hash === source.hash ? 'PASS' : 'FAIL';
await writeJson(path.join(dir, 'result.json'), result);
console.log(`${result.state}: ${path.relative(root, dir)}; ${trials.length} trials`);
if (result.state !== 'PASS') process.exitCode = 1;
