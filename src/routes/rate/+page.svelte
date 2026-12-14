<script>
  import Seo from "$lib/components/Seo.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import CardGrid from "$lib/components/CardGrid.svelte";
  import FaqList from "$lib/components/FaqList.svelte";
  import InlineLeadForm from "$lib/components/InlineLeadForm.svelte";
  import { staticHeroImages } from "$lib/data/hero-images.js";
  import { breadcrumbSchema, faqSchema, schemaList } from "$lib/data/schema.js";
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "How Quotes Work" }];
  const quoteSteps = [
    ["Describe the work", "Send the URL if available, what is broken or needed, and your timeline.", "M4 4h16v12H9l-5 4z M8 8h8m-8 4h5"],
    ["Get a scoped quote", "I confirm fit, ask any needed questions, and explain the proposed work and cost.", "M5 2h10l4 4v16H5z M14 2v5h5 M9 11h6m-6 4h6m-6 4h3"],
    ["Approve the next step", "Paid investigation, review, or implementation begins after you agree the scope.", "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M8 12l3 3 5-6"],
    ["Get a clear handoff", "See what changed, what was checked, and anything that still needs a decision.", "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 4l9 5"]
  ];
  const pricing = [
    ["Hourly", "$70 – $90 per hour", "Hourly pricing generally falls within this range. Project-based pricing is also available when the scope and deliverables are clear."],
    ["Volume", "Lower rates for more work", "The hourly rate can decrease for larger engagements, recurring support, or a consistent quantity of scheduled work. Defined scopes can also be quoted at a project-based price."],
    ["Fixed scope", "Project-based quotes", "When the scope and deliverables are clear, work can be quoted at a fixed project price instead of billed by the hour."]
  ];
  const questions = [
    ["Is the quote really free?", "Yes. There is no charge to describe the work and request a quote. Code review, testing, diagnosis, implementation, and ongoing support are paid services with scope and cost agreed first."],
    ["What is your hourly rate?", "Hourly pricing generally ranges from $70 to $90 per hour. Project-based pricing is also available when the scope and deliverables are clear. The exact hourly rate depends on the work, and it may decrease for a larger, recurring, or consistently scheduled volume of work."],
    ["Can work be quoted as a project?", "Yes. When the scope and deliverables are clear, the work can be quoted at a fixed or project-based price instead of hourly billing."],
    ["What if you need to investigate before quoting a fix?", "Some problems need technical investigation before a reliable fix can be scoped. I will explain what needs checking and quote that diagnostic work first. You approve it before it starts."],
    ["Do I need a complete brief?", "No. Start with the website, the problem or goal, and your timeline. You do not need to know the technical cause. I will ask questions to clarify fit and scope."],
    ["Can I request ongoing or agency support?", "Yes. We can define a recurring scope, priorities, communication, and billing terms that fit the work. One-time tasks and ongoing support are both available."],
    ["What happens if the scope changes?", "Changes that affect the agreed work or cost are discussed before proceeding. You should know what is included and what needs a separate decision."]
  ];
</script>

<Seo title="How Website Quotes Work | The Web Guy" description="Website support typically ranges from $70 to $90 per hour, with volume rates and fixed project quotes available. Agree the scope and cost before paid work begins." schema={schemaList(breadcrumbSchema(breadcrumbs, "/rate/"), faqSchema(questions))} />
<main>
  <Hero compact={true} showCapabilityLinks={false} eyebrow="How quotes work" h1="Start With the Problem. Get a Clear Quote." intro="You should know what the work covers and what it costs before committing. Send the site or project goal, and I will help define a useful next step." cta="Get a Free Quote" ctaHref="#quote-form" secondary="What to Send" secondaryHref="#quote-details" image={staticHeroImages.rate} />
  <Breadcrumbs items={breadcrumbs} />
  <section class="section">
    <SectionHeading eyebrow="From request to useful work" h2="A Simple Way to Start" />
    <ol class="quote-path">
      {#each quoteSteps as [title, copy, icon], index}
        <li>
          <div class="step-graphic" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="step-icon"><path d={icon} /></svg>
            {#if index < quoteSteps.length - 1}
              <svg viewBox="0 0 240 44" preserveAspectRatio="none" class="step-stream">
                {#each [-3,-2,-1,0,1,2,3] as n}
                  <path d={'M0 22 C84 ' + (22 + 10 * n) + ' 144 ' + (22 - 14 * n) + ' 240 22'} opacity={n === 0 ? .75 : .32} />
                {/each}
                <path class="step-pulse" d="M0 22 C84 32 144 8 240 22" pathLength="100" />
              </svg>
            {/if}
          </div>
          <div class="step-copy">
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        </li>
      {/each}
    </ol>
  </section>
  <section class="section soft-section">
    <SectionHeading
      eyebrow="Flexible pricing options"
      h2="Hourly, Volume, and Project-Based Pricing"
      body="Choose the pricing structure that best fits the work. The scope, expected workload, complexity, and timing are confirmed before paid work begins."
    />
    <div class="quote-rates">
      {#each pricing as [label, title, copy], index}
        <article>
          <div class="rate-mark">
            <span>{label}</span>
            <svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
              {#if index === 0}
                {#each Array(10) as _, n}
                  <ellipse cx={57 + n} cy={47 - n * .3} rx="32" ry="35" opacity={.22 + n / 16} />
                {/each}
                <path d="M66 24v21l14 9" stroke-width="2"/>
                <circle cx="66" cy="45" r="27" stroke-dasharray="1 6" />
              {:else if index === 1}
                {#each Array(12) as _, n}
                  <path d="M12 31l48-20 48 20-48 20z" transform={'translate(0 ' + n * 3 + ')'} opacity={1 - n / 16}/>
                {/each}
              {:else}
                {#each Array(10) as _, n}
                  <rect x={22 + n * 2} y={22 - n} width="57" height="61" rx="4" opacity={.17 + n / 12} />
                {/each}
                <path d="M52 29h32M52 38h21M52 52l9 9 21-17" stroke-width="1.8"/>
              {/if}
            </svg>
          </div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      {/each}
    </div>
  </section>
  <section class="section soft-section" id="quote-details">
    <SectionHeading eyebrow="No technical brief required" h2="Send What You Know" body="A short explanation is enough to start. Do not include passwords, API keys, or other secrets. Repository access can be arranged later if the work needs it." />
    <CardGrid items={[
      ["A website problem", "The affected page, what should happen, what happens instead, and anything that recently changed.", "/services/website-fixes/", "Website fixes"],
      ["An AI build or code change", "What you built, your stack if known, what you want reviewed or fixed, and whether this is a one-time cleanup or ongoing release work.", "/ai-development-oversight/", "AI Code Review & Cleanup"],
      ["A project or task list", "The outcome you want, the platform, priorities, and any deadline. Mention audit notes or a backlog if you have one.", "/services/", "Explore services"]
    ]} />
  </section>
  <section class="section"><SectionHeading eyebrow="Before you commit" h2="Questions About Scope and Cost" /><FaqList items={questions} askQuestion={false} /></section>
  <InlineLeadForm
    id="quote-form"
    eyebrow="Free quote request"
    heading="Tell me what you need done"
    intro="Send the useful details now. I will confirm fit, define the likely next step, and explain the scope and cost before paid work begins."
    sourcePath="/rate/"
    sourceTitle="How Quotes Work"
    sourceType="quote_process"
    sourceCta="rate_inline_quote_form"
    service="Website project quote"
    workType="Free quote request"
    detailsLabel="What needs to be fixed, built, or improved?"
    detailsPlaceholder="Describe the problem or goal, what should happen, and anything that recently changed."
    submitText="Request My Free Quote"
  />
</main>

<style>
  .quote-path, .quote-rates {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
    --node: 54px;
  }
  .quote-path li { margin: 0; padding: 0; min-width: 0; }
  .step-graphic { position: relative; margin: 0 0 24px; }
  .step-icon {
    display: block;
    width: var(--node);
    height: var(--node);
    padding: 13px;
    border-radius: 50%;
    color: #a8f0d9;
    stroke: currentColor;
    stroke-width: 1.5;
    fill: none;
    stroke-linejoin: round;
    stroke-linecap: round;
    border: 1px solid #7dd4cb59;
    background: linear-gradient(130deg, #163440, #10212e);
    box-shadow: inset 0 0 10px #99e6f108, 0 0 28px #5fd6d91c;
  }
  .step-stream {
    position: absolute;
    top: 0;
    left: var(--node);
    width: calc(100% - var(--node));
    height: var(--node);
    fill: none;
    stroke: #69c5ea;
    stroke-width: .8;
  }
  .step-pulse { stroke: #a8fbdb; stroke-width: 1.6; stroke-dasharray: 7 93; stroke-dashoffset: -44; }
  .step-copy { padding-right: clamp(18px, 2vw, 36px); }
  .step-copy span, .rate-mark span {
    color: var(--accent-dark);
    font: 500 11px/1.5 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: .14em;
  }
  .quote-path .step-copy h3, .quote-rates article h3 {
    font: 580 clamp(21px, 1.8vw, 29px)/1.16 Inter, system-ui, sans-serif;
    letter-spacing: -.04em;
    color: var(--ink);
    margin: 10px 0 12px;
  }
  .step-copy p, .quote-rates article p { font-size: 16px; color: var(--muted); line-height: 1.65; margin: 0; }
  .quote-rates {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid #8cb9d03d;
    border-radius: 16px;
    overflow: hidden;
    background: radial-gradient(ellipse at 16% 20%, #16404670, transparent 55%), #0a1520;
    box-shadow: var(--glow);
  }
  .quote-rates article { padding: clamp(22px, 2.6vw, 40px); }
  .quote-rates article + article { border-left: 1px solid var(--line); }
  .rate-mark { display: flex; align-items: center; justify-content: space-between; }
  .rate-mark svg { stroke: #9de9d4; stroke-width: 1; width: min(43%, 120px); filter: drop-shadow(0 0 10px #82f7eb3d); }
  .quote-rates article:nth-child(2) svg { stroke: #89ccec; }
  .quote-rates article:nth-child(3) svg { stroke: #95dfef; }
  @media (prefers-reduced-motion: no-preference) {
    .quote-path:hover .step-pulse { animation: trace-step 1.6s linear 2; }
    @keyframes trace-step { to { stroke-dashoffset: -144; } }
    .rate-mark svg { transition: transform .4s; }
    .quote-rates article:hover svg { transform: translateY(-5px) rotate(-5deg); }
  }
  @media (max-width: 850px) {
    .quote-path, .quote-rates { grid-template-columns: minmax(0, 1fr); --node: 46px; }
    .quote-path li { display: grid; grid-template-columns: var(--node) minmax(0, 1fr); gap: 18px; }
    .step-graphic { margin-bottom: 0; }
    .step-icon { padding: 11px; }
    .step-stream { display: none; }
    .quote-path li:not(:last-child) .step-graphic::after {
      content: "";
      position: absolute;
      inset: var(--node) auto 0 50%;
      width: 1px;
      background: linear-gradient(#86dcca, #4b94cc5f, #86dcca);
    }
    .step-copy { padding: 0 0 28px; }
    .quote-path li:last-child .step-copy { padding-bottom: 0; }
    .quote-rates article + article { border: 0; border-top: 1px solid var(--line); }
    .rate-mark svg { width: 80px; }
  }
</style>
