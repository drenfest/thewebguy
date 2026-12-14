// Package the exact verified candidate for the established independent review loop.
// This command does not send anything or manufacture a reviewer decision.
import { readFile, writeFile, mkdir, cp, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { root, evidenceRoot, hash, readJson, safeId, widths } from '../tests/verification/core.mjs';

const id = safeId(process.argv[2]);
const ledger = await readJson(path.join(root, 'verification/ledger.json'));
const section = ledger.sections.find(x => x.id === id);
if (!section || section.state !== 'REVIEW REQUIRED') throw new Error('Package only an executed candidate awaiting independent review');
const originalDir = path.join(evidenceRoot, id), revision = section.revision;
const result = await readJson(path.join(originalDir, revision, 'result.json'));
if (result.issues.length || result.state !== 'REVIEW REQUIRED') throw new Error('Resolve automated failures before requesting visual acceptance');
const baseline = await readJson(path.join(originalDir, 'baseline/snapshot.json'));
const after = await readJson(path.join(originalDir, revision, 'snapshot.json'));
const target = path.join(evidenceRoot, 'review-packets', `${id}-${revision}`);
if (await access(target).then(() => true, () => false)) throw new Error('Review packages are immutable; use a new verified candidate');
await mkdir(target, { recursive: true });
for (const stage of ['baseline', revision]) await cp(path.join(originalDir, stage), path.join(target, stage), { recursive: true });
await cp(path.join(root, 'verification/changes', `${id}.mjs`), path.join(target, 'acceptance-contract.mjs'));

const imported = await import(pathToFileURL(path.join(root, 'verification/changes', `${id}.mjs`)));
for (const dependency of imported.default.verificationContractDependencies || []) {
  if (!/^verification\/changes\/[a-z0-9-]+\.mjs$/.test(dependency.file)) throw new Error('Only declared public verification contracts may be exported as dependencies');
  const bytes = await readFile(path.join(root, dependency.file));
  if (hash(bytes) !== dependency.hash) throw new Error(`Regression dependency changed: ${dependency.file}`);
  const destination = path.join(target, dependency.file);
  await mkdir(path.dirname(destination), { recursive: true }); await writeFile(destination, bytes);
}
for (const file of imported.default.verificationHarnessFiles || []) {
  if (!['verification/versioned/runner.mjs', 'verification/versioned/performance-seeded.mjs'].includes(file)) throw new Error('Only explicit public versioned harness modules may be exported');
  const bytes = await readFile(path.join(root, file));
  const entry = `versioned/${path.basename(file)}`;
  if (after.environment.harness.find(([name]) => name === entry)?.[1] !== hash(bytes) || baseline.environment.harness.find(([name]) => name === entry)?.[1] !== hash(bytes)) throw new Error(`Versioned harness changed after capture: ${file}`);
  const destination = path.join(target, file);
  await mkdir(path.dirname(destination), { recursive: true }); await writeFile(destination, bytes);
}
for (const fixture of imported.default.verificationFixtures || []) {
  if (!fixture.file.startsWith('verification/fixtures/') || fixture.file.includes('..') || !fixture.file.endsWith('.json')) throw new Error('Only declared public verification JSON fixtures may be exported');
  const bytes = await readFile(path.join(root, fixture.file));
  if (hash(bytes) !== fixture.hash) throw new Error(`Frozen verification fixture changed: ${fixture.file}`);
  const dest = path.join(target, fixture.file);
  await mkdir(path.dirname(dest), { recursive: true }); await writeFile(dest, bytes);
}
const sourceFiles = imported.default.sourceFiles;
const sourceProvenance = [];
const sourceDiffs = [];
for (const file of sourceFiles) {
  if (!file.startsWith('src/') || /(?:^|\/)(?:api|local|server|auth)(?:\/|$)/.test(file)) throw new Error('This visual packet helper exports public render source only; prepare sensitive server evidence separately');
  const expected = baseline.source.files.find(([name]) => name === file)?.[1];
  const blob = execFileSync('git', ['show', `${baseline.source.head}:${file}`], { cwd: root });
  const lf = blob.toString('utf8').replaceAll('\r\n', '\n');
  let beforeSource = [blob, Buffer.from(lf), Buffer.from(lf.replaceAll('\n', '\r\n'))].find(bytes => hash(bytes) === expected);
  let provenance = 'Captured Git revision; exact byte hash verified';
  if (!beforeSource) {
    const checkpoint = path.join(originalDir, 'pre-edit-source');
    const record = await readJson(path.join(checkpoint, 'provenance.json'));
    const bytes = await readFile(path.join(checkpoint, file));
    if (record.id !== id || record.sourceHash !== baseline.source.hash || !Number.isFinite(Date.parse(record.at)) || Date.parse(record.at) >= Date.parse(after.at) || record.files.find(([name]) => name === file)?.[1] !== expected || hash(bytes) !== expected) throw new Error(`Pre-edit checkpoint does not match the actual baseline: ${file}`);
    beforeSource = bytes;
    provenance = record.method;
    await cp(path.join(checkpoint, 'provenance.json'), path.join(target, 'pre-edit-source-provenance.json'));
  }
  if (!beforeSource) throw new Error(`Cannot prove exact baseline source for ${file}; do not present a later reconstruction as the baseline`);
  const current = await readFile(path.join(root, file));
  if (hash(current) !== after.source.files.find(([name]) => name === file)?.[1]) throw new Error(`Candidate source changed: ${file}`);
  for (const [stage, bytes] of [['before-source', beforeSource], ['after-source', current]]) {
    const dest = path.join(target, stage, file); await mkdir(path.dirname(dest), { recursive: true }); await writeFile(dest, bytes);
  }
  sourceProvenance.push({ file, baselineHash: hash(beforeSource), candidateHash: hash(current), baselineSourceMatchesCapturedHash: true, provenance });
  try {
    sourceDiffs.push(execFileSync('git', ['diff', '--no-index', '--', path.join(target, 'before-source', file), path.join(target, 'after-source', file)], { cwd: root, encoding: 'utf8' }));
  } catch (error) {
    if (error.status !== 1 || !error.stdout) throw error;
    sourceDiffs.push(String(error.stdout));
  }
}
await writeFile(path.join(target, 'source-provenance.json'), JSON.stringify(sourceProvenance, null, 2));
await writeFile(path.join(target, 'source-diff.patch'), sourceDiffs.join('\n'));

// Preserve the actual 900px viewport captures and semantic, overlapping tiles.
// Extremely tall full-page images are not accepted as complete painted context.
for (const stage of ['baseline', revision]) for (const width of widths) {
  const pageImage = path.join(originalDir, stage, `page-${width}.png`);
  await cp(pageImage, path.join(target, `${stage}-hero-context-${width}.png`));
}
const notes = [
  `# Independent section review: ${id}`, '',
  `Page: ${imported.default.page}`, `Section: ${imported.default.section}`, `Candidate: ${revision}`, `Packet hash: ${result.packetHash}`, '',
  imported.default.problem, '', `Expected improvement established BEFORE editing: ${imported.default.expectedImprovement}`, '',
  `Proposed change: ${imported.default.change}`, '',
  'Automated criteria and separate regression checks passed for this exact candidate. Read the actual baseline and candidate acceptance records to identify which tests failed before implementation and passed afterward. These checks alone do not establish composition, persuasiveness, conversion or SEO outcomes.', '',
  `Declared source scope: ${sourceFiles.join(', ')}. Inspect source provenance and the diff; verify the claimed change and preservation rather than assuming unchanged content or behavior.`, '',
  'Fresh baseline capture used the current pre-edit working tree, not historical B0 reconstruction. Capture preparation readies assets and moves ONLY the document window, preserving hidden-overflow ancestors. Evidence uses actual 900px viewport screenshots with 250px overlap at semantic section positions, so content-visibility sections paint while visible. Lighthouse separately measures actual loading. Both versions use the same viewport, browser, reduced motion, fonts, fixed date and fixtures.', '',
  'No production submission, deployment, SEO lift or conversion improvement is claimed. Consult the ledger for prior failed or withdrawn attempts; none is implied to have been accepted.', '',
  'Inspect the TOP viewport images at 360, 390, 768 and 1440px, followed by EVERY section-<width>-<scope>-part image for the complete changed component. The historical hero-context aliases are top viewport images, not complete section captures. Complete comparative page context is in context-<width>-<section>-part images, indexed with headings, positions and dimensions in snapshot.json views.<width>.captures. Read executed acceptance/regression records, DOM, axe findings and performance reports or the explicit NOT APPLICABLE reason. Related-page top-viewport and DOM evidence is under related/.', '',
  `Executed result categories: ${JSON.stringify(result.results)}. Review each recorded test and its actual evidence; do not assume any unrecorded interaction or production behavior was executed.`, '',
  'Required review dimensions: hierarchy, readability, brand, content, evidenceAccuracy, keyboardAndFocus, pageContext. Record PASS only within the evidence scope. If incomplete evidence or a concrete defect prevents acceptance, say REVISIONS REQUIRED. Do not broaden this into an unrequested redesign.', '',
  `First line on acceptance: ALL GOOD — SECTION | change=${id} | revision=${revision} | packetHash=${result.packetHash}`, '',
  'Return a JSON object with decision (ALL GOOD or REVISIONS REQUIRED), packetHash, dimensions (each required dimension PASS/FAIL/REVIEW REQUIRED), and concise findings. Actual images must be inspected. No whole-page completion or release permission is requested.'
];
await writeFile(path.join(target, 'review-request.md'), notes.join('\n'));
const files = [];
async function visit(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) await visit(file);
    else files.push([path.relative(target, file).replaceAll('\\', '/'), hash(await readFile(file))]);
  }
}
await visit(target);
await writeFile(path.join(target, 'package-file-manifest.json'), JSON.stringify({ verificationPacketHash: result.packetHash, files }, null, 2));
console.log(`Review package prepared: ${target}. Zip this directory with standard archive tools, attach actual evidence to the existing review conversation, and preserve the actual response.`);
