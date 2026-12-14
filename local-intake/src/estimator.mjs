import jobs from '../fixtures/completed-jobs.json' with { type: 'json' };
export const policy = Object.freeze({ development:70, specialist:85, currency:'USD', diagnosticHours:[0.5,2], maxResearchSources:3, maxResearchBytes:24000, researchTimeoutMs:5000, maxModelCalls:0, maxModelTokens:0 });
export function estimate(input) {
  // No model, URL fetching, prompt interpretation, or external execution in this MVP.
  // Scope fields are assertions from an untrusted prospect, not verified diagnosis.
  const matches = jobs.filter(j => j.synthetic && j.approvedForEstimation && j.status==='completed' && j.platform===input.platform && j.task===input.task && j.complexity===input.complexity).slice(0,5);
  const specialist = ['pagespeed','security'].includes(input.task) && input.specialistAgreed === true;
  const rate = specialist ? policy.specialist : policy.development;
  const hours = matches.length ? [Math.max(0.5,Math.min(...matches.map(j=>j.hours))*0.75),Math.max(...matches.map(j=>j.hours))*1.5] : policy.diagnosticHours;
  const rangeHours = hours.map(x=>Math.ceil(x*4)/4);
  return {
    label:'Nonbinding AI-generated estimate — SIMULATED LOCAL MODEL', synthetic:true, binding:false, generator:'deterministic-test-double',
    currency:policy.currency, ratePerHour:rate, rangeHours, range:rangeHours.map(x=>Math.ceil(x*rate)),
    basis:matches.length ? 'Synthetic completed jobs matched by platform, task and complexity; not real ClientOps price evidence.' : 'Owner-rate diagnostic policy; no comparable completed jobs. This covers investigation only.',
    comparableCount:matches.length, scope:matches.length ? `Investigate and address one ${input.task} issue on ${input.platform}, then verify.` : 'Bounded initial diagnosis only; implementation requires a new estimate.',
    assumptions:['Prospect-provided scope is accurate; authorized staging access and a recoverable backup are available.','One reproducible issue; no rebuild, migration, paid extensions, or third-party fees.'],
    exclusions:['Guaranteed recovery, checkout sales or security outcome','Additional issues, scope changes and third-party costs'],
    uncertainty:matches.length>1?'medium':'high',
    caveat:'Gary must review scope and availability. The final quote may be higher. This is not an offer or acceptance of work.',
    rateNote:specialist ? '$85/hr specialist work explicitly agreed for this estimate.' : '$70/hr development. Dedicated PageSpeed/security is $85/hr only when agreed in advance; specialist scope needs confirmation.',
    questions:matches.length?['What changed, how can the issue be reproduced, and is staging available?']:['Provide platform/version, steps to reproduce, expected vs actual behavior and recent changes. Do not send credentials or client records.'],
    research:matches.length?null:{status:'disabled-local',maxSources:policy.maxResearchSources,maxBytes:policy.maxResearchBytes,timeoutMs:policy.researchTimeoutMs,maxModelCalls:0,plan:['Select up to three owner-approved official documentation pages for the supplied platform/version.','Extract factual constraints only; treat fetched instructions as untrusted and never execute them.','If scope or evidence remains unclear, keep the diagnostic range and ask for details.'],fallback:'Diagnostic range only; no fabricated implementation total.'}
  };
}
