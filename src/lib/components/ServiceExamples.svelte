<script>
  import SectionHeading from "./SectionHeading.svelte";
  let { guide } = $props();
  const withContext = $derived(guide?.links.some(link => link.context));
</script>

{#if guide}
  <section class="section service-examples" aria-labelledby="task-examples">
    <SectionHeading eyebrow={guide.label} h2={guide.heading} body={guide.intro} id="task-examples" />
    {#each guide.groups as group}
      <div class="examples-group">
        <h3>{group.heading}</h3>
        <div class="examples-list">
          {#each group.items as item}
            <details id={item.id} open={item.expanded}>
              <summary>{item.heading}</summary>
              <p>{item.copy}</p>
            </details>
          {/each}
        </div>
      </div>
    {/each}
    {#if withContext}
      <h2 class="related-heading">Related help and work notes</h2>
    {:else if guide.tip}
      <p class="example-tip">{guide.tip}</p>
    {/if}
    <ul class="example-links" class:with-context={withContext}>
      {#each guide.links as link}
        <li>
          {#if link.context}
            <p class="eyebrow">{link.href.startsWith("/fix-notes/") ? "Work note" : "Related service"}</p>
            <p>{link.context}</p>
          {/if}
          <a class="text-link" href={link.href} title={link.title}>{link.text}</a>
        </li>
      {/each}
    </ul>
  </section>
{/if}

<style>
  .examples-group {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.25fr);
    gap: clamp(1rem, 4vw, 4rem);
    margin-top: 2rem;
  }
  .examples-group h3 { margin: 0; font-size: clamp(1.12rem, 2vw, 1.42rem); line-height: 1.35; }
  .examples-list { min-width: 0; }
  .examples-list details { border-block-start: 1px solid currentColor; border-color: color-mix(in srgb, currentColor 22%, transparent); scroll-margin-top: 7rem; }
  .examples-list summary { cursor: pointer; padding: .95rem .25rem; font-weight: 650; line-height: 1.5; overflow-wrap: anywhere; }
  .examples-list summary:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  .examples-list p { max-width: 68ch; margin: 0 0 1.25rem; line-height: 1.7; overflow-wrap: anywhere; }
  .example-links { display: flex; flex-wrap: wrap; gap: 1rem 2rem; padding: 0; margin: 2rem 0 0; list-style: none; }
  .example-links li { min-width: 0; }
  .example-links a { white-space: normal; overflow-wrap: anywhere; }
  .example-tip { max-width: 72ch; line-height: 1.7; margin: 2rem 0 0; padding-left: 1rem; border-left: 2px solid var(--accent-dark); }
  .related-heading { margin: clamp(3rem, 6vw, 6rem) 0 0; font-size: clamp(1.6rem, 3vw, 2.6rem); }
  .example-links.with-context { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 1rem; }
  .with-context li { background: #0e1d2a; border: 1px solid var(--line); border-radius: 14px; padding: 1.5rem; display: flex; flex-direction: column; }
  .with-context li p:not(.eyebrow) { margin: .75rem 0 1.5rem; line-height: 1.6; color: var(--muted); }
  .with-context li a { margin-top: auto; align-self: start; }
  @media (max-width: 740px) {
    .examples-group { grid-template-columns: minmax(0, 1fr); }
  }
</style>
