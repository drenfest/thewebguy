<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import Header from "$lib/components/Header.svelte";
  import Footer from "$lib/components/Footer.svelte";
  import GoogleAnalytics from "$lib/components/GoogleAnalytics.svelte";
  import SeasonalLightning from "$lib/components/SeasonalLightning.svelte";
  import { getModelContext } from "$lib/webmcp.js";
  import "../app.css";

  let ExitIntentPromptComponent = $state(null);
  let MotionObserverComponent = $state(null);
  let TawkLiveChatComponent = $state(null);
  let TopologyBridgeComponent = $state(null);
  let { children } = $props();
  const isInformationalArticle = $derived(page.url.pathname.replace(/\/$/, "") === "/blog/topological-relevance-vector-seo");
  const isPublicRoute = $derived(page.route.id === "/" || /^\/(?:services|ai-development-oversight|skills|locations|blog|fix-notes|sites-for-sale|about|rate|faq|contact|privacy|terms)(?:\/|$)/.test(page.route.id || ""));

  $effect(() => {
    if (!isPublicRoute) return;
    const context = getModelContext();
    if (typeof context?.registerTool !== "function") return;

    let cancelled = false;
    let unregister;
    const registration = import("$lib/webmcp-site.js").then(({ registerSiteWebMcp }) => {
      if (!cancelled) unregister = registerSiteWebMcp();
    }).catch(error => console.warn("WebMCP site tools could not load", error));
    context.waitForToolsUntil?.(registration);

    return () => {
      cancelled = true;
      unregister?.();
    };
  });

  onMount(() => {
    let cancelled = false;
    let idleHandle;
    let loadTimer;
    let seasonalTimer;

    function syncSeasonalSkin() {
      const now = new Date();
      const isHalloweenSeason = now.getMonth() === 9;
      document.documentElement.classList.toggle("season-halloween", isHalloweenSeason);
      document.documentElement.dataset.season = isHalloweenSeason ? "halloween" : "standard";
      document.dispatchEvent(new CustomEvent("seasonchange", { detail: { halloween: isHalloweenSeason } }));

      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 2, 0);
      seasonalTimer = window.setTimeout(syncSeasonalSkin, nextMidnight.getTime() - now.getTime());
    }

    syncSeasonalSkin();

    async function loadDeferredLayout() {
      const [exitIntentPrompt, motionObserver, tawkLiveChat, topologyBridge] = await Promise.all([
        import("$lib/components/ExitIntentPrompt.svelte"),
        import("$lib/components/MotionObserver.svelte"),
        import("$lib/components/TawkLiveChat.svelte"),
        import("$lib/components/TopologyBridge.svelte")
      ]);

      if (cancelled) return;

      ExitIntentPromptComponent = exitIntentPrompt.default;
      MotionObserverComponent = motionObserver.default;
      TawkLiveChatComponent = tawkLiveChat.default;
      TopologyBridgeComponent = topologyBridge.default;
    }

    loadTimer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleHandle = window.requestIdleCallback(() => loadDeferredLayout().catch(() => {}), { timeout: 2200 });
        return;
      }

      loadDeferredLayout().catch(() => {});
    }, 5200);

    return () => {
      cancelled = true;
      window.clearTimeout(loadTimer);
      window.clearTimeout(seasonalTimer);
      document.documentElement.classList.remove("season-halloween");
      delete document.documentElement.dataset.season;
      if (idleHandle && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
    };
  });
</script>

<Header />
<GoogleAnalytics />
{#if ExitIntentPromptComponent && !isInformationalArticle}
  <ExitIntentPromptComponent />
{/if}
{#if MotionObserverComponent}
  <MotionObserverComponent />
{/if}
{#if TawkLiveChatComponent && !isInformationalArticle}
  <TawkLiveChatComponent />
{/if}
{@render children()}
<SeasonalLightning />
{#if TopologyBridgeComponent && !isInformationalArticle && page.url.pathname !== "/contact/"}
  <TopologyBridgeComponent />
{/if}
<Footer showCta={!isInformationalArticle && page.url.pathname !== "/contact/"} />
