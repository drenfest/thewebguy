import { spawn, execFileSync } from 'node:child_process';
import { readFile, writeFile, mkdir, access, readdir } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';
import { root, evidenceRoot, widths, hash, readJson, writeJson, safeId, validateContract, sourceManifest, cleanEnv, comparison } from '../../tests/verification/core.mjs';
import { capture, checkLinks, screenshotDiff, browserProfile, fixtureVersion } from '../../tests/verification/browser.mjs';
import { measurePerformance, performanceProfile } from '../../tests/verification/performance.mjs';
import { measurePerformance as measureSeededPerformance, performanceProfile as seededPerformanceProfile } from './performance-seeded.mjs';

const [command, argument, extra] = process.argv.slice(2);
const ledgerPath = path.join(root, 'verification/ledger.json');
const exists = async file => access(file).then(() => true, () => false);
const loadLedger = async () => await exists(ledgerPath) ? readJson(ledgerPath) : { version: 1, sections: [], pages: [] };
function requireBranch() {
  const branch = execFileSync('git', ['branch', '--show-current'], { cwd: root, encoding: 'utf8' }).trim();
  if (!branch || ['main', 'master'].includes(branch)) throw new Error('Verification work requires a named working branch');
}
async function runNode(args, logFile) {
  const output = [];
  const child = spawn(process.execPath, args, { cwd: root, env: { ...cleanEnv(), PUBLIC_SITE_URL: 'https://thewebguy.app', PUBLIC_TAWK_ENABLED: 'false', PUBLIC_GA_MEASUREMENT_ID: '', NODE_ENV: 'production' }, windowsHide: true });
  child.stdout.on('data', data => { process.stdout.write(data); output.push(data); });
  child.stderr.on('data', data => { process.stderr.write(data); output.push(data); });
  const code = await new Promise((resolve, reject) => { child.on('error', reject); child.on('exit', resolve); });
  if (logFile) await writeFile(logFile, Buffer.concat(output));
  if (code !== 0) throw new Error(`Command failed (${code}): node ${args.join(' ')}`);
}
async function build() {
  await mkdir(evidenceRoot, { recursive: true });
  await runNode(['node_modules/@sveltejs/kit/svelte-kit.js', 'sync']);
  await runNode(['node_modules/vite/bin/vite.js', 'build', '--mode', 'verification'], path.join(evidenceRoot, 'build.log'));
  await writeJson(path.join(evidenceRoot, 'build-manifest.json'), { source: await sourceManifest(), at: new Date().toISOString() });
}
async function assertFreshBuild() {
  const built = await readJson(path.join(evidenceRoot, 'build-manifest.json'));
  if (built.source.hash !== (await sourceManifest()).hash) throw new Error('Source changed since build. Run npm run verify:build first.');
}
async function startServer() {
  // A constant origin is part of equivalent-condition verification. Fail if occupied.
  const origin = 'http://127.0.0.1:4287';
  const child = spawn(process.execPath, ['tests/verification/server.mjs'], { cwd: root, windowsHide: true,
    env: { ...cleanEnv(), NODE_ENV: 'production', PORT: '4287', ORIGIN: origin, PUBLIC_SITE_URL: 'https://thewebguy.app', PUBLIC_TAWK_ENABLED: 'false', PUBLIC_GA_MEASUREMENT_ID: '' } });
  let ready = false;
  child.stderr.on('data', data => process.stderr.write(data));
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => { child.kill(); reject(new Error('Verification server did not become ready')); }, 15000);
    child.stdout.on('data', data => {
      if (String(data).includes('VERIFICATION READY')) { ready = true; clearTimeout(timer); resolve(); }
    });
    child.on('error', error => { clearTimeout(timer); reject(error); });
    child.on('exit', code => { clearTimeout(timer); if (!ready) reject(new Error(`Verification server exited (${code}); check port 4287`)); });
  });
  return { origin, stop: async () => { child.kill(); await new Promise(resolve => child.once('exit', resolve)); } };
}
async function contractFor(id) {
  safeId(id);
  const file = path.join(root, 'verification/changes', `${id}.mjs`);
  const { default: contract } = await import(pathToFileURL(file));
  validateContract(contract);
  if (id !== contract.id) throw new Error('Contract ID and filename must match');
  return { contract, contractHash: hash(await readFile(file)), file };
}
export async function environment(contract) {
  const versions = {};
  for (const pkg of ['@playwright/test', '@axe-core/playwright', 'axe-core', 'lighthouse', 'pixelmatch', 'pngjs']) {
    versions[pkg] = (await readJson(path.join(root, 'node_modules', pkg, 'package.json'))).version;
  }
  const probe = await chromium.launch();
  const browserVersion = probe.version(); await probe.close();
  const harness = [];
  const originalHarness = path.join(root, 'tests/verification');
  for (const file of (await readdir(originalHarness)).filter(x => x.endsWith('.mjs')).sort()) harness.push([file, hash(await readFile(path.join(originalHarness, file)))]);
  const seeded = contract.performance.fixture === 'seeded-v2';
  if (contract.performance.fixture && !seeded) throw new Error('Unknown performance fixture version');
  if (seeded) for (const file of ['runner.mjs', 'performance-seeded.mjs']) harness.push([`versioned/${file}`, hash(await readFile(path.join(import.meta.dirname, file)))]);
  return { node: process.version, platform: process.platform, arch: process.arch, cpu: os.cpus()[0]?.model, os: os.release(), versions, browserVersion,
    origin: 'http://127.0.0.1:4287', browserProfile, widths, fixtureVersion, performanceProfile: seeded ? seededPerformanceProfile : performanceProfile, performance: contract.performance, harness };
}
export function classifyCompletedDataStreams(view, contract, origin, regression) {
  const raw = [...view.runtime.failed];
  const verified = view.safety?.completedDataStreams || [];
  const expected = [], unexpected = [];
  for (const failure of raw) {
    const proof = verified.find(item => item.url === failure.url);
    const route = proof?.route;
    let valid = false;
    try {
      const url = new URL(failure.url);
      valid = failure.error?.errorText === 'net::ERR_ABORTED' &&
        (contract.completedDataStreamRoutes || []).includes(route) &&
        url.origin === origin && url.pathname === `${route.replace(/\/$/, '')}/__data.json` &&
        proof.status === 200 && proof.method === 'GET' && proof.resourceType === 'fetch' && proof.errorText === 'net::ERR_ABORTED' &&
        /^application\/json\b/i.test(proof.contentType || '') &&
        proof.fullPayloadVerified === true && proof.clientNavigationVerified === true &&
        proof.documentFallbackRequests === 0 && proof.actualH1 === proof.expectedH1 &&
        Boolean(proof.expectedH1) && proof.actualTitle === proof.expectedTitle &&
        Boolean(proof.expectedTitle) && proof.allSectionHeadingsPresent === true &&
        proof.introParagraphPresent === true && proof.canonicalVerified === true;
      valid = valid && Boolean(contract.completedDataStreamCheckId) &&
        regression?.some(check => check.id === contract.completedDataStreamCheckId && check.pass === true);
    } catch { valid = false; }
    if (valid) expected.push({ ...failure, proof, reason: 'HTTP 200 static data payload verified complete in the successful SPA destination; transport abort retained as an expected event, not hidden.' });
    else unexpected.push(failure);
  }
  view.runtime.rawFailedRequests = raw;
  view.runtime.expectedCompletedDataStreams = expected;
  view.runtime.failed = unexpected;
}
export function baselineRegressionFailures(snapshot) {
  return widths.flatMap(width => {
    const view = snapshot.views[width];
    const failures = [];
    if (!view) return [`${width}px: missing baseline view`];
    if (view.runtime.errors.length || view.runtime.failed.length) failures.push(`${width}px: unexpected baseline JS/request failure`);
    if (view.dom.overflow.length || view.dom.brokenImages.length) failures.push(`${width}px: baseline layout/asset failure`);
    for (const check of [...view.checks, ...(snapshot.regression[width] || [])]) if (!check.pass) failures.push(`${width}px: baseline regression ${check.id}`);
    return failures;
  });
}
async function record(contract, contractHash, dir) {
  await mkdir(dir, { recursive: true });
  const source = await sourceManifest(), conditions = await environment(contract);
  const server = await startServer();
  try {
    const data = await capture({ contract, origin: server.origin, dir });
    for (const [width, view] of Object.entries(data.views)) classifyCompletedDataStreams(view, contract, server.origin, data.regression[width]);
    data.links = await checkLinks(data.views[1440].dom.links, server.origin, contract.page);
    await writeJson(path.join(dir, 'links.json'), data.links);
    data.relatedPages = {};
    for (const route of contract.regressionPages || []) {
      console.log(`Shared-consumer regression evidence: ${route}`);
      const relatedDir = path.join(dir, 'related', `page-${hash(route).slice(0, 10)}`);
      await mkdir(relatedDir, { recursive: true });
      const related = await capture({ contract: { ...contract, page: route, scope: 'verification-no-change-scope', captureContext: false, acceptance: async () => {}, regression: async () => {} }, origin: server.origin, dir: relatedDir });
      related.links = await checkLinks(related.views[1440].dom.links, server.origin, route);
      data.relatedPages[route] = related;
      await writeJson(path.join(relatedDir, 'snapshot.json'), related);
    }
    const measure = contract.performance.fixture === 'seeded-v2' ? measureSeededPerformance : measurePerformance;
    data.performance = contract.performance.enabled ? await measure(server.origin + contract.page, dir, contract.performance.runs) : { status: 'NOT APPLICABLE', reason: contract.performance.reason };
    if ((await sourceManifest()).hash !== source.hash) throw new Error('Source changed during capture; evidence is invalid');
    Object.assign(data, { at: new Date().toISOString(), source, contractHash, environment: conditions, environmentHash: hash(conditions) });
    data.orchestration = { runner: 'verification/versioned/runner.mjs', definitionHash: hash(await readFile(import.meta.filename)), fixture: contract.performance.fixture || 'original-v1', note: 'Original browser, axe, link and comparison modules remain unchanged. The versioned baseline guard rejects unexpected regression failures. Explicit completed-data checks may classify validated transport events while preserving raw failures. Each section retains its own captured performance profile; profiles are never substituted retroactively.' };
    await writeJson(path.join(dir, 'snapshot.json'), data);
    return data;
  } finally { await server.stop(); }
}
async function evidenceManifest(dir) {
  const entries = [];
  async function visit(folder) {
    for (const item of await readdir(folder, { withFileTypes: true })) {
      const file = path.join(folder, item.name);
      if (item.isDirectory()) await visit(file);
      else if (!['report.md', 'report.html', 'result.json', 'review.json'].includes(item.name)) entries.push([path.relative(dir, file).replaceAll('\\', '/'), hash(await readFile(file))]);
    }
  }
  await visit(dir); return entries.sort((a, b) => a[0].localeCompare(b[0]));
}
const categories = ['Improvement acceptance tests', 'Functional regression', 'SEO preservation', 'Accessibility', 'Responsive layout', 'Performance regression', 'Visual review', 'Editorial review'];
function statuses(issues, contract, approved = false) {
  return Object.fromEntries(categories.map(category => [category,
    issues.some(x => x.category === category || ['Evidence', 'DOM preservation'].includes(x.category)) ? 'FAIL'
      : category === 'Performance regression' && !contract.performance.enabled ? 'NOT APPLICABLE'
      : /review$/.test(category) ? (approved ? 'PASS' : 'REVIEW REQUIRED') : 'PASS']));
}
export async function report(contract, base, after, revision, issues, diffs, approved = false) {
  const changeDir = path.join(evidenceRoot, contract.id), dir = path.join(changeDir, revision);
  const files = await evidenceManifest(changeDir);
  const results = statuses(issues, contract, approved);
  const packetHash = hash({ files, contractHash: after.contractHash, sourceHash: after.source.hash, issues });
  const state = issues.length ? 'FAIL' : approved ? 'ACCEPTED' : 'REVIEW REQUIRED';
  const result = { id: contract.id, page: contract.page, section: contract.section, revision, state, results, issues, packetHash, files, sourceHash: after.source.hash, contractHash: after.contractHash, generatedAt: new Date().toISOString() };
  await writeJson(path.join(dir, 'result.json'), result);
  const lines = [`# Change verification: ${contract.id}`, '', `**Page:** https://thewebguy.app${contract.page}`, `**Section:** ${contract.section}`, `**Problem:** ${contract.problem}`, `**Change:** ${contract.change}`, `**Expected improvement (frozen before capture):** ${contract.expectedImprovement}`, '', `**Gate:** ${state}`, `**Packet SHA-256:** ${packetHash}`, '', '| Test | Result |', '|---|---|', ...Object.entries(results).map(([k, v]) => `| ${k} | ${v} |`), '', '## Acceptance evidence', '', ...widths.flatMap(width => contract.criteria.filter(c => !c.widths || c.widths.includes(width)).map(c => {
    const b = base.acceptance[width].find(x => x.id === c.id), a = after.acceptance[width].find(x => x.id === c.id);
    return `- ${width}px / ${c.id}: baseline ${b?.pass ? 'PASS' : 'FAIL'}, candidate ${a?.pass ? 'PASS' : 'FAIL'} — ${a?.evidence || 'not executed'}`;
  })), '', '## Before / after evidence', '', ...widths.map(width => `- ${width}px: [Baseline top viewport](../baseline/page-${width}.png) · [Updated top viewport](page-${width}.png) · [Top-viewport difference](diff-${width}.png). Measured document height ${base.views[width].dom.pageHeight} → ${after.views[width].dom.pageHeight}px. Bounded actual-scroll screenshots below cover every semantic section.`), '',
  'Interactive-state screenshots, raw DOM, axe findings, runtime requests, links and Lighthouse reports are in this directory and the baseline directory.', `Shared-consumer pages captured: ${(contract.regressionPages || []).join(', ') || 'none (page-local source)'}. Their complete DOM and screenshots are under related/.`, '', '## Unresolved issues', '', ...(issues.length ? issues.map(x => `- **${x.category}:** ${x.message}`) : ['- Automated criteria passed; independent visual and editorial review remains required until a packet-bound ALL GOOD response is recorded.']), '',
  '## Pre-existing accessibility issues', '', ...widths.map(width => `- ${width}px: ${base.views[width].accessibility.violations.map(v => `${v.id} (${v.nodes.length} nodes)`).join('; ') || 'none detected'}. Raw incomplete/manual-review findings remain in snapshot.json.`), '',
  '## Performance', '', `Baseline: ${JSON.stringify(base.performance?.medians || base.performance)}`, `Candidate: ${JSON.stringify(after.performance?.medians || after.performance)}`, '',
  '## Commands', '', '```powershell', 'npm run verify:build', `npm run verify:baseline -- ${contract.id}`, '# Implement only after the baseline exists.', 'npm run verify:build', `npm run verify:change -- ${contract.id}`, '```', '',
  `Baseline captured: ${base.at}. Candidate captured: ${after.at}.`, 'Screenshots and pixel changes do not establish readability, persuasion, SEO outcomes, or conversion lift.', 'No release or production integration was triggered.'];
  lines.push('', '## Recorded data transport events', '', 'Only explicitly declared HTTP 200 JSON fetches with a complete verified SPA payload and no document fallback can be classified. Original transport failures remain in runtime.rawFailedRequests; unknown errors, missing payload evidence and failed regression checks still block acceptance.', ...widths.map(width => `- ${width}px: baseline ${base.views[width].runtime.expectedCompletedDataStreams?.length || 0}; candidate ${after.views[width].runtime.expectedCompletedDataStreams?.length || 0} validated completed-payload transport aborts. Full proofs and raw requests are in snapshot.json.`));
  await writeFile(path.join(dir, 'report.md'), lines.join('\n') + '\n');
  const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const tilesHtml = widths.map(width => {
    const groups = after.views[width].captures?.context || [];
    return `<section><h2>${width}px actual-scroll section evidence</h2>${groups.map(group => {
      const old = base.views[width].captures?.context?.find(x => x.index === group.index);
      return `<h3>${escape(group.tiles[0]?.region.heading || 'Section ' + group.index)}</h3>${Array.from({ length: Math.max(old?.tiles.length || 0, group.tiles.length) }, (_, index) => `<div class="pair">${[old?.tiles[index], group.tiles[index]].map((tile, side) => tile ? `<a href="${side ? '' : '../baseline/'}${tile.file}"><img alt="${side ? 'Updated' : 'Baseline'} actual viewport; scroll ${tile.scrollY}" src="${side ? '' : '../baseline/'}${tile.file}"></a>` : '<p>Section completes in the preceding viewport.</p>').join('')}</div>`).join('')}`;
    }).join('')}</section>`;
  }).join('');
  await writeFile(path.join(dir, 'report.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><title>${escape(contract.id)} verification</title><style>body{font:16px system-ui;margin:24px;max-width:1600px;background:#f3f5f6;color:#18262e}pre{white-space:pre-wrap}section{margin:32px 0}.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}img{width:100%;height:auto;border:1px solid #bdc7ca}h2{margin-bottom:12px}</style><h1>${escape(contract.section)} — ${state}</h1><pre>${escape(lines.join('\n'))}</pre>${widths.map(width => `<section><h2>${width}px before / after top viewport</h2><div class="pair"><a href="../baseline/page-${width}.png"><img alt="Baseline at ${width} pixels" src="../baseline/page-${width}.png"></a><a href="page-${width}.png"><img alt="Updated at ${width} pixels" src="page-${width}.png"></a></div><details><summary>Pixel difference (not an improvement verdict)</summary><img alt="Pixel differences" src="diff-${width}.png"></details></section>`).join('')}${tilesHtml}</html>`);
  return result;
}

async function main() {
  if (command === 'build') { requireBranch(); await build(); return; }
  if (command === 'status') { console.log(JSON.stringify(await loadLedger(), null, 2)); return; }
  requireBranch();
  if (!['baseline', 'verify', 'review', 'page', 'page-review', 'audit', 'withdraw'].includes(command)) throw new Error('Commands: build | baseline <id> | verify <id> | review <id> <response.json> | page <page-id> | page-review <page-id> <response.json> | audit <path> | withdraw <id> <reason> | status');
  if (command === 'page') { await pageGate(argument); return; }
  if (command === 'page-review') { await pageReview(argument, extra); return; }
  if (command === 'withdraw') {
    safeId(argument);
    const ledger = await loadLedger(), section = ledger.sections.find(x => x.id === argument);
    if (!section || !extra?.trim()) throw new Error('Withdrawal requires an existing change and a concrete reason');
    const baseline = await readJson(path.join(evidenceRoot, argument, 'baseline/snapshot.json'));
    if ((await sourceManifest()).hash !== baseline.source.hash) throw new Error('Restore the baseline source before withdrawing; do not discard a candidate silently');
    section.state = 'WITHDRAWN'; section.reason = extra; section.withdrawnAt = new Date().toISOString();
    await writeJson(ledgerPath, ledger); console.log(`WITHDRAWN: ${argument}; original evidence preserved`); return;
  }
  if (command === 'audit') {
    if (!argument?.startsWith('/') || argument.startsWith('//') || /^\/(api|local)(\/|$)/.test(argument)) throw new Error('Audit requires a public page path');
    await assertFreshBuild();
    const auditContract = { id: 'page-audit', page: argument, scope: '.hero', performance: { enabled: true, runs: 3 }, acceptance: async () => {}, regression: async () => {} };
    const dir = path.join(evidenceRoot, 'audits', argument.replaceAll('/', '-'), new Date().toISOString().replaceAll(':', '-'));
    const data = await record(auditContract, hash(auditContract), dir);
    const findings = auditFindings(data);
    await writeJson(path.join(dir, 'audit-result.json'), { page: argument, state: 'AUDIT ONLY — NO IMPROVEMENT OR COMPLETION CLAIM', findings, at: data.at });
    await writeAuditReport(argument, data, dir);
    console.log(`AUDIT ONLY: ${argument}; ${findings.length} findings; evidence: ${dir}`); return;
  }
  const { contract, contractHash, file } = await contractFor(argument);
  const changeDir = path.join(evidenceRoot, contract.id), baselineDir = path.join(changeDir, 'baseline');
  const ledger = await loadLedger();
  let section = ledger.sections.find(x => x.id === contract.id);
  if (command === 'baseline') {
    if (contract.performance.enabled && contract.performance.fixture !== 'seeded-v2') throw new Error('New performance baselines must explicitly declare fixture seeded-v2. Original profiles remain available only for existing evidence replay.');
    if (await exists(changeDir)) throw new Error('Baseline evidence is immutable. Use a new change ID for a revised problem/test.');
    const unresolved = ledger.sections.find(x => !['ACCEPTED', 'WITHDRAWN'].includes(x.state));
    if (unresolved) throw new Error(`Resolve ${unresolved.id} (${unresolved.state}) before starting another section`);
    const previous = ledger.sections.filter(x => x.state === 'ACCEPTED').at(-1);
    if (previous && previous.page !== contract.page && !ledger.pages.some(x => x.page === previous.page && x.state === 'COMPLETE')) throw new Error(`Complete the full page gate for ${previous.page} before starting ${contract.page}`);
    await assertFreshBuild();
    await mkdir(baselineDir, { recursive: true });
    await writeFile(path.join(baselineDir, 'contract.mjs'), await readFile(file));
    const baseline = await record(contract, contractHash, baselineDir);
    const missingOrFalseProof = widths.flatMap(width => [
      ...contract.criteria.filter(c => c.mustFailBaseline && (!c.widths || c.widths.includes(width)) && baseline.acceptance[width].find(x => x.id === c.id)?.pass !== false).map(c => `${width}px: ${c.id}`),
      ...baseline.acceptance[width].filter(x => x.id === 'acceptance-execution').map(() => `${width}px: acceptance function failed to execute`),
      ...baseline.regression[width].filter(x => x.id === 'regression-execution').map(() => `${width}px: regression function failed to execute`)
    ]);
    missingOrFalseProof.push(...baselineRegressionFailures(baseline));
    section = { id: contract.id, page: contract.page, section: contract.section, state: missingOrFalseProof.length ? 'FAIL' : 'BASELINE SAVED', baselineAt: baseline.at, baselineSource: baseline.source.hash, baselineFiles: await evidenceManifest(baselineDir), contractHash, evidence: `verification-evidence/${contract.id}` };
    ledger.sections.push(section); await writeJson(ledgerPath, ledger);
    if (missingOrFalseProof.length) throw new Error(`Acceptance tests did not expose the baseline problem: ${missingOrFalseProof.join(', ')}. No edit is authorized by this gate.`);
    console.log(`BASELINE SAVED: ${contract.id}; original defect demonstrated at all four widths`); return;
  }
  if (!section) throw new Error('Capture the baseline before editing');
  if (hash(await evidenceManifest(baselineDir)) !== hash(section.baselineFiles)) throw new Error('Baseline evidence changed after capture; restore the original evidence before continuing');
  const baseline = await readJson(path.join(baselineDir, 'snapshot.json'));
  if (baseline.contractHash !== contractHash) throw new Error('Acceptance contract changed after baseline. Preserve this evidence and start a new change ID.');
  if (command === 'review') {
    const candidateDir = path.join(changeDir, section.revision), result = await readJson(path.join(candidateDir, 'result.json'));
    const response = await readJson(path.resolve(extra || ''));
    if (result.issues.length || result.state === 'FAIL') throw new Error('Automated failures must be resolved before review can accept a change');
    validateReview(response, result.packetHash);
    if ((await sourceManifest()).hash !== result.sourceHash) throw new Error('Candidate source changed since review packet; rerun verification');
    if (hash(await evidenceManifest(changeDir)) !== hash(result.files)) throw new Error('Evidence changed after review packet was created');
    await writeJson(path.join(candidateDir, 'review.json'), response);
    result.state = section.state = 'ACCEPTED'; result.results['Visual review'] = result.results['Editorial review'] = 'PASS';
    await writeJson(path.join(candidateDir, 'result.json'), result);
    await writeJson(ledgerPath, ledger);
    for (const file of ['report.md', 'report.html']) await writeFile(path.join(candidateDir, file), (await readFile(path.join(candidateDir, file), 'utf8')).replace('| Visual review | REVIEW REQUIRED |', '| Visual review | PASS |').replace('| Editorial review | REVIEW REQUIRED |', '| Editorial review | PASS |').replace('**Gate:** REVIEW REQUIRED', '**Gate:** ACCEPTED').replace(' — REVIEW REQUIRED</h1>', ' — ACCEPTED</h1>').replace('Automated criteria passed; independent visual and editorial review remains required until a packet-bound ALL GOOD response is recorded.', `Independent review: ${response.reviewer}; ${response.evidenceSource}; ${response.reviewedAt}.`));
    console.log(`ACCEPTED: ${contract.id}`); return;
  }
  await assertFreshBuild();
  const revision = `candidate-${String((section.attempts || 0) + 1).padStart(3, '0')}`;
  const candidateDir = path.join(changeDir, revision);
  if (await exists(candidateDir)) throw new Error('Candidate directory already exists; evidence will not be overwritten');
  section.state = 'VERIFYING'; section.revision = revision; section.attempts = (section.attempts || 0) + 1;
  await writeJson(ledgerPath, ledger);
  try {
    const after = await record(contract, contractHash, candidateDir);
    const issues = comparison(baseline, after, contract);
    const diffs = await screenshotDiff(baselineDir, candidateDir, candidateDir);
    await writeJson(path.join(candidateDir, 'visual-diff.json'), diffs);
    const result = await report(contract, baseline, after, revision, issues, diffs);
    section.state = result.state; section.packetHash = result.packetHash; section.sourceHash = after.source.hash;
    await writeJson(ledgerPath, ledger);
    console.log(`${result.state}: ${contract.id}; report: ${candidateDir}/report.html`);
    if (issues.length) process.exitCode = 1;
    else process.exitCode = 2; // Pending independent review is not success.
  } catch (error) {
    section.state = 'FAIL'; section.error = error.message;
    await writeJson(ledgerPath, ledger); throw error;
  }
}

function auditFindings(data) {
  return [...widths.flatMap(width => [
    ...data.views[width].checks.filter(x => !x.pass).map(x => `${width}px: ${x.id}: ${x.evidence}`),
    ...data.views[width].accessibility.violations.map(v => `${width}px: ${v.id} (${v.nodes.length} nodes)`),
    ...data.views[width].dom.overflow.map(x => `${width}px: overflow ${x}`),
    ...data.views[width].dom.brokenImages.map(x => `${width}px: broken image ${x}`),
    ...data.views[width].runtime.errors.map(x => `${width}px: ${x}`),
    ...data.views[width].runtime.failed.map(x => `${width}px: request failed ${JSON.stringify(x)}`)
  ]), ...data.links.filter(x => !x.pass).map(x => `${x.target}: ${x.evidence}`)];
}
export async function writeAuditReport(route, data, dir) {
  const findings = auditFindings(data);
  const lines = [
    '# Current-condition audit', '', `**Page:** https://thewebguy.app${route}`, `**Captured:** ${data.at}`, '**Status:** AUDIT ONLY — no improvement, regression comparison, independent approval, or completion claim.', '',
    `Executed: screenshots and DOM at ${widths.join(', ')}px; generic navigation/keyboard entry, metadata/canonical/heading/schema syntax checks; internal links/anchors; axe scans; assets, requests and JavaScript errors; three cold-cache Lighthouse mobile measurements.`,
    `Internal targets checked: ${data.links.length}. Automated findings: ${findings.length}.`, '',
    '## Findings', '', ...(findings.length ? findings.map(x => `- ${x}`) : ['- No failures in the executed generic checks. This does not validate page-specific interactions or prove readability, factual accuracy, persuasive content, conversion lift, or full accessibility compliance.']), '',
    '## Performance measurements', '', `Raw median LCP: ${data.performance?.medians?.lcp?.toFixed(0)}ms; CLS: ${data.performance?.medians?.cls}; TBT: ${data.performance?.medians?.tbt?.toFixed(0)}ms; transfer bytes: ${data.performance?.medians?.bytes}.`,
    'No before/after comparison exists. A later change needs its own frozen acceptance contract and fresh pre-edit baseline.', '',
    '## Evidence', '', ...widths.map(width => `- [${width}px full page](page-${width}.png) and [hero](section-${width}-0.png). Raw DOM: dom-${width}.html.`), '',
    '[Snapshot](snapshot.json) contains all executed checks and axe incomplete/manual-review findings. [Internal links](links.json) and lighthouse-1/2/3.json/html contain the raw measurements.', '',
    '## Unexecuted / review required', '', '- Page-specific acceptance and interaction tests: not executed by an audit.', '- Visual/editorial independent review: REVIEW REQUIRED.', '- Performance regression: no comparison.', '- Production submissions, release and field outcomes: not executed.', '',
    '```powershell', 'npm run verify:build', `npm run verify:audit -- ${route}`, '```'
  ];
  await writeFile(path.join(dir, 'report.md'), lines.join('\n') + '\n');
  const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  await writeFile(path.join(dir, 'report.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><title>Current-condition audit</title><style>body{font:16px system-ui;margin:24px;max-width:1440px;color:#162831;background:#f5f8f7}pre{white-space:pre-wrap}img{max-width:100%;height:auto}section{margin:36px 0}</style><h1>Current-condition audit</h1><pre>${escape(lines.join('\n'))}</pre>${widths.map(width => `<section><h2>${width}px</h2><a href="page-${width}.png"><img alt="Current hero at ${width}px" src="section-${width}-0.png"></a><p><a href="page-${width}.png">Full page</a></p></section>`).join('')}</html>`);
}

async function pageGate(id) {
  safeId(id);
  const plan = await readJson(path.join(root, 'verification/pages', `${id}.json`));
  if (!plan.sections?.length || plan.sections.some(x => !x.changeId)) throw new Error('Page plan must enumerate every planned section with its change ID');
  const ledger = await loadLedger();
  for (const entry of plan.sections) if (ledger.sections.find(x => x.id === entry.changeId)?.state !== 'ACCEPTED') throw new Error(`Page incomplete: ${entry.changeId} has not been accepted`);
  await assertFreshBuild();
  const dir = path.join(evidenceRoot, 'pages', id, new Date().toISOString().replaceAll(':', '-'));
  await mkdir(dir, { recursive: true });
  const source = await sourceManifest(), failures = [], records = [], contracts = [];
  // Re-execute every section's actual acceptance and regression tests together on final source.
  for (const entry of plan.sections) {
    const { contract, contractHash } = await contractFor(entry.changeId);
    contracts.push(contract);
    if (contract.page !== plan.page) throw new Error('Section/page route mismatch');
    const data = await record(contract, contractHash, path.join(dir, entry.changeId));
    for (const width of widths) {
      for (const criterion of contract.criteria.filter(c => !c.widths || c.widths.includes(width))) if (data.acceptance[width].find(x => x.id === criterion.id)?.pass !== true) failures.push(`${entry.changeId}/${width}: ${criterion.id}`);
      if (!data.regression[width]?.length || [...data.regression[width], ...data.views[width].checks].some(x => !x.pass)) failures.push(`${entry.changeId}/${width}: regression`);
      if (data.views[width].dom.overflow.length || data.views[width].dom.brokenImages.length || data.views[width].runtime.errors.length || data.views[width].runtime.failed.length) failures.push(`${entry.changeId}/${width}: layout/runtime`);
      const original = await readJson(path.join(evidenceRoot, entry.changeId, 'baseline/snapshot.json'));
      const known = new Set(original.views[width].accessibility.violations.flatMap(v => v.nodes.map(n => `${v.id}:${JSON.stringify(n.target)}`)));
      if (data.views[width].accessibility.violations.some(v => v.nodes.some(n => n.inScope || !known.has(`${v.id}:${JSON.stringify(n.target)}`)))) failures.push(`${entry.changeId}/${width}: accessibility`);
    }
    if (data.links.some(x => !x.pass)) failures.push(`${entry.changeId}: links`);
    const baseline = await readJson(path.join(evidenceRoot, entry.changeId, 'baseline/snapshot.json'));
    if (baseline.contractHash !== contractHash || baseline.environmentHash !== data.environmentHash) failures.push(`${entry.changeId}: test/environment conditions changed`);
    if (contract.performance.enabled) for (const [metric, budget] of Object.entries(contract.performance.budgets)) {
      const b = baseline.performance.medians[metric], a = data.performance.medians[metric];
      if (!Number.isFinite(a) || a > b * (1 + budget.relative) + budget.absolute) failures.push(`${entry.changeId}: performance ${metric}`);
    }
    records.push({ id: entry.changeId, snapshot: data });
  }
  // Preserve page-level SEO strengths relative to the FIRST pre-edit section baseline.
  const first = await readJson(path.join(evidenceRoot, plan.sections[0].changeId, 'baseline/snapshot.json'));
  const final = records.at(-1).snapshot;
  for (const width of widths) {
    const b = first.views[width].dom, a = final.views[width].dom;
    for (const field of ['title', 'description', 'canonical', 'robots']) if (b[field] !== a[field] && !contracts.some(c => c.allowedChanges?.metadata?.some(x => x.field === field && x.reason))) failures.push(`${width}: unexpected page ${field} change`);
    if (hash(b.schema) !== hash(a.schema) && !contracts.some(c => c.allowedChanges?.schemaReason)) failures.push(`${width}: unexpected page schema change`);
    for (const [key, oldValues, newValues] of [
      ['links', b.links.map(x => x.href), a.links.map(x => x.href)],
      ['headings', b.headings.map(x => `${x.level}:${x.text}`), a.headings.map(x => `${x.level}:${x.text}`)],
      ['images', b.images.map(x => x.src), a.images.map(x => x.src)]
    ]) for (const value of new Set(oldValues)) if (!newValues.includes(value) && !contracts.some(c => c.allowedChanges?.[key]?.some(x => x.value === value && x.reason))) failures.push(`${width}: removed page ${key}: ${value}`);
  }
  if ((await sourceManifest()).hash !== source.hash) throw new Error('Source changed during full page gate');
  const files = await evidenceManifest(dir);
  const packetHash = hash({ source: source.hash, files, plan });
  const result = { id, page: plan.page, state: failures.length ? 'FAIL' : 'REVIEW REQUIRED', sourceHash: source.hash, planHash: hash(plan), files, packetHash, failures, evidence: path.relative(root, dir), at: new Date().toISOString() };
  await writeJson(path.join(dir, 'page-result.json'), result);
  ledger.pages = ledger.pages.filter(x => x.id !== id); ledger.pages.push(result); await writeJson(ledgerPath, ledger);
  console.log(`${result.state}: page ${id}; full page context and navigation require a new packet-bound ALL GOOD review before COMPLETE`);
  process.exitCode = failures.length ? 1 : 2;
}

export function validateReview(response, packetHash) {
  if (response.decision !== 'ALL GOOD' || response.packetHash !== packetHash || !response.reviewer || !Number.isFinite(Date.parse(response.reviewedAt)) || !response.evidenceSource || !response.rawResponse?.includes('ALL GOOD')) throw new Error('Review requires explicit ALL GOOD, matching packetHash, reviewer, reviewedAt, evidenceSource and rawResponse');
  const required = ['hierarchy', 'readability', 'brand', 'content', 'evidenceAccuracy', 'keyboardAndFocus', 'pageContext'];
  if (required.some(key => response.dimensions?.[key] !== 'PASS')) throw new Error('All visual/editorial dimensions require an explicit PASS in the independent response');
}
async function pageReview(id, responseFile) {
  safeId(id);
  const ledger = await loadLedger(), page = ledger.pages.find(x => x.id === id);
  if (!page || page.state !== 'REVIEW REQUIRED' || page.failures.length) throw new Error('Run and pass the full page gate before requesting completion');
  const response = await readJson(path.resolve(responseFile || ''));
  validateReview(response, page.packetHash);
  if ((await sourceManifest()).hash !== page.sourceHash) throw new Error('Source changed after full page evaluation');
  const dir = path.join(root, page.evidence);
  // page-result.json is excluded because it records this packet's identity.
  const current = (await evidenceManifest(dir)).filter(([file]) => file !== 'page-result.json');
  if (hash(current) !== hash(page.files)) throw new Error('Page evidence changed after review');
  const plan = await readJson(path.join(root, 'verification/pages', `${id}.json`));
  if (hash(plan) !== page.planHash) throw new Error('Page plan changed after evaluation');
  await writeJson(path.join(dir, 'review.json'), response);
  page.state = 'COMPLETE'; page.review = response;
  await writeJson(path.join(dir, 'page-result.json'), page); await writeJson(ledgerPath, ledger);
  console.log(`COMPLETE: ${id}; no deployment was performed`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) main().catch(error => { console.error(error.message); process.exitCode = 1; });
