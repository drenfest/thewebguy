<script>
  import { archiveGuidance } from "$lib/data/archive-guidance.js";
  import SignalTrace from "./SignalTrace.svelte";

  let { path } = $props();
  const guidance = $derived(archiveGuidance[path]);
  const headingId = $props.id();
</script>

{#if guidance}
  <section class="archive-guidance" aria-labelledby={headingId}>
    <div class="guidance-intro">
      <p class="eyebrow">{guidance.topic}</p>
      <h2 id={headingId}>{guidance.heading}</h2>
      <p class="guidance-lead">{guidance.intro}</p>
    </div>
    <ol>
      {#each guidance.checks as [label, detail], index}
        <li>
          <span class="guidance-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{label}</h3>
            <p>{detail}</p>
          </div>
        </li>
      {/each}
    </ol>
    <a class="guidance-next" href={guidance.next.href} title={guidance.next.title}>
      <span>{guidance.next.label}</span>
      <span class="guidance-trace" aria-hidden="true"><SignalTrace variant={2} /></span>
      <span aria-hidden="true">↗</span>
    </a>
  </section>
{/if}

<style>
  .archive-guidance {
    display: grid;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    grid-template-rows: auto 1fr;
    gap: 26px clamp(40px, 7vw, 108px);
    padding: var(--section-space) var(--page-edge);
    align-items: start;
    background: radial-gradient(ellipse at 8% 20%, #14384785, transparent 68%), var(--paper);
    border-bottom: 1px solid var(--line);
  }
  .archive-guidance h2 {
    font: 580 clamp(30px, 3.25vw, 50px)/1.1 Inter, system-ui, sans-serif;
    letter-spacing: -.05em;
    color: var(--ink);
    margin: 0;
    text-wrap: balance;
  }
  .guidance-intro .guidance-lead {
    color: #c2d4e0;
    margin: 18px 0 0;
    font-size: clamp(16px, 1.2vw, 18px);
    line-height: 1.72;
    max-width: 54ch;
  }
  .archive-guidance ol {
    grid-column: 2;
    grid-row: 1 / 3;
    list-style: none;
    padding: 0;
    margin: 0;
    border-top: 1px solid var(--line);
  }
  .archive-guidance li {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 20px;
    margin: 0;
    padding: clamp(20px, 2vw, 28px) 0;
    border-bottom: 1px solid var(--line);
  }
  .guidance-number {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--accent-dark);
    font: 500 11px/1.4 var(--font-mono);
    height: 25px;
  }
  .guidance-number::before {
    content: "";
    width: 6px;
    height: 6px;
    background: var(--accent);
    box-shadow: 0 0 12px #83dfcd80;
    transform: rotate(45deg);
  }
  .archive-guidance li h3 {
    color: var(--ink);
    font: 590 clamp(19px, 1.55vw, 24px)/1.25 Inter, system-ui, sans-serif;
    letter-spacing: -.03em;
    margin: 0 0 8px;
  }
  .archive-guidance li p {
    font-size: clamp(15px, 1.1vw, 17px);
    line-height: 1.7;
    color: var(--muted);
    max-width: 70ch;
    margin: 0;
  }
  .archive-guidance .guidance-next {
    display: flex;
    align-items: center;
    gap: 16px;
    width: fit-content;
    max-width: 100%;
    min-height: 46px;
    color: var(--accent-dark);
    border-bottom: 1px solid #91dbc553;
    font: 600 15px/1.45 var(--font-body);
    padding: 6px 0;
    text-decoration: none;
  }
  .guidance-trace { flex: 0 0 clamp(64px, 6vw, 100px); height: 32px; }
  .guidance-next > span:last-child { font: 500 19px/1 system-ui, sans-serif; }
  .archive-guidance .guidance-next:is(:hover, :focus-visible) {
    color: #e4fff5;
    border-color: var(--accent);
    background: none;
  }
  @media (max-width: 860px) {
    .archive-guidance { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; gap: 24px; }
    .archive-guidance ol { grid-area: auto; }
    .archive-guidance li { gap: 12px; }
    .archive-guidance .guidance-next { gap: 10px; }
  }
  @media (max-width: 400px) {
    .guidance-trace { display: none; }
  }
</style>
