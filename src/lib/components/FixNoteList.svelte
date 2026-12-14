<script>
  import { tick } from 'svelte';
  import FixNoteCard from "./FixNoteCard.svelte";
  import { fixNoteCategories, fixNoteCategoryUrl } from "$lib/data/content.js";

  let {
    notes = [],
    currentCategorySlug = "",
    showCategoryNav = true,
    emptyMessage = "No Web Fixes are published in this category yet.",
    pageSize = 0,
    searchable = false
  } = $props();

  let query = $state("");
  let currentPage = $state(0);
  let resultHeading = $state();
  const filteredNotes = $derived(notes.filter((note) =>
    `${note.title} ${note.excerpt} ${note.category} ${(note.toolsUsed || []).join(' ')} ${(note.tags || []).join(' ')}`
      .toLowerCase().includes(query.trim().toLowerCase())
  ));
  const pageCount = $derived(pageSize ? Math.max(1, Math.ceil(filteredNotes.length / pageSize)) : 1);
  const visibleNotes = $derived(pageSize ? filteredNotes.slice(currentPage * pageSize, (currentPage + 1) * pageSize) : filteredNotes);
  async function changePage(nextPage) {
    currentPage = nextPage;
    await tick();
    resultHeading?.focus({ preventScroll: true });
    resultHeading?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  const categoryLinks = $derived(fixNoteCategories.map((category) => ({
    ...category,
    count: category.notes.length
  })));
</script>

{#if showCategoryNav}
  <nav class="fix-note-category-nav" aria-label="Browse Web Fixes by category">
    <a class:active={!currentCategorySlug} href="/fix-notes/" title="View all Web Fixes">All Web Fixes</a>
    {#each categoryLinks as category}
      <a
        class:active={currentCategorySlug === category.slug}
        href={fixNoteCategoryUrl(category.slug)}
        title={`View ${category.label} Web Fixes`}
      >
        {category.label}
        <span>{category.count}</span>
      </a>
    {/each}
  </nav>
{/if}

{#if searchable}
  <div class="fix-note-search">
    <label for="work-note-search">Search work notes</label>
    <input id="work-note-search" type="search" bind:value={query} oninput={() => currentPage = 0} placeholder="Try forms, WordPress, tracking, or a tool name" />
    <p>Search titles, summaries, platforms, and tools. Category pages group related work.</p>
  </div>
{/if}

{#if pageSize || searchable}
  <p class="fix-note-results" tabindex="-1" bind:this={resultHeading} aria-live="polite">
    {filteredNotes.length} {filteredNotes.length === 1 ? 'work note' : 'work notes'}{query.trim() ? ` matching “${query.trim()}”` : ''}.
    {#if filteredNotes.length && pageSize} Showing {currentPage * pageSize + 1}–{Math.min((currentPage + 1) * pageSize, filteredNotes.length)}.{/if}
  </p>
{/if}

{#if filteredNotes.length}
  <div class="fix-note-list">
    {#each visibleNotes as note (note.slug)}
      <FixNoteCard {note} showTools={true} />
    {/each}
  </div>
  {#if pageSize && pageCount > 1}
    <nav class="fix-note-pagination" aria-label="Work note pages">
      <button type="button" disabled={currentPage === 0} onclick={() => changePage(currentPage - 1)}>Previous notes</button>
      <span>Page {currentPage + 1} of {pageCount}</span>
      <button type="button" disabled={currentPage + 1 === pageCount} onclick={() => changePage(currentPage + 1)}>Next notes</button>
    </nav>
  {/if}
{:else}
  <div class="fix-note-list-empty">
    <p>{query.trim() ? 'No work notes match that search. Try a broader issue or platform.' : emptyMessage}</p>
    {#if query.trim()}<button type="button" onclick={() => { query = ''; currentPage = 0; }}>Clear search</button>{/if}
    <a href="/fix-notes/" title="View all Web Fixes">View all Web Fixes</a>
  </div>
{/if}

<style>
  .fix-note-search { max-width: 760px; margin-bottom: 24px; }
  .fix-note-search label { display: block; margin-bottom: 8px; font-weight: 600; }
  .fix-note-search input { width: 100%; min-height: 48px; border: 1px solid var(--line); border-radius: 0; background: var(--panel); padding: 12px; }
  .fix-note-search p { margin: 10px 0 0; font-size: .9rem; }
  .fix-note-results { scroll-margin-top: 110px; margin-bottom: 24px; }
  .fix-note-pagination { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-top: 30px; }
  .fix-note-pagination button { min-height: 44px; }
  .fix-note-category-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: clamp(24px, 4vw, 36px);
  }

  .fix-note-category-nav a {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 36px;
    padding: 8px 11px;
    border: 1px solid rgba(8, 112, 82, 0.20);
    border-radius: 999px;
    background: rgba(255, 253, 250, 0.72);
    color: var(--accent-dark);
    font-size: 0.84rem;
    font-weight: 800;
    line-height: 1.1;
    text-decoration: none;
  }

  .fix-note-category-nav a:hover,
  .fix-note-category-nav a:focus-visible,
  .fix-note-category-nav a.active {
    border-color: rgba(48, 199, 149, 0.58);
    background: #f1fbf7;
    color: #0f3d31;
  }

  .fix-note-category-nav span {
    color: var(--muted);
    font-size: 0.76rem;
  }

  .fix-note-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .fix-note-list-empty {
    display: grid;
    gap: 12px;
    max-width: 720px;
    padding: 22px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: var(--shadow-soft);
  }

  .fix-note-list-empty p {
    margin: 0;
    color: var(--muted);
  }

  .fix-note-list-empty a {
    width: fit-content;
    color: var(--accent-dark);
    font-weight: 800;
    text-decoration: none;
  }

  @media (max-width: 780px) {
    .fix-note-list {
      grid-template-columns: 1fr;
    }

    .fix-note-category-nav {
      gap: 7px;
    }
  }
</style>
