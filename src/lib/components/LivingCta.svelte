<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { contactHrefWithContext, isContactTarget } from "$lib/contact-context.js";
  import { createLivingCta } from "$lib/motion/living-cta.js";

  let {
    eyebrow = "Direct help from a developer", heading = "Need web work handled?", highlight = "",
    copy = "Start with the URL, the problem, and the outcome you want.",
    label = "Get a Free Quote", primaryHref = "/contact/#request-form",
    secondaryLabel = "", secondaryHref = "", detailHeading = "", detailCopy = "",
    note = "Free quote. Scope and cost agreed before paid work begins.",
    compact = true, inset = false, sourceTitle = heading, sectionId = undefined
  } = $props();
  const headingId = $props.id();
  let canvas;
  let primary;
  let secondary = $state();
  let animation;
  let paused = $state(false);
  const primaryTarget = $derived(contactHrefWithContext(primaryHref, { sourcePath: page.url.pathname, sourceTitle, sourceCta: label }));
  const secondaryTarget = $derived(contactHrefWithContext(secondaryHref, { sourcePath: page.url.pathname, sourceTitle, sourceCta: secondaryLabel }));
  function linkTitle(text, href) { return isContactTarget(href) ? "Request a free quote for website development and repairs" : text; }
  function toggleMotion() { paused = !paused; animation?.setPaused(paused); }
  onMount(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    animation = createLivingCta(canvas, [primary, secondary], paused);
    const updatePreference = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", updatePreference);
    return () => { preference.removeEventListener("change", updatePreference); animation.destroy(); };
  });
</script>

<section class="twg-cta" class:twg-cta--inset={inset} id={sectionId} aria-labelledby={headingId}>
  <div class="tc-frame" class:tc-compact={compact}>
    <canvas bind:this={canvas} aria-hidden="true"></canvas>
    <div class="tc-corner" aria-hidden="true"></div>
    <div class="tc-copy">
      <p class="tc-kicker">{eyebrow}</p>
      <h2 id={headingId}>{heading}{#if highlight}{" "}<span>{highlight}</span>{/if}</h2>
      <p>{copy}</p>
    </div>
    <div class="tc-actions">
      {#if detailHeading || detailCopy}<div class="tc-detail">{#if detailHeading}<h3>{detailHeading}</h3>{/if}<p>{detailCopy}</p></div>{/if}
      <a class="tc-primary" href={primaryTarget} title={linkTitle(label, primaryTarget)} bind:this={primary}
        onpointerenter={() => animation?.setFocus(0)} onpointerleave={() => animation?.setFocus(0)}
        onfocus={() => animation?.setFocus(0)} onblur={() => animation?.setFocus(0)}>
        <span>{label}</span><span class="tc-arrow" aria-hidden="true">↗</span>
      </a>
      {#if secondaryLabel && secondaryHref}
        <a class="tc-secondary" href={secondaryTarget} title={linkTitle(secondaryLabel, secondaryTarget)} bind:this={secondary}
          onpointerenter={() => animation?.setFocus(1)} onpointerleave={() => animation?.setFocus(0)}
          onfocus={() => animation?.setFocus(1)} onblur={() => animation?.setFocus(0)}>
          <span>{secondaryLabel}</span><span class="tc-arrow" aria-hidden="true">↗</span>
        </a>
      {/if}
      {#if note}<p class="tc-note">{note}</p>{/if}
    </div>
  </div>
  <div class="tc-foot"><button class="tc-pause" type="button" aria-pressed={paused} onclick={toggleMotion}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Resume motion" : "Pause motion"}</button></div>
</section>

<style>
.twg-cta{position:relative; isolation:isolate; overflow:hidden; color:#edf7fc; background:#090f16; border-block:1px solid #76b8cc26; font-family:Inter,system-ui,sans-serif; padding:clamp(56px,6vw,100px) clamp(22px,7vw,126px)}
.twg-cta *{box-sizing:border-box}
.twg-cta .tc-frame{position:relative; isolation:isolate; max-width:1500px; margin:auto; min-height:400px; display:grid; grid-template-columns:1fr .88fr; align-items:center; gap:clamp(30px,7vw,118px); padding:clamp(30px,5vw,76px); border:1px solid #8bdbda30; border-radius:18px; overflow:hidden; background:radial-gradient(ellipse at 78% 50%,#193c3e,#101f2c 42%,#0b141e 77%); box-shadow:0 28px 90px #0005}
.twg-cta canvas{position:absolute; inset:0; width:100%; height:100%; z-index:-2; pointer-events:none}
.twg-cta .tc-frame:after{content:''; position:absolute; inset:0; z-index:-1; pointer-events:none; background:linear-gradient(90deg,#0b141ef8 0%,#0b141ee8 28%,#0b141e65 50%,transparent 76%),linear-gradient(0deg,#0b141e70,transparent 25%,transparent 75%,#0b141e44)}
.twg-cta .tc-copy{position:relative; max-width:600px}
.twg-cta .tc-kicker{color:#a1e4d7; font:600 11px/1.5 system-ui; letter-spacing:.19em; text-transform:uppercase; display:flex; align-items:center; gap:10px}
.twg-cta .tc-kicker:before{content:''; width:25px; height:1px; background:#9aefd0}
.twg-cta h2{font-size:clamp(35px,4.1vw,67px); letter-spacing:-.055em; line-height:1.04; margin:18px 0 20px; font-weight:620; color:#f3f8fa; text-wrap:balance}
.twg-cta h2 span{color:#a6dece}
.twg-cta p{font-size:clamp(15px,1.2vw,18px); line-height:1.7; color:#b7c5d0; margin:0; max-width:600px}
.twg-cta .tc-actions{position:relative; display:flex; flex-direction:column; align-items:stretch; gap:14px; max-width:460px; width:100%; justify-self:center}
.twg-cta .tc-primary{position:relative; display:flex; align-items:center; justify-content:space-between; gap:16px; min-height:76px; padding:19px 23px; border:1px solid #c9ffef; border-radius:9px; background:linear-gradient(112deg,#b5e4ff,#a1f1db 68%,#baf5bf); color:#09252a; font-size:clamp(16px,1.45vw,22px); font-weight:780; letter-spacing:-.035em; text-decoration:none; box-shadow:0 0 18px #90e8d842,0 0 65px #6bd8c32a,0 17px 40px #0008; transition:box-shadow .25s,background .25s}
.twg-cta .tc-primary:hover,.twg-cta .tc-primary:focus-visible{background:#e2fff4; box-shadow:0 0 35px #9efbe77a,0 0 90px #72edd64d}
.twg-cta .tc-arrow{font-size:25px; font-weight:400; line-height:1}
.twg-cta .tc-secondary{display:flex; justify-content:space-between; gap:10px; align-items:center; padding:17px 20px; min-height:54px; border:1px solid #a1dbd645; border-radius:9px; background:#0b1723d9; color:#e3f7f5; font-size:14px; font-weight:650; text-decoration:none; backdrop-filter:blur(10px); transition:background .2s,border-color .2s}
.twg-cta .tc-secondary:hover,.twg-cta .tc-secondary:focus-visible{border-color:#a5f5df; background:#19363e}
.twg-cta a:focus-visible,.twg-cta button:focus-visible{outline:2px solid white; outline-offset:4px}
.twg-cta .tc-detail{background:#0b141eeb; border:1px solid #91b4c625; border-radius:9px; padding:17px 20px}
.twg-cta .tc-detail h3{font-size:14px; margin:0 0 6px; color:#e4f0f5}
.twg-cta .tc-detail p{font-size:13px; line-height:1.6; color:#b4c3ce}
.twg-cta .tc-note{font-size:12px; color:#b3c9cd; line-height:1.5; text-align:center; text-shadow:0 1px 8px #000}
.twg-cta .tc-foot{max-width:1500px; display:flex; justify-content:flex-end; margin:10px auto 0}
.twg-cta .tc-pause{color:#aabfc9; background:none; border:1px solid #8db0c02e; border-radius:5px; padding:6px 10px; font:11px system-ui; cursor:pointer}
.twg-cta .tc-pause:hover{color:white}
.twg-cta .tc-compact{min-height:310px}
.twg-cta .tc-corner{position:absolute; inset:12px; pointer-events:none; border:1px solid #b2ede90c; border-radius:12px}
.twg-cta .tc-copy,.twg-cta .tc-actions{z-index:1}
@media(max-width:760px){.twg-cta .tc-frame{grid-template-columns:1fr; gap:36px; padding:32px 23px}
.twg-cta .tc-frame:after{background:linear-gradient(180deg,#0b141ef9 0%,#0b141eea 30%,#0b141e33 65%,transparent)}
.twg-cta .tc-actions{justify-self:start; max-width:100%}
.twg-cta .tc-primary{min-height:62px; padding:15px 17px}
.twg-cta .tc-secondary{padding:15px 17px}
.twg-cta h2{font-size:clamp(33px,8vw,47px)}
}
@media(prefers-reduced-motion:reduce){.twg-cta *{transition:none!important}
}


  .twg-cta { --ink: #edf7fc; --muted: #b7c5d0; --line: #91b4c625; scroll-margin-top: 88px; }
  .twg-cta.twg-cta--inset { padding: 48px 0 0; background: transparent; border: 0; }
  .twg-cta .tc-copy .tc-kicker { margin: 0; font-size: 11px; color: #a1e4d7; }
  .twg-cta h2, .twg-cta h3 { font-family: inherit; }
  .twg-cta .tc-detail p { font-size: 13px; }
  .twg-cta .tc-actions .tc-note { font-size: 12px; color: #b3c9cd; }
  .twg-cta .tc-pause { min-height: 44px; }
</style>
