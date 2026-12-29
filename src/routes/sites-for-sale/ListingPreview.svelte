<script>
  import { siteForSaleUrl } from "$lib/data/content.js";

  let { site, detail = false } = $props();
  const host = $derived(new URL(site.liveUrl).hostname.replace(/^www\./, ''));
  const shot = $derived(site.screenshots[0]);
  const thumbnail = $derived(shot.thumbnail ?? shot);
</script>

<div class="listing-preview">
  <div class="browser-chrome"><i aria-hidden="true"></i>{host}<span>{site.category}</span></div>
  <a class="listing-capture" href={detail ? site.liveUrl : siteForSaleUrl(site.slug)}
    target={detail ? "_blank" : undefined} rel={detail ? "noreferrer" : undefined}
    title={detail ? `${site.liveLabel} — ${site.name}` : `Explore the ${site.name} listing and website screenshots`}>
    <img src={thumbnail.src} width={thumbnail.width} height={thumbnail.height} alt={shot.alt} loading={detail ? "eager" : "lazy"} decoding="async" />
  </a>
  {#if detail}
    <a class="preview-jump" href="#screenshots" title={`Inspect full-page screenshots of ${site.name}`}>
      <span>{shot.label}</span>
      <strong>Full view ↓</strong>
    </a>
  {/if}
</div>
