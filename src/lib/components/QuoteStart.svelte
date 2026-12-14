<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { quoteOptions } from "$lib/data/quote-options.js";
  import { contactHrefWithContext } from "$lib/contact-context.js";
  import { createQuoteStart } from "$lib/motion/quote-start.js";

  let activeIndex = $state(0);
  let paused = $state(false);
  let canvas;
  let animation;
  const activeOption = $derived(quoteOptions[activeIndex]);
  const quoteHref = $derived(contactHrefWithContext("/contact/#request-form", {
    sourcePath: page.url.pathname, sourceTitle: activeOption.heading, sourceCta: "Get a Free Quote: " + activeOption.label
  }));
  function selectOption(index, focus = false) {
    activeIndex = Math.max(0, Math.min(quoteOptions.length - 1, index));
    animation?.setActiveIndex(activeIndex);
    if (focus) document.getElementById("quote-start-option-" + activeIndex)?.focus();
  }
  function handleKeys(event, index) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    selectOption(event.key === "Home" ? 0 : event.key === "End" ? quoteOptions.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + quoteOptions.length) % quoteOptions.length, true);
  }
  function toggleMotion() { paused = !paused; animation?.setPaused(paused); }
  onMount(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    animation = createQuoteStart(canvas, paused);
    const updatePreference = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", updatePreference);
    return () => { preference.removeEventListener("change", updatePreference); animation.destroy(); };
  });
</script>

<section class="twg-start" id="get-started" aria-labelledby="quote-start-heading">
  <span id="rate" class="qs-anchor" aria-hidden="true"></span>
  <div class="qs-inner">
    <p class="qs-tag">Flexible website help · Free quote</p>
    <div class="qs-layout">
      <div>
        <h2 id="quote-start-heading">Tell me what you need.<br /><span>I’ll help you get there.</span></h2>
        <p class="qs-lead">You don’t need to know how websites work to get yours working better. Tell me what’s going wrong, what you’d like to build, or what you wish your website could do.</p>
        <div class="qs-options" role="group" aria-label="Ways to get started">
          {#each quoteOptions as option, index}
            <button class="qs-option" id={"quote-start-option-" + index} type="button" aria-pressed={activeIndex === index} onclick={() => selectOption(index)} onkeydown={(event) => handleKeys(event, index)}><span class="qs-index">{String(index + 1).padStart(2, "0")}</span><span><strong>{option.label}</strong><small>{option.description}</small></span><span class="qs-arrow" aria-hidden="true">↗</span></button>
          {/each}
        </div>
      </div>
      <div>
        <div class="qs-visual">
          <canvas bind:this={canvas} aria-hidden="true"></canvas>
          <div class="qs-paneltop"><span class="qs-overline">Different starting points. One way forward.</span><button class="qs-pause" type="button" aria-pressed={paused} onclick={toggleMotion}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Play motion" : "Pause motion"}</button></div>
          <div class="qs-panelbottom">
            <p class="qs-overline">{activeOption.overline}</p>
            <div aria-live="polite"><h3 class="qs-active">{activeOption.heading}</h3><p class="qs-detail">{activeOption.detail}</p></div>
            <div class="qs-actions"><a class="qs-primary" href={quoteHref} title={"Get a free website quote: " + activeOption.label}>Get a Free Quote <span aria-hidden="true">↗</span></a><a class="qs-secondary" href="/rate/" title="View hourly and project-based website development pricing">See pricing options <span aria-hidden="true">→</span></a></div>
            <p class="qs-assurance">No charge to ask. You approve the work and price before paid work starts.</p>
          </div>
        </div>
        <p class="qs-caption"><span>Choose your starting point</span><span>No technical brief needed</span></p>
      </div>
    </div>
  </div>
</section>

<style>
.twg-start{position:relative; isolation:isolate; overflow:hidden; color:#eef4f8; background:radial-gradient(ellipse at 78% 30%,#132a36 0%,#0c1720 34%,#090e15 76%); border-top:1px solid #a4d9ed20; padding:clamp(65px,8vw,125px) clamp(24px,7vw,120px); font-family:Inter,ui-sans-serif,system-ui,sans-serif; z-index:3}
.twg-start *{box-sizing:border-box}
.twg-start .qs-inner{max-width:1440px; margin:auto}
.twg-start .qs-tag{font:600 11px/1.5 ui-monospace,monospace; letter-spacing:.18em; text-transform:uppercase; color:#a5c6d6; display:flex; align-items:center; gap:12px}
.twg-start .qs-tag:before{content:''; width:28px; height:1px; background:#70dcca; box-shadow:0 0 12px #70dcca}
.twg-start .qs-layout{display:grid; grid-template-columns:minmax(0,1.06fr) minmax(0,1fr); gap:clamp(28px,5vw,85px); align-items:center}
.twg-start h2{font-size:clamp(38px,4.6vw,78px); line-height:1.04; letter-spacing:-.062em; font-weight:590; margin:22px 0 20px; text-wrap:balance}
.twg-start h2 span{color:#9ed9d0}
.twg-start .qs-lead{font-size:clamp(16px,1.2vw,19px); line-height:1.65; color:#b9c7d0; max-width:600px; margin:0 0 32px}
.twg-start .qs-options{display:grid; gap:0; border-top:1px solid #b3d8e321}
.twg-start .qs-option{width:100%; display:grid; grid-template-columns:36px minmax(0,1fr) 22px; gap:13px; text-align:left; align-items:center; padding:16px 10px 16px 3px; background:transparent; color:#dce6ed; border:0; border-bottom:1px solid #b3d8e321; cursor:pointer; transition:background .25s,color .25s}
.twg-start .qs-option:hover,.twg-start .qs-option[aria-pressed=true]{background:linear-gradient(90deg,#8de2d10b,#69c8e70a); color:#fff}
.twg-start .qs-option[aria-pressed=true] .qs-index{color:#abf4d7; box-shadow:inset 2px 0 #8de2d1}
.twg-start .qs-index{font:11px ui-monospace,monospace; color:#809ba9; padding:5px 8px; align-self:start}
.twg-start .qs-option strong{display:block; font-size:16px; font-weight:650; letter-spacing:-.02em}
.twg-start .qs-option small{display:block; color:#99aebc; font-size:13px; line-height:1.45; margin-top:4px}
.twg-start .qs-arrow{font-size:18px; color:#7993a2; justify-self:end}
.twg-start .qs-option[aria-pressed=true] .qs-arrow{color:#a8e9cf}
.twg-start .qs-visual{position:relative; min-width:0; min-height:515px; display:flex; flex-direction:column; justify-content:space-between; padding:26px; overflow:hidden; border:1px solid #91c8dc26; border-radius:16px; background:radial-gradient(ellipse at 55% 43%,#183c454d,#0b141c80 68%); box-shadow:0 30px 90px #0004,inset 0 1px #b5e9ff10}
.twg-start canvas{position:absolute; inset:0; width:100%; height:100%; display:block; pointer-events:none}
.twg-start .qs-visual:after{content:''; position:absolute; inset:0; background:linear-gradient(180deg,#0b141cbb 0%,transparent 19%,transparent 55%,#0a1219ef 84%,#0a1219 100%); pointer-events:none}
.twg-start .qs-paneltop,.twg-start .qs-panelbottom{position:relative; z-index:1}
.twg-start .qs-paneltop{display:flex; justify-content:space-between; align-items:center; gap:10px}
.twg-start .qs-overline{font:10px ui-monospace,monospace; letter-spacing:.14em; text-transform:uppercase; color:#9cbfcf}
.twg-start .qs-pause{border:1px solid #b3d8e32a; border-radius:5px; background:#101b25a0; color:#a8c2cf; font-size:11px; padding:7px 10px; cursor:pointer}
.twg-start .qs-panelbottom{padding-top:280px}
.twg-start .qs-detail{font-size:13px; color:#a6bac6; line-height:1.6; margin:10px 0 20px; min-height:44px}
.twg-start .qs-active{font-size:clamp(22px,2vw,32px); font-weight:600; letter-spacing:-.035em; margin:8px 0 0; line-height:1.2}
.twg-start .qs-actions{display:flex; align-items:center; gap:19px; flex-wrap:wrap}
.twg-start .qs-primary{display:inline-flex; align-items:center; justify-content:space-between; gap:22px; text-decoration:none; color:#09231f; background:linear-gradient(110deg,#d0f9eb,#a2e8d5); border:1px solid #d4fff4; border-radius:7px; padding:16px 22px; font-size:14px; font-weight:750; box-shadow:0 0 24px #80e9c62e; transition:box-shadow .25s,transform .25s}
.twg-start .qs-primary:hover{box-shadow:0 0 42px #80e9c65a; transform:translateY(-2px)}
.twg-start .qs-secondary{color:#c6dce7; font-size:13px; font-weight:600; text-decoration:none; padding:10px 0; border-bottom:1px solid #b5d7e43d}
.twg-start .qs-secondary:hover{color:#b7f4df; border-color:#b7f4df}
.twg-start .qs-assurance{display:flex; align-items:center; gap:9px; margin:17px 0 0; color:#a0b6bf; font-size:12px; line-height:1.5}
.twg-start .qs-assurance:before{content:'✓'; display:grid; place-items:center; border:1px solid #99dfc459; color:#a4edce; border-radius:50%; width:18px; height:18px; flex:none}
.twg-start :focus-visible{outline:2px solid #9eeed7; outline-offset:3px}
.twg-start .qs-caption{margin:16px 0 0; color:#7896a6; font:10px ui-monospace,monospace; letter-spacing:.11em; text-transform:uppercase; display:flex; justify-content:space-between; gap:12px}
.twg-start .qs-caption span:first-child{color:#a6c7cf}
.twg-start .qs-caption span:first-child:before{content:'●'; color:#9de8ce; margin-right:8px; font-size:8px}
@media(max-width:900px){.twg-start .qs-layout{grid-template-columns:1fr}
.twg-start .qs-visual{min-height:480px}
.twg-start .qs-panelbottom{padding-top:250px}
.twg-start .qs-lead{max-width:700px}
}
@media(max-width:480px){.twg-start{padding:58px 20px}
.twg-start .qs-visual{padding:19px; min-height:460px}
.twg-start .qs-panelbottom{padding-top:225px}
.twg-start .qs-actions{gap:10px 18px}
.twg-start .qs-option{grid-template-columns:30px 1fr 17px; gap:8px}
.twg-start .qs-caption{font-size:9px}
.twg-start .qs-detail{min-height:0}
}
@media(prefers-reduced-motion:reduce){.twg-start *{transition:none!important}
}


  .twg-start { --ink: #eef4f8; --muted: #b9c7d0; scroll-margin-top: 88px; }
  .twg-start h2, .twg-start .qs-active { color: #eef4f8; font-family: inherit; }
  .twg-start .qs-tag { margin: 0; }
  .twg-start .qs-option strong { color: inherit; }
  .twg-start .qs-overline { margin: 0; font: 10px ui-monospace, monospace; color: #9cbfcf; letter-spacing: .14em; text-transform: uppercase; }
  .twg-start .qs-pause { flex-shrink: 0; min-height: 44px; }
  .qs-anchor { position: absolute; top: 0; left: 0; scroll-margin-top: 88px; }
</style>
