import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { root, hash } from '../../tests/verification/core.mjs';
import heroContract from './p01-hero-catalog-anchor-v2.mjs';

const fixtureFile = 'verification/fixtures/p01-routing-panels-before.json';
const fixtureHash = 'a340c2d925700cce6eb0f654da3055a30346fe1c2c1839a9d7e01dc3f2d7e5aa';
const regressionFile = 'verification/changes/p01-hero-catalog-anchor-v2.mjs';
const regressionHash = '8502327a014303a58586e4c87da5b526e8374765e6b1bcd02b9fc1a59a1c7bcd';
const scope = 'main > .contextual-support-section, main > .topical-section';

export default {
  id: 'p01-routing-panel-roles', page: '/services/', section: 'Adjacent primary and complementary service routing panels',
  problem: 'Actual continuation review 2c47c902-6aa3-43f0-81f0-a1ab4899031b and frozen rendered reference show a dark four-service chooser immediately followed by a light six-service chooser repeating those four destinations and substantially the same advice. The light panel adds only tracking and agency support. Give those adjacent branded panels distinct useful jobs without deleting any unique path.',
  change: 'Preserve the dark four-path panel exactly. Limit the following light panel to its existing Analytics & Tracking and Agency Overflow entries, with a heading/introduction explaining that complementary role. Document the removal of four duplicate link instances; keep all six unique destinations and their existing guidance.',
  expectedImprovement: 'The two adjacent panels have zero overlapping choices, while the original dark chooser and both original complementary entries remain exact. All six unique paths survive. The light heading explains tracking/agency support without inventing exclusive commercial categories. Independent review must confirm clearer choice and preserved branded composition.',
  scope, sourceFiles: ['src/routes/services/+page.svelte'],
  verificationFixtures: [{ file: fixtureFile, hash: fixtureHash }],
  verificationHarnessFiles: ['verification/versioned/runner.mjs', 'verification/versioned/performance-seeded.mjs'],
  verificationContractDependencies: [{ file: regressionFile, hash: regressionHash }],
  criteria: [
    { id: 'routing-overlap-eliminated', description: 'No service choice repeats across the adjacent panels', mustFailBaseline: true },
    { id: 'complementary-role-specific', description: 'The light panel offers only the two preserved complementary entries with explicit tracking/agency context', mustFailBaseline: true },
    { id: 'primary-chooser-preserved', description: 'The original dark heading, introduction and all four exact service records survive', mustFailBaseline: false },
    { id: 'all-unique-paths-preserved', description: 'All six original unique destinations and the original two complementary descriptions/labels survive', mustFailBaseline: false }
  ],
  allowedChanges: { headings: [{ value: 'H2:Match the request to the page that can actually move it forward', reason: 'Replace the overlapping general route heading with the preserved two entries\' specific tracking/agency role; no topical destination is removed.' }], links: [], images: [], metadata: [] },
  performance: { enabled: true, fixture: 'seeded-v2', runs: 3, budgets: { lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 }, tbt: { relative: 0.1, absolute: 100 }, bytes: { relative: 0.02, absolute: 10240 } } },
  visualReview: true, editorialReview: true,
  async acceptance({ page, check }) {
    const bytes = await readFile(path.join(root, fixtureFile));
    if (hash(bytes) !== fixtureHash) throw new Error('Frozen routing reference changed');
    const expected = JSON.parse(bytes).panels;
    const panels = await page.locator(scope).evaluateAll(els => {
      const norm = s => s.trim().replace(/\s+/g, ' ');
      return els.map(el => ({ heading: norm(el.querySelector('h2').textContent), intro: norm(el.querySelector('.section-heading p:not(.eyebrow)').textContent), items: el.matches('.contextual-support-section') ? [...el.querySelectorAll('.contextual-support-list p')].map(n => ({ title: norm(n.querySelector('a').textContent), href: n.querySelector('a').getAttribute('href'), copy: norm(n.querySelector('span').textContent) })) : [...el.querySelectorAll('.topical-link-list li')].map(n => ({ title: norm(n.querySelector('a').textContent), href: n.querySelector('a').getAttribute('href'), copy: norm(n.querySelector('em').textContent), label: norm(n.querySelector('span').textContent) })) }));
    });
    const dark = panels[0], light = panels[1];
    if (!dark || !light || panels.length !== 2) throw new Error('Expected the two adjacent routing panels');
    const overlapping = dark.items.map(i => i.href).filter(href => light.items.some(i => i.href === href));
    check('routing-overlap-eliminated', overlapping.length === 0, JSON.stringify({ overlapping, panelCounts: panels.map(p => p.items.length), removedDuplicateInstancesExpected: 4 }));
    const complementary = expected[1].items.slice(4);
    check('complementary-role-specific', JSON.stringify(light.items) === JSON.stringify(complementary) && /tracking/i.test(light.heading) && /agency/i.test(light.heading) && /GA4|GTM|measurement/i.test(light.intro) && /agency/i.test(light.intro), JSON.stringify({ heading: light.heading, intro: light.intro, preservedComplementaryItems: light.items }));
    check('primary-chooser-preserved', JSON.stringify(dark) === JSON.stringify(expected[0]), 'Dark panel heading, introduction and all four exact records compared to frozen reference');
    const paths = list => [...new Set(list.flatMap(p => p.items.map(i => i.href)))].sort();
    check('all-unique-paths-preserved', JSON.stringify(paths(panels)) === JSON.stringify(paths(expected)) && complementary.every(item => light.items.some(actual => JSON.stringify(actual) === JSON.stringify(item))), JSON.stringify({ originalPaths: paths(expected), currentPaths: paths(panels) }));
  },
  async regression(args) {
    if (hash(await readFile(path.join(root, regressionFile))) !== regressionHash) throw new Error('Frozen independent regression dependency changed');
    // Existing table/quote behavior is independent of the panel-copy solution.
    await heroContract.regression(args);
  }
};
