<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { explorerCities } from "$lib/data/location-explorer.js";
  import { locationUrl } from "$lib/data/locations.js";
  import { contactHrefWithContext } from "$lib/contact-context.js";

  let { cities = explorerCities } = $props();
  const uid = $props.id();
  const states = [{ code: "all", label: "All" }, { code: "IL", label: "Illinois" }, { code: "WI", label: "Wisconsin" }, { code: "IA", label: "Iowa" }];
  const stateNames = { IL: "illinois", WI: "wisconsin", IA: "iowa" };
  let selectedIndex = $state(0);
  let stateFilter = $state("all");
  let query = $state("");
  let paused = $state(false);
  let manualMotion = $state(false);
  let inView = $state(false);
  let tabVisible = $state(true);
  let atlas = $state();
  const selected = $derived(cities[selectedIndex]);
  const matches = $derived(cities.flatMap((city, index) => {
    const text = (city.name + " " + city.state + " " + stateNames[city.state]).toLowerCase();
    return (stateFilter === "all" || city.state === stateFilter) && (!query.trim() || text.includes(query.trim().toLowerCase())) ? [index] : [];
  }));
  const quoteHref = $derived(contactHrefWithContext("/contact/#request-form", { sourcePath: page.url.pathname, sourceTitle: "Local and remote website support", sourceCta: "Get a free quote" }));
  $effect(() => { if (matches.length && !matches.includes(selectedIndex)) selectedIndex = matches[0]; });
  function selectCity(index) { if (matches.includes(index)) selectedIndex = index; }
  function toggleMotion() { paused = !paused; manualMotion = !paused; }
  onMount(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    const updatePreference = () => { paused = preference.matches; manualMotion = false; };
    const updateVisibility = () => { tabVisible = !document.hidden; };
    updateVisibility();
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    if (atlas) observer.observe(atlas);
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => { observer.disconnect(); preference.removeEventListener("change", updatePreference); document.removeEventListener("visibilitychange", updateVisibility); };
  });
</script>

{#if selected}
  <section id="locations" class="twg-locations" class:loc-paused={paused || !inView || !tabVisible} class:loc-motion-opt-in={manualMotion} aria-labelledby={uid + "-title"}>
    <div class="loc-wrap">
      <div class="loc-top"><div><p class="loc-kicker">Local roots · remote reach</p><h2 id={uid + "-title"}>Based in Freeport.<br /><em>Connected to your business.</em></h2></div><p>Independent web development for businesses across northern Illinois, southern Wisconsin and eastern Iowa — and remote teams wherever they work. Find your city to explore website fixes, WordPress, SEO and ongoing support.</p></div>
      <div class="loc-shell">
        <div class="loc-map">
          <div class="loc-maphead"><span><b>Regional service area</b> / IL · WI · IA</span><button type="button" class="loc-pause" aria-pressed={paused} onclick={toggleMotion}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Play motion" : "Pause motion"}</button></div>
          <div class="loc-atlas" bind:this={atlas}>
            <img class="loc-atlas-background" src="/images/locations/regional-service-area.svg" width="960" height="670" alt="" loading="lazy" decoding="async" />
            <svg viewBox="0 0 960 670" aria-hidden="true">
              <defs>
                <linearGradient id={uid + "-stream"}><stop stop-color="#4db6ff" /><stop offset=".52" stop-color="#70e8eb" /><stop offset="1" stop-color="#99ffd0" /></linearGradient>
                <filter id={uid + "-glow"} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              </defs>
              {#each cities as city, index}
                {#if city.path}<g class="loc-route" class:active={selectedIndex === index} class:dim={!matches.includes(index)}>
                  <path class="loc-arc" d={city.path} />
                  <path class="loc-flow loc-tail" d={city.path} pathLength="100" stroke={"url(#" + uid + "-stream)"} filter={"url(#" + uid + "-glow)"} style={"--dur:" + city.duration + "s;--delay:" + city.delay + "s"} />
                  <path class="loc-flow" d={city.path} pathLength="100" stroke={"url(#" + uid + "-stream)"} filter={"url(#" + uid + "-glow)"} style={"--dur:" + city.duration + "s;--delay:" + city.delay + "s"} />
                </g>{/if}
              {/each}
            </svg>
            <div class="loc-sweep" aria-hidden="true"></div>
            {#each cities as city, index}
              <button type="button" class="loc-pin" class:left={city.side === "left"} class:is-base={city.base} class:is-filtered={!matches.includes(index)} style={"--x:" + city.x + "%;--y:" + city.y + "%"}
                aria-label={"Select " + city.name + ", " + city.state} aria-pressed={selectedIndex === index} disabled={!matches.includes(index)} onclick={() => selectCity(index)}>
                <span class="loc-dot" aria-hidden="true"></span><span class="loc-mapname">{city.name}</span>
              </button>
            {/each}
          </div>
          <div class="loc-mapfoot"><div class="loc-key"><span><i aria-hidden="true"></i> Freeport base</span><span><i aria-hidden="true"></i> Service city</span></div><span>Illustrative remote connections · not travel routes</span></div>
        </div>
        <div class="loc-side">
          <div><p class="loc-kicker">Find your location</p><h3>Where is your business?</h3></div>
          <label class="loc-search" for={uid + "-search"}><span aria-hidden="true">⌕</span><span class="loc-sr">Search city or state</span><input id={uid + "-search"} type="search" placeholder="Search a city or state…" autocomplete="off" bind:value={query} /></label>
          <div class="loc-filters" role="group" aria-label="Filter by state">{#each states as state}<button type="button" class="loc-filter" aria-pressed={stateFilter === state.code} onclick={() => { stateFilter = state.code; }}>{state.label}{state.code === "all" ? " " + cities.length : ""}</button>{/each}</div>
          <div class="loc-directory">
            {#each cities as city, index}
              <div class="loc-cityrow" class:active={selectedIndex === index} hidden={!matches.includes(index)}>
                <button type="button" class="loc-citypick" aria-pressed={selectedIndex === index} onclick={() => selectCity(index)}><span class="loc-rowdot" aria-hidden="true"></span><span>{city.name}, {city.state}{#if city.base}<small>Home base</small>{/if}</span></button>
                <a href={locationUrl(city.slug)} title={"Explore website support in " + city.name + ", " + city.state} aria-label={"Open " + city.name + ", " + city.state + " website support"}>↗</a>
              </div>
            {/each}
          </div>
          <div class="loc-result" role="status">{#if matches.length}{matches.length} {matches.length === 1 ? "service city" : "service cities"} · select a city or map point{:else}No matching city. Remote support is available.{/if}</div>
          <div class="loc-selected" aria-live="polite" hidden={!matches.length}>
            <p class="loc-kicker">{selected.region} · {selected.base ? "home base" : "remote support"}</p><h4>{selected.name}, {selected.state}</h4>
            <p>{selected.base ? "Direct access to a developer based in Freeport. Get help with website repairs, WordPress updates, local SEO implementation and recurring website work." : "Remote website support for " + selected.name + " businesses and agencies. Explore WordPress help, site repairs, technical SEO, tracking and ongoing development."}</p>
            <a class="loc-mainlink" href={locationUrl(selected.slug)} title={"Website development and support in " + selected.name + ", " + selected.state}><span>Explore {selected.name} web support</span><span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <div class="loc-bottom"><div class="loc-remote"><div class="loc-remote-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 7h14M5 17h14" /></svg></div><div><strong>Outside the map? You're still covered.</strong><p>Remote-friendly website help for businesses and agencies beyond the region.</p></div></div><nav class="loc-bottom-links" aria-label="Website support locations and quotes"><a href={page.url.pathname === "/locations/" ? "#city-directory" : "/locations/"} title="Browse website support service areas by city and state">View all service areas <span aria-hidden="true">↗</span></a><a href={quoteHref} title="Request a free quote for local or remote website support">Get a free quote <span aria-hidden="true">↗</span></a></nav></div>
    </div>
  </section>
{/if}

<style>
.twg-locations{--lc-bg:#09121b; --lc-ink:#f0f6fb; --lc-muted:#a7bac7; --lc-blue:#53b7ff; --lc-teal:#51e5d4; --lc-green:#86efac; position:relative; z-index:4; background:radial-gradient(ellipse at 28% 35%,#102737 0,#0a1722 40%,#080e16 85%); border-top:1px solid #aec8dc20; color:var(--lc-ink); padding:clamp(45px,6vw,110px) clamp(20px,6vw,110px); font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; overflow:hidden; isolation:isolate}
.twg-locations *{box-sizing:border-box}
.twg-locations a{color:inherit; text-decoration:none}
.twg-locations button,.twg-locations input{font:inherit; color:inherit}
.twg-locations button{cursor:pointer}
.twg-locations button:focus-visible,.twg-locations a:focus-visible,.twg-locations input:focus-visible{outline:2px solid #8af7db; outline-offset:4px}
.loc-wrap{max-width:1510px; margin:auto}
.loc-top{display:flex; justify-content:space-between; align-items:end; gap:32px; margin-bottom:32px}
.loc-kicker{font-size:11px; letter-spacing:.18em; text-transform:uppercase; font-weight:700; color:#82dbc9; display:flex; align-items:center; gap:10px}
.loc-kicker:before{content:""; width:25px; height:1px; background:#82dbc9}
.twg-locations h2{font-size:clamp(35px,4.4vw,67px); line-height:1.05; letter-spacing:-.055em; font-weight:620; margin:13px 0 0; max-width:740px; text-wrap:balance}
.twg-locations h2 em{font-style:normal; color:#a9c4d3}
.twg-locations p{font-size:15px; line-height:1.65; color:var(--lc-muted); margin:0; max-width:520px}
.loc-top p{max-width:390px}
.loc-shell{display:grid; grid-template-columns:minmax(0,1.8fr) minmax(300px,1fr); border:1px solid #8ab8d02b; border-radius:18px; overflow:hidden; background:#0c1721; box-shadow:0 25px 80px #0005}
.loc-map{position:relative; min-width:0; display:flex; flex-direction:column; justify-content:center; overflow:hidden; background:radial-gradient(ellipse at 44% 50%,#183a48,#0a1a29 67%,#08121d)}
.loc-maphead{display:flex; justify-content:space-between; align-items:center; gap:12px; padding:16px 20px; color:#98b3c5; font:10px/1.5 ui-monospace,monospace; letter-spacing:.08em; border-bottom:1px solid #91bac519}
.loc-maphead b{font-weight:600; color:#d0e7ec}
.loc-maphead button{background:#122733; border:1px solid #8ac7d33b; border-radius:5px; padding:6px 10px; font-size:11px; color:#c9dde6}
.loc-atlas{position:relative; aspect-ratio:960/670; width:100%; overflow:hidden; isolation:isolate}
.loc-atlas svg{position:absolute; inset:0; width:100%; height:100%; display:block}
.loc-route path{fill:none}
.loc-arc{stroke:#54b4dc; stroke-width:1.2; opacity:.25}
.loc-flow{ stroke-width:2.6; stroke-linecap:round; stroke-dasharray:9 91; stroke-dashoffset:100; animation:loc-travel var(--dur) linear infinite; animation-delay:var(--delay);  opacity:.74}
.loc-flow.loc-tail{stroke-width:7; stroke-dasharray:20 80; opacity:.22; filter:url(#loc-glow)}
.loc-route.active .loc-flow.loc-tail{stroke-width:11; opacity:.3}
.loc-maphead button{white-space:nowrap}
.loc-route.active .loc-arc{stroke:#a5ffda; stroke-width:2.4; opacity:.95}
.loc-route.active .loc-flow{stroke:#cbffeb; stroke-width:4; opacity:1}
.loc-route.dim{opacity:.19}
.loc-sweep{position:absolute; inset:-30% -20%; background:linear-gradient(115deg,transparent 39%,#6af4e008 45%,#8bf8dc17 49.5%,#c8ffee28 50%,transparent 50.6%); animation:loc-scan 12s linear infinite; pointer-events:none; z-index:1; mix-blend-mode:screen}
.loc-mapname{position:absolute; left:18px; top:50%; transform:translateY(-50%); white-space:nowrap; font-size:clamp(10px,1.05vw,14px); font-weight:620; text-shadow:0 1px 5px #000,0 0 9px #000; color:#c3dbe7; pointer-events:none}
.loc-pin.left .loc-mapname{left:auto; right:18px}
.loc-pin{position:absolute; z-index:3; left:var(--x); top:var(--y); transform:translate(-50%,-50%); width:29px; height:29px; border:0; background:none; padding:0; display:grid; place-items:center}
.loc-dot{width:9px; height:9px; border-radius:50%; background:#82c9e7; box-shadow:0 0 0 3px #5cbbea29,0 0 14px #6ad9fa; position:relative}
.loc-dot:after{content:""; position:absolute; inset:-7px; border:1px solid #7ee3e5; border-radius:50%; animation:loc-pulse 3s ease-out infinite; opacity:.6}
.loc-pin.is-base .loc-dot{width:15px; height:15px; background:#e2fff3; box-shadow:0 0 0 5px #66e4ce35,0 0 25px #69ffdb}
.loc-pin.is-base .loc-mapname{font-weight:800; color:#eafff5}
.loc-pin[aria-pressed=true] .loc-dot{background:#e9fff0; box-shadow:0 0 0 5px #90ffc745,0 0 28px #9effd0}
.loc-pin[aria-pressed=true] .loc-mapname{color:#e3fff0; font-weight:800}
.loc-pin.is-filtered{opacity:.25; pointer-events:none}
.loc-pin:hover .loc-dot,.loc-pin:focus-visible .loc-dot{background:white; box-shadow:0 0 25px #d5ffeb}
.loc-mapfoot{display:flex; flex-wrap:wrap; gap:15px; align-items:center; justify-content:space-between; padding:13px 20px; color:#a2b6c3; font-size:11px; border-top:1px solid #91bac519}
.loc-key{display:flex; gap:13px; align-items:center}
.loc-key span{display:flex; align-items:center; gap:5px}
.loc-key i{width:8px; height:8px; background:#7ecce8; border-radius:50%; display:inline-block}
.loc-key span:first-child i{background:#d5ffeb; box-shadow:0 0 7px #87efc8}
.loc-side{padding:clamp(18px,2.4vw,34px); background:linear-gradient(145deg,#11202b,#0c1721 70%); display:flex; flex-direction:column; min-width:0; border-left:1px solid #91bac529; gap:14px}
.loc-side h3{margin:0; font-size:23px; letter-spacing:-.04em; font-weight:640}
.loc-search{display:flex; align-items:center; gap:9px; border:1px solid #7a9bad50; border-radius:8px; background:#08131c; padding:0 12px; color:#95b4c4}
.loc-search input{min-width:0; width:100%; background:none; border:0; padding:12px 0; font-size:14px; outline:none!important}
.loc-search:focus-within{border-color:#87e9d0}
.loc-filters{display:flex; gap:6px; flex-wrap:wrap}
.loc-filter{background:transparent; border:1px solid #a5bdcf31; border-radius:5px; padding:6px 10px; font-size:12px; color:#b8cbd5!important}
.loc-filter[aria-pressed=true]{color:#d9fff0!important; border-color:#75e5c499; background:#7ff5ce12}
.loc-directory{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:5px 9px}
.loc-cityrow{display:flex; align-items:stretch; min-width:0; border:1px solid #a5bdcf1c; border-radius:6px; background:#ffffff03; overflow:hidden}
.loc-cityrow[hidden]{display:none}
.loc-cityrow.active{border-color:#80dfcd88; background:#75e5d00d}
.loc-citypick{display:flex; align-items:center; gap:7px; text-align:left; flex:1; min-width:0; border:0; background:transparent; padding:9px 7px; font-size:12px!important; line-height:1.4}
.loc-citypick span:nth-child(2){min-width:0}
.loc-citypick small{display:block; font-size:9px; color:#91dac4}
.loc-rowdot{flex:none; width:5px; height:5px; border-radius:50%; background:#7b9eaf}
.loc-cityrow.active .loc-rowdot{background:#a1ffdc; box-shadow:0 0 8px #7fefca}
.loc-cityrow>a{display:grid; place-items:center; padding:0 7px; color:#9cb9c9; font-size:13px}
.loc-cityrow>a:hover{background:#a4e5f022; color:white}
.loc-result{min-height:18px; color:#9db6c5; font-size:11px}
.loc-selected{border-top:1px solid #a5bdcf2a; padding-top:14px; margin-top:auto}
.loc-selected .loc-kicker{font-size:9px; letter-spacing:.12em}
.loc-selected h4{margin:8px 0 6px; font-size:24px; font-weight:650; letter-spacing:-.04em}
.loc-selected p{font-size:13px; line-height:1.6}
.loc-mainlink{display:flex; align-items:center; justify-content:space-between; background:linear-gradient(110deg,#c8f4ec,#e6f4f8); color:#0c2530!important; font-size:13px; font-weight:750; border-radius:6px; padding:12px 13px; margin-top:12px; gap:8px; transition:box-shadow .25s}
.loc-mainlink:hover{box-shadow:0 0 23px #73eacb40}
.loc-bottom{display:flex; justify-content:space-between; gap:20px; align-items:center; padding:20px 0 0}
.loc-remote{display:flex; align-items:center; gap:13px}
.loc-remote-icon{width:42px; height:42px; border:1px solid #7cdacb44; border-radius:50%; display:grid; place-items:center; background:#72decb0a; flex:none}
.loc-remote-icon svg{width:22px; height:22px; stroke:#9ee5d4; fill:none}
.loc-remote strong{font-size:14px; display:block}
.loc-remote p{font-size:12px}
.loc-bottom a{color:#b5e3de; font-size:13px; font-weight:600; white-space:nowrap}
.loc-bottom a:hover{text-decoration:underline}
.loc-bottom-links{display:flex; gap:22px; flex-wrap:wrap}
.loc-paused *{animation-play-state:paused!important}
.loc-sr{position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%)}
@keyframes loc-travel{to{stroke-dashoffset:0}
}
@keyframes loc-pulse{0%{transform:scale(.55); opacity:.8}
90%,100%{transform:scale(1.75); opacity:0}
}
@keyframes loc-scan{0%{transform:translateX(-70%)}
100%{transform:translateX(70%)}
}
@media(max-width:1100px){.loc-shell{grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr)}
.loc-side{padding:18px; gap:10px}
.loc-mapname{font-size:12px}
.loc-citypick{font-size:11px!important}
}
@media(max-width:780px){.loc-top{display:block}
.loc-top p{margin-top:14px; max-width:620px}
.loc-shell{grid-template-columns:1fr}
.loc-side{border-left:0; border-top:1px solid #91bac529}
.loc-mapname{font-size:clamp(9px,2.2vw,12px)}
.loc-pin{width:25px; height:25px}
.loc-mapname{left:13px}
.loc-pin.left .loc-mapname{right:13px}
.loc-citypick{font-size:13px!important; padding:10px}
.loc-bottom{align-items:start; flex-direction:column}
.loc-bottom-links{padding-left:55px}
.loc-maphead,.loc-mapfoot{padding:10px 12px}
.loc-mapfoot{font-size:10px}
.loc-side{gap:12px}
}
@media(max-width:390px){.loc-mapname{font-size:9px}
.loc-pin{width:20px; height:20px}
.loc-mapname{left:10px}
.loc-pin.left .loc-mapname{right:10px}
.loc-dot{width:6px; height:6px}
.loc-pin.is-base .loc-dot{width:10px; height:10px}
.loc-citypick{font-size:12px!important; padding:8px 5px}
.loc-cityrow>a{padding:0 5px}
.loc-maphead{font-size:9px}
}


  .twg-locations { --ink: #f0f6fb; --muted: #a7bac7; scroll-margin-top: 88px; }
  .twg-locations h2, .twg-locations h3, .twg-locations h4 { color: var(--lc-ink); font-family: inherit; }
  .twg-locations .loc-remote strong { color: var(--lc-ink); }
  .twg-locations .loc-search input { box-shadow: none; border-radius: 0; }
  .twg-locations .loc-kicker { color: #82dbc9; font-size: 11px; font-weight: 700; line-height: 1.5; letter-spacing: .18em; text-transform: uppercase; }
  .twg-locations .loc-side .loc-kicker { font-size: 9px; }
  .loc-maphead { text-transform: uppercase; }
  .loc-atlas-background { position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: contain; }
  .loc-sweep { will-change: transform; }
  .loc-route.dim .loc-flow { animation-play-state: paused; }
  .loc-cityrow[hidden], .loc-selected[hidden] { display: none !important; }
  .twg-locations .loc-citypick, .twg-locations .loc-cityrow > a, .twg-locations .loc-pause { min-height: 44px; }
  @media (prefers-reduced-motion: reduce) {
    .loc-motion-opt-in:not(.loc-paused) .loc-flow { animation: loc-travel var(--dur) linear infinite !important; animation-delay: var(--delay) !important; }
    .loc-motion-opt-in:not(.loc-paused) .loc-dot::after { animation: loc-pulse 3s ease-out infinite !important; }
    .loc-motion-opt-in:not(.loc-paused) .loc-sweep { animation: loc-scan 12s linear infinite !important; }
  }
</style>
