// Save the actual pre-edit working-tree bytes for incremental section reviews.
// Never reconstruct a previous baseline from later source.
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, evidenceRoot, safeId, sourceManifest, hash, writeJson } from '../tests/verification/core.mjs';

const id = safeId(process.argv[2]);
const contract = (await import(pathToFileURL(path.join(root, 'verification/changes', `${id}.mjs`)))).default;
const source = await sourceManifest();
const dir = path.join(evidenceRoot, id, 'pre-edit-source');
if (await access(dir).then(() => true, () => false)) throw new Error('Pre-edit source checkpoints are immutable');
const baselineFile = path.join(evidenceRoot, id, 'baseline/snapshot.json');
const ledger = JSON.parse(await readFile(path.join(root, 'verification/ledger.json')));
const section = ledger.sections.find(entry => entry.id === id);
if (section?.state !== 'BASELINE SAVED') throw new Error('A successfully executed baseline is required before saving source; run this before editing');
const baseline = JSON.parse(await readFile(baselineFile));
if (baseline.source.hash !== source.hash || section.baselineSource !== source.hash) throw new Error('Source has already changed; a later reconstruction cannot become the pre-edit checkpoint');
const files = [];
for (const file of contract.sourceFiles) {
  if (!file.startsWith('src/') || file.includes('..') || /(?:^|\/)(?:api|local|server|auth)(?:\/|$)/.test(file)) throw new Error('Public render source only');
  const bytes = await readFile(path.join(root, file));
  const expected = source.files.find(([name]) => name === file)?.[1];
  if (hash(bytes) !== expected) throw new Error('Source changed while checkpointing');
  const destination = path.join(dir, file);
  await mkdir(path.dirname(destination), { recursive: true }); await writeFile(destination, bytes);
  files.push([file, expected]);
}
if ((await sourceManifest()).hash !== source.hash) throw new Error('Source changed while checkpointing');
await writeJson(path.join(dir, 'provenance.json'), { id, at: new Date().toISOString(), sourceHash: source.hash, files, method: 'Actual unchanged pre-edit working-tree bytes; validated against captured source hashes, never reconstructed' });
console.log(`Pre-edit source saved: ${path.relative(root, dir)}`);
