// Diagnostic only: keep every failure and identify its actual action/response phase.
import { spawn } from 'node:child_process';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import contract from './changes/p01-guide-advice-once-v4.mjs';
import { root, evidenceRoot, sourceManifest, cleanEnv, hash, writeJson } from '../tests/verification/core.mjs';
import { capture } from '../tests/verification/browser.mjs';

const source = await sourceManifest();
const build = JSON.parse(await readFile(path.join(evidenceRoot, 'build-manifest.json')));
if (build.source.hash !== source.hash) throw new Error('Fresh build required');
const dir = path.join(evidenceRoot, 'guide-navigation-trace', new Date().toISOString().replaceAll(':', '-'));
await mkdir(dir, { recursive: true });
const origin = 'http://127.0.0.1:4287';
const server = spawn(process.execPath, ['tests/verification/server.mjs'], { cwd: root, windowsHide: true, env: { ...cleanEnv(), NODE_ENV: 'production', PORT: '4287', ORIGIN: origin, PUBLIC_SITE_URL: 'https://thewebguy.app', PUBLIC_TAWK_ENABLED: 'false', PUBLIC_GA_MEASUREMENT_ID: '' } });
const events = [], phases = new WeakMap();
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Isolated server unavailable')), 15000);
    server.stdout.on('data', data => { if (String(data).includes('VERIFICATION READY')) { clearTimeout(timer); resolve(); } });
    server.on('error', error => { clearTimeout(timer); reject(error); });
    server.on('exit', code => { clearTimeout(timer); reject(new Error(`Server exited ${code}`)); });
  });
  const wrapped = { ...contract,
    async acceptance(args) {
      const { page, width } = args;
      const phase = { value: 'acceptance', started: Date.now() }; phases.set(page, phase);
      const record = (event, request, extra = {}) => {
        if (new URL(request.url()).pathname.endsWith('/__data.json') || request.isNavigationRequest()) events.push({ width, event, phase: phase.value, ms: Date.now() - phase.started, page: page.url(), url: request.url(), documentNavigation: request.isNavigationRequest(), ...extra });
      };
      page.on('request', r => record('request', r));
      page.on('response', r => record('response', r.request(), { status: r.status(), contentType: r.headers()['content-type'] }));
      page.on('requestfinished', r => record('finished', r));
      page.on('requestfailed', r => record('failed', r, { failure: r.failure() }));
      page.on('framenavigated', frame => { if (frame === page.mainFrame()) events.push({ width, event: 'frame-navigation', phase: phase.value, ms: Date.now() - phase.started, url: frame.url() }); });
      await contract.acceptance(args);
    },
    async regression(args) {
      const phase = phases.get(args.page); phase.value = 'first guide keyboard selection';
      await contract.regression({ ...args,
        check(id, pass, evidence) { phase.value = `check ${id}: ${pass}`; args.check(id, pass, evidence); },
        async stateCapture(name, target) { phase.value = `state ${name}`; return args.stateCapture(name, target); }
      });
    }
  };
  const data = await capture({ contract: wrapped, origin, dir });
  await writeJson(path.join(dir, 'trace.json'), { sourceHash: source.hash, scriptHash: hash(await readFile(import.meta.filename)), contractHash: hash(await readFile(path.join(root, 'verification/changes/p01-guide-advice-once-v4.mjs'))), at: new Date().toISOString(), events, regression: data.regression, runtime: Object.fromEntries(Object.entries(data.views).map(([width, view]) => [width, view.runtime])), safety: Object.fromEntries(Object.entries(data.views).map(([width, view]) => [width, view.safety])), limitation: 'Observation-only diagnostic with traced wrappers; not an improvement baseline, candidate approval or performance comparison.' });
  console.log(`Diagnostic saved: ${path.relative(root, dir)}`);
} finally { server.kill(); }
