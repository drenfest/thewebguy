<script>
  import { onMount } from "svelte";
  import { fixNoteUrl } from "$lib/data/content.js";
  import { createFormSignal } from "$lib/motion/form-signal.js";

  let { note } = $props();
  let canvas;
  let paused = $state(false);
  let animation;

  onMount(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    animation = createFormSignal(canvas, paused);
    const updatePreference = () => {
      paused = preference.matches;
      animation.setPaused(paused);
    };
    preference.addEventListener("change", updatePreference);
    return () => {
      preference.removeEventListener("change", updatePreference);
      animation.destroy();
    };
  });

  function toggleMotion() {
    paused = !paused;
    animation?.setPaused(paused);
  }
</script>

<section class="work-repair" id="work-log-repair" aria-labelledby="home-repair-heading">
  <canvas class="work-repair__canvas" bind:this={canvas} aria-hidden="true"></canvas>
  <p class="work-repair__index">02 / <span>{note.category}</span></p>
  <div class="work-repair__grid">
    <div class="work-repair__copy">
      <p class="work-repair__eyebrow">A repair from the work log</p>
      <h2 id="home-repair-heading">A broken visitor form, <em>traced to script timing.</em></h2>
      <dl class="work-repair__comparison">
        <div class="work-repair__row">
          <dt>Before</dt>
          <dd>{note.problemSummary}</dd>
        </div>
        <div class="work-repair__row work-repair__row--after">
          <dt>After</dt>
          <dd>{note.resultSummary}</dd>
        </div>
      </dl>
      <a class="work-repair__link" href={fixNoteUrl(note.slug)} title={`Read the ${note.title} repair and verification checks`}>Read the repair and checks <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <p class="work-repair__caption"><span aria-hidden="true"></span> Signal flow / failed vs. working form</p>
  <button class="work-repair__motion" type="button" aria-pressed={paused} onclick={toggleMotion}>
    <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Resume motion" : "Pause motion"}
  </button>
</section>

<style>
  .work-repair { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; min-height: min(840px, 100svh); padding: clamp(60px, 8vw, 125px) clamp(24px, 7vw, 125px); scroll-margin-top: 88px; border-top: 1px solid #89c9e426; color-scheme: dark; color: #f2f5f7; background: #08121b; }
  .work-repair__canvas { position: absolute; inset: 0; z-index: -3; width: 100%; height: 100%; pointer-events: none; }
  .work-repair::before { content: ""; position: absolute; inset: 0; z-index: -2; background: linear-gradient(90deg, transparent 25%, #08121b12 42%, #08121bc7 59%, #08121bf8 76%), linear-gradient(0deg, #08121b 0%, transparent 15%, transparent 90%, #08121b 100%); pointer-events: none; }
  .work-repair__grid { width: 100%; max-width: 1550px; margin-inline: auto; display: grid; grid-template-columns: 1.05fr 1fr; gap: 8%; align-items: center; }
  .work-repair__grid::before { content: ""; grid-column: 1; grid-row: 1; min-height: 550px; }
  .work-repair__copy { position: relative; grid-column: 2; grid-row: 1; max-width: 600px; }
  .work-repair .work-repair__eyebrow { display: flex; align-items: center; gap: 12px; margin: 0; color: #96d6e3; font-size: 10px; font-weight: 500; line-height: 1.6; letter-spacing: .16em; text-transform: uppercase; }
  .work-repair__eyebrow::before { content: ""; width: 26px; height: 1px; flex-shrink: 0; background: #7ddcaa; }
  .work-repair h2 { margin: 22px 0 24px; color: #f2f5f7; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: clamp(36px, 4.3vw, 76px); font-weight: 550; line-height: 1.035; letter-spacing: -.06em; text-wrap: balance; }
  .work-repair h2 em { font-style: normal; color: #a3cee2; }
  .work-repair .work-repair__comparison { display: block; border-top: 1px solid #91bace32; margin: 32px 0 0; }
  .work-repair__row { display: grid; grid-template-columns: 88px 1fr; gap: 15px; padding: 20px 0; border-bottom: 1px solid #91bace32; align-items: start; }
  .work-repair .work-repair__row dt { display: flex; align-items: center; gap: 7px; margin: 0; padding: 5px 0 0; border: 0; color: #a8bac7; font-size: 11px; font-weight: 600; line-height: 1.7; letter-spacing: .12em; text-transform: uppercase; }
  .work-repair__row dt::before { content: ""; width: 6px; height: 6px; flex-shrink: 0; border-radius: 50%; background: #7199b7; }
  .work-repair .work-repair__row--after dt { color: #b6f0c8; }
  .work-repair__row--after dt::before { background: #9aefa8; box-shadow: 0 0 12px #9aefa8; }
  .work-repair .work-repair__row dd { margin: 0; padding: 0; border: 0; color: #b1c2cd; font-size: clamp(14px, 1.05vw, 17px); line-height: 1.7; }
  .work-repair .work-repair__link { display: inline-flex; align-items: center; gap: 22px; min-height: 44px; margin-top: 28px; padding-bottom: 10px; color: #b6f0c8; border-bottom: 1px solid #b6f0c866; font-size: 13px; font-weight: 600; text-decoration: none; }
  .work-repair .work-repair__link:hover { color: #fff; }
  .work-repair .work-repair__index { position: absolute; top: 32px; left: clamp(24px, 7vw, 125px); margin: 0; color: #8ba6b9; font: 10px/1.6 var(--font-mono); letter-spacing: .16em; text-transform: uppercase; }
  .work-repair__index span { color: #b1d9e6; }
  .work-repair .work-repair__caption { position: absolute; bottom: 34px; left: clamp(24px, 7vw, 125px); display: flex; align-items: center; gap: 12px; margin: 0; color: #93aebb; font-size: 10px; line-height: 1.6; letter-spacing: .12em; text-transform: uppercase; }
  .work-repair__caption span { width: 24px; height: 1px; background: linear-gradient(90deg, #50a8e3, #9cefae); }
  .work-repair .work-repair__motion { position: absolute; bottom: 24px; right: clamp(24px, 7vw, 125px); display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 9px 13px; color: #adcad9; background: #0e1b25; border: 1px solid #89c9e433; border-radius: 5px; font: inherit; font-size: 11px; cursor: pointer; }
  .work-repair .work-repair__motion:hover { color: #fff; background: #1b3544; }
  .work-repair :is(a, button):focus-visible { outline: 2px solid #b6f0c8; outline-offset: 5px; }
  @media (max-width: 800px) {
    .work-repair { display: block; min-height: 0; padding: 40px 24px 90px; }
    .work-repair__grid { grid-template-columns: 1fr; gap: 0; }
    .work-repair__grid::before { grid-column: 1; grid-row: 1; height: 48vw; min-height: 350px; max-height: 440px; }
    .work-repair__copy { grid-column: 1; grid-row: 2; }
    .work-repair::before { background: linear-gradient(0deg, #08121b 0%, #08121b 49%, #08121b00 74%, #08121b00 92%, #08121b 100%); }
    .work-repair h2 { font-size: clamp(35px, 8vw, 56px); }
    .work-repair__row { grid-template-columns: 70px 1fr; }
    .work-repair .work-repair__caption { display: none; }
    .work-repair .work-repair__index { top: 22px; left: 24px; font-size: 9px; }
    .work-repair .work-repair__motion { bottom: 20px; right: 24px; }
  }
</style>
