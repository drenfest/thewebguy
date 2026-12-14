<script module>
  // Each outline sits on the same drafting grid. The lighter layers echo the hero's strands.
  const motifs = {
    repair: "M13 19h46v34H13z M13 27h46 M18 23h1m3 0h1m3 0h1 M22 41h7l4-8 6 15 4-7h7",
    speed: "M16 50a25 25 0 1 1 40 0 M22 46a18 18 0 1 1 28 0 M33 37l17-16-11 20a4 4 0 1 1-6-4 M29 53h14",
    topology: "M36 12l22 36H14z M36 12v22L14 48 M36 34l22 14 M30 12a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M30 34a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M52 48a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M8 48a6 6 0 1 0 12 0a6 6 0 1 0-12 0",
    layers: "M36 10l26 14-26 14L10 24z M11 33l25 14 25-14 M11 42l25 14 25-14 M23 24l13-7 13 7-13 7z",
    revisions: "M17 13h29l10 10v14M46 13v10h10M17 13v43h17 M25 27h13m-13 8h16m-16 8h6 M37 48l8 8 16-18",
    tracking: "M13 13v41h46 M21 44l10-14 12 6 15-18 M21 49v-5 M31 49V37 M43 49V42 M55 49V30",
    links: "M40 45l-7 7a13 13 0 1 1-18-18l8-8a13 13 0 0 1 18 0 M32 24l7-7a13 13 0 1 1 18 18l-8 8a13 13 0 0 1-18 0 M25 45l22-22",
    shop: "M17 24h38l3 31H14z M26 28V20a10 10 0 0 1 20 0v8 M28 40l6 6 11-12",
    layout: "M12 14h48v40H12z M12 23h48 M19 29h13v18H19z M39 30h14 M39 36h14 M39 43h8",
    trace: "M13 29a17 17 0 1 0 34 0a17 17 0 1 0-34 0 M42 41l16 16 M26 23l-6 6 6 6 M34 23l6 6-6 6",
    guard: "M36 9l21 8v16q0 14-21 25Q15 47 15 33V17z M25 32l8 8 14-16",
    automation: "M49 22a19 19 0 0 0-32 13 M17 35l-6-8m6 8 8-7 M23 46a19 19 0 0 0 32-13 M55 33l6 8m-6-8-8 7 M29 34l5 5 9-11"
  };
  const topics = {
    'start-here': 'trace', 'front-end-layout': 'layout', 'forms-tracking-data': 'tracking',
    'wordpress-cms': 'layers', 'seo-pages-ai': 'topology', 'ai-development': 'revisions',
    'ecommerce-checkout': 'shop', 'website-fixes': 'repair', 'page-speed': 'speed',
    'technical-seo': 'topology', 'wordpress-support': 'layers', 'ai-website-cleanup': 'revisions',
    'tracking-analytics': 'tracking', 'api-integrations': 'links', 'ecommerce-support': 'shop',
    'landing-pages': 'layout', 'production-debugging': 'trace', 'security-hosting': 'guard',
    'automation-internal-tools': 'automation'
  };
</script>

<script>
  let { topic } = $props();
  const id = $props.id();
  const outline = $derived(motifs[topics[topic]] || motifs.repair);
</script>

<svg class="archive-illustration" viewBox="0 0 150 80" fill="none" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id={id}>
      <stop stop-color="#6aaff7" /><stop offset=".52" stop-color="#70dfeb" /><stop offset="1" stop-color="#bcf5c9" />
    </linearGradient>
  </defs>
  <g stroke={`url(#${id})`} stroke-width=".65">
    {#each [0, 1, 2, 3, 4, 5, 6] as i}
      <path opacity={0.08 + .032 * i} d={`M-6 ${32+i*5} C40 ${30+i*6} 22 ${53+i*2} 69 ${56+i*2} S119 ${40-i*4} 157 ${41-i*5}`} />
    {/each}
    <ellipse cx="78" cy="64" rx="42" ry="9" opacity=".32"/>
    <ellipse cx="78" cy="64" rx="36" ry="6" opacity=".28"/>
    <ellipse class="archive-orbit" cx="78" cy="64" rx="42" ry="9" stroke-width="1.5" stroke-dasharray="13 68" />
  </g>
  <g class="archive-motif" stroke={`url(#${id})`} stroke-linecap="round" stroke-linejoin="round">
    {#each [4, 3, 2, 1, 0] as layer}
      <path d={outline} transform={`translate(${43-layer*1.1} ${2+layer*1.4})`} opacity={layer ? .32 - layer * .05 : 1} stroke-width={layer ? 1 : 1.7} />
    {/each}
  </g>
</svg>

<style>
  .archive-illustration { display:block; width:144px; height:auto; pointer-events:none; background:radial-gradient(ellipse,#238e9850,transparent 68%); }
  @media (prefers-reduced-motion:no-preference) {
    .archive-motif { transition:transform .45s ease; }
    :global(.archive-topic:is(:hover,:focus-within)) .archive-motif { transform:translateY(-3px); }
    :global(.archive-topic:is(:hover,:focus-within)) .archive-orbit { animation:travel 1.35s linear 2; }
    @keyframes travel { to { stroke-dashoffset:-81; } }
  }
</style>
