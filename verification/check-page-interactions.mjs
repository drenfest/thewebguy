// Additional page-level preservation checks. No customer/integration request is sent.
import { spawn } from 'node:child_process';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { root, evidenceRoot, safeId, readJson, writeJson, sourceManifest, cleanEnv, hash, widths } from '../tests/verification/core.mjs';
import { browserProfile, installSafety, settle, viewportTiles } from '../tests/verification/browser.mjs';

const id = safeId(process.argv[2]);
const scriptHash = hash(await readFile(import.meta.filename));
const plan = await readJson(path.join(root, 'verification/pages', `${id}.json`));
const profile = plan.interactionProfile;
if (!profile?.searchQuery || !profile?.expectedSearchPath || !profile?.questionContext) throw new Error('Declare the actual page search and question-context expectations in interactionProfile');
if (!plan.page.startsWith('/') || plan.page.startsWith('//') || /^\/(api|local)(\/|$)/.test(plan.page)) throw new Error('Public local page required');
const built = await readJson(path.join(evidenceRoot, 'build-manifest.json'));
const source = await sourceManifest();
if (source.hash !== built.source.hash) throw new Error('Run verify:build on the current source first');
const origin = 'http://127.0.0.1:4287';
const dir = path.join(evidenceRoot, 'page-interactions', id, new Date().toISOString().replaceAll(':', '-'));
await mkdir(dir, { recursive: true });
const server = spawn(process.execPath, ['tests/verification/server.mjs'], { cwd: root, windowsHide: true, env: { ...cleanEnv(), NODE_ENV: 'production', PORT: '4287', ORIGIN: origin, PUBLIC_SITE_URL: 'https://thewebguy.app', PUBLIC_TAWK_ENABLED: 'false', PUBLIC_GA_MEASUREMENT_ID: '' } });
let browser, browserVersion;
const results = [], states = [];
const check = (width, test, pass, evidence) => { results.push({ width, test, result: pass ? 'PASS' : 'FAIL', evidence }); };
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Isolated server unavailable; do not reuse an unknown listener')), 15000);
    server.stdout.on('data', data => { if (String(data).includes('VERIFICATION READY')) { clearTimeout(timer); resolve(); } });
    server.on('error', error => { clearTimeout(timer); reject(error); });
    server.on('exit', code => { clearTimeout(timer); reject(new Error(`Isolated server exited ${code}`)); });
  });
  browser = await chromium.launch();
  browserVersion = browser.version();
  for (const width of widths) {
    const context = await browser.newContext({ ...browserProfile, viewport: { width, height: browserProfile.height } });
    const safety = await installSafety(context, origin);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.clock.setFixedTime(new Date('2026-10-13T15:00:00Z'));
    await page.goto(origin + plan.page, { waitUntil: 'networkidle' });
    await settle(page);
    const mobile = page.locator('.mobile-menu-button');
    if (await mobile.isVisible()) {
      await mobile.focus(); await page.keyboard.press('Enter');
      check(width, 'mobile-navigation-keyboard-open', await page.locator('.mobile-nav-details').evaluate(el => el.open), 'Native navigation details opened with Enter');
      const accordion = page.locator('.mobile-accordion summary').first();
      await accordion.focus(); await page.keyboard.press('Enter');
      check(width, 'mobile-navigation-group-keyboard', await accordion.evaluate(el => el.parentElement.open), 'First navigation group expands with Enter');
      await page.screenshot({ path: path.join(dir, `navigation-${width}.png`), fullPage: false, animations: 'disabled' });
      check(width, 'expanded-navigation-no-horizontal-overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Expanded mobile navigation stays within the viewport');
      await mobile.focus(); await page.keyboard.press('Escape');
      check(width, 'mobile-navigation-keyboard-close', !(await page.locator('.mobile-nav-details').evaluate(el => el.open)), 'Escape closes navigation; trigger remains focused');
    } else {
      const trigger = page.locator('[aria-controls="mega-menu-services"]');
      await trigger.focus(); await page.keyboard.press('Enter');
      await page.locator('#mega-menu-services').waitFor({ state: 'visible' });
      check(width, 'desktop-navigation-keyboard-open', await trigger.getAttribute('aria-expanded') === 'true', 'Services navigation opens with Enter');
      await page.screenshot({ path: path.join(dir, `navigation-${width}.png`), fullPage: false, animations: 'disabled' });
      await page.keyboard.press('Escape');
      check(width, 'desktop-navigation-keyboard-close', await trigger.getAttribute('aria-expanded') === 'false' && await trigger.evaluate(el => el === document.activeElement), 'Escape closes menu and preserves trigger focus');
    }
    const search = page.locator('#site-search-input');
    if (await search.isVisible()) {
      await search.fill(profile.searchQuery);
      await page.locator('.site-search-results a').first().waitFor();
      check(width, 'search-worker-relevant-result', await page.locator('.site-search-results a').evaluateAll((els, expected) => els.some(el => el.getAttribute('href') === expected), profile.expectedSearchPath), `Local worker returns ${profile.expectedSearchPath} for ${profile.searchQuery}`);
      await search.fill('');
    } else {
      await mobile.focus(); await page.keyboard.press('Enter');
      const input = page.locator('#mobile-site-search-input');
      await input.fill(profile.searchQuery);
      await page.locator('.mobile-search-results a').first().waitFor();
      check(width, 'mobile-search-worker-relevant-result', await page.locator('.mobile-search-results a').evaluateAll((els, expected) => els.some(el => el.getAttribute('href') === expected), profile.expectedSearchPath), `Local worker returns ${profile.expectedSearchPath} for ${profile.searchQuery}`);
      await input.fill(''); await page.keyboard.press('Escape');
    }
    const summaries = page.locator('.faq-list details summary');
    for (let index = 0; index < await summaries.count(); index++) {
      const summary = summaries.nth(index);
      await summary.focus(); await page.keyboard.press('Enter');
      check(width, `faq-${index + 1}-keyboard-open`, await summary.evaluate(el => el.parentElement.open), await summary.textContent());
      check(width, `faq-${index + 1}-expanded-overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Expanded answer has no page overflow');
      await page.keyboard.press('Enter');
      check(width, `faq-${index + 1}-keyboard-close`, !(await summary.evaluate(el => el.parentElement.open)), 'Answer closes with Enter');
    }
    const form = page.locator('.faq-question-form');
    if (await form.count()) {
      const before = safety.submissions.length;
      await form.locator('button[type="submit"]').click();
      check(width, 'question-required-validation', safety.submissions.length === before && !(await form.evaluate(el => el.checkValidity())), 'Empty question never makes a request');
      await form.locator('[name="question"]').fill('How can I distinguish a successful submission from confirmed delivery? Synthetic verification only.');
      // This is the local fixture's arithmetic input; the API is intercepted below.
      const label = await form.locator('.faq-question-check label').first().textContent();
      const values = label.match(/(\d+)\s*\+\s*(\d+)/);
      await form.locator('[name="challengeAnswer"]').fill(String(Number(values[1]) + Number(values[2])));
      let mode = 'error';
      await page.route('**/api/faq-question', async route => {
        safety.submissions.push(route.request().postDataJSON());
        await route.fulfill({ status: mode === 'error' ? 502 : 200, json: mode === 'error' ? { message: 'Synthetic question failure. Try again.' } : { ok: true } });
      });
      await form.locator('button[type="submit"]').click();
      await form.locator('.form-status.error').waitFor();
      check(width, 'question-error-retains-input', (await form.locator('[name="question"]').inputValue()).includes('Synthetic verification only.'), 'Interception error keeps the question available for retry');
      states.push({ width, state: 'question-error', captures: await viewportTiles(page, form, dir, `question-error-${width}`) });
      mode = 'success'; await form.locator('button[type="submit"]').click();
      await form.locator('.form-status.success').waitFor();
      check(width, 'question-retry-success-and-context', safety.submissions.length === before + 2 && safety.submissions.slice(before).every(x => x.pagePath === plan.page && x.pageSection === profile.questionContext) && await form.locator('button[type="submit"]').isDisabled(), 'Two intercepted requests; route/context preserved; successful submission locks retry');
      states.push({ width, state: 'question-success', captures: await viewportTiles(page, form, dir, `question-success-${width}`) });
    } else results.push({ width, test: 'question-form', result: 'NOT APPLICABLE', evidence: 'No question form on this page' });
    check(width, 'interaction-js-errors', errors.length === 0, JSON.stringify(errors));
    check(width, 'no-unapproved-local-operation', !safety.blocked.some(x => x.reason === 'unapproved local operation blocked'), JSON.stringify(safety.blocked));
    await writeJson(path.join(dir, `safety-${width}.json`), safety);
    await context.close();
  }
} catch (error) { results.push({ test: 'execution', result: 'FAIL', evidence: error.message }); }
finally { await browser?.close(); server.kill(); }
if ((await sourceManifest()).hash !== source.hash) results.push({ test: 'stable-source', result: 'FAIL', evidence: 'Source changed during interaction checks' });
const result = { page: plan.page, sourceHash: source.hash, scriptHash, interactionProfile: profile, environment: { node: process.version, browserVersion, browserProfile, widths, fixedTime: '2026-10-13T15:00:00Z' }, at: new Date().toISOString(), state: results.some(x => x.result === 'FAIL') ? 'FAIL' : 'PASS', results, states, limitations: ['Synthetic intercepted client states only; no real lead, question delivery, inbox receipt or production integration verified.', 'Relevant keyboard workflows are exercised, not a complete screen-reader or tab-order certification.'] };
await writeJson(path.join(dir, 'interaction-result.json'), result);
const files = [];
for (const file of (await readdir(dir)).sort()) files.push([file, hash(await readFile(path.join(dir, file)))]);
await writeJson(path.join(dir, 'sealed-files.json'), files);
console.log(`${result.state}: ${path.relative(root, dir)}; ${results.length} executed checks. No page acceptance or deployment performed.`);
if (result.state === 'FAIL') process.exitCode = 1;
