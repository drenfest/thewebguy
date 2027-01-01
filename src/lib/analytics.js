import { browser } from "$app/environment";
import { env } from "$env/dynamic/public";

import { acquisition, campaignCode, category, formChannel, safePath, safeStorage, trafficSegment } from "./commercial.js";
import { acceptEvent, allowed, arrival, clearHistory, ctaContext, flags, hasSeen, journey, once, rememberCta, signal, snapshot, step, visit } from "./commercial-events.js";

export const gaMeasurementId = (env.PUBLIC_GA_MEASUREMENT_ID || "").trim();
export const gaScriptSrc = gaMeasurementId ? `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}` : "";

const scrollThresholds = [25, 50, 75, 90];
const trackedScrollDepths = new Set();
const viewedSections = new Set();
const journeyStorageKey = "theWebGuyJourney";
const attributionStorageKey = "theWebGuyAttribution";
const maxJourneyItems = 30;
let currentPageMeta = {};
let initialized = false;
let scriptLoadPromise;

function cleanPath(pathname = "/") {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function titleFromSlug(slug = "") {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function routeMeta(pathname = "/") {
  const path = cleanPath(pathname);
  const segments = path.split("/").filter(Boolean);
  const root = segments[0] || "home";
  const slug = segments[1] || "";
  const topic = slug ? titleFromSlug(slug) : titleFromSlug(root);

  if (path === "/") {
    return {
      page_type: "home",
      content_group: "Home",
      page_topic: "Contract web support",
      conversion_stage: "discovery"
    };
  }

  if (root === "services") {
    return {
      page_type: slug ? "service_detail" : "service_hub",
      content_group: "Services",
      page_topic: slug ? topic : "Web services",
      service_slug: slug || "hub",
      conversion_stage: slug ? "service_evaluation" : "service_discovery"
    };
  }

  if (["ai-development", "ai-development-oversight"].includes(root)) {
    return {
      page_type: slug ? "ai_service_detail" : "ai_service_hub",
      content_group: "AI Development",
      page_topic: slug ? topic : "AI Development Oversight",
      service_slug: slug || "ai-development",
      conversion_stage: slug ? "service_evaluation" : "service_discovery"
    };
  }

  if (root === "skills") {
    return {
      page_type: slug ? "skill_detail" : "skill_hub",
      content_group: "Skills",
      page_topic: slug ? topic : "Core skills",
      skill_slug: slug || "hub",
      conversion_stage: "technical_fit"
    };
  }

  if (root === "locations") {
    return {
      page_type: slug ? "location_detail" : "location_hub",
      content_group: "Locations",
      page_topic: slug ? topic : "Service area",
      location_slug: slug || "hub",
      conversion_stage: "local_fit"
    };
  }

  if (root === "blog") {
    return {
      page_type: slug ? "blog_post" : "blog_hub",
      content_group: "Blog",
      page_topic: slug ? topic : "Troubleshooting notes",
      blog_slug: slug || "hub",
      conversion_stage: slug ? "education" : "content_discovery"
    };
  }

  const singlePages = {
    contact: ["contact", "Contact", "Request form", "lead_capture"],
    rate: ["quote_process", "Quotes", "How quotes work", "service_evaluation"],
    faq: ["faq", "FAQ", "Questions before hiring", "objection_handling"],
    about: ["about", "About", "Background and fit", "trust_building"]
  };

  if (singlePages[root]) {
    const [page_type, content_group, page_topic, conversion_stage] = singlePages[root];
    return { page_type, content_group, page_topic, conversion_stage };
  }

  return {
    page_type: "other",
    content_group: titleFromSlug(root),
    page_topic: topic || "Other",
    conversion_stage: "unknown"
  };
}

function stringValue(value, maxLength = 120) {
  if (value === undefined || value === null) return undefined;
  const text = String(value).replace(/\s+/g, " ").trim();
  if (!text) return undefined;
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}...` : text;
}

function cleanHostname(hostname = "") {
  return hostname.replace(/^www\./, "").toLowerCase();
}

function campaignContext(url) {
  const campaignParams = {
    utm_source: "session_utm_source",
    utm_medium: "session_utm_medium",
    utm_campaign: "session_utm_campaign",
    utm_term: "session_utm_term",
    utm_content: "session_utm_content"
  };

  return Object.fromEntries(
    Object.entries(campaignParams)
      .map(([param, key]) => [key, campaignCode(url.searchParams.get(param))])
      .filter(([, value]) => Boolean(value))
  );
}

function externalHost(referrer) {
  try {
    const host = cleanHostname(new URL(referrer).hostname);
    return host !== cleanHostname(window.location.hostname) && /^[a-z0-9.-]+$/.test(host) ? host : "";
  } catch { return ""; }
}

export function refreshAttribution(url = browser ? window.location.href : "") {
  if (!analyticsEnabled()) return {};
  const parsed = new URL(url, window.location.origin);
  const campaign = campaignContext(parsed);
  const click = ["gclid", "gbraid", "wbraid", "msclkid"].find(key => parsed.searchParams.has(key));
  const host = externalHost(document.referrer);
  const channel = acquisition(campaign.session_utm_medium, campaign.session_utm_source, campaign.session_utm_campaign, host, Boolean(click));
  const path = safePath(parsed.pathname);
  const { first, touch } = visit({
    channel, path, host, source: campaign.session_utm_source || host || (click ? click : "direct"),
    medium: campaign.session_utm_medium || channel, campaign: campaign.session_utm_campaign, click, ...campaign
  });
  const landing = routeMeta(touch.path);
  return {
    landing_page_path: touch.path, landing_page_type: landing.page_type, landing_page_topic: landing.page_topic,
    session_has_utm: Number(Boolean(touch.session_utm_source || touch.session_utm_medium || touch.campaign)),
    session_has_paid_click_id: Number(Boolean(touch.click)), session_paid_click_type: touch.click,
    session_referrer_host: touch.host, session_referrer_type: touch.channel,
    session_channel: touch.channel, first_channel: first.channel, first_source: first.source,
    first_medium: first.medium, first_campaign: first.campaign, first_landing: first.path,
    ...Object.fromEntries(Object.entries(touch).filter(([key]) => key.startsWith("session_utm_")))
  };
}

const privateParams = new Set([
  "email", "name", "message", "details", "phone", "client_id", "user_id", "receipt", "submission_id",
  "search_term", "faq_question_text", "chat_error", "error_message", "chat_agent_name",
  "selected_value", "source_page_title", "selected_location", "source_cta",
  "journey_page_flow", "journey_section_flow", "destination_hash", "search_result_url"
]);

function sanitizeParams(params = {}) {
  const clean = {};
  for (const [key, value] of Object.entries(params)) {
    if (Object.keys(clean).length >= 25) break;
    if (privateParams.has(key) || !/^[a-z][a-z0-9_]{0,39}$/.test(key)) continue;
    if (typeof value === "boolean") clean[key] = Number(value);
    else if (Number.isFinite(value)) clean[key] = value;
    else if (typeof value === "string" && value && !/@|%40|\b\d{7,}|(?:\d[ .()-]*){10}|(?:https?:\/\/)?\S+\?[^\s]*=/i.test(value)) {
      clean[key] = stringValue(value, key === "page_location" || key === "page_referrer" ? 420 : 100);
    }
  }
  return clean;
}

function activePageMeta() {
  if (Object.keys(currentPageMeta).length) return currentPageMeta;
  if (!browser) return {};
  currentPageMeta = routeMeta(window.location.pathname);
  return currentPageMeta;
}

export function analyticsEnabled() {
  return browser && Boolean(gaMeasurementId) && allowed();
}

export function initGoogleAnalytics() {
  if (!analyticsEnabled()) return false;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  if (!initialized && window.__theWebGuyGaInitialized) {
    initialized = true;
  }

  if (!initialized) {
    initialized = true;
    window.__theWebGuyGaInitialized = true;
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("js", new Date());
    window.gtag("config", gaMeasurementId, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: locationForReporting(), page_referrer: referrerForReporting()
    });
  }

  return true;
}

export function loadGoogleAnalyticsScript() {
  if (!analyticsEnabled() || !initGoogleAnalytics()) return Promise.resolve(false);
  if (!gaScriptSrc) return Promise.resolve(false);

  const existingScript = document.getElementById("the-web-guy-gtag");
  if (existingScript) return scriptLoadPromise || Promise.resolve(true);

  scriptLoadPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.id = "the-web-guy-gtag";
    script.async = true;
    script.src = gaScriptSrc;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.append(script);
  });

  return scriptLoadPromise;
}

let previousLocation = "";
let currentPath = "";
const receipts = new Set();

export function setAnalyticsPermission(granted) {
  safeStorage("localStorage", "setItem", "twg.analytics", granted ? "yes" : "no");
  window["ga-disable-" + gaMeasurementId] = !granted;
  if (granted) {
    if (initialized) window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  clearHistory();
  safeStorage("sessionStorage", "removeItem", journeyStorageKey);
  safeStorage("sessionStorage", "removeItem", attributionStorageKey);
  previousLocation = currentPath = "";
  receipts.clear();
}

function locationForReporting() {
  return window.location.origin + safePath(window.location.pathname);
}

function referrerForReporting() {
  if (previousLocation) return previousLocation;
  const domain = externalHost(document.referrer);
  return domain ? "https://" + domain + "/" : "";
}

/** @type {import("./commercial-events.js").Emit} */
function emit(name, params) {
  if (!analyticsEnabled()) return;
  const touch = refreshAttribution();
  const { page_type, content_group, conversion_stage } = activePageMeta();
  window.gtag("event", name, sanitizeParams({
    ...flags(), ...params, page_location: locationForReporting(), page_referrer: referrerForReporting(),
    source_page_path: safePath(params.source_page_path || window.location.pathname),
    page_type, content_group, conversion_stage, session_channel: touch.session_channel,
    landing_page_path: touch.landing_page_path, landing_page_type: touch.landing_page_type,
    session_utm_campaign: touch.session_utm_campaign, session_utm_source: touch.session_utm_source,
    session_utm_medium: touch.session_utm_medium, session_referrer_type: touch.session_referrer_type
  }));
}

/** @param {import("./commercial-events.js").EventName} eventName
 *  @param {import("./commercial-events.js").Parameters} params */
export function trackEvent(eventName, params = {}) {
  if (!analyticsEnabled()) return;
  if (!acceptEvent(eventName, params)) return;
  initGoogleAnalytics();
  refreshAttribution();
  if (eventName === "generate_lead") return;
  if (eventName === "contact_form_select") {
    signal(emit, "selection", 1, category(params.selected_value));
    params = { ...params, service_category: category(params.selected_value) };
  }
  if (eventName === "site_search") {
    params = { search_term_length: params.search_term_length, search_results_count: params.search_results_count, search_category: category(params.search_term) };
  }
  if (eventName === "live_chat_event") {
    const action = params.chat_action;
    if (["maximized", "custom_intake_submitted", "started", "visitor_message", "offline_form_submitted"].includes(action)) {
      signal(emit, "contact", 4);
      step(emit, "chat", action === "maximized" ? "intent" : action);
    }
  }
  if (eventName === "contact_form_start" || eventName === "contact_form_submit") {
    const channel = formChannel(params.selected_service, params.work_type, params.source_cta);
    params = { ...params, funnel_channel: channel };
    signal(emit, "form", 5, category(params.selected_service));
    step(emit, channel, "intent");
    step(emit, channel, "start");
    if (eventName === "contact_form_submit") {
      step(emit, channel, "submit");
    }
  }
  if (eventName === "form_field_focus" && params.funnel_channel) step(emit, params.funnel_channel, "progress");
  if (eventName === "contact_form_error") step(emit, formChannel(params.selected_service, params.work_type, params.source_cta), "error");
  if (eventName === "contact_form_abandon") step(emit, formChannel(params.selected_service, params.work_type, params.source_cta), "abandon");
  if (eventName === "section_view" && /pricing|hourly rate|how much|what it costs/i.test(params.section_name) && once("pricing")) {
    signal(emit, "pricing", 3);
    emit("pricing_interaction", { pricing_action: "section" });
    step(emit, "all", "pricing");
  }
  emit(eventName, params);
}

export function inquiryAttribution(service, work, source) {
  const context = snapshot();
  if (!context) return;
  const channel = formChannel(service, work, source);
  return { ...context, channel, service: category(service) === "general" ? context.service : category(service) };
}

export function verifiedInquiry(result, params, context) {
  if (!result?.ok || !["gmail-api-email", "smtp-email"].includes(result.mode)) return;
  if (result.clientOps === "duplicate" || !analyticsEnabled()) return;
  const receipt = result.receipt;
  if (!receipt || receipts.has(receipt)) return;
  receipts.add(receipt);
  const channel = context?.channel || "contact";
  signal(emit, "lead", 0);
  journey(emit, "journey_inquiry");
  step(emit, channel, "inquiry");
  const details = { funnel_channel: channel, form_id: params.form_id, source_page_path: safePath(params.source_page_path), service_category: context?.service || "general" };
  emit("generate_lead", details);
  if (context?.cta && once("attributed:" + context.cta.cta_page + ":" + context.cta.cta_id)) {
    emit("cta_lead", { ...context.cta, funnel_channel: channel });
    if (context.cta.had_impression) emit("cta_seen_lead", context.cta);
  }
}

export function trackPageView(url = window.location.href, pageTitle = document.title) {
  if (!analyticsEnabled()) return false;
  const parsedUrl = new URL(url, window.location.origin);
  const path = safePath(parsedUrl.pathname);
  if (path === currentPath) return false;
  currentPath = path;
  initGoogleAnalytics();
  resetScrollTracking();
  currentPageMeta = routeMeta(path);
  const attribution = refreshAttribution(parsedUrl.href);
  recordJourneyItem({ type: "page", label: currentPageMeta.page_topic, path });
  const location = locationForReporting();
  const referrer = referrerForReporting();
  const campaign = campaignContext(parsedUrl);
  const pageParams = sanitizeParams({
    page_location: location, page_referrer: referrer, page_title: pageTitle, page_path: path,
    campaign_source: campaign.session_utm_source, campaign_medium: campaign.session_utm_medium,
    campaign_name: campaign.session_utm_campaign, campaign_term: campaign.session_utm_term,
    campaign_content: campaign.session_utm_content, ...currentPageMeta, session_channel: attribution.session_channel, first_channel: attribution.first_channel, ...attribution
  });
  window.gtag("event", "page_view", pageParams);
  previousLocation = location;
  const host = window.location.hostname;
  const segment = trafficSegment(host, window.navigator?.userAgent, window.navigator?.webdriver, safeStorage("localStorage","getItem","twg.staff") === "yes");
  arrival(emit, path, segment);
  return true;
}

function readJourney() {
  if (!analyticsEnabled()) return [];
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(journeyStorageKey) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function writeJourney(items) {
  if (!analyticsEnabled()) return;
  safeStorage("sessionStorage", "setItem", journeyStorageKey, JSON.stringify(items.slice(-maxJourneyItems)));
}

function recordJourneyItem(item) {
  const journey = readJourney();
  const key = `${item.type}:${item.path || ""}:${item.label || ""}`;
  const last = journey[journey.length - 1];
  if (`${last?.type}:${last?.path || ""}:${last?.label || ""}` !== key) {
    journey.push({ ...item, at: Date.now() });
    writeJourney(journey);
  }
}

export function journeySnapshot() {
  if (!analyticsEnabled()) return {};
  const journey = readJourney();
  const pages = journey.filter((item) => item.type === "page").map((item) => `${item.label} (${item.path})`);
  const sections = journey.filter((item) => item.type === "section").map((item) => `${item.label} (${item.path})`);

  return {
    journey_page_count: pages.length,
    journey_section_count: sections.length,
    journey_page_flow: pages.join(" > "),
    journey_section_flow: sections.join(" > ")
  };
}

function areaName(element) {
  const area = element.closest(
    ".hero-actions, .cred-strip, .breadcrumb-nav, .breadcrumbs, .service-nav, .topical-links, .contextual-support, .internal-link-copy, .faq-list, .footer-cta, .footer, .site-header, .contact-form, .cta-band, .card, .topic-link, .topical-link-list, .mega-menu, .mobile-nav-drawer, section, nav, header, footer, form"
  );

  if (!area) return "unknown";
  if (area.classList.contains("hero-actions")) return "hero_cta";
  if (area.classList.contains("cred-strip")) return "hero_capability_links";
  if (area.classList.contains("breadcrumbs") || area.classList.contains("breadcrumb-nav")) return "breadcrumbs";
  if (area.classList.contains("service-nav")) return "service_nav";
  if (area.classList.contains("mega-menu")) return "mega_menu";
  if (area.classList.contains("mobile-nav-drawer")) return "mobile_navigation";
  if (area.classList.contains("topical-links")) return "topical_links";
  if (area.classList.contains("contextual-support")) return "contextual_support";
  if (area.classList.contains("internal-link-copy")) return "body_copy";
  if (area.classList.contains("card")) return "card";
  if (area.classList.contains("topic-link") || area.classList.contains("topical-link-list")) return "card_or_topic_link";
  if (area.classList.contains("faq-list")) return "faq";
  if (area.classList.contains("footer-cta")) return "footer_cta";
  if (area.classList.contains("footer")) return "footer";
  if (area.classList.contains("site-header")) return "header";
  if (area.classList.contains("contact-form")) return "contact_form";
  if (area.classList.contains("cta-band")) return "cta_band";
  if (area.tagName === "HEADER") return "header";
  if (area.tagName === "FOOTER") return "footer";
  if (area.tagName === "NAV") return "navigation";
  if (area.tagName === "FORM") return "form";
  if (area.tagName === "SECTION") {
    const eyebrow = area.querySelector(".eyebrow")?.textContent;
    const heading = area.querySelector("h2, h1, h3")?.textContent;
    return stringValue(eyebrow || heading, 80) || "section";
  }
  return "unknown";
}

function sectionName(element) {
  const heading = element.querySelector("h1, h2, h3, .section-heading h2")?.textContent;
  const eyebrow = element.querySelector(".eyebrow")?.textContent;
  return stringValue(eyebrow && heading ? `${eyebrow}: ${heading}` : heading || eyebrow, 100) || "Unnamed section";
}

function linkContext(link) {
  const area = areaName(link);
  if (area === "header" || area === "navigation" || area === "mega_menu" || area === "mobile_navigation" || area === "service_nav") return "navigation";
  if (area === "breadcrumbs") return "breadcrumbs";
  if (area === "card" || area === "card_or_topic_link" || area === "contextual_support" || area === "topical_links") return "card";
  if (area === "body_copy" || link.closest("main section")) return "internal_content";
  if (area === "footer" || area === "footer_cta") return "footer";
  return area;
}

function classifyLink(link, destination) {
  const isButton = link.classList.contains("button") || link.classList.contains("cta-animated");
  const isRequestForm = destination.pathname === "/contact/" || destination.pathname === "/contact" || destination.hash === "#request-form";

  if (isRequestForm && destination.origin === window.location.origin) return "contact_intent";
  if (isButton) return "cta_click";
  if (destination.origin !== window.location.origin) return "outbound_link_click";
  return "internal_link_click";
}

export function ctaFor(element) {
  return ctaContext(element, areaName(element), safePath(window.location.pathname));
}

export function viewCta(context) {
  if (context && once("seen:" + context.cta_id)) trackEvent("cta_impression", context);
}

function interact(element) {
  const context = ctaFor(element);
  if (!context || !once("interaction:" + context.cta_id)) return;
  const seen = hasSeen(context.cta_id);
  if (seen) emit("cta_seen_click", context);
  if (context.cta_type !== "submit") rememberCta({ ...context, had_impression: Number(seen) });
  const { cta_type: type, service_category: service } = context;
  if (type === "estimate") {
    signal(emit, "pricing", 3);
    emit("pricing_interaction", { pricing_action: "click" });
  }
  if (!["explore", "submit"].includes(type)) {
    signal(emit, "contact", 4);
    step(emit, ["agency","white_label"].includes(service) && type === "contact" ? "agency" : type, "intent");
  }
  emit("cta_interaction", { ...context, had_impression: Number(hasSeen(context.cta_id)) });
}

export function engaged(seconds) {
  if (!analyticsEnabled()) return;
  const service = category(window.location.pathname);
  const kind = /service|skill/.test(activePageMeta().page_type) ? "service" : "content";
  if (seconds >= 15) {
    signal(emit, "engaged", 1);
    journey(emit, "journey_engaged");
    step(emit, "all", "engaged");
    if (kind === "service") {
      signal(emit, "service_depth", 1, service);
      step(emit, "all", "service_engagement");
    }
  }
  trackEvent("active_read", { active_seconds: seconds, content_kind: kind });
}

export function trackLinkClick(link) {
  if (!analyticsEnabled() || !link?.href) return;

  let destination;
  try { destination = new URL(link.href, window.location.href); } catch { return; }
  interact(link);
  const linkText = link.textContent || link.getAttribute("aria-label") || link.getAttribute("title") || destination.pathname;
  const eventName = classifyLink(link, destination);
  if (!["http:", "https:"].includes(destination.protocol)) {
    trackEvent(eventName, { link_area: areaName(link), link_role: destination.protocol.slice(0, -1) });
    return;
  }

  trackEvent(eventName, {
    link_text: linkText,
    link_title: link.getAttribute("title"),
    link_url: destination.origin === window.location.origin ? destination.origin + safePath(destination.pathname) : destination.origin,
    destination_path: destination.origin === window.location.origin ? safePath(destination.pathname) : "external",
    link_area: areaName(link),
    link_context: linkContext(link),
    link_role: link.classList.contains("button") || link.classList.contains("cta-animated") ? "button_link" : "text_link",
    is_same_page: destination.pathname === window.location.pathname
  });
}

export function trackButtonClick(button) {
  if (!analyticsEnabled()) return;
  if (button.closest(".site-search")) {
    trackEvent("button_click", { button_area: "search", button_type: button.type });
    return;
  }
  interact(button);
  trackEvent(button.type === "submit" ? "form_submit_click" : "button_click", {
    button_text: button.textContent || button.getAttribute("aria-label") || "button",
    button_type: button.type || "button",
    button_area: areaName(button),
    form_id: button.form?.id
  });
}

export function trackContactEvent(action, params = {}) {
  trackEvent("contact_event", {
    contact_action: action,
    is_form_fill: action.includes("form"),
    ...journeySnapshot(),
    ...params
  });
}

export function trackFaqOpen(details) {
  if (!analyticsEnabled() || !details.open) return;
  const question = details.querySelector("summary")?.textContent;

  trackEvent("faq_open", {
    faq_question: question,
    faq_area: areaName(details)
  });
}

export function resetScrollTracking() {
  trackedScrollDepths.clear();
  viewedSections.clear();
}

export function trackScrollDepth() {
  if (!analyticsEnabled()) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return;

  const percent = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
  const threshold = scrollThresholds.find((value) => percent >= value && !trackedScrollDepths.has(value));
  if (!threshold) return;

  trackedScrollDepths.add(threshold);
  const currentSection = [...document.querySelectorAll("main section, main .hero")]
    .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.45)
    .at(-1);
  trackEvent("scroll_depth", {
    scroll_percent: threshold,
    section_name: currentSection ? sectionName(currentSection) : undefined
  });
}

export function trackSectionView(section) {
  if (!analyticsEnabled() || !section) return;
  const name = sectionName(section);
  const key = `${window.location.pathname}:${name}`;
  if (viewedSections.has(key)) return;

  viewedSections.add(key);
  recordJourneyItem({ type: "section", label: name, path: window.location.pathname });
  trackEvent("section_view", {
    section_name: name,
    section_index: [...document.querySelectorAll("main .hero, main section")].indexOf(section) + 1
  });
}
