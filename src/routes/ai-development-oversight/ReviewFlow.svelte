<script>
  import { onMount } from "svelte";
  const uid = $props.id();
  let diagram;
  let visible = $state(false);
  onMount(() => {
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(diagram);
    return () => observer.disconnect();
  });
</script>

<svg class="review-flow" class:visible bind:this={diagram} viewBox="0 0 480 242" aria-hidden="true" fill="none">
  <defs>
    <linearGradient id={uid+"-wire"} x1="0" x2="1" y1="0" y2="0">
      <stop stop-color="#63bafa" stop-opacity=".06"/><stop offset=".4" stop-color="#7ac5f4"/>
      <stop offset=".6" stop-color="#95ead8"/><stop offset="1" stop-color="#aaffe5" stop-opacity=".08"/>
    </linearGradient>
    <radialGradient id={uid+"-focus"}>
      <stop stop-color="#69e8cf" stop-opacity=".16" /><stop offset="1" stop-color="#7dc9fa" stop-opacity="0" />
    </radialGradient>
  </defs>

  <ellipse cx="240" cy="120" rx="210" ry="119" fill={"url(#"+uid+"-focus)"} />
  <g stroke={"url(#"+uid+"-wire)"}>
    {#each [0,1,2] as n}
      <ellipse cx="240" cy="163" rx={120 + n*23} ry={39 + n*9} opacity={.36-n*.085}/>
    {/each}
    {#each Array(20) as _, i}
      {@const v = i - 9.5}
      {@const path = "M0 "+(114+v*8)+" C108 "+(114+v*8)+" 96 "+(112-v*4)+" 240 112 S365 "+(114+v*1.8)+" 480 "+(114+v*1.8)}
      <path d={path} opacity={.12+(i%5)*.055} />
      {#if i%4 === 0}<path class="streak" d={path} pathLength="100" stroke-dasharray="6 94" stroke-dashoffset={i*4} stroke-width="1.6" style:animation-delay={i*36+"ms"} />{/if}
    {/each}
  </g>
  {#each [154,130,106] as y, i}
    <g transform={"translate(240 "+y+")"}>
      <path d="M-86 0 0-43 86 0v7L0 50-86 7Z" stroke="#77d7f2" opacity=".32" fill="#081921"/>
      <path d="M-86 0 0-43 86 0 0 43Z" fill={i===2?"#163f47":"#153141"} stroke={i===2?"#8af6df":"#6bb8fa"} opacity={.56+i*.2}/>
      {#each [0,1,2,3] as n}
        <path d="M-68 0 0 34 68 0" transform={"scale("+(1-n*.1)+")"} stroke="#aaf8dd" opacity=".2" stroke-width=".8"/>
      {/each}
    </g>
  {/each}
  <path d="M240 36 275 53V85Q275 113 240 130Q205 113 205 85V53Z" fill="#0c2430" stroke="#a3f7df" stroke-width="1.6"/>
  <path d="M223 82 235 94 258 68" stroke="#b2ffde" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#9adbed">
    {#each [82,398] as x}
      <circle cx={x} cy="114" r="9" stroke="currentColor" fill="none" opacity=".24" />
      <circle cx={x} cy="114" r="3" />
    {/each}
  </g>
</svg>

<style>
  svg {width:100%; max-width:550px; display:block; margin:clamp(10px,2vw,30px) 0 0;}
  @media (prefers-reduced-motion:no-preference) {
    .visible .streak { animation: inspect 1.8s ease-in-out 2; }
    @keyframes inspect { from {stroke-dashoffset:100;} to {stroke-dashoffset:0;} }
  }
  @media (max-width:920px) { svg { max-width:380px; margin:6px auto 0; } }
</style>
