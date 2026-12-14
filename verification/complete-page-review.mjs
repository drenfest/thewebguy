// Integrity gate for optional additional workflows before core page acceptance.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { root, safeId, readJson, sourceManifest, hash, cleanEnv } from '../tests/verification/core.mjs';
import { verifySupplemental } from './page-supplement.mjs';

const id = safeId(process.argv[2]);
const responseFile = process.argv[3];
if (!responseFile) throw new Error('Provide the actual whole-page reviewer response');
const plan = await readJson(path.join(root, 'verification/pages', `${id}.json`));
const ledger = await readJson(path.join(root, 'verification/ledger.json'));
const page = ledger.pages.find(x => x.id === id);
if (!page || page.state !== 'REVIEW REQUIRED' || page.failures.length || page.planHash !== hash(plan) || page.sourceHash !== (await sourceManifest()).hash) throw new Error('Current full-page gate and unchanged plan/source are required');
await verifySupplemental(plan, page);
execFileSync(process.execPath, ['tests/verification/runner.mjs', 'page-review', id, path.resolve(responseFile)], { cwd: root, env: cleanEnv(), windowsHide: true, stdio: 'inherit' });
