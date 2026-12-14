<script>
  import InternalLinkCopy from "$lib/components/InternalLinkCopy.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import ServiceExamples from "$lib/components/ServiceExamples.svelte";
  import ServiceBrief from "./ServiceBrief.svelte";

  let { service, guide, walkthrough } = $props();
  const example = $derived(walkthrough.example);
  const review = $derived(walkthrough.review);
  let checked = $state([]);
  const download = $derived([
    service.h1, review.heading, "",
    ...review.items.map((item, index) => (checked.includes(index) ? "[x] " : "[ ] ") + item),
    "", review.limit, "", service.intake
  ].join("\r\n"));
</script>

<section class="section split-section audience-section service-fit section-effect section-effect--hex section-effect--medium">
  <div>
    <SectionHeading eyebrow={walkthrough.label} h2={walkthrough.heading} body={walkthrough.fit} />
    <InternalLinkCopy paragraphs={[walkthrough.next]} />
    <nav aria-label="On this page">
      <a class="text-link" href="#worked-example" title={example.heading}>See the example</a>
      <a class="text-link" href="#verification-checklist" title={`Use the ${service.eyebrow} verification checklist`}>Jump to the checklist</a>
    </nav>
  </div>
  <ServiceBrief slug={service.slug} prompts={walkthrough.prompts} />
</section>

<section id="worked-example" class="section worked-example section-effect section-effect--signals section-effect--low">
  <SectionHeading eyebrow="Worked example" h2={example.heading} body={example.scenario} />
  <table aria-label={example.heading}>
    <thead>
      <tr>{#each example.columns as column}<th scope="col">{column}</th>{/each}</tr>
    </thead>
    <tbody>
      {#each example.rows as [label, ...cells]}
        <tr>
          <th scope="row">{label}</th>
          {#each cells as cell, i}
            <td><span aria-hidden="true">{example.columns[i + 1]}</span>{cell}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
  <p class="takeaway">{example.result}</p>
</section>

<ServiceExamples {guide} />

<section id="verification-checklist" class="section split-section review section-effect section-effect--hex section-effect--low">
  <div>
    <SectionHeading eyebrow="Verification checklist" h2={review.heading} body={review.process} />
    <p class="limit">{review.limit}</p>
  </div>
  <div class="check-panel">
    <div class="progress-label">
      <strong id="review-label">{review.label}</strong>
      <span aria-live="polite">{checked.length} of {review.items.length} checked</span>
    </div>
    <progress aria-labelledby="review-label" value={checked.length} max={review.items.length}></progress>
    {#each review.items as item, i}
      <label><input type="checkbox" value={i} bind:group={checked} />{item}</label>
    {/each}
    <p>Checks reset when you leave. Save a copy to keep your progress.</p>
    <a class="text-link" href={"data:text/plain;charset=utf-8," + encodeURIComponent(download)}
      download={service.slug + "-checklist.txt"} title={`Download the ${service.eyebrow} checklist with your progress`}>
      Save checklist (.txt)
    </a>
  </div>
</section>

<style>
  .service-fit nav { display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; margin-top: 1.5rem; }
  .worked-example, .review { scroll-margin-top: 5rem; }
  .worked-example table { border-collapse: collapse; width: 100%; table-layout: fixed; }
  .worked-example :is(th, td) {
    text-align: left;
    padding: clamp(14px, 2vw, 28px);
    vertical-align: top;
    overflow-wrap: anywhere;
    line-height: 1.6;
    border-bottom: 1px solid var(--line);
  }
  .worked-example th:first-child { width: 24%; }
  .worked-example tbody :is(th, td) { font-size: 1rem; text-transform: none; letter-spacing: normal; }
  .worked-example tbody th { font-family: var(--font-body); }
  .worked-example thead, .check-panel { background: #102230; }
  .worked-example thead th, .worked-example td span, .progress-label span {
    color: #9de7d4;
    font: 500 .8rem/1.5 var(--font-mono);
  }
  .worked-example td, .review .limit { color: var(--muted); }
  .worked-example td span { display: none; }
  .worked-example .takeaway {
    max-width: 76ch;
    margin: 2rem 0 0;
    padding-inline-start: 1.25rem;
    border-inline-start: 3px solid #8adfce;
    line-height: 1.7;
  }
  .review { align-items: start; }
  .review :global(.section-heading) { margin-bottom: 1.25rem; }
  .limit { line-height: 1.7; }
  .check-panel { min-width: 0; padding: clamp(18px, 3vw, 38px); border: 1px solid var(--line); border-radius: 16px; }
  .progress-label { display: flex; flex-wrap: wrap; gap: .5rem; align-items: baseline; justify-content: space-between; }
  .check-panel progress { display: block; width: 100%; height: 8px; margin: 1rem 0 .5rem; accent-color: #92fadd; }
  .check-panel label {
    display: grid;
    grid-template-columns: 20px 1fr;
    align-items: start;
    gap: .9rem;
    padding-block: 1rem;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5;
    color: #e1edf5;
    border-bottom: 1px solid var(--line);
    cursor: pointer;
  }
  .check-panel input[type="checkbox"] { width: 20px; height: 20px; min-height: 0; margin: .15rem 0 0; accent-color: #92fadd; }
  .check-panel :focus-visible { outline: 2px solid #92fadd; outline-offset: 4px; }
  .check-panel p { margin: 1.25rem 0 .6rem; font-size: .9rem; line-height: 1.55; color: #b5c8d5; }
  @media (max-width: 760px) {
    .worked-example thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .worked-example :is(table,tbody,tr,td,th) { display: block; }
    .worked-example th:first-child { width: auto; background: #102230; }
    .worked-example td { padding: .8rem 0; }
    .worked-example td span { display: block; margin-bottom: .25rem; }
    .worked-example tr + tr { margin-top: 1.25rem; }
  }
</style>
