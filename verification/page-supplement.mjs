import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { root, evidenceRoot, hash, readJson } from '../tests/verification/core.mjs';

export async function verifySupplemental(plan, pageResult) {
  if (!plan.supplementalInteractionCheck) return null;
  const supplemental = plan.supplementalInteractionCheck;
  const folder = path.resolve(root, supplemental.evidence);
  if (!folder.startsWith(evidenceRoot + path.sep)) throw new Error('Supplemental evidence must remain inside verification-evidence');
  const record = await readJson(path.join(folder, 'interaction-result.json'));
  const seal = await readJson(path.join(folder, 'sealed-files.json'));
  if (record.state !== 'PASS' || record.results.some(x => x.result === 'FAIL') || record.sourceHash !== pageResult.sourceHash || record.page !== plan.page || hash(record.interactionProfile) !== hash(plan.interactionProfile) || hash(await readFile(path.join(folder, 'interaction-result.json'))) !== supplemental.resultHash || hash(seal) !== supplemental.filesHash) throw new Error('Supplemental interaction checks do not match this page gate');
  for (const [file, expected] of seal) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(file) || hash(await readFile(path.join(folder, file))) !== expected) throw new Error(`Supplemental evidence changed: ${file}`);
  }
  const script = path.join(root, 'verification/check-page-interactions.mjs');
  if (hash(await readFile(script)) !== record.scriptHash) throw new Error('Supplemental interaction definition changed after execution');
  return { folder, record, script };
}
