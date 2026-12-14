<script>
  import { onMount } from "svelte";
  let { items = [] } = $props();
  let trail = $state(), paused = $state(false), reduced = $state(false), visible = $state(false), documentHidden = $state(false);

  const crumbs = $derived(items.filter((item) => item?.label));

  function linkTitle(item) {
    return item.title || `View ${item.label}`;
  }

  function currentTitle(item) {
    return item.title || `Current page: ${item.label}`;
  }
  onMount(() => {
    if (!trail) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => { reduced = preference.matches; };
    const updateVisibility = () => { documentHidden = document.hidden; };
    updatePreference(); updateVisibility();
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(trail);
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => { observer.disconnect(); preference.removeEventListener("change", updatePreference); document.removeEventListener("visibilitychange", updateVisibility); };
  });
</script>

{#if crumbs.length}
  <nav class="breadcrumb-nav twg-trail" class:trail-paused={paused || reduced || !visible || documentHidden} aria-label="Breadcrumb" bind:this={trail}>
    <div class="trail-inner"><ol>
      {#each crumbs as item, index}
        <li>
          {#if index > 0}
            <svg class="linkwave" viewBox="0 0 42 24" aria-hidden="true" focusable="false"><path class="base" d="M1 7C12 7 17 17 30 12M1 12C12 12 17 12 30 12M1 17C12 17 17 7 30 12" /><path class="fiber fiber1" d="M1 7C12 7 17 17 30 12" /><path class="fiber fiber2" d="M1 12C12 12 17 12 30 12" /><path class="fiber fiber3" d="M1 17C12 17 17 7 30 12" /><path class="arrow" d="m32 8 4 4-4 4" /></svg>
          {/if}
          {#if item.href && index < crumbs.length - 1}
            <a href={item.href} title={linkTitle(item)}>
              {#if index === 0}<svg class="home-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 9.5 10 3l8 6.5M4.5 8.5V17h11V8.5M8 17v-5h4v5" /></svg>{:else}<i class="node" aria-hidden="true"></i>{/if}
              <span class="trail-label">{item.label}</span>
            </a>
          {:else}
            <span class:current={index === crumbs.length - 1} class="trail-item" aria-current={index === crumbs.length - 1 ? "page" : undefined} title={currentTitle(item)}>
              {#if index === 0}<svg class="home-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 9.5 10 3l8 6.5M4.5 8.5V17h11V8.5M8 17v-5h4v5" /></svg>{:else}<i class="node" aria-hidden="true"></i>{/if}
              <span class="trail-label">{item.label}</span>
            </span>
          {/if}
        </li>
      {/each}
    </ol>
    {#if crumbs.length > 1}<button class="trail-pause" type="button" aria-label={reduced ? "Breadcrumb motion disabled by reduced motion preference" : paused ? "Play breadcrumb motion" : "Pause breadcrumb motion"} title={reduced ? "Reduced motion enabled" : paused ? "Play breadcrumb motion" : "Pause breadcrumb motion"} aria-pressed={paused || reduced} disabled={reduced} onclick={() => paused = !paused}><span aria-hidden="true">{paused || reduced ? "▷" : "Ⅱ"}</span></button>{/if}
    </div>
  </nav>
{/if}

<style>
  :global(body.twg-ui) .breadcrumb-nav.twg-trail { position:relative; padding:0 clamp(20px,6vw,100px); margin:0; background:linear-gradient(90deg,#0c1821f5,#10232df5,#0b1721f5); border-top:1px solid #8ccce72b; border-bottom:1px solid #93d7e62e; isolation:isolate; color:#abc3d5; box-shadow:none; font-family:Inter,system-ui,sans-serif; letter-spacing:0; }
  .twg-trail::after { position:absolute; inset:auto 0 0; content:""; height:1px; background:linear-gradient(90deg,transparent,#61b7ef55,#82efb7a0,transparent); opacity:.8; pointer-events:none; }
  .trail-inner { display:flex; align-items:center; gap:12px; max-width:1440px; margin:auto; }
  .twg-trail ol { margin:0; list-style:none; display:flex; flex:1; min-width:0; width:auto; align-items:center; flex-wrap:wrap; gap:6px 0; padding:10px 0; min-height:65px; }
  .twg-trail li { display:flex; align-items:center; min-width:0; max-width:100%; gap:0; font-size:13px; font-weight:550; line-height:1.4; }
  .twg-trail li+li::before { content:none; }
  :global(body.twg-ui) .twg-trail :is(a,.trail-item) { display:inline-flex; align-items:center; gap:8px; padding:9px 11px; border-radius:6px; min-height:42px; max-width:100%; min-width:0; position:relative; overflow-wrap:anywhere; font-family:inherit; font-size:13px; line-height:1.4; font-weight:550; letter-spacing:0; text-decoration:none; border:0; clip-path:none; white-space:normal; }
  :global(body.twg-ui) .twg-trail a { color:#abc3d5; background:transparent; transition:background .22s,color .22s,box-shadow .22s; }
  :global(body.twg-ui) .twg-trail a:hover,:global(body.twg-ui) .twg-trail a:focus-visible { color:#f0fffa; background:#193843; box-shadow:inset 0 0 0 1px #79c9e640; transform:none; }
  :global(body.twg-ui) .twg-trail .current { color:#d2f8e3; background:linear-gradient(115deg,#132a33,#122923); box-shadow:inset 0 0 0 1px #8ee3b54b,0 0 24px #79e3c011; font-weight:660; }
  :global(body.twg-ui) .twg-trail .trail-label { display:inline; min-height:0; max-width:none; font:inherit; padding:0; border:0; border-radius:0; background:transparent; color:inherit; box-shadow:none; }
  .node { width:8px; height:8px; border:1px solid #7fb6d6; transform:rotate(45deg); display:inline-block; flex:0 0 8px; position:relative; }
  .current .node { background:#a4edb7; border-color:#d9ffe7; box-shadow:0 0 12px #8ef0ad; animation:nodebreathe 4s ease-in-out infinite; }
  .home-icon { width:16px; height:16px; flex:0 0 16px; stroke:currentColor; fill:none; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; }
  .linkwave { flex:0 0 42px; width:42px; height:24px; overflow:visible; display:block; pointer-events:none; }
  .linkwave path { fill:none; stroke-linecap:round; }
  .linkwave .base { stroke:#6195b656; stroke-width:.9; }
  .linkwave .fiber { stroke-width:1.25; stroke-dasharray:6 48; animation:stream 2.4s linear infinite; }
  .linkwave .fiber1 { stroke:#66b9ff; }
  .linkwave .fiber2 { stroke:#6ee5e0; animation-delay:-.8s; }
  .linkwave .fiber3 { stroke:#b2f6c4; animation-delay:-1.6s; }
  .linkwave .arrow { stroke:#8ba8b6; stroke-width:1.2; }
  .twg-trail li:hover .fiber,.twg-trail li:focus-within .fiber { stroke-width:2.1; filter:drop-shadow(0 0 3px #7ae4de); }
  .trail-pause { flex-shrink:0; display:grid; place-items:center; width:36px; height:36px; border:1px solid #a0c5dc30; background:#111d29; border-radius:6px; color:#bdceda; cursor:pointer; padding:0; box-shadow:none; }
  :global(body.twg-ui) .twg-trail .trail-pause span { font:12px/1 monospace; min-height:0; padding:0; color:inherit; background:none; border:0; border-radius:0; }
  .trail-pause:disabled { cursor:default; opacity:.6; }
  .twg-trail :focus-visible { outline:2px solid #64e3d8; outline-offset:4px; }
  .trail-paused .fiber,.trail-paused .node { animation-play-state:paused; }
  @keyframes stream { from { stroke-dashoffset:54; } to { stroke-dashoffset:0; } }
  @keyframes nodebreathe { 50% { box-shadow:0 0 19px #a3edb1; opacity:.72; } }
  @media(max-width:700px) { .twg-trail ol { padding:9px 0; gap:3px 0; min-height:0; } .twg-trail li { font-size:12px; flex-shrink:1; } :global(body.twg-ui) .twg-trail :is(a,.trail-item) { padding:8px 9px; min-height:44px; font-size:12px; } .linkwave { width:26px; flex-basis:26px; } .trail-inner { gap:4px; } }
  @media(prefers-reduced-motion:reduce) { .twg-trail * { animation:none!important; transition:none!important; } }
</style>
