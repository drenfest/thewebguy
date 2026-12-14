<script>
  let { proof } = $props();
</script>

{#if proof}
  <section class="section proof-panel-section section-effect section-effect--signals section-effect--low">
    <div class="proof-panel" class:proof-panel--featured={proof.items.length === 1 && proof.items[0].href}>
      <div class="proof-panel-copy">
        {#if proof.eyebrow}<p class="eyebrow">{proof.eyebrow}</p>{/if}
        <h2>{proof.heading}</h2>
        {#if proof.intro}<p>{proof.intro}</p>{/if}
      </div>
      <ul class="proof-panel-list">
        {#each proof.items as item}
          <li class:proof-subsection={proof.subsections}>
            {#if proof.items.length === 1 && item.href}
              <svg class="proof-trace" aria-hidden="true" viewBox="0 0 356 72" fill="none">
                {#each [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15] as i}
                  <path d={`M0 ${8+i*3.8}C55 ${8+i*3.8},65 ${94-5*i},120 40S195 ${12+i*5},240 36S298 ${2+i*4},334 36`} stroke={i<8 ? "#73c3fa" : "#91f1ce"} opacity={0.14+i*.019} stroke-width=".75" />
                {/each}
                <circle cx="334" cy="36" r="19" fill="#0f2b31" stroke="#88eac885" />
                <path d="m326 36 5 5 11-12" stroke="#a6f6da" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            {/if}
            {#if proof.subsections}
              <h3>{item.label}</h3>
              <p>{item.copy}</p>
            {:else}
              <strong>{#if item.href}<a href={item.href} title={item.title || `${item.label} — ${proof.heading}`}>{item.label} <i aria-hidden="true">↗</i></a>{:else}{item.label}{/if}</strong>
              <span>{item.copy}</span>
            {/if}
          </li>
        {/each}
      </ul>
    </div>
  </section>
{/if}

<style>
  .proof-panel-list li.proof-subsection {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .proof-subsection h3 {
    margin: 0;
    color: var(--accent);
    font-size: clamp(1.05rem, 1.5vw, 1.25rem);
    line-height: 1.35;
  }

  .proof-subsection p {
    margin: 0;
    color: rgba(236, 246, 242, 0.86);
    line-height: 1.58;
  }
</style>
