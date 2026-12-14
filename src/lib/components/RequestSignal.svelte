<script>
  // The browser supplies field focus and validity. The diagram never reads form values.
  const id = $props.id();
  const fields = [
    { key: 'name', label: 'Name', y: 34 },
    { key: 'email', label: 'Email', y: 92 },
    { key: 'details', label: 'Project brief', y: 150 }
  ];
</script>

<svg class="request-signal" viewBox="0 0 464 184" aria-hidden="true" focusable="false" fill="none">
  <defs>
    <linearGradient id={id + '-line'}>
      <stop stop-color="#66bbff"/><stop offset=".55" stop-color="#6edcd8"/><stop offset="1" stop-color="#abffd1"/>
    </linearGradient>
    <radialGradient id={id + '-aura'}>
      <stop stop-color="#86fee6" stop-opacity=".2"/><stop offset="1" stop-color="#86fee6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="367" cy="92" r="92" fill={'url(#' + id + '-aura)'}/>
  {#each fields as field}
    <g class={'signal-track signal-' + field.key}>
      <text x="0" y={field.y + 5} fill="currentColor">{field.label}</text>
      <circle cx="110" cy={field.y} r="3" fill="currentColor"/>
      <circle cx="110" cy={field.y} r="8" stroke="currentColor" stroke-opacity=".4"/>
      <g stroke={'url(#' + id + '-line)'}>
        {#each [-3,-2,-1,0,1,2,3] as n}
          <path d={'M119 ' + field.y + ' C194 ' + (field.y + n * 8) + ' 232 ' + (92 - n * 9) + ' 313 92'} stroke-opacity={n === 0 ? .85 : .35} stroke-width={n === 0 ? 1.4 : .75}/>
        {/each}
        <path class="signal-pulse" d={'M119 ' + field.y + ' C194 ' + field.y + ' 232 92 313 92'} pathLength="100" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    </g>
  {/each}
  <g class="envelope" stroke={'url(#' + id + '-line)'}>
    <circle cx="367" cy="92" r="74" stroke-dasharray="1 7" stroke-opacity=".7" stroke-width="2.5"/>
    <circle cx="367" cy="92" r="65" stroke-opacity=".26"/>
    <circle cx="367" cy="92" r="54" fill="#102732" stroke-opacity=".65"/>
    <path d="M336 73H398V112H336Z M336 73L367 96L398 73 M336 112L357 89 M398 112L377 89" stroke-width="1.7" stroke-linejoin="round"/>
  </g>
</svg>

<style>
  .request-signal { display: block; width: min(100%, 520px); margin-top: 22px; }
  .signal-track { color: #b7cad8; font: 500 15px var(--font-body); }
  .signal-track > g { opacity: var(--signal-strength, .55); transition: opacity .25s; }
  .signal-pulse { opacity: 0; stroke-dasharray: 10 90; }
  :global(:is(.contact-grid,.inline-lead-section):has([name=name]:is(:focus,:valid))) .signal-name,
  :global(:is(.contact-grid,.inline-lead-section):has([name=email]:is(:focus,:valid))) .signal-email,
  :global(:is(.contact-grid,.inline-lead-section):has([name=details]:is(:focus,:valid))) .signal-details {
    color: #a4f9da;
    --signal-strength: 1;
  }
  :global(:is(.contact-grid,.inline-lead-section):has(form:valid)) .envelope {
    filter: drop-shadow(0 0 8px #88ffde6b);
  }
  @media (prefers-reduced-motion: no-preference) {
    :global(:is(.contact-grid,.inline-lead-section):has([name=name]:focus)) .signal-name .signal-pulse,
    :global(:is(.contact-grid,.inline-lead-section):has([name=email]:focus)) .signal-email .signal-pulse,
    :global(:is(.contact-grid,.inline-lead-section):has([name=details]:focus)) .signal-details .signal-pulse {
      animation: signal-arrive 1s ease-in-out 2;
    }
  }
  @keyframes signal-arrive {
    0% { opacity: 0; stroke-dashoffset: 10; }
    24%, 76% { opacity: 1; }
    100% { opacity: 0; stroke-dashoffset: -90; }
  }
  @media (max-width: 920px) { .request-signal { width: min(100%, 400px); } }
</style>
