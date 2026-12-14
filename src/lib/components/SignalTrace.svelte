<script>
  // A braid, a branch and a pulse share endpoints with the adjacent icon.
  let { variant = 0 } = $props();
  const uid = $props.id();
  const strands = $derived(Array.from({length: 12}, (_, i) => {
    const v = i - 5.5;
    switch (variant % 4) {
      case 1: return `M0 38 C55 ${38+v*.45} 66 ${8+v*1.5} 111 ${8+v*1.5} S168 ${59-v*2} 222 ${59-v*2} S274 38 320 38`;
      case 2: return `M0 ${37+v*.38} H52 Q74 ${37+v*.38} 88 ${37+v*3.5} T134 ${37+v*4} H184 Q205 ${37+v*4} 222 ${37+v*2} T278 37 H320`;
      case 3: return `M0 37 H42 C85 37 84 ${9+v*1.4} 121 ${9+v*1.4} S137 ${65-v*1.6} 171 ${65-v*1.6} S203 37 259 37 H320`;
      default: return `M0 37 C66 37 84 ${36+v*9} 166 ${36-v*1.4} S240 ${36+v*8} 320 37`;
    }
  }));
</script>

<svg class="signal-trace" viewBox="0 0 320 74" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id={uid + "-light"}>
      <stop stop-color="#75baf8" stop-opacity=".12" />
      <stop offset=".34" stop-color="#75c4ff" />
      <stop offset=".72" stop-color="#85ead3" />
      <stop offset="1" stop-color="#9ae4e3" stop-opacity=".08" />
    </linearGradient>
  </defs>
  <g stroke={"url(#"+uid+"-light)"} fill="none">
    {#each strands as d, i}
      <path {d} stroke-width=".8" opacity={i % 4 === 0 ? .7 : .28} />
      {#if i === 2 || i === 9}
        <path class="pulse" {d} pathLength="100" stroke-linecap="round" stroke-width="1.9" stroke-dasharray="2 98" stroke-dashoffset={i === 2 ? -29 : -71} />
      {/if}
    {/each}
  </g>
</svg>

<style>
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
  @media (prefers-reduced-motion: no-preference) {
    :global(:is(article, a, li):is(:hover, :focus-within)) .pulse { animation: travel 1.25s ease-in-out 2; }
    @keyframes travel { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
  }
</style>
