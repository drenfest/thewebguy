import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { localUrl, writeJson, hash } from '../../tests/verification/core.mjs';

const season = () => `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

export const performanceProfile = {
  fixture: {
    version: 'seeded-normal-motion-v2',
    randomSeed: 42,
    v8Flag: '--js-flags=--random-seed=42',
    calendarSeason: season(),
    systemTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    motion: 'normal — seasonal animation remains enabled',
    definitionHash: hash(await readFile(import.meta.filename))
  },
  formFactor: 'mobile', throttlingMethod: 'simulate',
  screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 1, disabled: false },
  throttling: { rttMs: 150, throughputKbps: 1638.4, requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675, cpuSlowdownMultiplier: 4 },
  onlyCategories: ['performance'], disableStorageReset: false,
  blockedUrlPatterns: ['*google-analytics.com*', '*googletagmanager.com*', '*tawk.to*', '*doubleclick.net*'],
  maxWaitForLoad: 30000
};
export const median = values => {
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};
export async function measurePerformance(url, dir, runs, progress = console.log) {
  localUrl(url);
  const measurements = [];
  for (let index = 0; index < runs; index++) {
    if (season() !== performanceProfile.fixture.calendarSeason) throw new Error('Performance season changed during the controlled run');
    progress(`Lighthouse cold-cache mobile run ${index + 1}/${runs}`);
    const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: [
      '--headless', '--disable-gpu', '--no-proxy-server', '--disable-background-networking', '--disable-extensions', '--js-flags=--random-seed=42',
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost'
    ] });
    try {
      const { fixture, ...settings } = performanceProfile;
      const output = await lighthouse(url, { ...settings, port: chrome.port, output: ['json', 'html'], logLevel: 'error' });
      if (!output || output.lhr.runtimeError) throw new Error(output?.lhr.runtimeError?.message || 'Lighthouse returned no report');
      const { lhr } = output;
      const metrics = {
        lcp: lhr.audits['largest-contentful-paint'].numericValue,
        cls: lhr.audits['cumulative-layout-shift'].numericValue,
        tbt: lhr.audits['total-blocking-time'].numericValue,
        bytes: lhr.audits['total-byte-weight'].numericValue
      };
      if (Object.values(metrics).some(x => !Number.isFinite(x))) throw new Error('Lighthouse metric missing');
      measurements.push(metrics);
      await writeJson(path.join(dir, `lighthouse-${index + 1}.json`), lhr);
      await writeFile(path.join(dir, `lighthouse-${index + 1}.html`), output.report[1]);
    } finally { await chrome.kill(); }
  }
  if (season() !== performanceProfile.fixture.calendarSeason) throw new Error('Performance season changed during the controlled run');
  return { profile: performanceProfile, runs: measurements, medians: Object.fromEntries(Object.keys(measurements[0]).map(key => [key, median(measurements.map(x => x[key]))])) };
}
