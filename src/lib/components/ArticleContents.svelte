<script>
  let { items, id = "article-contents" } = $props();
  let expanded = $state(false);
  let active = $state("");
  let contents;

  // Use a narrow band below the sticky header to follow the reader without a scroll handler.
  $effect(() => {
    const sections = items.map(({ id }) => document.getElementById(id)).filter(Boolean);
    expanded = false;
    active = sections[0]?.id;
    if (!sections.length) return;
    let observer;
    function observeSections() {
      observer?.disconnect();
      const threshold = Math.min(260, window.innerHeight * .32);
      observer = new IntersectionObserver(() => {
        const current = sections.findLast(section => section.getBoundingClientRect().top <= threshold + 1);
        active = current?.id || sections[0].id;
      }, { rootMargin: `-${threshold}px 0px -${window.innerHeight - threshold - 2}px 0px` });
      sections.forEach(section => observer.observe(section));
    }
    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  });

  $effect(() => {
    const selected = active && contents?.querySelector('[aria-current="location"]');
    if (!selected || contents.scrollHeight <= contents.clientHeight || contents.matches(":focus-within, :hover")) return;
    const bounds = contents.getBoundingClientRect();
    const rect = selected.getBoundingClientRect();
    if (rect.bottom > bounds.bottom || rect.top < bounds.top) {
      contents.scrollTop += rect.top - bounds.top - contents.clientHeight / 3;
    }
  });
</script>

<nav class="article-toc" class:is-expanded={expanded} aria-label="Article table of contents" bind:this={contents}>
  <strong>In this guide</strong>
  <button type="button" class="article-toc-toggle" aria-expanded={expanded} aria-controls={id} onclick={() => expanded = !expanded}>
    In this guide · {items.length} sections <span aria-hidden="true">{expanded ? "−" : "+"}</span>
  </button>
  <ol {id}>
    {#each items as item, index}
      <li>
        <a href={`#${item.id}`} title={`Jump to ${item.label} in this guide`} aria-current={active === item.id ? "location" : undefined}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.label}
        </a>
      </li>
    {/each}
  </ol>
</nav>
