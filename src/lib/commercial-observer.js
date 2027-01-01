import { ctaFor, engaged, trackEvent, trackScrollDepth, trackSectionView, viewCta } from "./analytics.js";
import { formChannel } from "./commercial.js";

const targets = "a[href],button,[data-cta-id]";
const sections = "main .hero, main section";

// A foreground tab accrues time only within 30 seconds of real input.
export function observePage() {
  const fields = new Set();
  let seconds = 0;
  let lastTick = performance.now();
  let activity = lastTick;
  let exited = false;
  let visible = new Map();
  const ticking = () => document.visibilityState === "visible" && document.hasFocus();
  function tick() {
    const now = performance.now();
    if (ticking()) {
      const elapsed = Math.max(0, Math.min(now, activity + 30000) - lastTick);
      const before = seconds;
      seconds += Math.min(1500, elapsed) / 1000;
      for (const threshold of [15, 45, 90, 180]) {
        if (before < threshold && seconds >= threshold) engaged(threshold);
      }
    }
    lastTick = now;
  }
  function active(event) {
    if (event.isTrusted) activity = performance.now();
  }
  function focus(event) {
    const field = event.target;
    if (!field.matches?.("form.contact-form :is(input,textarea,select)[name]:not([type=hidden])") || field.name === "websiteCompany") return;
    const id = field.form.id || field.form.dataset.channel || field.form.closest("section")?.id || "form";
    if (fields.has(id + field.name)) return;
    fields.add(id + field.name);
    const selected = field.form.elements;
    const service = selected.namedItem("service")?.value || "";
    const work = selected.namedItem("workType")?.value || "";
    trackEvent("form_field_focus", {
      form_id: id, field_name: field.name, field_type: field.type,
      funnel_channel: field.form.dataset.channel || formChannel(service, work, id)
    });
  }
  function finish() {
    if (exited) return;
    exited = true;
    trackEvent("page_exit", { active_seconds: Math.floor(seconds), last_section: lastSection, exit_kind: "pagehide" });
  }
  function restore(event) {
    if (event.persisted) {
      exited = false;
      activity = lastTick = performance.now();
    }
  }

  let lastSection;
  const known = new WeakSet();
  function visibleCta(element) {
    const context = ctaFor(element);
    if (context && element.isConnected && document.visibilityState === "visible" &&
        element.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) !== false) {
      viewCta(context);
    }
  }
  const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target;
      if (!element.isConnected) continue;
      if (element.matches(sections)) {
        if (entry.isIntersecting && document.visibilityState === "visible" && element.isConnected) {
          trackSectionView(element);
          lastSection = element.id || element.tagName.toLowerCase();
        }
      } else if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        visible.set(element, true);
        visibleCta(element);
      } else visible.delete(element);
    }
  }, { threshold: [0, 0.5] }) : null;
  function watch(element) {
    if (!known.has(element) && (element.matches(sections) || ctaFor(element))) {
      known.add(element);
      observer.observe(element);
    }
  }
  function scan(root) {
    if (root instanceof Element && root.matches(targets + "," + sections)) watch(root);
    root.querySelectorAll?.(targets + "," + sections).forEach(watch);
  }
  const mutations = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) if (node instanceof Element) scan(node);
      for (const node of record.removedNodes) {
        if (!(node instanceof Element)) continue;
        for (const element of visible.keys()) if (node.contains(element)) visible.delete(element);
      }
    }
  });
  function visibility() {
    lastTick = performance.now();
    if (document.visibilityState === "visible") visible.forEach((_, element) => visibleCta(element));
  }
  if (observer) {
    scan(document);
    mutations.observe(document.body, { childList: true, subtree: true });
  }
  const interval = setInterval(tick, 1000);
  const inputs = ["scroll", "pointerdown", "keydown", "touchstart", "pointermove"];
  for (const type of inputs) window.addEventListener(type, active, { passive: true });
  window.addEventListener("scroll", trackScrollDepth, { passive: true });
  document.addEventListener("focusin", focus);
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("pagehide", finish);
  window.addEventListener("pageshow", restore);
  return () => {
    mutations.disconnect();
    observer?.disconnect();
    visible.clear();
    clearInterval(interval);
    for (const type of inputs) window.removeEventListener(type, active);
    document.removeEventListener("focusin", focus);
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("scroll", trackScrollDepth);
    window.removeEventListener("pagehide", finish);
    window.removeEventListener("pageshow", restore);
  };
}
