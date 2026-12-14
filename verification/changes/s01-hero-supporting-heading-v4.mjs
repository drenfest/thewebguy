import { execFileSync } from 'node:child_process';
import { cleanEnv, root } from '../../tests/verification/core.mjs';

export default {
  id: 's01-hero-supporting-heading-v4',
  page: '/services/contact-form-not-working-wordpress/',
  section: 'S01.HERO — supporting project-card heading',
  problem: 'Before editing, computed styles at 360/390/768/1440px show the supporting title at 40/40/40/70.4px versus the main H1 at 32.8/32.8/36.096/67.68px. The supporting message visually competes with the actual service title. Current-condition captures are in verification-evidence/audits/-services-contact-form-not-working-wordpress-/2026-10-14T05-18-34.054Z.',
  change: 'Set a smaller optional supporting-title scale for S01 only; retain the project card, typography family, image, all copy, links, capability navigation, tags and proof bullets.',
  expectedImprovement: 'The service H1 has at least 1.5 times the supporting title font size at all four widths, while the supporting title stays at least 20px and remains fully readable. Independent visual review must establish whether the focal point and composition improved.',
  scope: '.hero',
  sourceFiles: ['src/lib/components/Hero.svelte', 'src/routes/services/[slug]/+page.svelte'],
  // Default-card and custom-panel consumers; sitemap checks also cover every public route.
  regressionPages: ['/', '/contact/', '/services/api-integrations/'],
  criteria: [
    { id: 'service-title-dominates', description: 'H1 font size is at least 1.5 times the supporting card title', mustFailBaseline: true },
    { id: 'supporting-message-readable', description: 'Supporting title is at least 20px, fully visible and preserves the original wording', mustFailBaseline: false },
    { id: 'branded-card-intact', description: 'Image, tags, proof bullets, quote link and capability navigation are retained', mustFailBaseline: false }
  ],
  allowedChanges: { headings: [], links: [], images: [], metadata: [] },
  performance: { enabled: true, runs: 3, budgets: {
    lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 },
    tbt: { relative: 0.1, absolute: 100 }, bytes: { relative: 0.02, absolute: 10240 }
  } },
  visualReview: true, editorialReview: true,
  async acceptance({ page, check }) {
    const metrics = await page.evaluate(() => {
      const h1 = document.querySelector('.hero h1'), title = document.querySelector('.hero .rate-badge strong');
      const h1Style = getComputedStyle(h1), titleStyle = getComputedStyle(title), box = title.getBoundingClientRect(), panel = title.closest('.hero-panel').getBoundingClientRect();
      return { h1: parseFloat(h1Style.fontSize), supporting: parseFloat(titleStyle.fontSize), text: title.textContent.trim(), fontFamily: titleStyle.fontFamily, serviceHeadingVisible: h1.getBoundingClientRect().top >= (document.querySelector('header')?.getBoundingClientRect().bottom || 0) && h1.getBoundingClientRect().bottom <= window.innerHeight, fullyVisible: box.left >= panel.left && box.right <= panel.right && box.height > 0 && title.scrollWidth <= title.clientWidth + 1 };
    });
    check('service-title-dominates', metrics.serviceHeadingVisible && metrics.h1 >= metrics.supporting * 1.5, JSON.stringify(metrics));
    check('supporting-message-readable', metrics.supporting >= 20 && metrics.fullyVisible && metrics.text === 'Let’s find where the inquiry stops', JSON.stringify(metrics));
    const brand = await page.evaluate(() => ({
      image: Array.from(document.querySelectorAll('.hero-panel img')).some(el => el.complete && el.naturalWidth > 0),
      tags: document.querySelectorAll('.hero-panel-tags span').length,
      proof: document.querySelectorAll('.hero-proof li').length,
      capabilities: document.querySelectorAll('.hero .cred-strip a').length,
      cardQuote: document.querySelector('.hero-panel-cta')?.textContent.trim(),
      message: document.querySelector('.hero-panel > p')?.textContent.trim()
    }));
    check('branded-card-intact', brand.image && brand.tags === 3 && brand.proof === 3 && brand.capabilities === 6 && /Form Repair Quote/i.test(brand.cardQuote) && /Send the form URL and describe the failure/.test(brand.message), JSON.stringify(brand));
  },
  async regression({ page, width, origin, check, stateCapture, fixture, safety }) {
    const proofHref = await page.locator('.hero-actions .button-secondary').getAttribute('href');
    await page.locator('.hero-actions .button-secondary').click();
    check('proof-anchor-functional', new URL(page.url()).hash === '#form-fix-examples' && await page.locator('#form-fix-examples').count() === 1, proofHref);
    const summary = page.locator('.faq-list details summary').first();
    await summary.focus(); await page.keyboard.press('Enter');
    check('faq-keyboard-open', await summary.evaluate(el => el.parentElement.open), 'First FAQ opens with Enter');
    await stateCapture('faq-expanded', page.locator('.faq-list').first()); await page.keyboard.press('Enter');
    check('faq-keyboard-close', !(await summary.evaluate(el => el.parentElement.open)), 'First FAQ closes with Enter');
    const primary = page.locator('.hero-actions .button-primary');
    await primary.focus(); await page.keyboard.press('Enter');
    await page.waitForURL('**/contact/**');
    await page.locator('#request-form').waitFor({ state: 'visible' });
    const url = new URL(page.url());
    check('primary-cta-keyboard-and-context', url.pathname === '/contact/' && url.hash === '#request-form' && url.searchParams.get('source_path') === '/services/contact-form-not-working-wordpress/' && url.searchParams.get('source_cta') === 'Get a Form Repair Quote', url.href);
    const form = page.locator('#request-form');
    const fields = await form.evaluate(el => Array.from(el.elements).filter(e => e.required).map(e => e.name));
    check('required-information-preserved', ['name', 'email', 'details'].every(name => fields.includes(name)), JSON.stringify(fields));
    check('no-assumed-service-or-message', await form.locator('[name="details"]').inputValue() === '' && await form.locator('[name="service"]').inputValue() === '', 'Visitor still supplies the message and optional service choice');
    await form.locator('button[type="submit"]').click();
    check('empty-form-validation', safety.submissions.length === 0 && !(await form.evaluate(el => el.checkValidity())), `${safety.submissions.length} fixture requests; required fields prevent empty submission`);
    await form.locator('[name="name"]').fill('Synthetic verification visitor');
    await form.locator('[name="email"]').fill('qa@example.test');
    await form.locator('[name="details"]').fill('Synthetic form-repair verification only. No customer or production lead.');
    fixture.mode = 'error'; await form.locator('button[type="submit"]').click();
    await form.locator('.form-status.error').waitFor();
    check('form-error-retains-input', await form.locator('[name="email"]').inputValue() === 'qa@example.test', 'Delivery error keeps the visitor input and enables retry');
    await stateCapture('form-error', form);
    fixture.mode = 'success'; await form.locator('button[type="submit"]').click();
    await form.locator('.form-status.success').waitFor();
    check('mocked-submit-success-and-context', safety.submissions.length === 2 && safety.submissions.every(x => x.sourcePagePath === '/services/contact-form-not-working-wordpress/' && x.email === 'qa@example.test') && await form.locator('button[type="submit"]').isDisabled(), `${safety.submissions.length} intercepted fixture requests; success locks resubmission; source context retained`);
    await stateCapture('form-success', form);
    if (width === 1440) {
      try {
        const output = execFileSync(process.execPath, ['scripts/verify-quote-routes.mjs', origin], { cwd: root, env: cleanEnv(), encoding: 'utf8', timeout: 120000, windowsHide: true });
        check('full-sitemap-seo-and-links', true, output.trim());
      } catch (error) { check('full-sitemap-seo-and-links', false, String(error.stdout || error.message)); }
    }
  }
};
