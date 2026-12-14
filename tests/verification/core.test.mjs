import test from 'node:test';
import assert from 'node:assert/strict';
import { comparison, validateContract, localUrl, safeId, widths } from './core.mjs';
import { median } from './performance.mjs';
import { validateReview } from './runner.mjs';

const contract = () => ({
  id: 'fixture-quote-removal', page: '/fixture/', section: 'Opening quote panel', problem: 'Duplicate quote panel before service details', change: 'Remove duplicated panel while preserving primary CTA', expectedImprovement: 'One functional primary quote path with less duplicated opening content', scope: '.opening', sourceFiles: ['src/fixture.svelte'],
  criteria: [{ id: 'duplicate-removed', description: 'The redundant panel is absent', mustFailBaseline: true }],
  performance: { enabled: false, reason: 'Unit test uses synthetic snapshots, not a browser load' },
  visualReview: true, editorialReview: true, acceptance() {}, regression() {}
});
function snapshot(baseline) {
  const data = { environmentHash: 'same-environment', contractHash: 'same-contract', source: { hash: baseline ? 'old' : 'new', files: [['src/fixture.svelte', baseline ? 'a' : 'b']] }, views: {}, acceptance: {}, regression: {}, links: [{ pass: true }] };
  for (const width of widths) {
    data.views[width] = { dom: { outsideScope: '<main>preserved</main>', title: 'Title', description: 'Description', canonical: 'https://thewebguy.app/fixture/', robots: '', schema: [{ '@type': 'Service' }], links: [{ href: '/contact/' }], headings: [{ level: 'H1', text: 'Service' }], images: [{ src: '/brand.svg' }], overflow: [], brokenImages: [] }, accessibility: { violations: [] }, runtime: { errors: [], failed: [] }, checks: [{ pass: true }] };
    data.acceptance[width] = [{ id: 'duplicate-removed', pass: !baseline, evidence: baseline ? '1 redundant panel' : '0 redundant panels' }];
    data.regression[width] = [{ id: 'cta', pass: true, evidence: 'Contact path works' }];
  }
  return data;
}
test('A proven defect resolution passes automated comparison while review remains separate', () => {
  assert.deepEqual(comparison(snapshot(true), snapshot(false), contract()), []);
});
test('No-op, retroactive test changes and changed environments cannot pass', () => {
  for (const [field, value] of [['source', { hash: 'old', files: [['src/fixture.svelte', 'a']] }], ['contractHash', 'changed'], ['environmentHash', 'changed']]) {
    const after = snapshot(false); after[field] = value;
    assert(comparison(snapshot(true), after, contract()).some(x => x.category === 'Evidence'));
  }
});
test('A superficial test already passing on baseline is rejected', () => {
  const before = snapshot(true); before.acceptance[360][0].pass = true;
  assert(comparison(before, snapshot(false), contract()).some(x => x.message.includes('did not expose')));
});
test('Missing checks, execution errors, missing viewport evidence and unrelated edits fail', () => {
  const mutations = [a => { delete a.acceptance[390]; }, a => { a.regression[768] = []; }, a => { delete a.views[1440]; }, a => { a.acceptance[360].push({ pass: false, id: 'exception' }); }, a => { a.source.files.push(['src/other.svelte', 'new']); }, a => { a.links = []; }];
  for (const mutate of mutations) { const after = snapshot(false); mutate(after); assert(comparison(snapshot(true), after, contract()).length > 0); }
});
test('Lost strengths, DOM surprises, new runtime issues and overflow fail regression', () => {
  for (const mutate of [d => { d.links = []; }, d => { d.headings = []; }, d => { d.images = []; }, d => { d.schema = []; }, d => { d.title = 'different'; }, d => { d.outsideScope = 'changed elsewhere'; }, d => { d.overflow = ['card']; }, d => { d.brokenImages = ['brand']; }]) {
    const after = snapshot(false); mutate(after.views[390].dom); assert(comparison(snapshot(true), after, contract()).length > 0);
  }
  const after = snapshot(false); after.views[360].runtime.errors.push('Unhandled error'); assert(comparison(snapshot(true), after, contract()).some(x => x.category === 'Functional regression'));
});
test('Pre-existing unrelated axe defects are documented; changed-scope and new defects block', () => {
  const before = snapshot(true), after = snapshot(false);
  const violation = { id: 'color-contrast', nodes: [{ target: ['footer a'], inScope: false }] };
  before.views[360].accessibility.violations.push(structuredClone(violation));
  after.views[360].accessibility.violations.push(structuredClone(violation));
  assert.deepEqual(comparison(before, after, contract()), []);
  after.views[360].accessibility.violations[0].nodes[0].inScope = true;
  assert(comparison(before, after, contract()).some(x => x.category === 'Accessibility'));
  after.views[360].accessibility.violations[0].nodes[0] = { target: ['.new-broken-control'], inScope: false };
  assert(comparison(before, after, contract()).some(x => x.category === 'Accessibility'));
});
test('Performance compares raw metric medians and blocks missing or excessive measurements', () => {
  const c = contract(); c.performance = { enabled: true, runs: 3, budgets: { lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 }, tbt: { relative: 0.1, absolute: 50 }, bytes: { relative: 0.02, absolute: 1000 } } };
  const before = snapshot(true), after = snapshot(false);
  before.performance = { medians: { lcp: 1000, cls: 0, tbt: 20, bytes: 50000 } };
  assert(comparison(before, after, c).some(x => x.category === 'Performance regression'));
  after.performance = structuredClone(before.performance);
  assert.deepEqual(comparison(before, after, c), []);
  after.performance.medians.lcp = 2000;
  assert(comparison(before, after, c).some(x => x.message.includes('lcp')));
  assert.equal(median([100, 1, 50]), 50); assert.equal(median([4, 2]), 3);
});
test('Contracts cannot omit measurable criteria, source scope, or performance rationale', () => {
  assert.equal(validateContract(contract()).id, contract().id);
  for (const mutate of [c => { c.criteria = []; }, c => { c.criteria[0].mustFailBaseline = false; }, c => { c.performance = { enabled: false }; }, c => { c.scope = 'body'; }, c => { c.sourceFiles = []; }, c => { c.regression = null; }]) {
    const c = contract(); mutate(c); assert.throws(() => validateContract(c));
  }
});
test('Only safe IDs and loopback credential-free HTTP endpoints are allowed', () => {
  assert.equal(localUrl('http://127.0.0.1:4287/').hostname, '127.0.0.1');
  for (const url of ['https://thewebguy.app', 'http://localhost.evil.test', 'http://user:secret@localhost', 'file:///tmp/test']) assert.throws(() => localUrl(url));
  for (const id of ['../../escape', 'INVALID', 'ab']) assert.throws(() => safeId(id));
});
test('Viewport-specific defects require baseline proof only at their applicable widths', () => {
  const c = contract(); c.criteria[0].widths = [360, 390];
  const before = snapshot(true); before.acceptance[768][0].pass = true; before.acceptance[1440][0].pass = true;
  assert.deepEqual(comparison(before, snapshot(false), c), []);
});
test('Approval cannot be inferred from silence, a score, partial review, or another packet', () => {
  for (const response of [{}, { decision: 'ALL GOOD' }, { decision: 'PASS', packetHash: 'packet' }, { decision: 'ALL GOOD', packetHash: 'wrong', reviewer: 'external' }]) assert.throws(() => validateReview(response, 'packet'));
});
test('Shared consumers must have evidence and unexpected changes cannot be hidden by a targeted page pass', () => {
  const c = contract(); c.regressionPages = ['/control/'];
  const before = snapshot(true), after = snapshot(false);
  assert(comparison(before, after, c).some(x => x.message.includes('shared-consumer evidence')));
  before.relatedPages = { '/control/': snapshot(true) }; after.relatedPages = { '/control/': snapshot(true) };
  assert.deepEqual(comparison(before, after, c), []);
  after.relatedPages['/control/'].views[390].dom.outsideScope = '<main>Unexpected unrelated copy</main>';
  assert(comparison(before, after, c).some(x => x.category === 'DOM preservation'));
});
