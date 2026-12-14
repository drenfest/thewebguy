const catalog = 'main > section:has(.sortable-table)';
const secondary = '.hero-actions .button-secondary';

export default {
  id: 'p01-hero-catalog-anchor-v2', page: '/services/', section: 'Hero service-selection action and catalog destination',
  problem: 'The actual continuation review and captured DOM show View Services pointing to /services/ without a fragment on the Services hub itself. Activation returns to the same page rather than revealing the service chooser. Actual reviewer message 2c47c902-6aa3-43f0-81f0-a1ab4899031b requests pointer and keyboard verification below the sticky header at all four widths.',
  change: 'Use the existing page-local Hero secondaryHref override to target a unique catalog anchor; provide a page-local scroll margin. Preserve action wording, appearance, service content and the contextual quote path.',
  expectedImprovement: 'Pointer and Enter activation both reveal the real service catalog heading below the sticky header, with exactly one valid target. Preserve the primary quote action and existing catalog/table behavior. Hash changes alone are not proof of improvement.',
  scope: `main > .hero, ${catalog}`,
  sourceFiles: ['src/routes/services/+page.svelte'],
  criteria: [
    { id: 'unique-catalog-target', description: 'The unchanged View Services label links to exactly one catalog anchor', mustFailBaseline: true },
    { id: 'pointer-reveals-catalog', description: 'Pointer activation brings the catalog heading into the visible viewport below the sticky header', mustFailBaseline: true },
    { id: 'keyboard-reveals-catalog', description: 'Enter activation brings the catalog heading into the visible viewport below the sticky header', mustFailBaseline: true }
  ],
  allowedChanges: { headings: [], links: [], images: [], metadata: [] },
  performance: { enabled: true, runs: 3, budgets: { lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 }, tbt: { relative: 0.1, absolute: 100 }, bytes: { relative: 0.02, absolute: 10240 } } },
  visualReview: true, editorialReview: true,
  async acceptance({ page, check, stateCapture }) {
    const origin = new URL(page.url()).origin;
    const link = page.locator(secondary);
    check('unique-catalog-target', await link.textContent() === 'View Services' && await link.getAttribute('href') === '#service-catalog' && await page.locator('#service-catalog').count() === 1 && await page.locator(catalog).getAttribute('id') === 'service-catalog', 'Existing label must resolve to the unique actual service-catalog section');
    for (const mode of ['pointer', 'keyboard']) {
      await page.goto(origin + '/services/', { waitUntil: 'networkidle' });
      const action = page.locator(secondary);
      if (mode === 'pointer') await action.click();
      else { await action.focus(); await page.keyboard.press('Enter'); }
      await page.waitForLoadState('networkidle');
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const actual = await page.locator(catalog).evaluate(el => {
        const h2 = el.querySelector('h2'), box = h2.getBoundingClientRect();
        const header = document.querySelector('.site-header').getBoundingClientRect();
        return { heading: h2.textContent.trim(), top: box.top, bottom: box.bottom, headerBottom: header.bottom, viewportHeight: innerHeight, hash: location.hash, scrollY };
      });
      check(`${mode}-reveals-catalog`, actual.heading === 'Choose the help closest to the actual problem' && actual.hash === '#service-catalog' && actual.top >= actual.headerBottom + 1 && actual.bottom <= actual.viewportHeight && actual.scrollY > 0, JSON.stringify(actual));
      await stateCapture(`catalog-${mode}`);
    }
    await page.goto(origin + '/services/', { waitUntil: 'networkidle' });
  },
  async regression({ page, check, fixture, safety, stateCapture }) {
    const table = page.locator('.sortable-table');
    const order = await table.locator('tbody tr').allTextContents();
    await table.getByRole('button', { name: /^Sort by Service,/ }).focus();
    await page.keyboard.press('Enter');
    check('catalog-table-keyboard-preserved', await table.locator('th').first().getAttribute('aria-sort') === 'descending' && JSON.stringify(await table.locator('tbody tr').allTextContents()) === JSON.stringify([...order].reverse()), 'Service sorting still reverses the original rows and announces its direction');
    check('accepted-specialist-content-preserved', await page.locator('main > section:has(.section-heading + .section-heading) .summary-link-card').count() === 26 && await page.locator('main').getByText('Focused guidance for this specific website problem', { exact: true }).count() === 0, 'All 26 specialist cards remain and accepted generic-copy removal survives');
    await page.locator('.hero-actions .button-primary').focus(); await page.keyboard.press('Enter');
    await page.waitForURL('**/contact/**'); await page.waitForLoadState('networkidle');
    const url = new URL(page.url());
    check('quote-context-preserved', url.pathname === '/contact/' && url.hash === '#request-form' && url.searchParams.get('source_path') === '/services/' && url.searchParams.get('source_cta') === 'Get a Free Quote', url.href);
    const form = page.locator('#request-form');
    check('quote-required-fields-preserved', await form.evaluate(el => ['name', 'email', 'details'].every(name => el.elements.namedItem(name)?.required)), 'Name, email and details remain required');
    await form.locator('button[type="submit"]').click();
    check('quote-empty-validation', safety.submissions.length === 0 && !(await form.evaluate(el => el.checkValidity())), 'Empty request sends no payload');
    await form.locator('[name="name"]').fill('Synthetic catalog navigation verification');
    await form.locator('[name="email"]').fill('qa@example.test');
    await form.locator('[name="details"]').fill('Synthetic local navigation test only; no production lead.');
    fixture.mode = 'error'; await form.locator('button[type="submit"]').click(); await form.locator('.form-status.error').waitFor();
    check('quote-error-retains-input', await form.locator('[name="email"]').inputValue() === 'qa@example.test', 'Intercepted error preserves retry input');
    await stateCapture('quote-error', form);
    fixture.mode = 'success'; await form.locator('button[type="submit"]').click(); await form.locator('.form-status.success').waitFor();
    check('quote-retry-success', safety.submissions.length === 2 && safety.submissions.every(x => x.sourcePagePath === '/services/' && x.email === 'qa@example.test') && await form.locator('button[type="submit"]').isDisabled(), 'Two intercepted payloads preserve context; successful retry locks the button');
    await stateCapture('quote-success', form);
  }
};
