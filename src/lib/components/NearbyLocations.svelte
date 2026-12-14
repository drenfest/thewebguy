<script>
  import SectionHeading from "./SectionHeading.svelte";
  import { explorerCities } from "$lib/data/location-explorer.js";
  import { locationUrl } from "$lib/data/content.js";
  import { resolveLocations } from "$lib/data/relationships.js";

  let { slugs = [], current } = $props();
  const locations = $derived(resolveLocations(slugs));
  const pins = $derived(explorerCities.filter(pin => pin.slug === current || locations.some(place => place.slug === pin.slug)));
  let preview = $state("");
  const active = $derived(pins.find(pin => pin.slug === preview) || pins.find(pin => pin.slug === current));
</script>

{#if locations.length}
  <section class="section soft-section split-section local-connections">
    <div>
      <SectionHeading eyebrow="Regional service area" h2="Website support nearby" body="Explore hourly or project-based remote support for businesses in the surrounding area." />
      <nav aria-label="Nearby website support locations">
        {#each locations as place}
          <a href={locationUrl(place.slug)} title={`Explore website support in ${place.city}, ${place.state}`}
            onpointerenter={() => preview = place.slug} onpointerleave={() => preview = ""}
            onfocus={() => preview = place.slug} onblur={() => preview = ""}>
            {place.city}, {place.state} <span aria-hidden="true">↗</span>
          </a>
        {/each}
        <a href="/locations/" title="Explore the full map of regional website support locations">All service areas <span aria-hidden="true">→</span></a>
      </nav>
    </div>
    {#if active}
      <div class="regional-map" aria-hidden="true">
        <img src="/images/locations/regional-service-area.svg" width="960" height="670" alt="" loading="lazy" />
        <svg viewBox="0 0 960 670" fill="none">
          {#each pins as pin}
            {#if pin.path}
              <path d={pin.path} class:lit={pin === active || active.base} pathLength="100" />
            {/if}
          {/each}
          {#each explorerCities as city}
            <circle cx={city.x*9.6} cy={city.y*6.7} r={city === active ? 11 : 6} class:lit={city === active || city.base} />
          {/each}
        </svg>
        <strong style:left={active.x+"%"} style:top={active.y+"%"}>{active.name}, {active.state}</strong>
        <small>Freeport · Remote connections</small>
      </div>
    {/if}
  </section>
{/if}

<style>
  .local-connections {align-items:center;}
  nav a { display:flex; align-items:center; justify-content:space-between; padding:15px 4px; color:#d1e3ed; border-top:1px solid var(--line); text-decoration:none; font-weight:530; }
  nav a:hover, nav a:focus-visible, nav a:last-child, nav span { color:var(--accent-dark); }
  .regional-map {position:relative; margin:0; border-radius:16px; border:1px solid #314f61; background:radial-gradient(ellipse at 50% 40%,#193d49,#0a1a28 70%); overflow:hidden;}
  img {display:block; width:100%; height:auto;}
  svg {position:absolute; inset:0; width:100%; height:100%;}
  path {stroke:#91cfea77; stroke-width:2;}
  path.lit {stroke:#99f5d9; stroke-width:3; stroke-dasharray:3 1; animation: connect 1.8s linear 2;}
  circle {fill:#83bcd5; opacity:.65;}
  circle.lit {fill:#b5ffe2; opacity:1; filter:drop-shadow(0 0 9px #7dffdc);}
  .regional-map strong {position:absolute; transform:translate(-50%, -133%); padding:4px 9px; background:#0a1d28ec; border:1px solid #7ddfc674; font-size:clamp(11px,1.05vw,16px); white-space:nowrap; border-radius:6px; color:#caffe9;}
  .regional-map small {position:absolute; bottom:5%; left:5%; color:#b0cad4; text-transform:uppercase; letter-spacing:.1em; font:10px/1.3 var(--font-mono);}
  @keyframes connect { to {stroke-dashoffset:-12;} }
  @media(max-width:560px) {
    .regional-map strong {padding:2px 5px;font-size:10px;transform:translate(-50%,-120%);}
    .regional-map small {font-size:8px; bottom:3%;}
  }
</style>
