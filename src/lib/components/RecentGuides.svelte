<script>
  import { onMount } from "svelte";
  import { blogCategoryMap, blogUrl } from "$lib/data/content.js";
  import { formatContentDate, publishedDateForUrl } from "$lib/data/content-dates.js";
  import { createLivingGuides } from "$lib/motion/living-guides.js";

  let { posts = [] } = $props();
  let canvas = $state();
  let artElements = $state([]);
  let animation;
  let paused = $state(false);
  const sceneBySlug = {
    "ai-built-website-not-ready-to-launch": 0,
    "javascript-issues-website-troubleshooting": 1,
    "fix-my-broken-website": 2,
    "topological-relevance-vector-seo": 3
  };
  const scenes = [
    { name: "Assemble", label: "Launch readiness" },
    { name: "Trace", label: "Script execution" },
    { name: "Isolate", label: "Repair sequence" },
    { name: "Connect", label: "Semantic topology" }
  ];
  function sceneFor(post, index) { return sceneBySlug[post.slug] ?? index % scenes.length; }
  function postTitle(post) { return post.title.replace(" | The Web Guy", ""); }
  function categoryLabel(post) { return blogCategoryMap[post.category]?.label || post.eyebrow || "Website support"; }
  function toggleMotion() { paused = !paused; animation?.setPaused(paused); }
  onMount(() => {
    if (!canvas || !posts.length) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    paused = preference.matches;
    animation = createLivingGuides(canvas, [...artElements], posts.map(sceneFor), paused);
    const updatePreference = () => { paused = preference.matches; animation.setPaused(paused); };
    preference.addEventListener("change", updatePreference);
    return () => { preference.removeEventListener("change", updatePreference); animation.destroy(); };
  });
</script>

{#if posts.length}
  <section class="twg-journal" id="recent-guides" aria-labelledby="recent-guides-title">
    <div class="tj-inner">
      <div class="tj-heading">
        <div>
          <p class="tj-kicker">Recent blog posts</p>
          <h2 id="recent-guides-title">Recent website troubleshooting and implementation guides</h2>
          <p>Practical articles about broken sites, WordPress, SEO implementation, tracking, launches, and the technical work behind them.</p>
        </div>
        <a class="tj-all" href="/blog/" title="Browse all website troubleshooting and implementation articles">View all blog posts <span aria-hidden="true">↗</span></a>
      </div>
      <div class="tj-grid">
        <canvas class="tj-canvas" bind:this={canvas} aria-hidden="true"></canvas>
        {#each posts as post, index}
          {@const scene = scenes[sceneFor(post, index)]}
          <article class="tj-card"
            onpointerenter={() => animation?.setFocus(index, true)} onpointerleave={() => animation?.setFocus(index, false)}
            onfocusin={() => animation?.setFocus(index, true)} onfocusout={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) animation?.setFocus(index, false); }}>
            <div class="tj-art" aria-hidden="true" bind:this={artElements[index]}>
              <span class="tj-art-index">{String(index + 1).padStart(2, "0")} / {scene.name}</span>
              <span class="tj-art-label">{scene.label}</span>
            </div>
            <div class="tj-copy">
              <div class="tj-meta">{categoryLabel(post)}<time datetime={publishedDateForUrl(blogUrl(post.slug))}>{formatContentDate(publishedDateForUrl(blogUrl(post.slug)), "Publication date unavailable")}</time></div>
              <h3><a href={blogUrl(post.slug)} title={"Read " + postTitle(post)}>{postTitle(post)}</a></h3>
              <p>{post.summary}</p>
              <a class="tj-read" href={blogUrl(post.slug)} title={"Read the full website guide: " + postTitle(post)} aria-label={"Read article: " + postTitle(post)}>Read article <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        {/each}
      </div>
      <div class="tj-foot"><span>{posts.length} practical reading paths · animated illustrations</span><button class="tj-pause" type="button" aria-pressed={paused} onclick={toggleMotion}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span> {paused ? "Play motion" : "Pause motion"}</button></div>
    </div>
  </section>
{/if}

<style>
.twg-journal{position:relative; isolation:isolate; background:radial-gradient(ellipse at 50% 0%,#132735 0%,#0a111b 48%,#080e17 100%); color:#f0f5f7; padding:clamp(48px,7vw,105px) clamp(22px,6vw,110px); border-top:1px solid #9ac8dd20; overflow:hidden}
.twg-journal *{box-sizing:border-box}
.twg-journal .tj-inner{max-width:1440px; margin:auto}
.tj-heading{display:flex; justify-content:space-between; align-items:end; gap:24px; margin-bottom:34px}
.tj-kicker{display:flex; align-items:center; gap:10px; color:#95d6d8; text-transform:uppercase; font:600 11px/1.4 system-ui; letter-spacing:.17em}
.tj-kicker:before{content:''; width:28px; height:1px; background:linear-gradient(90deg,#4b9ce9,#72e2a7)}
.twg-journal h2{font-size:clamp(34px,4vw,62px); line-height:1.06; letter-spacing:-.05em; font-weight:600; max-width:860px; margin:15px 0}
.twg-journal p{color:#b2c2ce; line-height:1.6; font-size:14px; max-width:720px; margin:0}
.tj-all{display:inline-flex; align-items:center; justify-content:center; gap:16px; white-space:nowrap; border:1px solid #5bc7c45e; padding:14px 19px; border-radius:7px; background:#112c35; color:#d8fff2; font-size:13px; font-weight:650; text-decoration:none; transition:background .25s,box-shadow .25s}
.tj-all:hover,.tj-all:focus-visible{background:#1a444b; box-shadow:0 0 32px #55d9d135}
.tj-grid{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px}
.tj-card{position:relative; display:grid; grid-template-columns:minmax(145px,43%) minmax(0,1fr); min-height:286px; border:1px solid #8eb9ce24; border-radius:12px; overflow:hidden; background:linear-gradient(125deg,#142331,#0d1723 64%); transition:border-color .3s,box-shadow .3s}
.tj-card:hover,.tj-card:focus-within{border-color:#74dfc188; box-shadow:0 8px 42px #2c9f9e16}
.tj-art{position:relative; overflow:hidden; min-height:240px; background:radial-gradient(ellipse at center,#183b49,#091521 73%); border-right:1px solid #91cad022}
.tj-art:after{content:''; position:absolute; inset:0; pointer-events:none; background:linear-gradient(0deg,#091521c7,transparent 26%,transparent 80%,#09152150)}
.tj-art-label{position:absolute; bottom:13px; left:14px; color:#a9c3ce; z-index:1; font:9px/1.4 ui-monospace,monospace; letter-spacing:.12em; text-transform:uppercase}
.tj-art-index{position:absolute; top:13px; left:14px; z-index:1; font:9px ui-monospace,monospace; color:#8aa8bc; letter-spacing:.12em}
.tj-copy{padding:25px 23px 23px; display:flex; flex-direction:column; align-items:start; position:relative; min-width:0}
.tj-meta{color:#8bd2c7; font:600 10px/1.4 system-ui; letter-spacing:.075em; text-transform:uppercase; margin-bottom:12px}
.tj-meta time{color:#95a5b5; display:block; margin-top:4px; font-weight:400; letter-spacing:0}
.twg-journal h3{font-size:clamp(19px,1.65vw,25px); letter-spacing:-.035em; line-height:1.2; margin:0 0 12px; font-weight:650}
.twg-journal h3 a{text-decoration:none; color:#edf4f7}
.twg-journal h3 a:hover{color:#b2f6e0}
.tj-copy p{font-size:13px; line-height:1.65; margin-bottom:22px}
.tj-read{margin-top:auto; display:inline-flex; align-items:center; gap:12px; color:#b5f8e2; text-decoration:none; font-weight:650; font-size:13px; position:relative; min-height:38px; padding:0 0 0 0}
.tj-read:after{content:''; position:absolute; bottom:4px; left:0; width:100%; height:1px; background:linear-gradient(90deg,#569bdd,#73dfaf); transform-origin:left; transform:scaleX(.32); transition:transform .3s}
.tj-card:hover .tj-read:after,.tj-read:focus-visible:after{transform:scaleX(1)}
.tj-read span{display:inline-grid; place-items:center; border:1px solid #75d5c13b; border-radius:50%; height:28px; width:28px; transition:background .25s,transform .25s}
.tj-card:hover .tj-read span{background:#27645f; transform:translateX(4px)}
.tj-foot{display:flex; justify-content:space-between; align-items:center; gap:12px; margin-top:21px; color:#8298a8; font-size:11px}
.tj-pause{font:12px system-ui; background:#142230; border:1px solid #a3c8d133; color:#cfdee7; border-radius:5px; padding:9px 12px; cursor:pointer}
.twg-journal a:focus-visible,.twg-journal button:focus-visible{outline:2px solid #8ff4cc; outline-offset:4px}
@media(max-width:1080px){.tj-grid{grid-template-columns:1fr}
.tj-card{grid-template-columns:minmax(180px,38%) 1fr; min-height:250px}
}
@media(max-width:600px){.tj-heading{align-items:start; flex-direction:column}
.tj-card{grid-template-columns:1fr}
.tj-art{min-height:210px; border-right:0; border-bottom:1px solid #91cad022}
.tj-copy{padding:22px}
.tj-foot{align-items:start}
.twg-journal h3{font-size:23px}
}
@media(prefers-reduced-motion:reduce){.twg-journal *{transition:none!important}
}


  .twg-journal { --ink: #f0f5f7; --muted: #b2c2ce; --line: #8eb9ce24; font-family: Inter, system-ui, sans-serif; scroll-margin-top: 88px; }
  .twg-journal h2, .twg-journal h3 { color: #f0f5f7; font-family: inherit; }
  .twg-journal .tj-kicker { color: #95d6d8; margin: 0; font-size: 11px; }
  .tj-grid { position: relative; isolation: isolate; }
  .tj-canvas { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; display: block; pointer-events: none; }
  .tj-card { isolation: auto; }
  .tj-copy { z-index: 2; }
  .tj-art::after { z-index: 2; }
  .tj-art-index, .tj-art-label { z-index: 3; }
  .tj-pause { min-height: 44px; }
</style>
