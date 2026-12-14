<script>
  import { onMount } from "svelte";
  import { fixNoteDisplayDate, fixNoteUrl, getFixNotes } from "$lib/data/content.js";
  import { recentFixScenes, defaultFixScene } from "$lib/data/recent-fix-scenes.js";
  import { createRecentFixes } from "$lib/motion/recent-fixes.js";

  const notes = getFixNotes({ limit: 10, fallback: true });
  const sceneIds = notes.map(note => (recentFixScenes[note.slug] || defaultFixScene).shape);
  let activeIndex = $state(0);
  let paused = $state(false);
  let canvas = $state();
  let animation;
  const activeNote = $derived(notes[activeIndex]);
  const activeScene = $derived(recentFixScenes[activeNote?.slug] || defaultFixScene);

  function firstItem(items, fallback) {
    return Array.isArray(items) && items.length ? items[0] : fallback;
  }
  function selectNote(index, focus = false) {
    const next = (Number(index) + notes.length) % notes.length;
    if (next !== activeIndex) {
      activeIndex = next;
      animation?.setActiveIndex(next);
    }
    if (focus) document.getElementById("recent-fix-page-" + next)?.focus();
  }
  function handlePageKey(event, index) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? notes.length - 1 : index + (event.key === "ArrowRight" ? 1 : -1);
    selectNote(next, true);
  }
  function toggleMotion() { paused = !paused; animation?.setPaused(paused); }

  onMount(() => {
    if (!canvas || !notes.length) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    animation = createRecentFixes(canvas, sceneIds, paused);
    const updatePreference = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", updatePreference);
    return () => { preference.removeEventListener("change", updatePreference); animation.destroy(); };
  });
</script>

{#if notes.length}
  <section id="recent-fixes" aria-labelledby="recent-fixes-title">
    <div class="rf-inner">
      <div class="rf-head">
        <div>
          <p class="rf-kicker">Recent web fixes / Work log</p>
          <h2 id="recent-fixes-title">Recent Fixes From Real Website Work.</h2>
          <p class="rf-intro">Ten recent examples of hands-on development. See what needed attention, what was checked, what changed, and what the result actually established.</p>
        </div>
        <a class="rf-all" href="/fix-notes/" title="Browse all website repair and development work notes">View all Web Fixes <span aria-hidden="true">↗</span></a>
      </div>
      <div class="rf-stage" role="group" aria-roledescription="carousel" aria-label="Recent website repair work">
        {#each notes as note, index}
          <article class="rf-copy" hidden={activeIndex !== index} aria-roledescription="slide" aria-label={(index + 1) + " of " + notes.length + ": " + note.title}>
            <p class="rf-index">Fix {String(index + 1).padStart(2, "0")} / {notes.length} <span aria-hidden="true">·</span> <time datetime={note.date}>{fixNoteDisplayDate(note)}</time></p>
            <p class="rf-tags">{note.tags?.slice(0, 3).join(" · ") || note.category}</p>
            <h3><a href={fixNoteUrl(note.slug)} title={"Read the website work note: " + note.title}>{note.title}</a></h3>
            <dl>
              <div><dt>Symptom</dt><dd>{note.problemSummary || note.excerpt}</dd></div>
              <div><dt>Evidence checked</dt><dd>{note.evidenceSummary || firstItem(note.whatIChecked, note.excerpt)}</dd></div>
              <div><dt>Change made</dt><dd>{firstItem(note.whatIChanged, note.excerpt)}</dd></div>
              <div><dt>Verified result</dt><dd>{note.resultSummary || note.excerpt}</dd></div>
            </dl>
            <a class="rf-read" href={fixNoteUrl(note.slug)} title={"Read the full repair and verification checks: " + note.title}>Read the full web fix <span aria-hidden="true">↗</span></a>
          </article>
        {/each}
        <div class="rf-art">
          <canvas bind:this={canvas} aria-hidden="true"></canvas>
          <div class="rf-overlay">
            <span>Illustrative system / {String(activeIndex + 1).padStart(2, "0")}</span>
            <button class="rf-motion" type="button" aria-pressed={paused} onclick={toggleMotion}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Resume" : "Pause"}</button>
          </div>
          <div class="rf-art-caption"><small>{activeScene.from} <span aria-hidden="true">→</span> {activeScene.to}</small><p>{activeScene.caption}</p></div>
        </div>
      </div>
      <nav class="rf-nav" aria-label="Recent fixes pagination">
        <button type="button" onclick={() => selectNote(activeIndex - 1)}><span aria-hidden="true">←</span> Previous</button>
        <div class="rf-pages">
          {#each notes as note, index}
            <button id={"recent-fix-page-" + index} type="button" title={note.title}
              aria-label={"Show fix " + (index + 1) + ": " + note.title}
              aria-current={activeIndex === index ? "true" : undefined}
              onclick={() => selectNote(index)} onkeydown={(event) => handlePageKey(event, index)}>{String(index + 1).padStart(2, "0")}</button>
          {/each}
        </div>
        <button type="button" onclick={() => selectNote(activeIndex + 1)}>Next <span aria-hidden="true">→</span></button>
      </nav>
      <p class="sr-only" role="status" aria-live="polite">Fix {activeIndex + 1} of {notes.length}: {activeNote.title}</p>
      <p class="rf-hint">Choose a work note to transform the live illustration. Motion continues while you read.</p>
    </div>
  </section>
{/if}

<style>
#recent-fixes{position:relative; isolation:isolate; background:radial-gradient(ellipse at 70% 43%,#122b34 0%,#0c1822 35%,#090f16 72%); padding:clamp(60px,7vw,110px) clamp(20px,6vw,112px); color:#f3f7fa; border-top:1px solid #8acde326; border-bottom:1px solid #8acde326; overflow:hidden; font-family:Inter,system-ui,sans-serif}
#recent-fixes *{box-sizing:border-box}
#recent-fixes .rf-inner{max-width:1500px; margin:auto}
#recent-fixes .rf-head{display:flex; align-items:end; justify-content:space-between; gap:24px; margin-bottom:35px}
#recent-fixes .rf-kicker{font:600 11px system-ui; letter-spacing:.19em; text-transform:uppercase; color:#9dddcf; display:flex; align-items:center; gap:10px}
#recent-fixes .rf-kicker:before{content:''; height:1px; width:30px; background:#93efc1}
#recent-fixes h2{font-size:clamp(34px,4.3vw,64px); letter-spacing:-.06em; line-height:1.04; margin:14px 0; color:#f0f5f7; max-width:800px}
#recent-fixes .rf-intro{font-size:15px; line-height:1.65; color:#a9b8c6; max-width:680px; margin:0}
#recent-fixes a{color:inherit; text-decoration:none}
#recent-fixes a:hover{text-decoration:underline}
#recent-fixes .rf-all{font-size:13px; white-space:nowrap; border-bottom:1px solid #6bd7ba; padding-bottom:6px}
#recent-fixes .rf-stage{display:grid; grid-template-columns:minmax(330px,.85fr) minmax(0,1.15fr); min-height:540px; border:1px solid #96c9df26; border-radius:18px; overflow:hidden; background:#0a1119; box-shadow:0 38px 100px #0006}
#recent-fixes .rf-copy{padding:clamp(25px,3vw,48px); position:relative; z-index:2; background:linear-gradient(130deg,#14212be8,#0a121b); display:flex; flex-direction:column; justify-content:center}
#recent-fixes .rf-index{font:11px ui-monospace,monospace; color:#8ae7cb; letter-spacing:.13em}
#recent-fixes .rf-tags{font-size:11px; color:#9db3c4; margin:13px 0 8px}
#recent-fixes h3{font-size:clamp(24px,2.35vw,35px); letter-spacing:-.04em; line-height:1.12; margin:0 0 22px; color:#f2f6f9}
#recent-fixes dl{margin:0; display:grid; gap:15px}
#recent-fixes dl div{padding-left:14px; border-left:1px solid #84bfd14a}
#recent-fixes dl div:last-child{border-left:2px solid #92efba}
#recent-fixes dt{font-size:10px; font-weight:700; color:#8ea9bb; letter-spacing:.11em; text-transform:uppercase; margin-bottom:4px}
#recent-fixes dl div:last-child dt{color:#a1efc1}
#recent-fixes dd{margin:0; font-size:13px; line-height:1.55; color:#d4dce4}
#recent-fixes .rf-read{align-self:start; margin-top:24px; padding:12px 16px; border-radius:6px; background:#e3f2f1; color:#132528; font-size:12px; font-weight:750}
#recent-fixes .rf-art{position:relative; min-width:0; min-height:520px; overflow:hidden; background:radial-gradient(ellipse at 50% 47%,#173a45,#0a1520 61%,#070e17)}
#recent-fixes .rf-art canvas{position:absolute; inset:0; width:100%; height:100%; display:block}
#recent-fixes .rf-art::after{content:''; position:absolute; inset:0; pointer-events:none; background:linear-gradient(0deg,#080f19ee,transparent 23%,transparent 83%,#080f1980)}
#recent-fixes .rf-overlay{position:absolute; z-index:2; top:25px; left:25px; right:25px; display:flex; align-items:center; justify-content:space-between; gap:12px; font:10px ui-monospace,monospace; color:#9db7c8; letter-spacing:.12em}
#recent-fixes .rf-motion,#recent-fixes button{font:inherit; cursor:pointer; color:inherit; background:none; border:1px solid #8db5c840; border-radius:7px}
#recent-fixes .rf-motion{padding:8px 10px; letter-spacing:0}
#recent-fixes .rf-motion:hover,#recent-fixes button:hover{border-color:#b2f0d9}
#recent-fixes .rf-art-caption{position:absolute; z-index:2; bottom:23px; left:25px; right:25px}
#recent-fixes .rf-art-caption small{font:10px ui-monospace,monospace; color:#85d7ce; letter-spacing:.12em}
#recent-fixes .rf-art-caption p{font-size:14px; margin:8px 0 0; color:#d6e3ea; line-height:1.5}
#recent-fixes .rf-nav{display:flex; gap:14px; align-items:center; margin-top:22px; justify-content:space-between}
#recent-fixes .rf-nav>button{padding:11px 16px; font-size:13px; white-space:nowrap}
#recent-fixes .rf-pages{display:grid; grid-template-columns:repeat(10,minmax(0,1fr)); gap:5px; flex:1; max-width:780px}
#recent-fixes .rf-pages button{min-width:0; padding:10px 3px; color:#91a7b5; font:11px ui-monospace,monospace; border:1px solid transparent; border-radius:4px; position:relative}
#recent-fixes .rf-pages button:after{content:''; height:2px; background:#64899866; position:absolute; bottom:0; left:4px; right:4px}
#recent-fixes .rf-pages button[aria-current=true]{color:#e8fff4; border-color:#79c9b74d; background:#72c9b710}
#recent-fixes .rf-pages button[aria-current=true]:after{background:#9cebc7; box-shadow:0 0 11px #8ce5c8}
#recent-fixes button:focus-visible,#recent-fixes a:focus-visible{outline:2px solid #a8f2d3; outline-offset:4px}
#recent-fixes .rf-hint{text-align:center; color:#8294a4; font-size:11px; margin:12px 0 0}
@media(max-width:850px){#recent-fixes .rf-head{align-items:start; flex-direction:column; gap:12px}
#recent-fixes .rf-stage{grid-template-columns:1fr}
#recent-fixes .rf-art{order:-1; min-height:360px}
#recent-fixes .rf-copy{min-height:0}
#recent-fixes .rf-nav{flex-wrap:wrap; gap:10px}
#recent-fixes .rf-pages{order:3; min-width:100%; grid-template-columns:repeat(10,minmax(0,1fr))}
#recent-fixes .rf-nav>button{flex:1}
#recent-fixes .rf-hint{display:none}
}


  #recent-fixes { --ink: #f3f7fa; --muted: #a9b8c6; --line: #96c9df26; scroll-margin-top: 88px; }
  #recent-fixes { padding-bottom: clamp(24px, 3vw, 40px); border-bottom: 0; }
  #recent-fixes .rf-copy[hidden] { display: none; }
  #recent-fixes .rf-kicker { margin: 0; }
  #recent-fixes h2, #recent-fixes h3 { font-family: inherit; font-weight: 550; }
  #recent-fixes .rf-index { margin: 0; line-height: 1.7; text-transform: uppercase; }
  #recent-fixes .rf-index span { margin-inline: 5px; }
  #recent-fixes .rf-tags { line-height: 1.6; }
  #recent-fixes dl { grid-template-columns: minmax(0, 1fr); }
  #recent-fixes dt, #recent-fixes dd { padding: 0; border: 0; }
  #recent-fixes .rf-read { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; }
  #recent-fixes .rf-motion { display: inline-flex; align-items: center; gap: 5px; min-height: 44px; }
  #recent-fixes .rf-nav > button { min-height: 44px; }
  #recent-fixes .rf-pages button { min-height: 44px; }
  @media (max-width: 850px) { #recent-fixes .rf-art { grid-row: 1; } }
</style>
