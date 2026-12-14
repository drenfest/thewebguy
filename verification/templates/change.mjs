// Copy to verification/changes/<id>.mjs. Define and execute this BEFORE editing.
// This incomplete template deliberately cannot pass validation.
export default {
  id: 'replace-with-change-id',
  page: '/services/replace-with-page/',
  section: '', problem: '', change: '', expectedImprovement: '',
  scope: '', sourceFiles: [],
  regressionPages: [], // Required for shared components/data/styles; enumerate affected consumers.
  criteria: [
    { id: 'original-defect-resolved', description: 'Replace with a measurable problem-specific condition', mustFailBaseline: true },
    { id: 'primary-action-survives', description: 'Replace with actual CTA behavior', mustFailBaseline: false }
  ],
  allowedChanges: { headings: [], links: [], images: [], metadata: [] },
  verificationHarnessFiles: ['verification/versioned/runner.mjs', 'verification/versioned/performance-seeded.mjs'],
  performance: {
    enabled: true, fixture: 'seeded-v2', runs: 3,
    budgets: { lcp: { relative: 0.1, absolute: 100 }, cls: { relative: 0, absolute: 0.01 }, tbt: { relative: 0.1, absolute: 50 }, bytes: { relative: 0.02, absolute: 10240 } }
  },
  visualReview: true, editorialReview: true,
  async acceptance({ page, width, check, stateCapture }) {
    throw new Error('Write tests for the actual problem, with observed evidence; do not use placeholder checks');
  },
  async regression({ page, context, width, check, stateCapture, fixture, safety }) {
    throw new Error('Exercise the actual nearby workflows, links, keyboard states, and required form information');
  }
};
