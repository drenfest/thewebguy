<script>
  let { site } = $props();
  let selected = $state(0);
  let zoomed = $state(false);
  let expanded = $state(false);
  let viewer;
  let viewport;
  const shot = $derived(site.screenshots[selected] || site.screenshots[0]);
  const preview = $derived(shot.preview ?? shot);
  const headingId = $props.id();

  function expand() {
    zoomed = false;
    expanded = true;
    viewer.showModal();
    viewport.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }
</script>

{#if site.screenshots.length > 1}
  <div class="capture-tabs" role="group" aria-label="Choose a website screenshot">
    {#each site.screenshots as screenshot, index}
      <button type="button" aria-pressed={selected === index} onclick={() => selected = index}>{screenshot.label}</button>
    {/each}
  </div>
{/if}

<figure class="capture-viewer">
  <figcaption>
    <span aria-live="polite">{shot.label}</span>
    <button type="button" onclick={expand} aria-haspopup="dialog">Expand screenshot <span aria-hidden="true">⤢</span></button>
  </figcaption>
  {#key shot.src}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users need to scroll this full-page capture independently.) -->
    <div class="capture-viewport" tabindex="0" role="region" aria-label={`Scroll through the ${site.shortName} screenshot`}>
      <img src={preview.src} width={preview.width} height={preview.height} alt={shot.alt} loading="lazy" decoding="async" />
    </div>
  {/key}
</figure>

<dialog class="capture-dialog" bind:this={viewer} onclose={() => expanded = false} aria-labelledby={headingId}>
  <div class="capture-toolbar">
    <strong id={headingId}>{site.shortName} · {shot.label}</strong>
    <button type="button" onclick={() => zoomed = !zoomed} aria-pressed={zoomed}>{zoomed ? 'Fit width' : 'Zoom in'}</button>
    <button type="button" onclick={() => viewer.close()}>Close <span aria-hidden="true">×</span></button>
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users need to pan the image when zoomed.) -->
  <div class="capture-viewport" class:zoomed bind:this={viewport} role="region" tabindex="0" aria-label="Expanded website screenshot">
    {#if expanded}
      <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} decoding="async" />
    {/if}
  </div>
</dialog>

<style>
  .capture-viewport img { height: auto; }
</style>
