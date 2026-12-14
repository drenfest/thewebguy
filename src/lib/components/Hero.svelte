<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { contactHrefWithContext, isContactTarget } from "$lib/contact-context.js";
  import { createBinaryRibbon } from "$lib/motion/binary-ribbon.js";

  let {
    eyebrow = "The Web Guy", h1 = "", intro = "", purpose = "",
    cta = "Get a Free Quote", ctaHref = "/contact/#request-form",
    secondary = "View Services", secondaryHref = "/services/",
    showCapabilityLinks = true, compact = false, wide = false, children, panel,
    panelHeading = "Start here", panelStatus = "Your next step",
    panelEyebrow = "Start with your project", panelTitle = "Free quote", panelTitleSize,
    panelCopy = "Tell me what needs fixing or improving.", panelCta = "", panelCtaHref = ctaHref,
    panelTags = [], panelProof = [],
    note = "Free quote. Scope and cost agreed before paid work begins.",
    image = null
  } = $props();
  let canvas;
  let paused = $state(false);
  let ribbon;
  const isHome = $derived(page.url.pathname === "/");
  const hasPanel = $derived(!compact && !!(panel || panelCta));
  const contextualCtaHref = $derived(contactHrefWithContext(ctaHref, {
    sourcePath: page.url.pathname, sourceTitle: h1, sourceCta: cta
  }));
  const contextualSecondaryHref = $derived(contactHrefWithContext(secondaryHref, {
    sourcePath: page.url.pathname, sourceTitle: h1, sourceCta: secondary
  }));
  const contextualPanelCtaHref = $derived(contactHrefWithContext(panelCtaHref, {
    sourcePath: page.url.pathname, sourceTitle: h1, sourceCta: panelCta
  }));
  const capabilityLinks = [
    ["WordPress", "/services/wordpress-support/"], ["Shopify Plus", "/skills/shopify-plus-liquid/"],
    ["Technical SEO", "/services/technical-seo-implementation/"], ["Site Speed", "/services/site-speed-performance/"],
    ["Tracking", "/services/analytics-tracking/"], ["APIs", "/services/api-integrations/"]
  ];
  function linkTitle(label, href) {
    return isContactTarget(href) ? "Get a free quote for website repairs and development" : `View ${label} website support`;
  }
  onMount(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    ribbon = createBinaryRibbon(canvas, paused);
    const updatePreference = () => { paused = preference.matches; ribbon.setPaused(paused); };
    preference.addEventListener("change", updatePreference);
    return () => { preference.removeEventListener("change", updatePreference); ribbon.destroy(); };
  });
  function toggleMotion() { paused = !paused; ribbon?.setPaused(paused); }
</script>

<section class="binary-hero" class:binary-hero--home={isHome} class:binary-hero--compact={compact} class:binary-hero--panel={hasPanel} class:binary-hero--wide={wide}>
  <div class="binary-hero__wall" aria-hidden="true"><canvas bind:this={canvas}></canvas></div>
  <div class="binary-hero__inner">
    {#if children}
      <div class="binary-hero__custom">{@render children()}</div>
    {:else}
      <div class="binary-hero__copy">
        <p class="binary-hero__eyebrow">{eyebrow}{#if isHome} <span aria-hidden="true">·</span> Direct help from a developer{/if}</p>
        {#if purpose}<p class="binary-hero__purpose">{purpose}</p>{/if}
        <h1>{#if isHome && h1.endsWith("the Way It Should.")}{h1.slice(0, -18)}<span>the Way It Should.</span>{:else}{h1}{/if}</h1>
        <p class="binary-hero__intro">{intro}</p>
        {#if cta || secondary}
          <div class="binary-hero__actions">
            {#if cta}<a class="binary-hero__button binary-hero__button--primary" href={contextualCtaHref} title={linkTitle(cta, contextualCtaHref)}>{cta} <span aria-hidden="true">↗</span></a>{/if}
            {#if secondary}<a class="binary-hero__button" href={contextualSecondaryHref} title={linkTitle(secondary, contextualSecondaryHref)}>{secondary} <span aria-hidden="true">→</span></a>{/if}
          </div>
        {/if}
        {#if note}<p class="binary-hero__note">{note}</p>{/if}
        {#if showCapabilityLinks}
          <nav class="binary-hero__capabilities" aria-label="Common website support paths">
            {#each capabilityLinks as [label, href]}<a {href} title={linkTitle(label, href)}>{label}</a>{/each}
          </nav>
        {/if}
      </div>
      {#if hasPanel}
        <aside class="hero-panel binary-hero__panel">
          {#if panel}
            <div class="hero-panel-status"><span>{panelStatus}</span><strong>{panelHeading}</strong></div>
            {@render panel()}
          {:else}
            <p class="binary-hero__eyebrow">{panelEyebrow}</p>
            <h2 style:font-size={panelTitleSize}>{panelTitle}</h2>
            <p>{panelCopy}</p>
            {#if panelTags.length}<div class="hero-panel-tags">{#each panelTags as tag}<span>{tag}</span>{/each}</div>{/if}
            {#if panelProof.length}<ul class="hero-proof">{#each panelProof as item}<li>{item}</li>{/each}</ul>{/if}
          {/if}
          {#if panelCta}<a class="binary-hero__panel-link" href={contextualPanelCtaHref} title={linkTitle(panelCta, contextualPanelCtaHref)}>{panelCta} <span aria-hidden="true">→</span></a>{/if}
        </aside>
      {/if}
    {/if}
    <div class="binary-hero__footer">
      {#if isHome}<p class="binary-hero__stages">Scope <span aria-hidden="true">·</span> Code <span aria-hidden="true">·</span> Review <span aria-hidden="true">·</span> Ship</p>{/if}
      <button type="button" class="binary-hero__motion" aria-pressed={paused} onclick={toggleMotion}>
        <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Resume motion" : "Pause motion"}
      </button>
    </div>
  </div>
</section>

<style>
  .binary-hero {
    --ink: #f2f5f7; --muted: #b1bbc5; --accent-dark: #b6f0c8; --line: #ffffff26;
    --paper: #08121b; --panel: #101c27; --twg-sage: #101c27;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    color-scheme: dark;
    background: #070d15;
    color: #f2f5f7;
  }
  .binary-hero__wall { position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(ellipse at 77% 46%, #0e2933 0%, #081923 32%, #070d15 72%); }
  canvas { display: block; width: 100%; height: 100%; }
  .binary-hero__wall::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #070d15 0%, #070d15f5 17%, #070d15e8 30%, #070d1570 48%, transparent 65%), linear-gradient(0deg, #070d15 0%, transparent 20%, transparent 87%, #070d1577 100%); }
  .binary-hero__inner { position: relative; display: flex; align-items: center; min-height: calc(100svh - 88px); max-width: 1800px; margin-inline: auto; padding: clamp(64px, 10vh, 140px) clamp(24px, 8vw, 150px) 100px; }
  .binary-hero__copy, .binary-hero__custom { width: min(700px, 58%); padding-bottom: 24px; }
  .binary-hero .binary-hero__eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 25px; font-size: 10px; font-weight: 500; line-height: 1.6; letter-spacing: .15em; text-transform: uppercase; color: #86cbdd; }
  .binary-hero__eyebrow::before { content: ""; width: 26px; height: 1px; flex-shrink: 0; background: #7ddcaa; }
  :global(body.twg-ui) .binary-hero :global(h1) { max-width: 800px; margin: 0 0 25px; color: #f2f5f7; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: clamp(52px, 5.6vw, 104px); font-weight: 550; line-height: 1.03; letter-spacing: -.065em; text-wrap: balance; }
  :global(body.twg-ui) .binary-hero :global(h1) span { color: #a4cee2; }
  .binary-hero .binary-hero__intro { max-width: 565px; margin: 0; color: #b1bbc5; font-size: clamp(16px, 1.1vw, 19px); line-height: 1.75; }
  .binary-hero__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 13px; margin: 33px 0 18px; }
  .binary-hero .binary-hero__button { display: inline-flex; align-items: center; justify-content: space-between; gap: 25px; min-height: 52px; padding: 15px 21px; border: 1px solid #d8e7f035; border-radius: 6px; color: #e9eff4; background: #070d1520; font-size: 13px; font-weight: 600; line-height: 1.4; text-decoration: none; transition: background .2s, transform .2s; }
  .binary-hero .binary-hero__button:hover { transform: translateY(-2px); background: #ffffff13; }
  .binary-hero .binary-hero__button--primary { background: #b6f0c8; border-color: #b6f0c8; color: #071c19; }
  .binary-hero .binary-hero__button--primary:hover { background: #d5ffe0; }
  .binary-hero .binary-hero__note { margin: 0; color: #93a3b1; font-size: 12px; line-height: 1.6; }
  .binary-hero__footer { position: absolute; left: clamp(24px, 8vw, 150px); right: clamp(24px, 5vw, 92px); bottom: 25px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .binary-hero .binary-hero__stages { display: flex; align-items: center; gap: 14px; margin: 0; color: #8aa9b5; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; }
  .binary-hero .binary-hero__motion { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 9px 13px; color: #b4c7d0; background: #101923ba; border: 1px solid #a6b4c033; border-radius: 5px; font: inherit; font-size: 11px; cursor: pointer; }
  .binary-hero .binary-hero__motion:hover { color: #fff; background: #273746; }
  .binary-hero :is(a, button):focus-visible { outline: 2px solid #b6f0c8; outline-offset: 5px; }
  @media (max-width: 1000px) and (min-width: 801px) {
    .binary-hero__copy, .binary-hero__custom { width: 65%; }
    .binary-hero .binary-hero__eyebrow { font-size: 9px; letter-spacing: .08em; gap: 8px; }
  }
  @media (max-width: 800px) {
    .binary-hero__inner { min-height: calc(100svh - 74px); padding: clamp(180px, 24svh, 260px) 24px 94px; align-items: flex-end; }
    .binary-hero__copy, .binary-hero__custom { width: 100%; padding: 0; }
    .binary-hero__wall::after { background: linear-gradient(0deg, #070d15 4%, #070d15ee 42%, #070d1588 65%, transparent 88%), linear-gradient(90deg, #070d1555, transparent 60%); }
    :global(body.twg-ui) .binary-hero :global(h1) { max-width: 600px; margin-bottom: 18px; font-size: clamp(43px, 8.4vw, 68px); }
    .binary-hero .binary-hero__eyebrow { margin-bottom: 16px; font-size: 9px; letter-spacing: .08em; gap: 8px; }
    .binary-hero__eyebrow::before { width: 17px; }
    .binary-hero__actions { margin: 24px 0 14px; gap: 10px; }
    .binary-hero .binary-hero__button { padding-inline: 16px; gap: 18px; }
    .binary-hero .binary-hero__stages { display: none; }
    .binary-hero__footer { justify-content: flex-end; right: 24px; bottom: 20px; }
  }
  @media (max-width: 360px) {
    .binary-hero__inner { padding-inline: 20px; }
    .binary-hero .binary-hero__eyebrow { font-size: 8px; gap: 6px; }
    .binary-hero .binary-hero__button { padding-inline: 15px; gap: 16px; }
  }
  @media (prefers-reduced-motion: reduce) { .binary-hero .binary-hero__button { transition: none; } }

  .binary-hero:not(.binary-hero--home) .binary-hero__inner { min-height: min(720px, 85svh); padding-top: 80px; padding-bottom: 110px; }
  .binary-hero--compact:not(.binary-hero--home) .binary-hero__inner { min-height: min(600px, 78svh); }
  :global(body.twg-ui) .binary-hero:not(.binary-hero--home) :global(h1) { font-size: clamp(42px, 4.6vw, 76px); }
  .binary-hero__inner { gap: clamp(32px, 5vw, 80px); }
  .binary-hero__purpose { color: #b1bbc5; font-size: 14px; margin: 0 0 20px; }
  .binary-hero__capabilities { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 25px; }
  .binary-hero__capabilities a { color: #a4cee2; font-size: 12px; text-decoration: none; border-bottom: 1px solid #a4cee240; }
  .binary-hero__capabilities a:hover { color: #fff; }
  .binary-hero:not(.binary-hero--home) .binary-hero__footer { justify-content: flex-end; }
  .binary-hero.binary-hero--panel .binary-hero__copy { width: min(700px, 55%); }
  :global(body.twg-ui) .binary-hero .binary-hero__panel { flex: 1; min-width: 0; padding: 28px; color: #b1c2cd; background: #0b1722d9; border: 1px solid #a4cee233; border-radius: 10px; box-shadow: none; }
  :global(body.twg-ui) .binary-hero .binary-hero__panel :global(h2),
  :global(body.twg-ui) .binary-hero .binary-hero__panel :global(strong) { color: #e9eff4; }
  :global(body.twg-ui) .binary-hero .binary-hero__panel :global(.hero-panel-status span) { color: #a4cee2; }
  :global(body.twg-ui) .binary-hero .binary-hero__panel :global(.hero-panel-status) { margin-bottom: 20px; }
  .binary-hero__panel-link { display: inline-flex; align-items: center; gap: 18px; margin-top: 20px; color: #b6f0c8; text-decoration: none; border-bottom: 1px solid #b6f0c866; }
  .binary-hero--wide .binary-hero__custom { width: 100%; }
  .binary-hero--wide .binary-hero__inner { display: block; }
  .binary-hero__custom > :global(div) { background: none; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.sale-hero-copy),
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.preview-signal),
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.preview-card) { background: #0b1722e8; color: #f2f5f7; border-color: #a4cee233; box-shadow: none; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.preview-card-head strong) { color: #e9eff4; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.fix-note-pill) { color: #b6f0c8; border-color: #9aefa845; background: #9aefa812; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.fix-note-hero__dates),
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.fix-note-hero__dates :is(a, span, time)) { color: #b1bbc5; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.eyebrow) { color: #86cbdd; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.eyebrow)::before { width: 26px; height: 1px; border: 0; background: #7ddcaa; box-shadow: none; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(p) { color: #b1bbc5; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.text-link) { color: #b6f0c8; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.button) { border-radius: 6px; box-shadow: none; background: #070d1550; color: #e9eff4; border: 1px solid #d8e7f035; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.button-primary) { background: #b6f0c8; color: #071c19; border-color: #b6f0c8; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.button)::after { content: none; }
  :global(body.twg-ui) .binary-hero .binary-hero__custom :global(.blog-taxonomy-chip-row a) { background: #a4cee210; color: #a4cee2; border: 1px solid #a4cee230; border-radius: 5px; }
  @media (max-width: 800px) {
    .binary-hero--panel .binary-hero__inner { display: block; }
    .binary-hero.binary-hero--panel .binary-hero__copy { width: 100%; }
    .binary-hero .binary-hero__panel { margin-top: 32px; }
    .binary-hero:not(.binary-hero--home) .binary-hero__inner { min-height: calc(100svh - 74px); padding-top: clamp(180px, 24svh, 260px); }
    :global(body.twg-ui) .binary-hero:not(.binary-hero--home) :global(h1) { font-size: clamp(36px, 7.5vw, 60px); }
  }
</style>
