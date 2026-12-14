<script>
  import LivingCta from './LivingCta.svelte';
  let {
    heading = 'Get a Free Quote for the Work You Need',
    highlight = '',
    eyebrow = 'Direct help from a developer',
    copy = 'Send the problem or project goal and your timeline. I will confirm scope and cost before paid work begins.',
    label = 'Get a Free Quote',
    secondaryLabel = '',
    secondaryHref = '',
    sourceTitle = heading,
    sectionId = undefined,
    inset = false
  } = $props();
</script>

<LivingCta {heading} {highlight} {eyebrow} {copy} {label} {secondaryLabel} {secondaryHref} {sourceTitle} {sectionId} {inset} />
