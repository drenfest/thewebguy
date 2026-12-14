// Prepare a whole-page review packet after the full-page gate has executed.
// No upload, approval, or deployment is performed here.
import { readFile, writeFile, mkdir, cp, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, evidenceRoot, hash, readJson, safeId, sourceManifest } from '../tests/verification/core.mjs';
import { verifySupplemental } from './page-supplement.mjs';

const id = safeId(process.argv[2]);
const ledger = await readJson(path.join(root, 'verification/ledger.json'));
const result = ledger.pages.find(x => x.id === id);
if (!result || result.state !== 'REVIEW REQUIRED' || result.failures.length) throw new Error('Execute and pass the whole-page gate before packaging a review');
const plan = await readJson(path.join(root, 'verification/pages', `${id}.json`));
if (hash(plan) !== result.planHash) throw new Error('Page plan changed after the gate');
if ((await sourceManifest()).hash !== result.sourceHash) throw new Error('Source changed after the page gate');
const original = path.resolve(root, result.evidence);
if (!original.startsWith(evidenceRoot + path.sep)) throw new Error('Evidence must remain inside verification-evidence');
// The gate seals raw records. Reports/result/review files are its decision records.
const raw = [];
async function visit(dir, target, files, skipDecisions = false) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) await visit(file, target, files, skipDecisions);
    else if (!skipDecisions || !['report.md', 'report.html', 'result.json', 'review.json', 'page-result.json'].includes(item.name)) files.push([path.relative(target, file).replaceAll('\\', '/'), hash(await readFile(file))]);
  }
}
await visit(original, original, raw, true);
raw.sort((a, b) => a[0].localeCompare(b[0]));
if (hash(raw) !== hash(result.files)) throw new Error('Whole-page evidence changed after evaluation');
const target = path.join(evidenceRoot, 'review-packets', `page-${id}-${result.packetHash.slice(0, 12)}`);
if (await access(target).then(() => true, () => false)) throw new Error('Packets are immutable; use the existing package or run a new page gate');
await mkdir(target, { recursive: true });
await cp(original, path.join(target, 'final-page'), { recursive: true });
// Include earlier failed gates on this exact source. A passing repeat must not
// hide a runtime cancellation or other failure from the independent reviewer.
const priorRoot = path.join(evidenceRoot, 'pages', id);
for (const item of await readdir(priorRoot, { withFileTypes: true })) {
  if (!item.isDirectory()) continue;
  const prior = path.join(priorRoot, item.name);
  if (path.resolve(prior) === original) continue;
  const priorFile = path.join(prior, 'page-result.json');
  if (!await access(priorFile).then(() => true, () => false)) continue;
  const previous = await readJson(priorFile);
  if (previous.state !== 'FAIL' || previous.sourceHash !== result.sourceHash || previous.page !== result.page) continue;
  const destination = path.join(target, 'earlier-failed-gates', item.name);
  await mkdir(destination, { recursive: true });
  await cp(priorFile, path.join(destination, 'page-result.json'));
  for (const entry of plan.sections) {
    const snapshot = path.join(prior, entry.changeId, 'snapshot.json');
    const expected = previous.files.find(([file]) => file === `${entry.changeId}/snapshot.json`)?.[1];
    if (!expected || hash(await readFile(snapshot)) !== expected) throw new Error('Earlier failed gate evidence changed');
    await cp(snapshot, path.join(destination, `${entry.changeId}-snapshot.json`));
  }
}
await cp(path.join(root, 'verification/pages', `${id}.json`), path.join(target, 'page-plan.json'));
const supplemental = await verifySupplemental(plan, result);
if (supplemental) {
  const { folder, script } = supplemental;
  await cp(folder, path.join(target, 'supplemental-interactions'), { recursive: true });
  await cp(script, path.join(target, 'supplemental-interaction-contract.mjs'));
}
const first = plan.sections[0].changeId;
const baselineFiles = [];
await visit(path.join(evidenceRoot, first, 'baseline'), path.join(evidenceRoot, first, 'baseline'), baselineFiles, true);
baselineFiles.sort((a, b) => a[0].localeCompare(b[0]));
if (hash(baselineFiles) !== hash(ledger.sections.find(x => x.id === first)?.baselineFiles)) throw new Error('First baseline changed after capture');
await cp(path.join(evidenceRoot, first, 'baseline'), path.join(target, 'first-pre-edit-baseline'), { recursive: true });
for (const entry of plan.sections) {
  const section = ledger.sections.find(x => x.id === entry.changeId);
  if (section?.state !== 'ACCEPTED') throw new Error(`Section is not accepted: ${entry.changeId}`);
  await cp(path.join(root, 'verification/changes', `${entry.changeId}.mjs`), path.join(target, `${entry.changeId}-contract.mjs`));
  const contract = (await import(pathToFileURL(path.join(root, 'verification/changes', `${entry.changeId}.mjs`)))).default;
  const snapshot = await readJson(path.join(original, entry.changeId, 'snapshot.json'));
  const exports = [
    ...(contract.verificationFixtures || []).map(x => ({ ...x, kind: 'fixture' })),
    ...(contract.verificationContractDependencies || []).map(x => ({ ...x, kind: 'dependency' })),
    ...(contract.verificationHarnessFiles || []).map(file => ({ file, kind: 'harness', hash: snapshot.environment.harness.find(([name]) => name === `versioned/${path.basename(file)}`)?.[1] }))
  ];
  for (const item of exports) {
    const allowed = item.kind === 'fixture' ? /^verification\/fixtures\/[a-z0-9-]+\.json$/.test(item.file)
      : item.kind === 'dependency' ? /^verification\/changes\/[a-z0-9-]+\.mjs$/.test(item.file)
      : ['verification/versioned/runner.mjs', 'verification/versioned/performance-seeded.mjs'].includes(item.file);
    if (!allowed || !item.hash) throw new Error(`Undeclared public verification export: ${item.file}`);
    const bytes = await readFile(path.join(root, item.file));
    if (hash(bytes) !== item.hash) throw new Error(`Captured verification definition changed: ${item.file}`);
    const destination = path.join(target, item.file);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, bytes);
  }
  const review = await readJson(path.join(evidenceRoot, entry.changeId, section.revision, 'review.json'));
  if (review.decision !== 'ALL GOOD' || review.packetHash !== section.packetHash) throw new Error(`Actual matching section review is missing: ${entry.changeId}`);
  await writeFile(path.join(target, `${entry.changeId}-acceptance.json`), JSON.stringify({ state: section.state, packetHash: section.packetHash, review }, null, 2));
}
const discovery = path.join(root, 'verification/pages', `${id}-discovery.md`);
if (await access(discovery).then(() => true, () => false)) await cp(discovery, path.join(target, 'page-discovery.md'));
await writeFile(path.join(target, 'review-request.md'), [
  `# Whole-page review: ${id}`, '', `Page: ${plan.page}`, `Packet hash: ${result.packetHash}`, '',
  'All listed planned changes have actual section acceptance. This new gate re-executed their acceptance and regression tests together on the final source. The first-pre-edit-baseline is the contemporaneous original, not a reconstructed baseline.', '',
  'Inspect final-page/<change-id>/snapshot.json and every semantic context tile at 360, 390, 768 and 1440px. Tiles are actual 900px viewports at real scroll positions with overlapping coverage; page-width.png is only the top viewport. Compare the first baseline and final semantic sections. Inspect FAQ/form states and raw accessibility, link, runtime, metadata, schema and Lighthouse evidence. Do not treat filenames, source records or automated scores as visual proof.', '',
  'When supplemental-interactions is present, inspect its actual additional navigation, search, FAQ and intercepted question-form results and state tiles. Its source/profile/definition and sealed evidence must match this page gate. Treat those as local client behavior checks, not real message delivery.', '',
  'Evaluate the entire page: useful and specific content, navigation prominence, service intent, clear actions, honest evidence and boundaries, hierarchy, readability, retained brand, responsive context and relevant keyboard behavior. Read page-discovery.md if present, including KEEP sections and unresolved editorial questions. Identify a concrete problem before requesting another edit; do not remove useful content or brand merely to simplify.', '',
  'If earlier-failed-gates is present, inspect its preserved actual results and sealed snapshots. Those failures remain failures; compare the current unchanged-source repeat and assess any unresolved reliability concern. Do not infer that a repeat erases a prior failure.', '',
  'Document unrelated pre-existing findings separately and qualify all unexecuted checks. Submitted local test records do not establish real inbox receipt, full accessibility compliance, production performance, search ranking or conversion lift. No release authorization is requested.', '',
  `First line on acceptance: ALL GOOD — PAGE | page=${id} | packetHash=${result.packetHash}`, '',
  'Return JSON with decision (ALL GOOD or REVISIONS REQUIRED), matching packetHash, dimensions (hierarchy, readability, brand, content, evidenceAccuracy, keyboardAndFocus, pageContext; each PASS/FAIL/REVIEW REQUIRED), and specific findings/limitations. Approval requires actual receipt and inspection of the evidence.'
].join('\n'));
const files = [];
await visit(target, target, files);
files.sort((a, b) => a[0].localeCompare(b[0]));
await writeFile(path.join(target, 'package-file-manifest.json'), JSON.stringify({ verificationPacketHash: result.packetHash, files }, null, 2));
console.log(`Whole-page packet prepared: ${target}`);
