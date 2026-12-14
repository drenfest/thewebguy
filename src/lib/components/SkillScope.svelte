<script>
  import SkillCutaway from "./SkillCutaway.svelte";
  import { engineeringSkills } from "$lib/data/engineering-skills.js";

  let { skill } = $props();
  const id = $props.id();
  let selected = $state(0);
  const lists = $derived([
    { name: "Common problems", items: skill.problems },
    { name: "Implementation tasks", items: skill.tasks }
  ]);

  // Related disciplines use the same diagram with their own layer names.
  const related = {
    "wordpress-theme-development": [1, ["WordPress", "Templates", "Theme", "Output"]],
    "rest-api-webhook-integrations": [4, ["Source", "Payload", "Webhook", "Receiver"]],
    "programmatic-seo": [2, ["Source data", "Template", "Pages", "Links"]],
    "schema-structured-data": [2, ["Entity", "Properties", "References", "Validation"]],
    "google-merchant-center-product-data": [5, ["Catalog", "Feed", "Product page", "Merchant Center"]],
    "cloudflare-dns-ssl": [0, ["Browser", "DNS", "Edge", "Origin"]]
  };
  const diagram = $derived(related[skill.slug] || [Math.max(0, engineeringSkills.findIndex(item => item.skillHref === `/skills/${skill.slug}/`))]);

  function navigate(event, index) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    selected = event.key === "Home" ? 0 : event.key === "End" ? 1 : 1 - index;
    document.getElementById(id + "-tab-" + selected)?.focus();
  }
</script>

<section class="section skill-scope section-effect--hex" aria-labelledby={id + "-title"}>
  <div class="scope-copy">
    <p class="eyebrow">Technical skills</p>
    <h2 id={id + "-title"}>{skill.eyebrow}{" "}<span>in practice.</span></h2>
    <div role="tablist" aria-label={skill.eyebrow + " scope"}>
      {#each lists as list, index}
        <button type="button" role="tab" id={id + "-tab-" + index} aria-selected={selected === index}
          aria-controls={id + "-list-" + index} tabindex={selected === index ? 0 : -1}
          onclick={() => selected = index} onkeydown={event => navigate(event,index)}>{list.name}</button>
      {/each}
    </div>
    {#each lists as list, index}
      <div role="tabpanel" id={id + "-list-" + index} aria-labelledby={id + "-tab-" + index} hidden={selected !== index} tabindex="0">
        <ul class="check-list">
          {#each list.items as item}<li>{item}</li>{/each}
        </ul>
      </div>
    {/each}
  </div>
  <SkillCutaway scene={diagram[0]} label={skill.eyebrow} steps={diagram[1] || engineeringSkills[diagram[0]].steps} />
</section>

<style>
  .skill-scope { display:grid; align-items:center; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:clamp(28px,5vw,78px); }
  .scope-copy h2 { font:580 clamp(32px, 3.5vw, 54px)/1.08 Inter,system-ui,sans-serif; letter-spacing:-.05em; margin-bottom:26px; }
  h2 span { color:var(--accent-dark); }
  [role=tablist] {display:flex; gap:6px; margin-bottom:20px; padding:5px; background:#081420; border:1px solid var(--line); border-radius:10px;}
  button {flex:1; min-width:0; min-height:44px; padding:9px 7px; border:1px solid transparent; border-radius:6px; box-shadow:none; background:none; color:var(--muted); font-size:14px; line-height:1.35; white-space:normal;}
  button[aria-selected=true] {color:#b4ffeb; background:#14343c; border-color:#77c7b657;}
  button:hover {color:white;}
  @media(max-width:900px) { .skill-scope { grid-template-columns:minmax(0,1fr); } }
</style>
