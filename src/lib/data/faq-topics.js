// Topic assignment also supports the tailored FAQ lists on service and article pages.
export function faqTopic(question, link = '') {
  const text = `${question} ${link}`.toLowerCase();
  if (/white.?label/.test(text)) return { topic: 'For agencies', scene: 2, caption: 'Your brand stays front and center' };
  if (/agenc|overflow/.test(text)) return { topic: 'For agencies', scene: 1, caption: 'More room for your team' };
  if (/shopify|liquid|ecommerce|woocommerce|merchant|store/.test(text)) return { topic: 'Shopify & ecommerce', scene: 5, caption: 'A smoother shopping experience' };
  if (/wordpress.*plugin/.test(text)) return { topic: 'WordPress', scene: 4, caption: 'Make your tools work together' };
  if (/plugin|api|webhook|automat|integrat/.test(text)) return { topic: 'Tools & integrations', scene: 4, caption: 'Make your tools work together' };
  if (/wordpress|elementor|theme/.test(text)) return { topic: 'WordPress', scene: 3, caption: 'Make your existing site work better' };
  if (/seo|search|schema|speed|performance|vitals|tracking|ga4|gtm|analytics|data accuracy/.test(text)) return { topic: 'Search & performance', scene: 3, caption: 'Clearer signals. A stronger website.' };
  return { topic: 'Getting started', scene: 0, caption: 'A clear next step before work begins' };
}
