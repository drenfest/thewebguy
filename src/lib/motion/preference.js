import { derived, readonly, writable } from "svelte/store";

const key = "twg-reduce-motion";
const sitePreference = writable(false);
const devicePreference = writable(false);

// A site choice can reduce motion further, never undo a device preference.
export const systemReduced = readonly(devicePreference);
export const reducedMotion = derived(
  [devicePreference, sitePreference],
  ([system, site]) => system || site
);

export function setReducedMotion(reduced) {
  sitePreference.set(reduced);
  try {
    if (reduced) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);
  } catch {
    // The in-memory preference still works when storage is unavailable.
  }
}

export function observeMotion() {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const syncDevice = () => devicePreference.set(media.matches);
  const syncStorage = event => {
    if (event.key === key || event.key === null) sitePreference.set(event.newValue === "1");
  };
  syncDevice();
  try {
    sitePreference.set(localStorage.getItem(key) === "1");
  } catch {
    // Storage may be disabled by the browser.
  }
  const unsubscribe = reducedMotion.subscribe(reduced => {
    document.documentElement.classList.toggle("reduced-motion", reduced);
  });
  media.addEventListener("change", syncDevice);
  window.addEventListener("storage", syncStorage);
  return () => {
    media.removeEventListener("change", syncDevice);
    window.removeEventListener("storage", syncStorage);
    unsubscribe();
  };
}

// Each renderer keeps its own visibility checks and draws a still frame at rest.
export function followMotion(animation) {
  const unsubscribe = reducedMotion.subscribe(reduced => animation.setPaused(reduced));
  return () => {
    unsubscribe();
    animation.destroy();
  };
}
