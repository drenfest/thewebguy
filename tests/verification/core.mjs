import { createHash } from 'node:crypto';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export const root = path.resolve(import.meta.dirname, '../..');
export const evidenceRoot = path.join(root, 'verification-evidence');
export const widths = [360, 390, 768, 1440];
export const hash = value => createHash('sha256').update(typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value)).digest('hex');
export const readJson = async file => JSON.parse(await readFile(file, 'utf8'));
export async function writeJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(value, null, 2) + '\n');
}
export function localUrl(value) {
  const url = new URL(value);
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.protocol !== 'http:' || url.username || url.password) throw new Error('Verification requires a credential-free loopback HTTP URL');
  return url;
}
export function safeId(id) {
  if (!/^[a-z0-9][a-z0-9-]{2,79}$/.test(id)) throw new Error('Change IDs must use lowercase letters, digits and hyphens (3–80 characters)');
  return id;
}
export function validateContract(c) {
  safeId(c.id);
  for (const key of ['page', 'section', 'problem', 'expectedImprovement', 'change', 'scope']) {
    if (typeof c[key] !== 'string' || !c[key].trim()) throw new Error(`Missing contract field: ${key}`);
  }
  if (!c.page.startsWith('/') || c.page.startsWith('//') || /^\/(api|local)(\/|$)/.test(c.page)) throw new Error('Only public local page paths are allowed');
  if (!c.criteria?.length || new Set(c.criteria.map(x => x.id)).size !== c.criteria.length) throw new Error('Acceptance criteria must have unique IDs');
  for (const item of c.criteria) if (!item.id || !item.description || typeof item.mustFailBaseline !== 'boolean') throw new Error('Each criterion needs id, description, and mustFailBaseline');
  for (const item of c.criteria) if (item.widths && (!item.widths.length || item.widths.some(x => !widths.includes(x)))) throw new Error('Criterion widths must be a nonempty subset of the four capture widths');
  if (!c.criteria.some(x => x.mustFailBaseline)) throw new Error('At least one improvement test must demonstrate the baseline defect');
  if (!c.sourceFiles?.length || c.sourceFiles.some(x => !x.startsWith('src/') && !x.startsWith('static/'))) throw new Error('Declare the exact sourceFiles in this change');
  if (c.sourceFiles.some(x => x.startsWith('src/lib/') || x.includes('+layout') || x.endsWith('.css')) && !c.regressionPages?.length) throw new Error('Shared source changes require explicit regressionPages covering other affected consumers');
  for (const route of c.regressionPages || []) if (!route.startsWith('/') || route.startsWith('//') || /^\/(api|local)(\/|$)/.test(route) || route === c.page) throw new Error('regressionPages must be distinct public page paths');
  if (['html', 'body', 'main', '*'].includes(c.scope.trim())) throw new Error('Declare a section scope, not the entire document');
  if (typeof c.acceptance !== 'function' || typeof c.regression !== 'function') throw new Error('Independent acceptance and regression functions are required');
  if (!c.performance || (!c.performance.enabled && !c.performance.reason)) throw new Error('Performance requires a measurement profile or an explicit NOT APPLICABLE reason');
  if (c.performance.enabled && (!Number.isInteger(c.performance.runs) || c.performance.runs < 3)) throw new Error('Performance requires at least three runs');
  if (c.performance.enabled && (Object.keys(c.performance.budgets || {}).length !== 4 || ['lcp', 'cls', 'tbt', 'bytes'].some(key => {
    const b = c.performance.budgets?.[key]; return !b || !Number.isFinite(b.relative) || !Number.isFinite(b.absolute) || b.relative < 0 || b.absolute < 0;
  }))) throw new Error('Predeclare finite nonnegative tolerances for LCP, CLS, TBT and bytes');
  if (!c.visualReview || !c.editorialReview) throw new Error('Explicit visual and editorial review requirements are mandatory');
  return c;
}
async function filesIn(dir) {
  const result = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) result.push(...await filesIn(file));
    else result.push(file);
  }
  return result;
}
export async function sourceManifest() {
  const files = [...await filesIn(path.join(root, 'src')), ...await filesIn(path.join(root, 'static')),
    ...['package.json', 'package-lock.json', 'vite.config.js', 'svelte.config.js', 'site-content.js', 'styles.css'].map(x => path.join(root, x))];
  const entries = [];
  for (const file of files.sort()) entries.push([path.relative(root, file).replaceAll('\\', '/'), hash(await readFile(file))]);
  return { hash: hash(entries), files: entries, head: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim() };
}
export const cleanEnv = () => Object.fromEntries(Object.entries(process.env).filter(([key]) =>
  /^(PATH|PATHEXT|SYSTEMROOT|WINDIR|TEMP|TMP|COMSPEC|USERPROFILE|LOCALAPPDATA|APPDATA|HOME|LANG|LC_ALL)$/i.test(key)));
export function comparison(before, after, contract) {
  const issues = [];
  const allowed = contract.allowedChanges || {};
  const check = (category, message) => issues.push({ category, message });
  if (before.environmentHash !== after.environmentHash) check('Evidence', 'Browser, platform, viewport, fixture, or performance conditions changed');
  if (before.contractHash !== after.contractHash) check('Evidence', 'Acceptance definition changed after baseline capture');
  if (before.source.hash === after.source.hash) check('Evidence', 'No source change exists; an unchanged page cannot demonstrate improvement');
  const oldFiles = new Map(before.source.files), newFiles = new Map(after.source.files);
  for (const file of new Set([...oldFiles.keys(), ...newFiles.keys()])) if (oldFiles.get(file) !== newFiles.get(file) && !contract.sourceFiles.includes(file)) check('Evidence', `Unexpected source modification outside declared files: ${file}`);
  for (const width of widths) {
    const b = before.views[width], a = after.views[width];
    if (!b || !a) { check('Responsive layout', `Missing ${width}px evidence`); continue; }
    if (b.dom.outsideScope !== a.dom.outsideScope) check('DOM preservation', `${width}px: DOM outside the declared change scope changed; inspect dom-before/after.html`);
    for (const field of ['title', 'description', 'canonical', 'robots']) {
      if (b.dom[field] !== a.dom[field] && !allowed.metadata?.some(x => x.field === field && x.reason)) check('SEO preservation', `${width}px: unexpected ${field} change`);
    }
    if (hash(b.dom.schema) !== hash(a.dom.schema) && !allowed.schemaReason) check('SEO preservation', `${width}px: structured data changed unexpectedly`);
    for (const [key, items] of [['links', b.dom.links.map(x => x.href)], ['headings', b.dom.headings.map(x => `${x.level}:${x.text}`)], ['images', b.dom.images.map(x => x.src)]]) {
      const current = key === 'links' ? a.dom.links.map(x => x.href) : key === 'headings' ? a.dom.headings.map(x => `${x.level}:${x.text}`) : a.dom.images.map(x => x.src);
      for (const value of new Set(items)) if (!current.includes(value) && !allowed[key]?.some(x => x.value === value && x.reason)) check('SEO preservation', `${width}px: removed ${key}: ${value}`);
    }
    const oldViolations = new Set(b.accessibility.violations.flatMap(v => v.nodes.map(n => `${v.id}:${JSON.stringify(n.target)}`)));
    for (const v of a.accessibility.violations) for (const n of v.nodes) {
      const existing = oldViolations.has(`${v.id}:${JSON.stringify(n.target)}`);
      // Pre-existing defects within the changed scope still block acceptance.
      if (!existing || n.inScope) check('Accessibility', `${width}px: ${existing ? 'unresolved in changed scope' : 'new'} ${v.id} at ${n.target.join(', ')}`);
    }
    if (a.dom.overflow.length) check('Responsive layout', `${width}px: horizontal overflow: ${a.dom.overflow.join(', ')}`);
    if (a.dom.brokenImages.length) check('Functional regression', `${width}px: broken images: ${a.dom.brokenImages.join(', ')}`);
    if (a.runtime.errors.length || a.runtime.failed.length) check('Functional regression', `${width}px: JS/request errors (see snapshot.json)`);
    const oldBlocked = new Set((b.safety?.blocked || []).map(x => `${x.method}:${x.url}`));
    for (const request of a.safety?.blocked || []) if (request.reason === 'unapproved local operation blocked' || !oldBlocked.has(`${request.method}:${request.url}`)) check('Functional regression', `${width}px: new/unapproved blocked operation ${request.method} ${request.url}`);
    for (const item of a.checks.filter(x => !x.pass)) {
      const category = ['one-h1', 'metadata', 'canonical', 'indexability', 'jsonld-valid'].includes(item.id) ? 'SEO preservation' : item.id === 'keyboard-entry' ? 'Accessibility' : item.id.endsWith('-overflow') || item.id === 'h1-visible-at-top' ? 'Responsive layout' : 'Functional regression';
      check(category, `${width}px: ${item.id}: ${item.evidence}`);
    }
  }
  for (const item of contract.criteria) {
    for (const width of item.widths || widths) {
      const beforeCheck = before.acceptance[width]?.find(x => x.id === item.id);
      const afterCheck = after.acceptance[width]?.find(x => x.id === item.id);
      if (!beforeCheck || !afterCheck) check('Improvement acceptance tests', `${width}px: missing criterion ${item.id}`);
      else {
        if (item.mustFailBaseline && beforeCheck.pass) check('Improvement acceptance tests', `${width}px: ${item.id} did not expose the baseline defect`);
        if (!afterCheck.pass) check('Improvement acceptance tests', `${width}px: ${item.id}: ${afterCheck.evidence}`);
      }
    }
  }
  for (const width of widths) {
    if (after.acceptance[width]?.some(x => !x.pass)) check('Improvement acceptance tests', `${width}px: acceptance check or execution failed`);
    const items = after.regression[width];
    if (!items?.length) check('Functional regression', `${width}px: page-specific regression tests did not run`);
    else for (const item of items) if (!item.pass) check('Functional regression', `${width}px: ${item.id}: ${item.evidence}`);
  }
  if (after.links?.some(x => !x.pass)) check('Functional regression', 'Broken internal link or anchor (see links.json)');
  if (!after.links?.length) check('Functional regression', 'Internal link check did not execute');
  for (const route of contract.regressionPages || []) {
    const b = before.relatedPages?.[route], a = after.relatedPages?.[route];
    if (!b || !a) { check('Functional regression', `Missing shared-consumer evidence for ${route}`); continue; }
    for (const width of widths) {
      const old = b.views[width], current = a.views[width];
      if (!old || !current) { check('Responsive layout', `Missing ${route}/${width} evidence`); continue; }
      if (old.dom.outsideScope !== current.dom.outsideScope || ['title', 'description', 'canonical', 'robots', 'schema'].some(key => hash(old.dom[key]) !== hash(current.dom[key]))) check('DOM preservation', `${route}/${width}: shared consumer changed unexpectedly; declare a coherent multi-page proposal or restore its render`);
      if (current.dom.overflow.length || current.dom.brokenImages.length || current.runtime.errors.length || current.runtime.failed.length || current.checks.some(x => !x.pass && x.id !== 'scope-exists')) check('Functional regression', `${route}/${width}: shared-consumer regression`);
      if ((current.safety?.blocked || []).some(x => x.reason === 'unapproved local operation blocked')) check('Functional regression', `${route}/${width}: unapproved local operation`);
      const known = new Set(old.accessibility.violations.flatMap(v => v.nodes.map(n => `${v.id}:${JSON.stringify(n.target)}`)));
      if (current.accessibility.violations.some(v => v.nodes.some(n => !known.has(`${v.id}:${JSON.stringify(n.target)}`)))) check('Accessibility', `${route}/${width}: new shared-consumer accessibility defect`);
    }
    if (!a.links?.length || a.links.some(x => !x.pass)) check('Functional regression', `${route}: broken or unchecked shared-consumer links`);
  }
  if (contract.performance.enabled) {
    if (!before.performance?.medians || !after.performance?.medians) check('Performance regression', 'Comparable Lighthouse results are missing');
    else for (const [metric, budget] of Object.entries(contract.performance.budgets)) {
      const b = before.performance.medians[metric], a = after.performance.medians[metric];
      if (!Number.isFinite(b) || !Number.isFinite(a)) check('Performance regression', `${metric} unavailable`);
      else if (a > b * (1 + budget.relative) + budget.absolute) check('Performance regression', `${metric}: ${b.toFixed(2)} → ${a.toFixed(2)} exceeds predeclared tolerance`);
    }
  }
  return issues;
}
export function testRecorder() {
  const checks = [];
  return { checks, check(id, pass, evidence) { checks.push({ id, pass: Boolean(pass), evidence: String(evidence) }); } };
}
