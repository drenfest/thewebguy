// @ts-check
/** @typedef {'informational'|'exploratory'|'high_intent'|'conversion'} IntentStage */
/** @typedef {'contact'|'estimate'|'agency'|'chat'|'phone'|'appointment'|'email'} Channel */

const interests = [
  ["white_label", /white[- ]label/],
  ["agency", /agency|agencies|partner|overflow/],
  ["technical_seo", /technical-seo|schema|indexing|search-console|redirect/],
  ["ecommerce", /woocommerce|shopify|ecommerce|e-commerce|checkout/],
  ["security", /security|malware|hacked|firewall/],
  ["performance", /speed|performance|core-web-vitals|slow-/],
  ["ai_oversight", /ai-development|ai-code|ai-built|ai-review/],
  ["maintenance", /maintenance|ongoing|webmaster|monthly/],
  ["repairs", /repair|fixes|broken|troubleshoot|emergency/],
  ["wordpress", /wordpress|elementor|wp-/]
];

export function category(value = "") {
  return interests.find(([, pattern]) => pattern instanceof RegExp && pattern.test(value.toLowerCase()))?.[0]?.toString() || "general";
}

export function acquisition(medium = "", source = "", campaign = "", referrer = "", paid = false) {
  const tag = medium.toLowerCase();
  if (paid || /^(cpc|ppc|paid|paid_social|display|cpm|paid_search)$/.test(tag)) return "paid";
  if (/^(agency|agency_outreach|partner_outreach)$/.test(tag)) return "agency_outreach";
  if (tag === "organic") return "organic_search";
  if (/^(social|organic_social|social-network)$/.test(tag)) return "organic_social";
  if (/^(email|newsletter)$/.test(tag)) return "email";
  if (/^(chatgpt|perplexity|claude|gemini|copilot)$/.test(source.toLowerCase()) || /(^|\.)(chatgpt\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/.test(referrer)) return "ai_assistant";
  if (source || medium || campaign) return tag === "referral" ? "referral" : "tagged";
  if (!referrer) return "direct";
  if (/(^|\.)(google\.(com|co\.uk|ca|com\.au|de)|bing\.com|duckduckgo\.com|yahoo\.com)$/.test(referrer)) return "organic_search";
  if (/(^|\.)(facebook\.com|instagram\.com|linkedin\.com|x\.com|twitter\.com|t\.co)$/.test(referrer)) return "organic_social";
  return "referral";
}

export function trafficSegment(host = "", ua = "", webdriver = false, staff = false) {
  if (staff) return "internal";
  if (/^(localhost|127\.0\.0\.1|\[::1\]|(qa|staging|dev)\.)/.test(host)) return "qa";
  if (/UptimeRobot|Pingdom|StatusCake|Better Uptime/i.test(ua)) return "monitor";
  // A self-declared crawler and an automated browser supply different evidence.
  if (/Googlebot|bingbot|GPTBot|AhrefsBot|Screaming Frog|YandexBot|DuckDuckBot|SemrushBot/i.test(ua)) return "declared_crawler";
  if (webdriver || /HeadlessChrome|Lighthouse/i.test(ua)) return "automation_signal";
  return "unclassified";
}

/** @param {number} points @param {boolean} converted @returns {IntentStage} */
export function stage(points, converted) {
  if (converted) return "conversion";
  if (points >= 6) return "high_intent";
  return points >= 2 ? "exploratory" : "informational";
}

export function routeSignal(path = '/') {
  if (/^\/rate\/?$/.test(path)) return "pricing";
  if (/^\/(services|ai-development|ai-development-oversight|skills)(\/|$)/.test(path)) return "service";
  if (/^\/(sites-for-sale|work|portfolio|case-studies|fix-notes)(\/|$)/.test(path)) return "proof";
  return "content";
}

/** @returns {Channel} */
export function formChannel(service = "", work = "", source = "") {
  const description = [service, work, source].join(" ");
  if (/agency|white[-_ ]label|overflow|partner/i.test(description)) return "agency";
  if (/quote|estimate|rate_inline/i.test(description)) return "estimate";
  return "contact";
}

export function safePath(path = "/") {
  const bare = path.split(/[?#]/)[0];
  return /^\/(?!\/)[a-z0-9/-]*$/i.test(bare) && !/\d{7}/.test(bare) ? bare : "/redacted/";
}

// Only campaign codes, never arbitrary query strings, addresses or numeric identifiers.
export function campaignCode(value = '') {
  return typeof value === "string" && /^[a-z][a-z0-9_.-]{0,63}$/i.test(value) && !/\d{7}|\.com$|\.net$|\.org$/i.test(value) ? value : undefined;
}

/** @param {'localStorage'|'sessionStorage'} kind
 * @param {'getItem'|'setItem'|'removeItem'} method
 * @param {string} key */
export function safeStorage(kind, method, key, value = "") {
  try {
    const storage = window[kind];
    if (method === "setItem") storage?.setItem(key, value);
    else if (method === "removeItem") storage?.removeItem(key);
    else return storage?.getItem(key);
  } catch {
    return null;
  }
}
