<script>
  import { onMount } from "svelte";
  import { createEngineeringSkills } from "$lib/motion/engineering-skills.js";

  let { scene, label, steps } = $props();
  let canvas;
  let paused = $state(false);
  let animation = $state.raw();
  let shown = 0;

  onMount(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    // Select the initial diagram before starting motion on a detail page.
    animation = createEngineeringSkills(canvas, true);
    shown = scene;
    animation.setActiveIndex(scene);
    animation.setPaused(paused);
    const update = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", update);
    return () => { preference.removeEventListener("change", update); animation.destroy(); };
  });

  $effect(() => {
    if (animation && shown !== scene) {
      shown = scene;
      animation.setActiveIndex(scene);
    }
  });

  function toggleMotion() {
    paused = !paused;
    animation?.setPaused(paused);
  }
</script>

<div class="sl-visual">
  <canvas bind:this={canvas} aria-hidden="true"></canvas>
  <div class="sl-visualtop">
    <div>
      <p class="sl-mini">Engineering cutaway / {String(scene + 1).padStart(2, "0")}</p>
      <p class="sl-artname">{label}</p>
    </div>
    <button class="sl-pause" type="button" aria-pressed={paused} onclick={toggleMotion}>
      <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Play" : "Pause"}
    </button>
  </div>
  <div class="sl-vislabel" aria-hidden="true">
    {#each steps as step}<span>{step}</span>{/each}
  </div>
  <div class="sl-visualbottom">
    <span>● Live illustration</span><span>Conceptual · not client telemetry</span>
  </div>
</div>

<style>
  .sl-visual { height: clamp(380px,43vw,570px); min-width:0; border:1px solid #8bbfcd35; border-radius:14px; background:radial-gradient(ellipse at 48% 45%,#173c4b,#0c1a29 56%,#090f18); overflow:hidden; position:relative; box-shadow:inset 0 0 80px #050c1580; }
  canvas { position:absolute; inset:0; width:100%; height:100%; display:block; }
  .sl-visualtop,.sl-visualbottom { position:absolute; left:20px; right:20px; display:flex; justify-content:space-between; gap:12px; align-items:center; }
  .sl-visualtop { top:20px; }
  .sl-visualbottom { bottom:20px; color:#aac7cf; font:10px/1.4 monospace; text-transform:uppercase; letter-spacing:.08em; }
  .sl-visualbottom span:last-child { text-align:right; }
  .sl-visual .sl-mini { margin:0; color:#99e2dc; font:600 10px/1.5 ui-monospace,monospace; letter-spacing:.15em; text-transform:uppercase; }
  .sl-visual .sl-artname { margin:4px 0 0; font:600 12px/1.4 system-ui; letter-spacing:.05em; color:#d3e8ef; }
  .sl-visual .sl-pause { cursor:pointer; min-height:44px; font:11px monospace; padding:9px 12px; flex-shrink:0; background:#0e1b28; border:1px solid #8ab5c742; border-radius:6px; color:#d3e8ef; box-shadow:none; }
  .sl-pause:focus-visible { outline:2px solid #a1f5d5; outline-offset:2px; }
  .sl-vislabel { position:absolute; bottom:55px; left:20px; right:20px; display:flex; gap:5px; justify-content:space-between; pointer-events:none; }
  .sl-vislabel span { font:10px/1.25 monospace; color:#d3e8ef; text-align:center; flex:1; padding:6px 1px; border-top:1px solid #8ad9d337; background:#0b1726a0; }
  @media(max-width:950px) { .sl-visual { height:450px; } }
  @media(max-width:520px) {
    .sl-visual { height:350px; }
    .sl-visualtop, .sl-visualbottom, .sl-vislabel { left:12px; right:12px; }
    .sl-vislabel span, .sl-visualbottom { font-size:9px; }
    .sl-vislabel span { overflow-wrap:anywhere; }
  }
</style>
