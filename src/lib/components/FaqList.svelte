<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { servicePages, skillPages } from "$lib/data/content.js";
  import { faqTopic } from "$lib/data/faq-topics.js";
  import { createFaqSculpture } from "$lib/motion/faq-sculpture.js";
  import FaqQuestionForm from "./FaqQuestionForm.svelte";

  let { items = [], groups = [], showLinks = false, askQuestion = true, questionContext = "faq_list", featured = false } = $props();
  let filter = $state("All"), activeIndex = $state(0), expanded = $state(true), paused = $state(false), canvas = $state();
  let animation;
  const entries = $derived(items.map(([question, answer, link], index) => ({ question, answer, link, index, ...faqTopic(question, link) })));
  const topics = $derived(["All", ...new Set(entries.map(item => item.topic))]);
  const active = $derived(entries[activeIndex] || entries[0]);
  const headings = $derived(new Map(groups.map(group => [items.indexOf(group.items[0]), group])));

  $effect(() => {
    if (!groups.length) return;
    const target = page.url.hash.slice(1);
    for (const [index, group] of headings) {
      if (group.id === target && index >= 0) select(index);
    }
  });
  function select(index) { activeIndex = index; expanded = true; animation?.setActiveIndex(entries[index]?.scene || 0); }
  function filterQuestions(topic) { filter = topic; const first = entries.find(item => topic === "All" || item.topic === topic); if (first) select(first.index); }
  function handleToggle(event, index) { if (event.currentTarget.open) { if (activeIndex !== index || !expanded) select(index); } else if (activeIndex === index) expanded = false; }
  function destinationLabel(href) {
    if (href === "/rate/") return "How quotes work";
    if (href === "/contact/") return "Contact The Web Guy";
    const record = [...servicePages, ...skillPages].find(item => href === "/services/" + item.slug + "/" || href === "/skills/" + item.slug + "/");
    return record?.eyebrow || "Website services";
  }
  function answerParts(answer) { return Array.isArray(answer) ? answer.filter(Boolean) : [answer].filter(Boolean); }
  function toggleMotion() { paused = !paused; animation?.setPaused(paused); }
  onMount(() => {
    if (!canvas) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)"); paused = preference.matches;
    animation = createFaqSculpture(canvas, paused, active?.scene || 0);
    const update = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", update);
    return () => { preference.removeEventListener("change", update); animation.destroy(); };
  });
</script>

<div class="twg-faq" class:featured class:grouped={groups.length > 0}>
  <div class="fq-wrap">
    {#if featured}
      <p class="fq-eyebrow">Frequently asked questions</p>
      <h2>Good questions.<br /><span>Straight answers.</span></h2>
      <p class="fq-lead">Wondering how much it costs, what I can help with, or how we’d work together? Here’s what people want to know before getting started.</p>
    {/if}
    <div class="fq-grid faq-block">
      <div>
        {#if !groups.length && topics.length > 2}
          <div class="fq-filters" role="group" aria-label="Filter questions by topic">
            {#each topics as topic}<button type="button" class="fq-filter" aria-pressed={filter === topic} onclick={() => filterQuestions(topic)}>{topic}</button>{/each}
          </div>
        {/if}
        <div class="fq-list faq-list" class:full-faq={showLinks}>
          {#each entries as item}
            {#if headings.has(item.index)}
              {@const group = headings.get(item.index)}
              <h2 class="fq-heading" id={group.id}>{group.heading}</h2>
            {/if}
            <details open={expanded && activeIndex === item.index} hidden={filter !== "All" && item.topic !== filter} ontoggle={(event) => handleToggle(event, item.index)}>
              <summary><span class="fq-number">{String(item.index + 1).padStart(2, "0")}</span><span>{item.question}</span></summary>
              <div class="fq-answer">
                <p>{#each answerParts(item.answer) as part}{#if typeof part === "string"}{part}{:else}<a href={part.href} title={part.title || "View " + (part.text || part.label)}>{part.text || part.label}</a>{/if}{/each}</p>
                {#if showLinks && item.link && !answerParts(item.answer).some(part => part.href === item.link)}<a href={item.link} title={"View the related website support page for: " + item.question}>{destinationLabel(item.link)} <span aria-hidden="true">↗</span></a>{/if}
              </div>
            </details>
          {/each}
        </div>
        {#if featured}<a class="fq-all" href="/faq/" title="Explore all frequently asked questions about website support and pricing">Explore all frequently asked questions <span aria-hidden="true">↗</span></a>{/if}
      </div>
      {#if active}
        <div class="faq-aside">
          <div class="fq-art">
            <canvas bind:this={canvas} aria-hidden="true"></canvas>
            <div class="fq-art-top"><span>THE WEB GUY / CLARITY</span><button type="button" class="fq-pause" aria-pressed={paused} onclick={toggleMotion}>{paused ? "Play motion" : "Pause motion"}</button></div>
            <div class="fq-art-bottom" aria-live="polite"><small>{String(active.index + 1).padStart(2, "0")} / {active.topic}</small><strong>{active.caption}</strong></div>
          </div>
          {#if askQuestion}
            <div id={groups.length ? "ask-a-question" : undefined}><FaqQuestionForm context={questionContext} dark /></div>
          {/if}
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
.twg-faq{position:relative;isolation:isolate;z-index:3;background:radial-gradient(ellipse at 83% 28%,#152d38 0%,#0d1923 32%,#090e15 75%);border-top:1px solid #a4d9ed20;color:#eef4f8;padding:clamp(56px,7vw,112px) clamp(20px,7vw,120px);font-family:Inter,ui-sans-serif,system-ui,sans-serif}
.twg-faq *{box-sizing:border-box}
.twg-faq .fq-wrap{max-width:1440px;margin:auto;container-type:inline-size}
.twg-faq .fq-eyebrow{display:flex;align-items:center;gap:12px;font:600 11px/1.4 monospace;letter-spacing:.17em;text-transform:uppercase;color:#a5c6d6}
.twg-faq .fq-eyebrow:before{content:'';height:1px;width:28px;background:#70dcca;box-shadow:0 0 12px #70dcca}
.twg-faq h2{font-size:clamp(38px,4.5vw,72px);line-height:1.04;letter-spacing:-.06em;font-weight:590;margin:18px 0 14px;max-width:850px;text-wrap:balance}
.twg-faq h2 span{color:#a5e2d2}
.twg-faq .fq-lead{color:#b4c5d0;font-size:16px;line-height:1.65;margin:0 0 32px;max-width:700px}
.twg-faq .fq-grid{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,.82fr);gap:clamp(24px,5vw,80px);align-items:start}
.twg-faq .fq-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
.twg-faq button,.twg-faq a{font:inherit}
.twg-faq button{cursor:pointer}
.twg-faq .fq-filter,.twg-faq .fq-pause{border:1px solid #92c7d42b;border-radius:5px;background:#0d1822;color:#a7bcc9;padding:9px 12px;font-size:12px}
.twg-faq .fq-filter[aria-pressed=true]{background:#a5e2d2;color:#10232b;border-color:#a5e2d2;font-weight:700}
.twg-faq .fq-list{border-top:1px solid #b3d8e32a}
.twg-faq details{border-bottom:1px solid #b3d8e32a;position:relative}
.twg-faq details[open]{background:linear-gradient(90deg,#7edbc908,transparent);box-shadow:inset 2px 0 #89e2cd}
.twg-faq summary{display:grid;grid-template-columns:28px minmax(0,1fr) 24px;gap:12px;align-items:center;padding:20px 14px 20px 8px;cursor:pointer;list-style:none;color:#edf4f8;font-size:clamp(15px,1.3vw,19px);line-height:1.35;font-weight:620;letter-spacing:-.025em}
.twg-faq summary::-webkit-details-marker{display:none}
.twg-faq summary:after{content:'+';justify-self:end;color:#91b8c5;font-size:23px;font-weight:350}
.twg-faq details[open] summary:after{content:'−';color:#a5e2d2}
.twg-faq summary:hover{color:#a5e2d2}
.twg-faq .fq-number{font:11px monospace;color:#829eac}
.twg-faq .fq-answer{padding:0 24px 22px 48px}
.twg-faq .fq-answer p{font-size:15px;line-height:1.7;color:#bdcbd5;margin:0 0 12px}
.twg-faq a{color:#b4f2df;text-decoration:none}
.twg-faq a:hover{text-decoration:underline}
.twg-faq a:focus-visible,.twg-faq button:focus-visible,.twg-faq summary:focus-visible{outline:2px solid #a5e2d2;outline-offset:4px}
.twg-faq .fq-answer a,.twg-faq .fq-all{font-size:13px;font-weight:650}
.twg-faq .fq-all{display:inline-block;margin-top:22px}
.twg-faq .fq-art{position:relative;width:100%;min-width:0;min-height:350px;aspect-ratio:1.16;overflow:hidden;border:1px solid #b6d9e329;border-radius:16px;background:radial-gradient(ellipse at 50% 45%,#173542,#0b1721 65%,#0a121b);box-shadow:0 28px 90px #0005}
.twg-faq canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.twg-faq .fq-art-top{position:absolute;top:16px;left:18px;right:18px;display:flex;justify-content:space-between;align-items:center;gap:8px;font:10px monospace;color:#91b2c2;letter-spacing:.12em}
.twg-faq .fq-pause{padding:6px 9px;letter-spacing:0}
.twg-faq .fq-art-bottom{position:absolute;bottom:18px;left:20px;right:20px;pointer-events:none}
.twg-faq .fq-art-bottom small{display:block;font:10px monospace;letter-spacing:.13em;text-transform:uppercase;color:#93c8c8}
.twg-faq .fq-art-bottom strong{display:block;font-size:clamp(18px,2vw,27px);letter-spacing:-.04em;margin-top:7px;line-height:1.2}
.twg-faq [hidden]{display:none!important}@media(max-width:800px){.twg-faq .fq-grid{grid-template-columns:1fr}
.twg-faq .fq-art{min-height:250px;max-height:350px}
.twg-faq .fq-answer{padding-left:44px}
.twg-faq summary{padding:17px 8px;gap:8px}
.twg-faq .fq-lead{margin-bottom:24px}}@media(prefers-reduced-motion:reduce){.twg-faq *{scroll-behavior:auto!important;transition:none!important}}

.twg-faq { --ink:#eef4f8; --muted:#b4c5d0; padding:clamp(22px,3vw,40px); border-radius:12px; }
.twg-faq.featured { padding:clamp(56px,7vw,112px) clamp(20px,7vw,120px); border-radius:0; }
.twg-faq .fq-eyebrow { margin:0; }
.twg-faq h2 { color:#eef4f8; font-family:inherit; }
.twg-faq .fq-grid { gap:clamp(24px,5vw,80px); }
.twg-faq .fq-list { display:block; margin:0; width:100%; border-top:1px solid #b3d8e32a; }
.twg-faq .fq-list details { border:0; border-bottom:1px solid #b3d8e32a; border-radius:0; padding:0; margin:0; background:transparent; box-shadow:none; clip-path:none; }
.twg-faq .fq-list details::after,.twg-faq .fq-list summary::before { content:none; }
.twg-faq .fq-list details[open] { background:linear-gradient(90deg,#7edbc908,transparent); box-shadow:inset 2px 0 #89e2cd; }
.twg-faq .fq-list summary { position:relative; display:grid; grid-template-columns:28px minmax(0,1fr) 24px; padding:20px 14px 20px 8px; min-height:68px; font-family:inherit; font-size:clamp(15px,1.3vw,19px); font-weight:620; line-height:1.35; color:#edf4f8; letter-spacing:-.025em; }
.twg-faq .fq-list summary::after { position:static; inset:auto; display:block; width:auto; height:auto; border:0; background:none; color:#91b8c5; font-family:inherit; font-size:23px; font-weight:350; line-height:1; }
.twg-faq .fq-list details[open]>summary { color:#a5e2d2; }
.twg-faq .fq-list details[open]>summary::after { background:none; border:0; color:#a5e2d2; }
.twg-faq .fq-list .fq-answer p { color:#bdcbd5; margin:0 0 12px; padding:0; font-size:15px; line-height:1.7; }
.twg-faq .fq-art-bottom strong { color:#eef4f8; }
.twg-faq .fq-pause { min-height:36px; flex-shrink:0; }
.twg-faq button { font-family:inherit; box-shadow:none; }
.twg-faq .fq-filter { display:inline-block; }
.twg-faq .fq-filters { gap:8px; }
.twg-faq .fq-list details[hidden] { display:none; }
@media(max-width:800px){.twg-faq .fq-grid{grid-template-columns:minmax(0,1fr)}
.twg-faq .fq-list summary{padding:17px 8px;gap:8px}
.twg-faq .fq-art-top{left:14px;right:14px;font-size:9px}}

  .fq-grid > div { min-width: 0; }
  .twg-faq.grouped { background:none; border:0; padding:0; }
  .twg-faq.grouped .fq-list { border-top:0; }
  .twg-faq.grouped .fq-heading {
    font-size:clamp(25px,2.4vw,36px); line-height:1.15; letter-spacing:-.035em;
    padding-bottom:20px; margin:46px 0 0; border-bottom:1px solid var(--line);
    scroll-margin-block-start: 24px;
  }
  .twg-faq.grouped .fq-heading:first-child { margin-top:0; }
  @container (min-width: 761px) {
    .grouped .faq-aside { position:sticky; top: min(110px, calc(100svh - 880px)); }
  }
  @container (max-width: 760px) {
    .twg-faq .fq-grid { grid-template-columns:minmax(0,1fr); }
    .twg-faq .fq-art { min-height:280px; max-height:360px; }
  }
  @container (max-width: 390px) {
    .twg-faq .fq-art-top { left:12px;right:12px;letter-spacing:.07em;font-size:9px; }
    .twg-faq .fq-art-bottom {bottom:14px;left:14px;right:14px;}
    .twg-faq .fq-art-bottom strong {font-size:17px;}
    .twg-faq .fq-art canvas {height:92%;}
    .twg-faq .fq-list summary {grid-template-columns:19px minmax(0,1fr) 17px;}
    .twg-faq .fq-answer {padding-inline:34px 10px;}
  }
</style>
