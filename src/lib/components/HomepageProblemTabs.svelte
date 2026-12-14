<script>
  import { onMount } from "svelte";
  import { contactHrefWithContext } from "$lib/contact-context.js";
  import { createProblemGuide } from "$lib/motion/problem-guide.js";

  let { items = [] } = $props();
  let activeIndex = $state(0);
  let paused = $state(false);
  let canvas = $state();
  let animation;
  const activeRoute = $derived(items[activeIndex] || items[0]);
  const quoteHref = $derived(contactHrefWithContext("/contact/#request-form", {
    sourcePath: "/", sourceTitle: activeRoute?.title, sourceCta: "Discuss this problem: " + activeRoute?.label
  }));

  function selectRoute(index) {
    activeIndex = Math.max(0, Math.min(items.length - 1, Number(index)));
    animation?.setActiveIndex(activeIndex);
  }
  function handleRouteKey(event, index) {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
      : (index + (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    selectRoute(next);
    document.getElementById("homepage-problem-tab-" + next)?.focus();
  }
  function toggleMotion() { paused = !paused; animation?.setPaused(paused); }

  onMount(() => {
    if (!canvas || !items.length) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    animation = createProblemGuide(canvas, items, paused);
    animation.setActiveIndex(activeIndex);
    const updatePreference = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", updatePreference);
    return () => { preference.removeEventListener("change", updatePreference); animation.destroy(); };
  });
</script>

{#if activeRoute}
  <section class="problem-guide" id="problem-guide" aria-labelledby="homepage-problem-tabs-title">
    <div class="pg-inner">
      <div class="pg-head">
        <div>
          <p class="pg-eyebrow">Find the right developer help</p>
          <h2 id="homepage-problem-tabs-title">What Can The Web Guy Help You Fix?</h2>
        </div>
        <p>Start with what you need your website to do. Choose the issue that sounds familiar to see what I can investigate, build or repair — and where to go next.</p>
      </div>
      <div class="pg-shell">
        <div class="pg-nav">
          <p class="pg-label">Choose your starting point</p>
          <div role="tablist" aria-label="Website problems" aria-orientation="vertical">
            {#each items as item, index}
              <button class="pg-choice" id={"homepage-problem-tab-" + index} type="button" role="tab"
                aria-controls="homepage-problem-panel" aria-selected={activeIndex === index}
                tabindex={activeIndex === index ? 0 : -1}
                onclick={() => selectRoute(index)} onkeydown={(event) => handleRouteKey(event, index)}>
                <span class="pg-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.label}</span><span class="pg-arrow" aria-hidden="true">↗</span>
              </button>
            {/each}
          </div>
        </div>
        <div class="pg-mobile">
          <label for="problem-guide-select">Choose your starting point</label>
          <select id="problem-guide-select" value={activeIndex} onchange={(event) => selectRoute(event.currentTarget.value)}>
            {#each items as item, index}<option value={index}>{String(index + 1).padStart(2, "0")} · {item.label}</option>{/each}
          </select>
        </div>
        <div class="pg-main" id="homepage-problem-panel" role="tabpanel" aria-labelledby={"homepage-problem-tab-" + activeIndex} tabindex="0">
          <div class="pg-top">
            <div>
              <p class="pg-kicker">{String(activeIndex + 1).padStart(2, "0")} / {activeRoute.label}</p>
              <h3>{activeRoute.title}</h3>
              <p>{activeRoute.description}</p>
            </div>
            <div class="pg-viz">
              <canvas bind:this={canvas} aria-hidden="true"></canvas>
              <div class="pg-viz-caption"><span>{activeRoute.visual}</span><span>Illustration</span></div>
              <button type="button" class="pg-pause" aria-pressed={paused} onclick={toggleMotion}>{paused ? "Play motion" : "Pause motion"}</button>
            </div>
          </div>
          <div class="pg-detail">
            <div><h4>Does this sound familiar?</h4><ul>{#each activeRoute.symptoms as symptom}<li>{symptom}</li>{/each}</ul></div>
            <div><h4>How I can help</h4><p>{activeRoute.outcome}</p></div>
          </div>
          <p class="pg-related-label">Explore related services</p>
          <div class="pg-links" aria-label={activeRoute.label + " service paths"}>
            {#each activeRoute.links as link}<a class="pg-link" href={link.href} title={link.title}>{link.label} <span aria-hidden="true">↗</span></a>{/each}
          </div>
          <div class="pg-bottom">
            <p>Free quote. Scope and cost agreed before paid work begins.</p>
            <a class="pg-quote" href={quoteHref} title={"Get a free website support quote: " + activeRoute.label}>Discuss this problem <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <noscript>
        <div class="pg-noscript">Other starting points:
          {#each items.slice(1) as item}<p><a href={item.links[0].href} title={item.links[0].title}>{item.label}</a> — {item.outcome}</p>{/each}
        </div>
      </noscript>
    </div>
  </section>
{/if}

<style>
.problem-guide{--ink:#edf5f9; --muted:#bbcbd4; --accent-dark:#b6f0c8; color-scheme:dark; font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; scroll-margin-top:88px; position:relative; isolation:isolate; overflow:hidden; background:radial-gradient(ellipse at 85% 36%,#102a30 0%,transparent 46%),#09121b; border-top:1px solid #88c9e326; padding:clamp(58px,6.5vw,112px) clamp(24px,7vw,125px); color:#edf5f9}
.problem-guide *{box-sizing:border-box}
.pg-inner{max-width:1440px; margin:auto}
.pg-head{display:flex; align-items:end; justify-content:space-between; gap:30px; margin:0 0 38px}
.pg-head h2{font-size:clamp(34px,4.1vw,64px); line-height:1.04; letter-spacing:-.055em; font-weight:600; margin:15px 0 0; max-width:820px}
.pg-head p{max-width:410px; font-size:15px; line-height:1.7; color:#b1c4cf; margin:0 0 3px}
.pg-shell{display:grid; grid-template-columns:minmax(245px, .8fr) minmax(0,2fr); border:1px solid #a2d2e22b; border-radius:14px; overflow:hidden; background:#0a141d; box-shadow:0 35px 90px #0005}
.pg-nav{background:#0c1923; padding:17px 0; border-right:1px solid #8fc3d923}
.pg-label{padding:8px 22px 15px; color:#8aaab9; font:10px/1.5 ui-monospace,monospace; letter-spacing:.14em; text-transform:uppercase}
.pg-choice{display:grid; grid-template-columns:27px 1fr 15px; align-items:center; gap:9px; text-align:left; width:100%; border:0; border-left:2px solid transparent; background:transparent; padding:12px 20px; min-height:46px; color:#b3c7d1; font-size:13px; line-height:1.3; cursor:pointer}
.pg-choice .pg-number{color:#89a9b9; font:11px ui-monospace,monospace}
.pg-choice .pg-arrow{color:#85adbe}
.pg-choice:hover{background:#203a4355; color:white}
.pg-choice[aria-selected=true]{background:linear-gradient(90deg,#77dca91c,#75c6f00b); border-left-color:#9af1b7; color:#f1fff6; font-weight:650}
.pg-choice[aria-selected=true] .pg-arrow,.pg-choice[aria-selected=true] .pg-number{color:#a0edb8}
.pg-choice:focus-visible,.pg-link:focus-visible,.pg-pause:focus-visible{outline:2px solid #a9eac0; outline-offset:-3px}
.pg-main{padding:clamp(23px,3vw,43px); min-width:0; position:relative}
.pg-top{display:grid; grid-template-columns:minmax(0,1fr) minmax(190px,.86fr); gap:26px; align-items:start}
.pg-kicker{color:#91d8af; font:10px/1.5 ui-monospace,monospace; letter-spacing:.12em; text-transform:uppercase}
.pg-main h3{font-size:clamp(24px,2.45vw,40px); font-weight:590; line-height:1.1; letter-spacing:-.045em; margin:14px 0}
.pg-main p{font-size:14px; line-height:1.7; color:#bbcbd4; max-width:none}
.pg-viz{position:relative; overflow:hidden; border:1px solid #9dcde323; border-radius:9px; aspect-ratio:1.4; background:#07121b; min-height:155px}
.pg-viz canvas{position:absolute; inset:0; width:100%; height:100%; display:block}
.pg-viz-caption{position:absolute; inset:11px 12px auto; display:flex; justify-content:space-between; align-items:center; color:#a4c9d6; font:9px ui-monospace,monospace; letter-spacing:.08em; text-transform:uppercase; pointer-events:none}
.pg-viz-caption span:last-child{color:#6f8b97}
.pg-pause{position:absolute; bottom:7px; right:8px; background:#08121bd9; border:1px solid #8fb2c038; color:#a3bdc7; border-radius:4px; padding:5px 8px; font:10px ui-monospace,monospace}
.pg-detail{display:grid; grid-template-columns:1fr 1fr; gap:24px; margin:27px 0 25px; padding-top:23px; border-top:1px solid #9ac4d31e}
.pg-detail h4,.pg-related-label{font-size:10px; text-transform:uppercase; letter-spacing:.13em; color:#80a7b7; margin:0 0 12px; font-weight:700}
.pg-detail ul{padding:0; margin:0; list-style:none; display:grid; gap:9px; color:#d2dce2; font-size:13px; line-height:1.5}
.pg-detail li{padding-left:16px; position:relative}
.pg-detail li:before{content:''; width:5px; height:5px; position:absolute; left:0; top:.55em; border:1px solid #9cddbc; rotate:45deg}
.pg-detail p{font-size:13px; color:#d2dce2}
.pg-links{display:flex; flex-wrap:wrap; gap:8px 16px}
.pg-link{font-size:12px; color:#a1d7fa; line-height:1.5; text-decoration:underline; text-decoration-color:#a1d7fa55; text-underline-offset:3px}
.pg-link:hover{color:white}
.pg-bottom{display:flex; align-items:center; justify-content:space-between; gap:18px; border-top:1px solid #8fb8ca24; margin-top:24px; padding-top:20px}
.pg-bottom p{font-size:11px; line-height:1.5; color:#9db2bf; max-width:300px}
.pg-mobile{display:none}
.pg-noscript{padding:20px; color:#c1d5e1}

@media(max-width:1000px){.pg-head{align-items:start; flex-direction:column; gap:14px}
.pg-head p{max-width:660px}
.pg-top{grid-template-columns:1fr}
.pg-viz{max-height:180px; aspect-ratio:2.6}
.pg-detail{gap:17px}
.pg-main{padding:25px}
.pg-choice{font-size:12px; padding-left:15px; padding-right:12px}
.pg-shell{grid-template-columns:220px minmax(0,1fr)}
}

@media(max-width:680px){.problem-guide{padding:50px 18px}
.pg-head{margin-bottom:23px}
.pg-shell{display:block}
.pg-nav{display:none}
.pg-mobile{display:block; padding:17px; background:#0c1923; border-bottom:1px solid #8fc3d923}
.pg-mobile label{display:block; font-size:11px; margin-bottom:8px; color:#a0b6c4}
.pg-mobile select{width:100%; font:inherit; font-size:14px; color:#e8f8f1; background:#142833; border:1px solid #a2cdd13d; padding:12px; border-radius:5px}
.pg-main{padding:22px 17px}
.pg-detail{grid-template-columns:1fr; gap:19px; margin:20px 0}
.pg-top{gap:17px}
.pg-viz{max-height:195px; aspect-ratio:1.85}
.pg-bottom{align-items:start; flex-direction:column}
.pg-head p{font-size:14px}
}


  .problem-guide .pg-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0; color: #86cbdd; font-size: 10px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; }

  .pg-eyebrow::before { content: ""; width: 26px; height: 1px; flex-shrink: 0; background: #7ddcaa; }

  .problem-guide .pg-head h2, .problem-guide .pg-main h3 { color: #edf5f9; font-family: inherit; }

  .problem-guide .pg-label { margin: 0; max-width: none; }

  .problem-guide .pg-kicker { color: #91d8af; font: 10px/1.5 ui-monospace, monospace; letter-spacing: .12em; text-transform: uppercase; }

  .problem-guide .pg-main .pg-related-label { font-size: 10px; line-height: 1.5; color: #80a7b7; }

  .problem-guide .pg-main :is(p, ul) { margin-block: 0; }

  .problem-guide .pg-detail h4 { font-family: inherit; }

  .problem-guide .pg-detail li { margin: 0; }

  .problem-guide .pg-quote { display: inline-flex; align-items: center; gap: 20px; min-height: 44px; padding: 12px 15px; border: 1px solid #b6f0c8; border-radius: 6px; color: #071c19; background: #b6f0c8; font-size: 12px; font-weight: 600; text-decoration: none; white-space: nowrap; }

  .problem-guide .pg-quote:hover { background: #d5ffe0; }

  .problem-guide .pg-pause { min-height: 32px; cursor: pointer; }

  .problem-guide .pg-quote:focus-visible, .problem-guide .pg-mobile select:focus-visible { outline: 2px solid #a9eac0; outline-offset: 4px; }

  .problem-guide .pg-noscript a { color: #a1d7fa; }

</style>
