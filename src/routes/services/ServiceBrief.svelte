<script module>
  const routes = [
    ['Something broke', 'Website fixes', 'website-fixes', 'repair'],
    ['An audit needs implementing', 'Technical SEO', 'technical-seo-implementation', 'search'],
    ['I need a new page', 'Landing pages', 'landing-pages', 'build'],
    ['Tracking looks wrong', 'Analytics & tracking', 'analytics-tracking', 'events'],
    ['Data isn’t reaching another tool', 'Integration help', 'website-integration-help', 'connect']
  ];

  const briefs = {
    repair: [
      ['Page', 'Where does it happen?', 'Send the page URL, browser and device. A screenshot helps if the problem comes and goes.'],
      ['Symptom', 'What should happen instead?', 'Describe the action you took and what happened next. Include any error message exactly as it appeared.'],
      ['Timing', 'When did it start?', 'Mention the last time it worked and any recent edits, plugin updates or hosting changes you know about.']
    ],
    build: [
      ['Page', 'What needs to change?', 'Share the existing URL or a reference page and describe the change you have in mind.'],
      ['Content', 'What is ready to use?', 'Mention any approved copy, images, design files or templates that should guide the work.'],
      ['Goal', 'What should visitors do?', 'Describe the action you want visitors to take and what a successful result looks like.']
    ],
    search: [
      ['Pages', 'Which URLs need attention?', 'Include a few examples and note whether the same issue affects a whole template or one page.'],
      ['Finding', 'What did the audit flag?', 'Share the relevant recommendation, crawl export or screenshot and the priority your team assigned it.'],
      ['Output', 'What should change?', 'Describe the intended page output or crawl behavior so the implementation can be checked against it.']
    ],
    events: [
      ['Action', 'What does the visitor do?', 'Send the URL and describe the exact action that should trigger the event.'],
      ['Event', 'What should be recorded?', 'Include the event name and explain how successful actions should differ from failed attempts.'],
      ['Report', 'Where is the mismatch?', 'Name the report or platform and share a date range or an example with private data removed.']
    ],
    shop: [
      ['Product', 'Which product or page?', 'Include an example URL, the variant if relevant and the device you used.'],
      ['Action', 'Which step is affected?', 'Describe the product, cart or checkout action and what the customer sees.'],
      ['Result', 'How should the store behave?', 'Include any rules for quantities, pricing, delivery or discounts that affect the expected result.']
    ],
    connect: [
      ['Source', 'Where does the data start?', 'Name the website, form or tool that starts the workflow and what triggers the handoff.'],
      ['Fields', 'What needs to move?', 'Share the field names or a sample with private data removed. Note anything missing or duplicated.'],
      ['Result', 'Where should it arrive?', 'Describe the expected record or action in the receiving tool and how you check it today.']
    ],
    team: [
      ['Task', 'What can I take off your list?', 'Send a sample ticket, the affected site and any relevant project constraints.'],
      ['Review', 'How does your team review work?', 'Tell me where your team tracks tasks, who approves changes and how you prefer to receive updates.'],
      ['Handoff', 'What does the team need back?', 'Describe the deadline, the expected result and any checks or notes you want included.']
    ]
  };

  function category(slug) {
    if (/agency|agencies|white-label/.test(slug)) return 'team';
    if (/seo|schema/.test(slug)) return 'search';
    if (/tracking|ga4/.test(slug)) return 'events';
    if (/shopify|commerce/.test(slug)) return 'shop';
    if (/integrat|automation/.test(slug)) return 'connect';
    if (/landing|react|support|maintenance|developer|webmaster|wordpress-help/.test(slug) && !/security/.test(slug)) return 'build';
    return 'repair';
  }
</script>

<script>
  import { onMount } from 'svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';

  let { slug = '', prompts = undefined } = $props();
  const id = $props.id();
  let selected = $state(0);
  let paused = $state(false);
  let visible = $state(false);
  let hidden = $state(false);
  let stage;
  const topic = $derived(slug ? category(slug) : routes[selected][3]);
  const steps = $derived(prompts ?? briefs[topic]);
  const layer = $derived(slug ? selected : [0, 1, 0, 1, 2][selected]);
  const colors = ['#98eed2', '#7fcdff', '#ada9ff'];
  const planes = [2, 1, 0];
  const strands = Array.from({ length: 19 }, (_, i) => i - 9);

  onMount(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => { paused = motion.matches; };
    const syncTab = () => { hidden = document.hidden; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    syncMotion();
    syncTab();
    observer.observe(stage);
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncTab);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncTab);
    };
  });
</script>

{#if !slug}
  <div class="task-routes">
    <SectionHeading eyebrow="Start with the task" h2="Choose your starting point" />
    <nav aria-label="Find a service by task">
      {#each routes as [need, label, path], index}
        <a href={'/services/' + path + '/'} title={'Explore ' + label + ' for your website'} class:lit={selected === index}
          onpointerenter={() => selected = index} onfocus={() => selected = index}>
          <small>{String(index + 1).padStart(2, '0')}</small>
          <span>{need}<strong>{label}</strong></span>
          <i aria-hidden="true">↗</i>
        </a>
      {/each}
    </nav>
    <p>Still unsure? <a class="text-link" href="/contact/" title="Send a website URL and project details for a free quote">Send the URL and explain the result you need.</a></p>
  </div>
{/if}

<div class="service-brief" bind:this={stage} class:at-rest={paused || !visible || hidden} style:--light={colors[layer]}>
  <div class="brief-label">
    <span>{slug ? 'What to send' : 'Website services'}</span>
    <button type="button" aria-pressed={paused} onclick={() => paused = !paused}>{paused ? 'Play motion' : 'Pause motion'}</button>
  </div>
  <svg class="brief-model" viewBox="0 0 600 362" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={id+'glass'} x1="0%" y1="0%" x2="55%" y2="100%">
        <stop stop-color="#183846" stop-opacity=".98" />
        <stop offset="1" stop-color="#0c1c2a" stop-opacity=".91" />
      </linearGradient>
      <linearGradient id={id+'wave'}>
        <stop stop-color="#719df4" stop-opacity="0" />
        <stop offset=".18" stop-color="#6fb8ff" />
        <stop offset=".76" stop-color="#92fadd" />
        <stop offset="1" stop-color="#7ddbc6" stop-opacity="0" />
      </linearGradient>
      <pattern id={id+'grid'} width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" stroke="#bdecff" stroke-opacity=".1" /></pattern>
    </defs>
    <g stroke={'url(#'+id+'wave)'}>
      {#each strands as j}
        <path d={`M0 ${171+j*7} C86 ${235-j*15} 151 ${145+j*4} 228 192 S480 ${154-j*9} 600 ${188+j*9}`} stroke-width=".65" stroke-opacity=".28"/>
        {#if j%3===0}
          <path class="strand" style:animation-delay={j*.23+'s'} d={`M0 ${171+j*7} C86 ${235-j*15} 151 ${145+j*4} 228 192 S480 ${154-j*9} 600 ${188+j*9}`} stroke-width="1.8" />
        {/if}
      {/each}
    </g>
    <g stroke="#8ccbd8" opacity=".42" stroke-dasharray="2 5">
      <path d="M230 8v176M480 82v175M114 118v177M364 193v174" />
    </g>
    {#each planes as plane}
      <g transform={'translate(0 ' + (plane*65) + ')'}>
        <g class="sheet" class:current={layer === plane} style:color={colors[plane]}>
          <g transform="matrix(1 .30 -.69 .65 230 30)">
            <rect y="7" width="250" height="168" rx="9" fill="#081722" stroke="currentColor" stroke-opacity=".46" />
            <rect width="250" height="168" rx="9" fill={'url(#'+id+'glass)'} stroke="currentColor" stroke-width="1.6" />
            <rect width="250" height="168" rx="9" fill={'url(#'+id+'grid)'} />
            {#if plane === 2}
              {#each [0,1,2,3,4] as row}
                <path d={`M18 ${row*30+23}H78L103 82H147L172 ${row*30+23}H232`} stroke="currentColor" opacity=".62" stroke-width="1.8"/>
                <circle cx="18" cy={row*30+23} r="3" fill="currentColor" />
                <circle cx="232" cy={row*30+23} r="3" fill="currentColor" />
              {/each}
              <rect x="99" y="56" width="52" height="52" rx="6" fill="#122a41" stroke="currentColor" />
              <path d="m112 82 9 9 17-19" stroke="currentColor" stroke-width="3" />
            {:else if plane === 1}
              <path d="M40 0V168" stroke="currentColor" opacity=".4"/>
              {#each [98, 166, 134, 75, 93, 154, 135, 88, 121] as length, row}
                <path d={`M13 ${row*16+19}h11M${row%3===0 ? 54 : 68} ${row*16+19}h${length*.61}m12 0h${length*.23}`} stroke={row%3===0 ? '#97f5d5' : 'currentColor'} stroke-width="3.5" stroke-linecap="round" opacity={.58+.19*(row%3)} />
              {/each}
            {:else}
              <path d="M0 23H250" stroke="currentColor" opacity=".4"/>
              <path d="M14 12h1m8 0h1m8 0h1M180 12h54" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              {#key topic}
              <g class="window-content" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                {#if topic === 'search' || topic === 'team'}
                  {#each [0,1,2] as i}
                    <g transform={'translate(15 '+ (36+41*i) + ')'}>
                      <rect width="30" height="30" rx="5" fill="currentColor" fill-opacity=".06"/>
                      <path d="M8 14l6 6 9-11M44 7h78M44 20h108" stroke-width="3" />
                    </g>
                  {/each}
                  {#if topic === 'search'}<circle cx="193" cy="79" r="26" stroke-width="4"/><path d="m212 98 19 20" stroke-width="6"/>{/if}
                {:else if topic === 'events'}
                  {#each [39,53,31,39,69,57,79,91,76,106] as h, i}
                    <rect x={19+22*i} y={149-h} width="13" height={h} rx="1" fill="currentColor" fill-opacity=".16" stroke-opacity=".55"/>
                  {/each}
                  <path d="m20 91 36-24 23 26 65-49 36 17 49-31" stroke-width="3"/>
                {:else if topic === 'connect'}
                  <path d="M42 57H70L104 96H145L182 57H215M42 135H70L104 96H145L182 135H215" stroke-width="2"/>
                  {#each [[42,57],[42,135],[215,57],[215,135],[125,96]] as [x,y]}
                    <rect x={x-16} y={y-16} width="32" height="32" rx="6" fill="#173947" stroke-width="2"/>
                    <circle cx={x} cy={y} r="5" fill="currentColor"/>
                  {/each}
                {:else}
                  <rect x="16" y="39" width="99" height="112" rx="4" fill="currentColor" fill-opacity=".06" />
                  {#if topic === 'shop'}
                    <path d="M39 76H92L97 123H34ZM52 76v-7a13 13 0 0 1 26 0v7" stroke-width="3"/>
                  {:else}
                    <path d="m16 127 29-41 21 22 23-33 26 43M16 137h99" stroke-width="2"/>
                    <circle cx="52" cy="65" r="9" fill="currentColor" />
                  {/if}
                  <path d="M132 47h98M132 61h66" stroke-width="6"/>
                  <path d="M132 81h98M132 91h83M132 101h90" stroke-width="3" opacity=".63"/>
                  <rect x="132" y="123" width="79" height="23" rx="4" fill="currentColor" fill-opacity=".21"/>
                  {#if topic === 'repair'}
                    <path d="M191 122l10 34 7-11 14 5z" fill="#eefcff" stroke="#143345" stroke-width="2"/>
                    <path d="M180 114l-4-4m14-2v-6m11 12 4-5" stroke-width="2.5"/>
                  {/if}
                {/if}
              </g>
              {/key}
            {/if}
            <path class="scan" d="M3 9V159" stroke="currentColor" stroke-width="2" />
          </g>
        </g>
      </g>
    {/each}
  </svg>
  {#if slug}
    <div class="brief-steps" role="group" aria-label="Details to include in your request">
      {#each steps as [label], index}
        <button type="button" aria-pressed={selected === index} onclick={() => selected = index}>{label}</button>
      {/each}
    </div>
    <div aria-live="polite" class="brief-description">
      <h3>{steps[selected][1]}</h3>
      <p>{steps[selected][2]}</p>
    </div>
  {:else}
    <div class="brief-description">
      <small>{routes[selected][1]}</small>
      <h3>{steps[0][1]}</h3>
      <p>{steps[0][2]}</p>
    </div>
  {/if}
</div>

<style>
  .service-brief {
    min-width:0; position:relative; isolation:isolate; color:#eff7fb;
    border-radius:16px; border:1px solid #9cc9e22b; overflow:hidden;
    background:radial-gradient(ellipse at 50% 37%,#183c48,#0f1f2e 48%,#0b151f 78%);
    box-shadow:0 28px 64px #0003;
  }
  .brief-label,.brief-steps,.brief-description { margin-inline:clamp(18px,2vw,30px); }
  .brief-label { margin-top:16px; display:flex; align-items:center; justify-content:space-between; gap:8px; }
  .brief-label span,.brief-description small,.task-routes nav small { font:500 11px/1.5 var(--font-mono); color:#9ab9cc; text-transform:uppercase; letter-spacing:.12em; }
  .service-brief button {
    appearance:none; min-height:40px; padding:8px 12px; border:1px solid #b8efff26;
    border-radius:6px; box-shadow:none; background:#0a1724b8; color:#b8cfdc; font:500 13px/1.35 var(--font-body);
    transition:background-color .2s ease, border-color .2s ease;
  }
  .brief-label button { font-size:11px; min-height:36px; }
  .service-brief button:hover { color:#fff; border-color:#90cbd9; }
  .brief-model { display:block; margin:auto; width:100%; height:auto; max-height:345px; }
  .strand { stroke-dasharray:12 320; animation:brief-flow 5s linear infinite; }
  .sheet { opacity:.64; transition:transform .6s cubic-bezier(.18,.9,.3,1),opacity .5s; }
  .sheet.current { transform:translateY(-12px); opacity:1; }
  .sheet.current .scan { animation:brief-read 5.5s ease-in-out infinite; }
  .scan { opacity:0; }
  .window-content { animation:brief-appear .32s ease-out; }
  .at-rest .scan,.at-rest .strand { animation-play-state:paused; }
  .brief-steps { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; margin-top:14px; }
  .brief-steps button { min-width:0; padding-inline:4px; }
  .brief-steps button[aria-pressed=true] { background:#1b3645; color:#edf9ff; border-color:#8bdad66b; box-shadow:inset 0 -2px var(--light); }
  .brief-description { padding-block:20px 25px; min-height:138px; }
  .brief-description h3 { margin:0 0 7px; font-size:clamp(20px,1.7vw,26px); line-height:1.15; letter-spacing:-.035em; color:#edf5fa; }
  .brief-description p { font-size:15px; color:#b5c8d5; margin:0; line-height:1.6; }
  .brief-description small { display:block; color:var(--light); margin-bottom:9px; }
  .task-routes nav { display:grid; border-top:1px solid #9cc9e22b; }
  .task-routes nav a { display:grid; grid-template-columns:28px 1fr 18px; align-items:center; gap:12px; padding:14px 10px; border-bottom:1px solid #9cc9e22b; transition:background-color .2s; text-decoration:none; }
  .task-routes nav a.lit { background:linear-gradient(90deg,#76d6c911,transparent); box-shadow:inset 2px 0 #a5e8d5; }
  .task-routes nav a span { color:#e6f1f9; font-weight:600; letter-spacing:-.02em; font-size:clamp(16px,1.45vw,23px); line-height:1.3; }
  .task-routes nav a strong { color:#9db5c4; display:block; font-size:14px; margin-top:4px; font-weight:400; letter-spacing:0; }
  .task-routes nav a i { color:#a6e9d8; font-style:normal; transition:transform .2s; }
  .task-routes nav a.lit i { transform:translate(2px,-2px); }
  .task-routes nav a.lit :is(strong,small) { color:#a5e8d5; }
  .task-routes p { margin:22px 0 0; font-size:15px; }
  @keyframes brief-flow { to { stroke-dashoffset:-664; } }
  @keyframes brief-read { 0% { opacity:0; } 10%,72% { opacity:.7; } 85%,100% { opacity:0; transform:translateX(244px); } }
  @keyframes brief-appear { from { opacity:.1; } }
  @media (prefers-reduced-motion:reduce) {
    .service-brief *,.task-routes * { transition:none; }
    .window-content { animation:none; }
  }
</style>
