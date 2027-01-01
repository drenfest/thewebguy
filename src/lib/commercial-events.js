// @ts-check
import { category, routeSignal, safeStorage, stage } from "./commercial.js";

/** @typedef {'journey_entry'|'journey_qualified'|'journey_engaged'|'journey_inquiry'|'cta_seen_click'|'cta_seen_lead'|'page_view'|'section_view'|'scroll_depth'|'faq_open'|'faq_question_asked'|'faq_question_rejected'|'site_search'|'site_search_result_click'|'internal_link_click'|'outbound_link_click'|'contact_intent'|'cta_click'|'cta_impression'|'cta_interaction'|'cta_lead'|'button_click'|'form_submit_click'|'form_field_focus'|'contact_event'|'contact_form_start'|'contact_form_select'|'contact_form_submit'|'contact_form_success'|'contact_form_error'|'contact_form_abandon'|'generate_lead'|'live_chat_event'|'exit_intent_prompt_view'|'exit_intent_prompt_close'|'exit_intent_feedback'|'commercial_stage'|'service_interest'|'funnel_step'|'active_read'|'page_exit'|'traffic_segment'|'return_visit'|'pricing_interaction'|'work_example_view'|'page_transition'} EventName */
/** @typedef {Record<string, string|number|boolean|null|undefined>} Parameters */
/** @typedef {(name:EventName, params:Parameters)=>void} Emit */

const sessionKey = "twg.commercial.v1";
const firstKey = "twg.first.v1";
const timeout = 30 * 60 * 1000;
/** @typedef {{channel:string, path:string, host:string, source:string, medium:string, campaign?:string, click?:string}} Touch
 * @typedef {{first:Touch, touch:Touch, last:number, returning:boolean, score:number, signals:string[], actions:string[], converted:boolean, service:string, cta?:Parameters}} Session */
/** @type {Session|undefined} */
let state;
/** @type {string|undefined} */
let previous;
let pageKeys = new Set();
let counts = new Map();

/** @param {'localStorage'|'sessionStorage'} storage @param {string} key */
function read(storage, key) {
  try { return JSON.parse(safeStorage(storage, "getItem", key) || "null"); }
  catch { return null; }
}

export function allowed() {
  return typeof window !== "undefined" && !Reflect.get(window.navigator || {}, "globalPrivacyControl") &&
    safeStorage("localStorage", "getItem", "twg.analytics") === "yes";
}

export function clearHistory() {
  state = undefined;
  previous = undefined;
  pageKeys.clear();
  counts.clear();
  safeStorage("localStorage", "removeItem", firstKey);
  safeStorage("sessionStorage", "removeItem", sessionKey);
}

/** @param {Touch} touch */
export function visit(touch) {
  const now = Date.now();
  const saved = state || read("sessionStorage", sessionKey);
  if (!saved?.touch?.path || !Array.isArray(saved.signals) || !Array.isArray(saved.actions) ||
      !Number.isFinite(saved.last) || now - saved.last >= timeout) {
    const first = read("localStorage", firstKey);
    const returning = Boolean(first?.touch?.path && first.expires > now);
    state = {
      first: returning ? first.touch : touch, returning: Boolean(returning),
      touch, last: now, score: returning ? 1 : 0, signals: [], actions: [],
      converted: false, service: "general"
    };
    if (!returning) safeStorage("localStorage", "setItem", firstKey, JSON.stringify({ touch, expires: now + 90 * 86400000 }));
  } else state = saved;
  save();
  return state;
}

function save() {
  if (!state) return;
  state.last = Date.now();
  safeStorage("sessionStorage", "setItem", sessionKey, JSON.stringify(state));
}

export function snapshot() {
  if (!allowed() || !state || Date.now() - state.last >= timeout) return undefined;
  return {
    first: state.first, session: state.touch, service: state.service,
    cta: state.cta, consent: true
  };
}

/** @param {Emit} emit @param {EventName} event */
export function journey(emit, event) {
  if (!state) return;
  milestone(emit, event, { entry_path: state.touch.path, entry_channel: state.touch.channel });
}

export function flags() {
  return state ? {
    service_category: state.service, intent_stage: stage(state.score, state.converted),
    intent_points: state.score, return_visit: Number(state.returning)
  } : {};
}

/** @param {string} key */
export function once(key) {
  if (pageKeys.has(key)) return false;
  pageKeys.add(key);
  return true;
}

/** @param {Emit} emit @param {EventName} name @param {Parameters} params */
function milestone(emit, name, params) {
  if (!state) return;
  const key = [name, params.intent_stage, params.funnel_step, params.funnel_channel,
    params.service_category, params.traffic_segment].join("|");
  if (state.actions.includes(key) || state.actions.length >= 100) return;
  state.actions.push(key);
  emit(name, params);
}

/** @param {Emit} emit @param {string} key @param {number} weight */
export function signal(emit, key, weight, service = "general") {
  if (!state) return;
  if (service !== "general") {
    state.service = service;
    milestone(emit, "service_interest", { service_category: service });
    save();
  }
  if (state.signals.includes(key)) return;
  state.signals.push(key);
  state.score += weight;
  if (key === "lead") {
    state.converted = true;
    journey(emit, "journey_qualified");
  }
  const level = stage(state.score, state.converted);
  if (level === "high_intent") journey(emit, "journey_qualified");
  milestone(emit, "commercial_stage", { intent_stage: level });
  if (level === "high_intent") {
    milestone(emit, "traffic_segment", { traffic_segment: "high_intent" });
    if (state.returning) milestone(emit, "traffic_segment", { traffic_segment: "returning_prospect" });
  }
  save();
}

/** @param {Emit} emit @param {string} channel @param {string} stepName */
export function step(emit, channel, stepName) {
  if (!state) return;
  milestone(emit, "funnel_step", { funnel_channel: channel, funnel_step: stepName });
  save();
}

/** @param {Emit} emit @param {string} path @param {string} segment */
export function arrival(emit, path, segment) {
  if (!state) return;
  pageKeys.clear();
  counts.clear();
  const kind = routeSignal(path);
  const service = category(path);
  const channel = service === "agency" || service === "white_label" ? "agency" : "all";
  journey(emit, "journey_entry");
  signal(emit, "arrival", 0);
  step(emit, "all", "arrival");
  milestone(emit, "traffic_segment", { traffic_segment: segment });
  if (state.returning) milestone(emit, "return_visit", {});
  if (previous) emit("page_transition", { from_path: previous, to_path: path });
  previous = path;
  if (kind === "service") {
    signal(emit, "service", 2, service);
    step(emit, channel, "service_discovery");
  } else if (kind === "pricing") {
    signal(emit, "pricing", 3);
    emit("pricing_interaction", { pricing_action: "view" });
    step(emit, "all", "pricing");
  } else if (kind === "proof") {
    signal(emit, "proof", 1, service);
    emit("work_example_view", { example_type: path.split("/")[1] });
  }
  save();
}

/** @param {EventName} name @param {Parameters} params */
export function acceptEvent(name, params) {
  const key = [name, params.form_id, params.chat_action, params.field_name, params.faq_question,
    params.cta_id, params.destination_path, params.button_area, params.button_text, params.contact_action].join("|");
  const max = name === "live_chat_event" || name === "form_field_focus" ? 1 : name === "site_search" ? 5 : 3;
  if (!/click$|^contact_intent$|^form_field_focus$|^faq_open$|^site_search|^contact_form_select$|^live_chat_event$/.test(name)) return true;
  const count = counts.get(key) || 0;
  if (count >= max) return false;
  counts.set(key, count + 1);
  return true;
}

export function hasSeen(id = "") {
  return pageKeys.has("seen:" + id);
}

/** @param {Parameters} cta */
export function rememberCta(cta) {
  if (!state) return;
  state.cta = cta;
  save();
}

/** @param {HTMLElement} element @param {string} area @param {string} path */
export function ctaContext(element, area, path) {
  const href = element.getAttribute("href") || "";
  if (href && /^(javascript|data|blob):/i.test(href.trim())) return;
  if (!href && !element.matches("form.contact-form button[type=submit],.live-chat-preview-button,[data-cta-id],[data-cta-type]")) return;
  let url;
  try { url = new URL(href, window.location.href); } catch { return; }
  const section = element.closest("section, header, footer, nav, form");
  const placement = /^[a-z_]+$/.test(area) ? area : "content";
  const target = url.origin === window.location.origin
    ? url.pathname.split("/").filter(Boolean).slice(0, 2).join("-") || "home"
    : "external";
  let type = element.dataset.ctaType;
  if (!type) {
    if (url.protocol === "tel:") type = "phone";
    else if (url.protocol === "mailto:") type = "email";
    else if (element.matches(".live-chat-preview-button")) type = "chat";
    else if (/calendly\.com$|cal\.com$/.test(url.hostname) || /^\/(book|schedule)\//.test(url.pathname)) type = "appointment";
    else if (element.matches("form.contact-form button[type=submit]")) type = "submit";
    else if (url.origin === window.location.origin && (/^\/contact\/?$/.test(url.pathname) || url.hash === "#request-form")) type = "contact";
    else if (/quote|estimate|inquiry/.test(url.hash) || /^\/rate\/?$/.test(url.pathname)) type = "estimate";
    else if (element.matches(".button,.cta-animated,.cta-button,.btn,[data-cta-id],.hero-actions a,.footer-cta a,.cta-band a")) type = "explore";
    else return;
  }
  const sectionId = section?.id || (section ? section.tagName.toLowerCase() + "-" + Array.from(document.querySelectorAll(section.tagName)).indexOf(section) : "page");
  const destination = ["tel:", "mailto:"].includes(url.protocol) ? type : target;
  const id = element.dataset.ctaId || [placement, sectionId, type, destination].join("-");
  return {
    cta_id: id.replace(/[^a-z0-9_-]/gi, "_").slice(0, 95),
    cta_type: type, cta_placement: placement, cta_section: sectionId,
    cta_page: path, service_category: category(path) === "general" ? state?.service || "general" : category(path)
  };
}
