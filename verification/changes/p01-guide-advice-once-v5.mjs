import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { root, hash } from '../../tests/verification/core.mjs';

const file = 'verification/fixtures/p01-guide-cards-before.json';
const fixtureHash = '648fabac7fe8e5e9ddec4850552617e6cc4553431eb13a378e7677dc68f3eeb6';
const destinationFile = 'verification/fixtures/p01-guide-destination-before.json';
const destinationHash = '1b90d7cce0f4f48d94c718a7adb827a83681dfe63d3e831681919224534627ac';
const scope = 'main > section:has(.summary-link-grid--compact):not(:has(.section-heading + .section-heading))';
const monitors = new WeakMap();
function dataMonitor(page) {
  if (monitors.has(page)) return monitors.get(page);
  const pending = new Set();
  let lastEvent = Date.now();
  const relevant = request => new URL(request.url()).pathname.endsWith('/__data.json');
  page.on('request', request => { if (relevant(request)) { pending.add(request); lastEvent = Date.now(); } });
  const finish = request => { if (relevant(request)) { pending.delete(request); lastEvent = Date.now(); } };
  page.on('requestfinished', finish); page.on('requestfailed', finish);
  const monitor = async () => {
    const deadline = Date.now() + 15000;
    while (pending.size || Date.now() - lastEvent < 600) {
      if (Date.now() > deadline) throw new Error('Page-data requests did not finish; navigation must not hide incomplete loading');
      await page.waitForTimeout(50);
    }
  };
  monitors.set(page, monitor);
  return monitor;
}
async function reference() {
  const bytes = await readFile(path.join(root, file));
  if (hash(bytes) !== fixtureHash) throw new Error('Frozen pre-edit guide reference changed');
  return JSON.parse(bytes);
}

export default {
  id: 'p01-guide-advice-once-v5', page: '/services/', section: 'Troubleshooting guide chooser — shared preparation advice',
  problem: 'Actual continuation review 2c47c902-6aa3-43f0-81f0-a1ab4899031b and contemporaneous rendered reference show six guide cards each repeating the same three useful instructions: 18 bullet instances with three distinct instructions. Preserve the advice rather than deleting useful topical coverage.',
  change: 'Present the three existing instructions once above the guide grid using the existing branded check-list treatment; remove their repeated card instances. Preserve the six exact guide records, existing heading/introduction, actions and branded card grid.',
  expectedImprovement: 'Each useful instruction appears once in a readable shared list before the six unchanged guide choices. The guide cards no longer repeat that list, while their specific summaries and destinations remain. Independent review must confirm clearer scanning and preserved composition rather than infer improvement from a shorter page.',
  scope, sourceFiles: ['src/routes/services/+page.svelte'],
  verificationFixtures: [{ file, hash: fixtureHash }, { file: destinationFile, hash: destinationHash }],
  completedDataStreamRoutes: ['/blog/fix-my-broken-website/'],
  completedDataStreamCheckId: 'guide-complete-data-payload',
  verificationHarnessFiles: ['verification/versioned/runner.mjs', 'verification/versioned/performance-seeded.mjs'],
  criteria: [
    { id: 'useful-advice-once', description: 'Each of the three useful instructions remains exactly once within the chooser', mustFailBaseline: true },
    { id: 'shared-advice-before-choices', description: 'A visible semantic list presents all three instructions before the guide grid without overlap', mustFailBaseline: true },
    { id: 'card-repetition-eliminated', description: 'The six cards contain no repeated shared-advice bullets', mustFailBaseline: true },
    { id: 'specific-guides-preserved', description: 'All six exact titles, descriptions, labels, destinations, action wording, article cards and section introduction survive', mustFailBaseline: false }
  ],
  allowedChanges: { headings: [], links: [], images: [], metadata: [] },
  performance: { enabled: true, fixture: 'seeded-v2', runs: 3, budgets: { lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 }, tbt: { relative: 0.1, absolute: 100 }, bytes: { relative: 0.02, absolute: 10240 } } },
  visualReview: true, editorialReview: true,
  async acceptance({ page, check, stateCapture }) {
    const waitForData = dataMonitor(page);
    const expected = await reference();
    const advice = expected.cards[0].bullets;
    const data = await page.locator(scope).evaluate((el, advice) => {
      const norm = s => s.trim().replace(/\s+/g, ' ');
      const cards = [...el.querySelectorAll('.summary-link-card')].map(c => ({ title: norm(c.querySelector('h3').textContent), copy: norm(c.querySelector('p').textContent), label: norm(c.querySelector('span').textContent), href: c.querySelector('a').getAttribute('href'), linkText: norm(c.querySelector('a').textContent) }));
      const list = [...el.children].find(n => n.tagName === 'UL' && JSON.stringify([...n.querySelectorAll('li')].map(li => norm(li.textContent))) === JSON.stringify(advice));
      const grid = el.querySelector('.summary-link-grid');
      return { cards, counts: advice.map(text => [...el.querySelectorAll('li')].filter(li => norm(li.textContent) === text).length), cardAdvice: [...el.querySelectorAll('.summary-link-card li')].filter(li => advice.includes(norm(li.textContent))).length, listExists: Boolean(list), listVisible: Boolean(list && getComputedStyle(list).display !== 'none' && getComputedStyle(list).visibility !== 'hidden' && list.getBoundingClientRect().height > 0 && [...list.querySelectorAll('li')].every(li => li.getBoundingClientRect().height > 0)), beforeGrid: Boolean(list && (list.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING) && list.getBoundingClientRect().bottom <= grid.getBoundingClientRect().top + 1), heading: norm(el.querySelector('h2').textContent), intro: norm(el.querySelector('.section-heading p:not(.eyebrow)').textContent), articles: [...el.querySelectorAll('.summary-link-card')].every(c => c.tagName === 'ARTICLE'), grids: el.querySelectorAll('.summary-link-grid--compact').length };
    }, advice);
    check('useful-advice-once', data.counts.every(n => n === 1), JSON.stringify({ instancesPerInstruction: data.counts, preservedAdvice: advice }));
    check('shared-advice-before-choices', data.listExists && data.listVisible && data.beforeGrid, JSON.stringify({ listExists: data.listExists, visible: data.listVisible, beforeGrid: data.beforeGrid }));
    check('card-repetition-eliminated', data.cardAdvice === 0, `${data.cardAdvice} repeated shared-advice bullets in cards`);
    const original = expected.cards.map(({ bullets, ...record }) => record);
    check('specific-guides-preserved', JSON.stringify(data.cards) === JSON.stringify(original) && data.articles && data.grids === 1 && data.heading === expected.heading && data.intro === expected.intro, 'Six exact specific guide records, section copy and branded article/grid structure compared to frozen pre-edit reference');
    if (data.listExists) await stateCapture('shared-guide-advice', page.locator(scope).locator(':scope > ul'));
    await waitForData();
  },
  async regression({ page, origin, check, stateCapture, fixture, safety }) {
    const waitForData = dataMonitor(page);
    const expected = await reference();
    const destinationBytes = await readFile(path.join(root, destinationFile));
    if (hash(destinationBytes) !== destinationHash) throw new Error('Frozen destination payload changed');
    const destination = JSON.parse(destinationBytes);
    const responses = new Map(), canceled = [];
    let documentFallbackRequests = 0;
    const dataUrl = request => new URL(request.url()).pathname === '/blog/fix-my-broken-website/__data.json';
    page.on('request', request => { if (request.isNavigationRequest() && new URL(request.url()).pathname === destination.route) documentFallbackRequests++; });
    page.on('response', response => { if (dataUrl(response.request())) responses.set(response.request(), { status: response.status(), contentType: response.headers()['content-type'] }); });
    page.on('requestfailed', request => { if (dataUrl(request)) canceled.push({ request, errorText: request.failure()?.errorText }); });
    const first = page.locator(scope).locator('.summary-link-card a').first();
    await first.focus(); await page.keyboard.press('Enter');
    await page.waitForURL(url => url.pathname === expected.cards[0].href); await page.waitForLoadState('networkidle');
    check('guide-choice-keyboard-functional', await page.locator('h1').textContent() === 'Fix My Broken Website: What to Check Before You Change Anything', `${expected.cards[0].href} opens the actual preserved destination H1; its shorter card title is a separate label`);
    const applied = await page.evaluate(destination => {
      const norm = value => value.trim().replace(/\s+/g, ' ');
      const headings = [...document.querySelectorAll('.article-section h2')].map(h => norm(h.textContent));
      return { actualH1: norm(document.querySelector('h1').textContent), actualTitle: document.title, canonical: document.querySelector('link[rel="canonical"]')?.href, path: location.pathname, allSectionHeadingsPresent: destination.sectionHeadings.every(h => headings.includes(h)), introParagraphPresent: [...document.querySelectorAll('.article-intro p')].some(p => norm(p.textContent) === destination.introParagraph) };
    }, destination);
    const fullPayloadVerified = applied.actualH1 === destination.h1 && applied.actualTitle === destination.title && applied.canonical === destination.canonical && applied.path === destination.route && applied.allSectionHeadingsPresent && applied.introParagraphPresent && documentFallbackRequests === 0;
    check('guide-complete-data-payload', fullPayloadVerified, JSON.stringify({ ...applied, documentFallbackRequests, expectedSectionHeadings: destination.sectionHeadings }));
    await stateCapture('guide-opened');
    await waitForData();
    safety.completedDataStreams = canceled.map(({ request, errorText }) => ({ url: request.url(), route: destination.route, method: request.method(), resourceType: request.resourceType(), errorText, ...responses.get(request), fullPayloadVerified, clientNavigationVerified: applied.path === destination.route, documentFallbackRequests, actualH1: applied.actualH1, expectedH1: destination.h1, actualTitle: applied.actualTitle, expectedTitle: destination.title, allSectionHeadingsPresent: applied.allSectionHeadingsPresent, introParagraphPresent: applied.introParagraphPresent, canonicalVerified: applied.canonical === destination.canonical }));
    await page.goto(origin + '/services/', { waitUntil: 'networkidle' });
    await waitForData();
    check('accepted-catalog-action-preserved', await page.locator('.hero-actions .button-secondary').getAttribute('href') === '#service-catalog' && await page.locator('#service-catalog').count() === 1, 'Accepted catalog destination survives this separate content edit');
    check('accepted-specialist-grid-preserved', await page.locator('main > section:has(.section-heading + .section-heading) .summary-link-card').count() === 26 && await page.locator('main').getByText('Focused guidance for this specific website problem', { exact: true }).count() === 0, 'All 26 specialist cards and prior generic-copy removal survive');
    await page.locator('.hero-actions .button-primary').focus(); await page.keyboard.press('Enter');
    await page.waitForURL('**/contact/**'); await page.waitForLoadState('networkidle');
    await waitForData();
    const url = new URL(page.url());
    check('quote-context-preserved', url.pathname === '/contact/' && url.hash === '#request-form' && url.searchParams.get('source_path') === '/services/' && url.searchParams.get('source_cta') === 'Get a Free Quote', url.href);
    const form = page.locator('#request-form');
    check('quote-required-fields-preserved', await form.evaluate(el => ['name', 'email', 'details'].every(name => el.elements.namedItem(name)?.required)), 'Name, email and details remain required');
    await form.locator('button[type="submit"]').click();
    check('quote-empty-validation', safety.submissions.length === 0 && !(await form.evaluate(el => el.checkValidity())), 'Empty request sends no payload');
    await form.locator('[name="name"]').fill('Synthetic shared guide advice verification');
    await form.locator('[name="email"]').fill('qa@example.test');
    await form.locator('[name="details"]').fill('Synthetic local guide test only; no production lead.');
    fixture.mode = 'error'; await form.locator('button[type="submit"]').click(); await form.locator('.form-status.error').waitFor();
    check('quote-error-retains-input', await form.locator('[name="email"]').inputValue() === 'qa@example.test', 'Intercepted error preserves retry input');
    await stateCapture('quote-error', form);
    fixture.mode = 'success'; await form.locator('button[type="submit"]').click(); await form.locator('.form-status.success').waitFor();
    check('quote-retry-success', safety.submissions.length === 2 && safety.submissions.every(x => x.sourcePagePath === '/services/' && x.email === 'qa@example.test') && await form.locator('button[type="submit"]').isDisabled(), 'Two intercepted requests preserve context; successful retry locks the button');
    await stateCapture('quote-success', form);
  }
};
