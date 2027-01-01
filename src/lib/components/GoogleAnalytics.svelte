<script>
  import { afterNavigate } from "$app/navigation";
  import { onMount, tick } from "svelte";
  import { allowed } from "$lib/commercial-events.js";
  import { safeStorage } from "$lib/commercial.js";
  import { observePage } from "$lib/commercial-observer.js";
  import {
    gaMeasurementId, loadGoogleAnalyticsScript, setAnalyticsPermission,
    trackButtonClick, trackFaqOpen, trackLinkClick, trackPageView
  } from "$lib/analytics.js";

  let ask = $state(false);
  let mounted = false;
  let stop;

  async function navigate() {
    await tick();
    if (!mounted || !allowed() || !trackPageView()) return;
    stop?.();
    stop = observePage();
    loadGoogleAnalyticsScript();
  }

  function choose(granted) {
    ask = false;
    setAnalyticsPermission(granted);
    if (granted) navigate();
    else stop?.();
  }

  function click(event) {
    const control = event.target.closest?.("a[href],button");
    if (!control || control.closest(".analytics-choice, [data-analytics-settings]")) return;
    if (control.matches("a")) trackLinkClick(control);
    else trackButtonClick(control);
  }

  function toggle(event) {
    if (event.target.matches?.("details")) trackFaqOpen(event.target);
  }

  function settings() {
    if (!navigator.globalPrivacyControl) ask = true;
  }

  onMount(() => {
    if (!gaMeasurementId) return;
    mounted = true;
    if (navigator.globalPrivacyControl) choose(false);
    else if (!safeStorage("localStorage", "getItem", "twg.analytics")) ask = true;
    else navigate();
    window.addEventListener("twg:analytics-settings", settings);
    document.addEventListener("click", click, true);
    document.addEventListener("toggle", toggle, true);
    return () => {
      mounted = false;
      stop?.();
      window.removeEventListener("twg:analytics-settings", settings);
      document.removeEventListener("click", click, true);
      document.removeEventListener("toggle", toggle, true);
    };
  });

  afterNavigate(navigate);
</script>

{#if ask}
  <aside class="analytics-choice" aria-label="Website analytics preferences">
    <p>May I use Google Analytics to measure visits, campaign sources and inquiries?
      You can change your choice in the <a href="/privacy/#analytics" title="Manage website analytics and attribution preferences">privacy settings</a>.</p>
    <div>
      <button type="button" onclick={() => choose(false)}>Decline</button>
      <button type="button" onclick={() => choose(true)}>Allow analytics</button>
    </div>
  </aside>
{/if}

<style>
  .analytics-choice { position:fixed; bottom:1rem; left:1rem; z-index:1300; width:min(26rem,calc(100vw - 2rem)); padding:1rem; border:1px solid #658596; background:#0c1c29; border-radius:12px; color:#f2f7fa; box-shadow:0 6px 22px #0003; }
  .analytics-choice p { margin:0 0 .75rem; font-size:.94rem; line-height:1.45; color:inherit; }
  .analytics-choice a { color:#a4ecff; text-decoration:underline; }
  .analytics-choice div { display:flex; gap:.65rem; flex-wrap:wrap; }
  .analytics-choice button { color:inherit; background:transparent; border:1px solid #94bdca; border-radius:6px; padding:.55rem .8rem; cursor:pointer; font:inherit; }
</style>
