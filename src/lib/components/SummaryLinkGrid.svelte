<script>
  import SignalTrace from "./SignalTrace.svelte";
  let { items = [], className = "summary-link-grid" } = $props();

  function linkTitle(item) {
    return item.titleAttr || `View ${item.title}`;
  }

  function bulletsFor(item) {
    return (item.bullets || []).slice(0, 5);
  }
</script>

{#if items.length}
  <div class={className}>
    {#each items as item, index}
      <article class="summary-link-card" class:place-card={item.href?.startsWith("/locations/")}>
        {#if item.href?.startsWith("/locations/")}
          <svg class="place-pin" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" />
          </svg>
        {:else if item.label}
          <div class="path-visual"><span class="path-label">{item.label}</span><SignalTrace variant={index} /></div>
        {/if}
        <h3>{item.title}</h3>
        {#if item.copy}<p>{item.copy}</p>{/if}
        {#if bulletsFor(item).length}
          <ul>
            {#each bulletsFor(item) as bullet}
              <li>{bullet}</li>
            {/each}
          </ul>
        {/if}
        {#if item.href}
          <a class="text-link" href={item.href} title={linkTitle(item)}>{item.linkLabel || "View details"}</a>
        {/if}
      </article>
    {/each}
  </div>
{/if}
