import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { localUrl, writeJson } from './core.mjs';

export const performanceProfile = {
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
    progress(`Lighthouse cold-cache mobile run ${index + 1}/${runs}`);
    const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: [
      '--headless', '--disable-gpu', '--no-proxy-server', '--disable-background-networking', '--disable-extensions',
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost'
    ] });
    try {
      const output = await lighthouse(url, { ...performanceProfile, port: chrome.port, output: ['json', 'html'], logLevel: 'error' });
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
  return { profile: performanceProfile, runs: measurements, medians: Object.fromEntries(Object.keys(measurements[0]).map(key => [key, median(measurements.map(x => x[key]))])) };
}
