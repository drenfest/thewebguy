import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { root, hash, cleanEnv } from '../../tests/verification/core.mjs';

const fixtureFile = 'verification/fixtures/p01-specialist-cards-before.json';
const fixtureHash = '507980069f6f63f94e48a3dbb93caeb0d16db5dd340002aefd5ab27353220c21';
const scope = 'main > section:has(.summary-link-grid--compact):has(.section-heading + .section-heading)';
async function reference() {
  const bytes = await readFile(path.join(root, fixtureFile));
  if (hash(bytes) !== fixtureHash) throw new Error('Pre-edit preservation reference changed; do not redefine the test after capture');
  return JSON.parse(bytes);
}

export default {
  id: 'p01-specialist-card-filler', page: '/services/', section: 'Focused website help — specialist service-card summaries',
  problem: 'The contemporaneous Services hub audit shows 26 specialist cards repeating the same two generic bullets, producing 52 repeated lines that do not distinguish the services. Their specific descriptions, topical labels and destinations already explain the choice. The audited rendered reference is frozen before implementation; it is not a substitute for the forthcoming improvement baseline.',
  change: 'Remove only the two generic fallback bullets from specialist summaries; preserve each title, specific description, group label, informative topic bullet, destination, link wording and card composition.',
  expectedImprovement: 'The focused section contains zero instances of the two repeated generic bullets while all 26 existing service-specific summaries and paths remain. Independent visual/editorial review must confirm easier scanning and preserved brand; fewer words alone do not prove better conversion or design.',
  scope, sourceFiles: ['src/routes/services/+page.svelte'],
  verificationFixtures: [{ file: fixtureFile, hash: fixtureHash }],
  criteria: [
    { id: 'generic-repetition-eliminated', description: 'Both generic fallback bullets are absent from the focused section', mustFailBaseline: true },
    { id: 'specific-choice-information-preserved', description: 'All 26 original card titles, descriptions, topic/group labels, destinations and link wording remain', mustFailBaseline: false },
    { id: 'grouped-card-composition-preserved', description: 'Three grouped grids and 26 branded article cards remain with the existing section introduction', mustFailBaseline: false }
  ],
  allowedChanges: { headings: [], links: [], images: [], metadata: [] },
  performance: { enabled: true, runs: 3, budgets: { lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 }, tbt: { relative: 0.1, absolute: 100 }, bytes: { relative: 0.02, absolute: 10240 } } },
  visualReview: true, editorialReview: true,
  async acceptance({ page, check }) {
    const expected = await reference();
    const data = await page.locator(scope).evaluate(el => {
      const norm = s => s.trim().replace(/\s+/g, ' ');
      const cards = [...el.querySelectorAll('.summary-link-card')].map(card => ({ title: norm(card.querySelector('h3').textContent), copy: norm(card.querySelector('p').textContent), label: norm(card.querySelector('span').textContent), href: card.querySelector('a').getAttribute('href'), linkText: norm(card.querySelector('a').textContent), topic: norm(card.querySelector('li').textContent) }));
      const generic = [...el.querySelectorAll('li')].filter(n => ['Focused guidance for this specific website problem', 'Clear symptoms, investigation steps, evidence, and next action'].includes(norm(n.textContent))).length;
      return { cards, generic, grids: el.querySelectorAll('.summary-link-grid--compact').length, heading: norm(el.querySelector('h2').textContent), intro: norm(el.querySelector('.section-heading p:not(.eyebrow)').textContent), cardsRemainArticles: [...el.querySelectorAll('.summary-link-card')].every(card => card.tagName === 'ARTICLE') };
    });
    check('generic-repetition-eliminated', data.generic === 0, `${data.generic} generic lines; original reference has ${expected.genericLines}`);
    check('specific-choice-information-preserved', JSON.stringify(data.cards) === JSON.stringify(expected.cards), `${data.cards.length} card records compared with the exact pre-edit rendered reference; title/copy/label/href/link text/topic`);
    check('grouped-card-composition-preserved', data.cards.length === 26 && data.grids === 3 && data.cardsRemainArticles && data.heading === 'Help with a Specific Website Problem' && data.intro.includes('Each service explains what I check'), JSON.stringify({ cards: data.cards.length, grids: data.grids, heading: data.heading, intro: data.intro }));
  },
  async regression({ page, width, origin, check, stateCapture, fixture, safety }) {
    const expected = await reference();
    const table = page.locator('.sortable-table');
    const before = await table.locator('tbody tr').evaluateAll(rows => rows.map(row => row.querySelector('td a').textContent.trim()));
    const button = table.getByRole('button', { name: /^Sort by Service,/ });
    await button.focus(); await page.keyboard.press('Enter');
    const descending = await table.locator('tbody tr').evaluateAll(rows => rows.map(row => row.querySelector('td a').textContent.trim()));
    check('comparison-keyboard-descending', JSON.stringify(descending) === JSON.stringify([...before].reverse()) && await table.locator('th').first().getAttribute('aria-sort') === 'descending', JSON.stringify({ before, descending }));
    await stateCapture('comparison-descending', page.locator('.sortable-table-wrap'));
    await button.focus(); await page.keyboard.press('Enter');
    check('comparison-keyboard-ascending', JSON.stringify(await table.locator('tbody tr').evaluateAll(rows => rows.map(row => row.querySelector('td a').textContent.trim()))) === JSON.stringify(before), 'Second Enter restores the original service order');
    const first = page.locator(scope).locator('.summary-link-card a').first();
    await first.focus(); await page.keyboard.press('Enter');
    await page.waitForURL(url => url.pathname === expected.cards[0].href);
    check('specialist-choice-functional', await page.locator('h1').textContent() === expected.cards[0].title, `${expected.cards[0].href} opens its actual service H1`);
    await page.goBack(); await page.waitForURL(url => url.pathname === '/services/');
    const primary = page.locator('.hero-actions .button-primary');
    await primary.focus(); await page.keyboard.press('Enter'); await page.waitForURL('**/contact/**');
    const url = new URL(page.url());
    check('unsure-visitor-quote-path-preserved', url.pathname === '/contact/' && url.hash === '#request-form' && url.searchParams.get('source_path') === '/services/' && url.searchParams.get('source_cta') === 'Get a Free Quote', url.href);
    const form = page.locator('#request-form'); await form.waitFor();
    check('quote-required-information-preserved', await form.evaluate(el => ['name', 'email', 'details'].every(name => el.elements.namedItem(name)?.required)), 'Name, email and details remain required');
    await form.locator('button[type="submit"]').click();
    check('empty-quote-validation', safety.submissions.length === 0 && !(await form.evaluate(el => el.checkValidity())), 'Required information prevents an empty request');
    await form.locator('[name="name"]').fill('Synthetic Services hub verification');
    await form.locator('[name="email"]').fill('qa@example.test');
    await form.locator('[name="details"]').fill('Synthetic Services hub verification only; no customer or production lead.');
    fixture.mode = 'error'; await form.locator('button[type="submit"]').click(); await form.locator('.form-status.error').waitFor();
    check('quote-error-retains-input', await form.locator('[name="email"]').inputValue() === 'qa@example.test', 'Intercepted delivery error retains input for retry');
    await stateCapture('quote-error', form);
    fixture.mode = 'success'; await form.locator('button[type="submit"]').click(); await form.locator('.form-status.success').waitFor();
    check('quote-retry-success-context', safety.submissions.length === 2 && safety.submissions.every(x => x.sourcePagePath === '/services/' && x.email === 'qa@example.test') && await form.locator('button[type="submit"]').isDisabled(), 'Two intercepted requests, preserved hub context, locked successful retry');
    await stateCapture('quote-success', form);
    if (width === 1440) {
      try { const output = execFileSync(process.execPath, ['scripts/verify-quote-routes.mjs', origin], { cwd: root, env: cleanEnv(), windowsHide: true, encoding: 'utf8', timeout: 120000 }); check('full-sitemap-seo-links', true, output.trim()); }
      catch (error) { check('full-sitemap-seo-links', false, String(error.stdout || error.message)); }
    }
  }
};
