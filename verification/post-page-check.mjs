// Re-run the full suite after completion while preserving the original approval.
// Fresh test records do not manufacture a new visual approval or overwrite evidence.
import { execFileSync } from 'node:child_process';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { root, evidenceRoot, safeId, readJson, writeJson, sourceManifest, hash, cleanEnv } from '../tests/verification/core.mjs';
import { validateReview } from '../tests/verification/runner.mjs';
import { verifySupplemental } from './page-supplement.mjs';
import { pathToFileURL } from 'node:url';

const id = safeId(process.argv[2]);
const ledgerPath = path.join(root, 'verification/ledger.json');
const originalLedger = await readJson(ledgerPath);
const approved = originalLedger.pages.find(x => x.id === id);
const plan = await readJson(path.join(root, 'verification/pages', `${id}.json`));
if (!approved || approved.state !== 'COMPLETE' || approved.sourceHash !== (await sourceManifest()).hash || approved.planHash !== hash(plan)) throw new Error('Unchanged completed page/source/plan required before the post-completion run');
validateReview(approved.review, approved.packetHash);
await verifySupplemental(plan, approved);
const originalDir = path.resolve(root, approved.evidence);
for (const [file, expected] of approved.files) {
  const target = path.resolve(originalDir, file);
  if (!target.startsWith(originalDir + path.sep) || hash(await readFile(target)) !== expected) throw new Error(`Approved evidence changed: ${file}`);
}
console.log(`POST-COMPLETION: re-running ${id}; original approved packet stays immutable`);
let coreStatus = 0;
const definitions = await Promise.all(plan.sections.map(async entry => (await import(pathToFileURL(path.join(root, 'verification/changes', `${entry.changeId}.mjs`)))).default));
const runner = definitions.some(contract => contract.performance.fixture === 'seeded-v2') ? 'verification/versioned/runner.mjs' : 'tests/verification/runner.mjs';
try { execFileSync(process.execPath, [runner, 'page', id], { cwd: root, env: cleanEnv(), windowsHide: true, stdio: 'inherit' }); }
catch (error) { coreStatus = error.status; if (coreStatus !== 2) throw error; }
const updatedLedger = await readJson(ledgerPath);
const fresh = updatedLedger.pages.find(x => x.id === id);
if (!fresh || fresh.state !== 'REVIEW REQUIRED' || fresh.failures.length || fresh.sourceHash !== approved.sourceHash || fresh.planHash !== approved.planHash) throw new Error('Post-completion checks failed; current ledger remains incomplete');
let supplemental = null;
if (plan.supplementalInteractionCheck) {
  console.log('POST-COMPLETION: re-running the additional page workflows');
  try {
    const output = execFileSync(process.execPath, ['verification/check-page-interactions.mjs', id], { cwd: root, env: cleanEnv(), windowsHide: true, encoding: 'utf8' });
    process.stdout.write(output);
    const folder = output.match(/^PASS: (.+); \d+ executed checks/m)?.[1];
    if (!folder) throw new Error('Additional workflows did not return an executed PASS');
    const resolved = path.resolve(root, folder);
    if (!resolved.startsWith(evidenceRoot + path.sep)) throw new Error('Unexpected additional evidence path');
    supplemental = await readJson(path.join(resolved, 'interaction-result.json'));
    if (supplemental.state !== 'PASS' || supplemental.sourceHash !== approved.sourceHash || hash(supplemental.interactionProfile) !== hash(plan.interactionProfile)) throw new Error('Fresh additional workflows do not match approved source/profile');
    supplemental = { evidence: folder, sourceHash: supplemental.sourceHash, at: supplemental.at, executedChecks: supplemental.results.length, state: supplemental.state };
  } catch (error) { fresh.state = 'FAIL'; fresh.failures.push(`Post-completion supplemental workflows: ${error.message}`); await writeJson(ledgerPath, updatedLedger); throw error; }
}
if ((await sourceManifest()).hash !== approved.sourceHash) throw new Error('Source changed during the post-completion checks');
const post = { state: 'PASS', sourceHash: approved.sourceHash, approvedPacketHash: approved.packetHash, freshAutomatedPacketHash: fresh.packetHash, evidence: fresh.evidence, supplemental, at: new Date().toISOString(), visualReview: 'Original actual approval remains valid for unchanged source and unchanged original evidence; no new visual approval claimed.' };
const dir = path.join(evidenceRoot, 'post-completion', id, post.at.replaceAll(':', '-'));
await mkdir(dir, { recursive: true }); await writeJson(path.join(dir, 'result.json'), post);
approved.postCompletionChecks = [...approved.postCompletionChecks || [], post];
updatedLedger.pages = updatedLedger.pages.map(x => x.id === id ? approved : x);
await writeJson(ledgerPath, updatedLedger);
console.log(`COMPLETE: ${id}; post-completion full-suite PASS; original approval preserved; no deployment`);
