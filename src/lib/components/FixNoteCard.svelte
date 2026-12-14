<script>
  import { formatFixNoteCharge } from "$lib/data/fix-note-billing.js";
  import { fixNoteCategorySlug, fixNoteCategoryUrl, fixNoteDisplayDate, fixNoteUrl } from "$lib/data/content.js";

  let {
    note = null,
    className = "",
    showTools = true,
    showTags = false
  } = $props();

  const categorySlug = $derived(note ? fixNoteCategorySlug(note.category) : "");
  const tools = $derived((note?.toolsUsed || []).slice(0, 3));
  const tags = $derived((note?.tags || []).slice(0, 4));
</script>

{#if note}
  <article class={`fix-note-card ${className}`.trim()}>
    <div class="fix-note-card__meta">
      <a class="fix-note-pill" href={fixNoteCategoryUrl(categorySlug)} title={`View ${note.category} Web Fixes`}>
        {note.category}
      </a>
      <time datetime={note.date}>{fixNoteDisplayDate(note)}</time>
    </div>

    <h3><a href={fixNoteUrl(note.slug)} title={`Read the Web Fix: ${note.title}`}>{note.title}</a></h3>
    <p>{note.excerpt}</p>

    {#if note.billing}
      <p class="fix-note-card__charge">
        <strong>{formatFixNoteCharge(note.billing)}</strong> billed
        {#if note.billing.basis === "bundle"}<span> · bundled work</span>{/if}
      </p>
    {/if}

    {#if showTools && tools.length}
      <div class="fix-note-card__chips" aria-label={`${note.title} tools used`}>
        {#each tools as tool}
          <span>{tool}</span>
        {/each}
      </div>
    {:else if showTags && tags.length}
      <div class="fix-note-card__chips" aria-label={`${note.title} tags`}>
        {#each tags as tag}
          <span>{tag}</span>
        {/each}
      </div>
    {/if}

    <a class="fix-note-card__link" href={fixNoteUrl(note.slug)} title={`Read the Web Fix: ${note.title}`}>Read Web Fix <span aria-hidden="true">↗</span></a>
  </article>
{/if}
