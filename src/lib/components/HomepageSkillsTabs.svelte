<script>
  import SkillCutaway from "./SkillCutaway.svelte";

  let { items = [] } = $props();
  let activeIndex = $state(0);
  const activeSkill = $derived(items[activeIndex] || items[0]);
  function selectSkill(index, focus = false) {
    const next = Math.max(0, Math.min(items.length - 1, Number(index)));
    if (next !== activeIndex) activeIndex = next;
    if (focus) document.getElementById("homepage-skill-tab-" + next)?.focus();
  }
  function handleTabKeys(event, index) {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
      : (index + (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    selectSkill(next, true);
  }
</script>

{#if activeSkill}
  <section class="twg-skilllab" id="technical-skills" aria-labelledby="homepage-skills-title">
    <div class="sl-inner">
      <div class="sl-top">
        <div><p class="sl-kicker">Technical skills</p><h2 id="homepage-skills-title">The technical skills behind the work</h2><p>Choose what you need to accomplish. Explore the engineering work, the checks involved, and what you receive.</p></div>
        <nav class="sl-directory" aria-label="Skills and services directories"><a href="/skills/" title="Browse all technical website development skills">All skills <span aria-hidden="true">↗</span></a><a href="/services/" title="Browse all website development and repair services">All services <span aria-hidden="true">↗</span></a></nav>
      </div>
      <p class="sl-selectlabel" id="skill-choose">Choose what the skill is used for</p>
      <div class="sl-nav" role="tablist" aria-labelledby="skill-choose">
        {#each items as item, index}<button class="sl-tab" id={"homepage-skill-tab-" + index} type="button" role="tab" aria-controls={"homepage-skill-panel-" + index} aria-selected={activeIndex === index} tabindex={activeIndex === index ? 0 : -1} onclick={() => selectSkill(index)} onkeydown={(event) => handleTabKeys(event, index)}><span>{String(index + 1).padStart(2, "0")} /</span>{item.label}</button>{/each}
      </div>
      <div class="sl-body">
        <SkillCutaway scene={activeIndex} label={activeSkill.skillLabel} steps={activeSkill.steps} />
        <div>
          {#each items as item, index}
            <div class="sl-content" id={"homepage-skill-panel-" + index} role="tabpanel" aria-labelledby={"homepage-skill-tab-" + index} tabindex="0" hidden={activeIndex !== index}>
              <p class="sl-mini">{item.skillLabel} / Used for {item.label}</p>
              <h3>{item.title}</h3><p>{item.intro}</p>
              <div class="sl-detail"><div><h4>What this skill covers</h4><ul>{#each item.scope as detail}<li>{detail}</li>{/each}</ul></div><div><h4>Technical advantage</h4><ul>{#each item.advantages as advantage}<li>{advantage}</li>{/each}</ul></div></div>
              <div class="sl-result"><h4>How this improves the client deliverable</h4><p>{item.deliverable}</p></div>
              <div class="sl-actions"><a class="sl-primary" href={item.skillHref} title={"Explore " + item.skillLabel + " website development skills"}>Explore this skill <span aria-hidden="true">↗</span></a><a class="sl-secondary" href={item.serviceHref} title={"View " + item.label + " services"}>View {item.label} <span aria-hidden="true">→</span></a></div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>
{/if}

<style>
.twg-skilllab{isolation:isolate; position:relative; overflow:hidden; padding:clamp(54px,7vw,105px) clamp(20px,6vw,110px); background:radial-gradient(ellipse at 24% 50%,#12303d,#0b1622 45%,#080e17 78%); color:#edf6fa; border-top:1px solid #8fdcd221; font-family:Inter,system-ui,sans-serif}
.twg-skilllab *{box-sizing:border-box}
.sl-inner{max-width:1440px; margin:auto}
.sl-top{display:flex; justify-content:space-between; gap:24px; align-items:end; margin-bottom:28px}
.sl-kicker,.sl-mini{font:600 10px/1.5 ui-monospace,monospace; letter-spacing:.15em; text-transform:uppercase; color:#99e2dc}
.sl-kicker:before{content:''; display:inline-block; vertical-align:middle; width:30px; height:1px; margin-right:12px; background:linear-gradient(90deg,#3c8bfc,#8af0b6)}
.twg-skilllab h2{font-size:clamp(32px,4vw,58px); font-weight:600; line-height:1.05; letter-spacing:-.05em; margin:12px 0}
.twg-skilllab p{font-size:14px; line-height:1.7; color:#b7c8d5; margin:0}
.sl-directory{display:flex; gap:8px; flex-wrap:wrap; flex-shrink:0}
.twg-skilllab a{color:#b9f6df; text-decoration:none}
.sl-directory a,.sl-secondary{border:1px solid #8ab5c742; border-radius:6px; padding:11px 15px; background:#0e1b28; color:#d3e8ef!important; font-size:12px; font-weight:650}
.twg-skilllab a:hover,.twg-skilllab a:focus-visible{color:white!important; box-shadow:0 0 24px #78e8cb28}
.sl-nav{display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:5px; padding:5px; border:1px solid #7db2c42a; border-radius:10px; background:#080f18; margin:12px 0 20px}
.sl-tab{font:600 12px/1.4 system-ui; color:#aabfce; border:1px solid transparent; border-radius:6px; background:transparent; text-align:left; padding:13px 11px; cursor:pointer; min-width:0; position:relative; white-space:normal}
.sl-tab span{display:block; font:10px monospace; color:#7896a9; margin-bottom:5px}
.sl-tab[aria-selected=true]{color:#f3fffb; background:linear-gradient(135deg,#1d3949,#16362f); border-color:#7fe6c362}
.sl-tab[aria-selected=true]:after{content:''; position:absolute; height:2px; bottom:0; left:12px; right:12px; background:linear-gradient(90deg,#5099ff,#78edb5); box-shadow:0 0 13px #65d8c3}
.sl-tab[aria-selected=true] span{color:#96e4cf}
.sl-tab:hover{background:#172b38}
.sl-tab:focus-visible{outline:2px solid #a1f5d5; outline-offset:2px}
.sl-body{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.06fr); gap:clamp(22px,3vw,46px); align-items:start}
.sl-content{padding:5px 0}
.sl-content h3{font-size:clamp(25px,2.6vw,39px); font-weight:650; line-height:1.15; letter-spacing:-.04em; margin:10px 0 14px}
.sl-content h4{font:650 13px/1.4 system-ui; color:#dbeaeF; margin:0 0 8px}
.sl-detail{display:grid; grid-template-columns:1fr 1fr; gap:14px; margin:22px 0}
.sl-detail>div{padding:17px 15px; border-top:1px solid #7cb8c840; background:#101e2a80; border-radius:0 0 6px 6px}
.sl-detail ul{margin:0; padding:0; list-style:none}
.sl-detail li{position:relative; color:#b9cbd6; font-size:12px; line-height:1.55; padding-left:13px; margin:8px 0}
.sl-detail li:before{content:''; position:absolute; left:0; top:.55em; width:5px; height:5px; border-radius:50%; background:#78d9bb; box-shadow:0 0 7px #78d9bb60}
.sl-result{border-left:2px solid #69deb4; padding:4px 0 4px 14px; margin:20px 0}
.sl-actions{display:flex; flex-wrap:wrap; gap:9px; margin-top:20px; align-items:center}
.sl-primary{display:inline-block; background:linear-gradient(115deg,#c5f4f3,#b4f5d2); border-radius:6px; padding:12px 17px; color:#10262b!important; font-size:13px; font-weight:750}
.sl-primary:hover{color:#10262b!important}
.sl-selectlabel{font:11px system-ui; color:#9ab4c5; margin-top:20px}
.sl-content a{transition:box-shadow .2s}
.sl-content[hidden]{display:none!important}
@media(max-width:950px){.sl-nav{grid-template-columns:repeat(3,1fr)}
.sl-top{align-items:start}
.sl-body{grid-template-columns:1fr}
}
@media(max-width:520px){.sl-top{display:block}
.sl-directory{margin-top:15px}
.sl-tab{font-size:11px; padding:9px 7px}
.sl-detail{grid-template-columns:1fr; gap:9px}
}


  .twg-skilllab { --ink: #edf6fa; --muted: #b7c8d5; --line: #7cb8c840; scroll-margin-top: 88px; }
  .twg-skilllab h2, .twg-skilllab h3 { color: #edf6fa; font-family: inherit; }
  .twg-skilllab .sl-kicker, .twg-skilllab .sl-mini { color: #99e2dc; font: 600 10px/1.5 ui-monospace, monospace; letter-spacing: .15em; text-transform: uppercase; }
  .twg-skilllab .sl-selectlabel { font: 11px system-ui; color: #9ab4c5; margin-top: 20px; }
  .twg-skilllab .sl-directory a { min-height: 44px; }
  .sl-tab { display: block; min-height: 64px; }
  .twg-skilllab .sl-primary:hover, .twg-skilllab .sl-primary:focus-visible { color: #10262b !important; }
  .twg-skilllab :is(a, button):focus-visible, .sl-content:focus-visible { outline: 2px solid #a1f5d5; outline-offset: 4px; }
</style>
