<script>
  import { updates } from "$lib/data/editorial-updates.js";
  import Seo from "$lib/components/Seo.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import Breadcrumbs from "$lib/components/Breadcrumbs.svelte";
  import SectionHeading from "$lib/components/SectionHeading.svelte";
  import RequestSignal from "$lib/components/RequestSignal.svelte";
  import TopicalLinks from "$lib/components/TopicalLinks.svelte";
  import { afterNavigate, beforeNavigate } from "$app/navigation";
  import { page } from "$app/state";
  import { onMount, tick } from "svelte";
  import { inquiryAttribution, verifiedInquiry, journeySnapshot, trackContactEvent, trackEvent } from "$lib/analytics.js";
  import { contactSourceType } from "$lib/contact-context.js";
  import { locationPages, servicePages, skillPages } from "$lib/data/content.js";
  import { staticHeroImages } from "$lib/data/hero-images.js";
  import { breadcrumbSchema, schemaList } from "$lib/data/schema.js";
  import { contactState } from "$lib/state/contact-state.svelte.js";
  import { aiDevelopmentHub, aiDevelopmentPages, aiDevelopmentUrl, aiDevelopmentRedirects } from "$lib/data/ai-development.js";
  import { inquiryTool, registerWebMcpTools, waitForContactFormAge } from "$lib/webmcp.js";
  import { quoteWorkTypes as workTypes } from "$lib/data/quote-options.js";

  let status = $state({ type: "idle", message: "" });
  let botTrap = $state("");
  let formLoadedAt = $state("");
  let formStarted = false;
  let formStartedAt = 0;
  let submissionAttempted = false;
  let abandonTracked = false;
  let formElement = $state();
  let agentSubmitting = false;
  const formLocked = $derived(status.type === "loading" || status.type === "success");
  const submitLabel = $derived(status.type === "loading" ? "Sending…" : status.type === "success" ? "Request Sent" : "Request My Free Quote");
  const hasSourceContext = $derived(Boolean(contactState.draft.sourcePagePath || contactState.draft.sourcePageTitle));
  const sourceContextLabel = $derived(contactState.draft.sourcePageTitle || contactState.draft.sourcePagePath);
  const breadcrumbs = [
    { label: "Home", href: "/", title: "View The Web Guy homepage" },
    { label: "Contact", title: "Current page: Send a website support request" }
  ];
  const seoSchema = schemaList(breadcrumbSchema(breadcrumbs, "/contact/"));
  const contactTopicalLinks = [
    { label: "AI-built project", title: "AI Code Review & Cleanup", href: "/ai-development-oversight/", copy: "Explore vibe code review, hands-on cleanup, launch QA, release review, and code quality checks." },
    {
      label: "Broken-site request",
      title: "Website Fixes",
      href: "/services/website-fixes/",
      copy: "Use this service page when the form request is about broken layouts, scripts, forms, modals, embeds, mobile bugs, or weird behavior."
    },
    {
      label: "WordPress request",
      title: "WordPress Support",
      href: "/services/wordpress-support/",
      copy: "Use this when the request involves WordPress themes, plugins, Elementor, PHP templates, CSS, JavaScript, content, or cleanup."
    },
    {
      label: "SEO request",
      title: "Technical SEO Implementation",
      href: "/services/technical-seo-implementation/",
      copy: "Use this when you are sending audit notes, crawl exports, schema tasks, redirects, heading cleanup, or internal link work."
    },
    {
      label: "Page request",
      title: "Landing Pages",
      href: "/services/landing-pages/",
      copy: "Use this when the request is a service page, local page, campaign page, paid traffic page, form, CTA, tracking, or launch task."
    },
    {
      label: "Tracking request",
      title: "Analytics & Tracking",
      href: "/services/analytics-tracking/",
      copy: "Use this when GA4, GTM, pixels, form events, ecommerce measurement, CRM handoffs, or dashboards need troubleshooting."
    },
    {
      label: "Quote process",
      title: "How Quotes Work",
      href: "/rate/",
      copy: "Use this when you want to confirm how scoped website support fits one-time fixes, small projects, ongoing work, or agency overflow."
    }
  ];
  const DEFAULT_CONTACT_SOURCE_TITLE = "Contact request form";
  const DEFAULT_CONTACT_SOURCE_CTA = "direct_form_submit";

  function cleanSourceParam(value = "", limit = 260) {
    return String(value || "").replace(/\s+/g, " ").trim().slice(0, limit);
  }

  function slugFromPath(pathname = "", root = "") {
    const parts = String(pathname || "").split("/").filter(Boolean);
    return parts[0] === root ? parts[1] || "" : "";
  }

  function inferServiceFromSource(sourcePath = "") {
    sourcePath = aiDevelopmentRedirects[sourcePath] || sourcePath;
    const aiService = [aiDevelopmentHub, ...aiDevelopmentPages].find(item => aiDevelopmentUrl(item.slug) === sourcePath);
    if (aiService) return { ...aiService, contactLabel: aiService.eyebrow };
    const serviceSlug = slugFromPath(sourcePath, "services");
    return servicePages.find((service) => service.slug === serviceSlug);
  }

  function inferSkillFromSource(sourcePath = "") {
    const skillSlug = slugFromPath(sourcePath, "skills");
    return skillPages.find((skill) => skill.slug === skillSlug);
  }

  function inferLocationFromSource(sourcePath = "") {
    const locationSlug = slugFromPath(sourcePath, "locations");
    return locationPages.find((location) => location.slug === locationSlug);
  }

  function applyContactSourceFromUrl(url) {
    const params = url.searchParams;
    const sourcePagePath = cleanSourceParam(params.get("source_path"), 300);
    if (!sourcePagePath) return false;

    const sourcePageTitle = cleanSourceParam(params.get("source_title"), 220);
    const sourcePageType = cleanSourceParam(params.get("source_type"), 80);
    const sourceCta = cleanSourceParam(params.get("source_cta"), 160);
    const sourceService = inferServiceFromSource(sourcePagePath);
    const sourceSkill = inferSkillFromSource(sourcePagePath);
    const sourceLocation = inferLocationFromSource(sourcePagePath);

    contactState.draft.sourcePagePath = sourcePagePath;
    contactState.draft.sourcePageTitle = sourcePageTitle || sourceService?.eyebrow || sourcePagePath;
    contactState.draft.sourcePageType = sourcePageType;
    contactState.draft.sourceCta = sourceCta;

    if (sourceSkill && !contactState.draft.skill) {
      contactState.draft.skill = sourceSkill.eyebrow;
    }

    if (sourceLocation && !contactState.draft.location) {
      contactState.draft.location = `${sourceLocation.city}, ${sourceLocation.state}`;
    }

    return true;
  }

  function ensureContactSourceContext(url = page.url) {
    const sourcePagePath = cleanSourceParam(contactState.draft.sourcePagePath, 300) || cleanSourceParam(url.pathname, 300) || "/contact/";
    const sourcePageTitle = cleanSourceParam(contactState.draft.sourcePageTitle, 220)
      || (sourcePagePath === "/contact/" ? DEFAULT_CONTACT_SOURCE_TITLE : sourcePagePath);
    const sourcePageType = cleanSourceParam(contactState.draft.sourcePageType, 80)
      || contactSourceType(sourcePagePath);
    const sourceCta = cleanSourceParam(contactState.draft.sourceCta, 160) || DEFAULT_CONTACT_SOURCE_CTA;

    contactState.draft.sourcePagePath = sourcePagePath;
    contactState.draft.sourcePageTitle = sourcePageTitle;
    contactState.draft.sourcePageType = sourcePageType;
    contactState.draft.sourceCta = sourceCta;
  }

  function timelineBucket(value = "") {
    const timeline = value.toLowerCase();
    if (!timeline.trim()) return "not_provided";
    if (/asap|urgent|today|tomorrow|emergency/.test(timeline)) return "urgent";
    if (/week/.test(timeline)) return "this_week";
    if (/month/.test(timeline)) return "this_month";
    if (/ongoing|retainer|monthly/.test(timeline)) return "ongoing";
    return "specified";
  }

  function textLengthBucket(value = "") {
    const length = value.trim().length;
    if (!length) return "empty";
    if (length < 120) return "short";
    if (length < 500) return "medium";
    return "long";
  }

  function contactTrackingPayload(formData) {
    return {
      form_id: "request-form",
      selected_service: formData.service || "not_selected",
      selected_skill: formData.skill || "not_selected",
      selected_location: formData.location || "not_selected",
      work_type: formData.workType || "not_selected",
      has_company: Boolean(formData.company),
      has_website_url: Boolean(formData.url),
      has_timeline: Boolean(formData.timeline),
      timeline_bucket: timelineBucket(formData.timeline),
      has_monthly_hours: Boolean(formData.hours),
      details_length_bucket: textLengthBucket(formData.details),
      source_page_type: formData.sourcePageType || "not_provided",
      source_page_path: formData.sourcePagePath || "not_provided",
      source_cta: formData.sourceCta || "not_provided"
    };
  }

  function activeContactPayload() {
    return contactTrackingPayload(contactState.draft);
  }

  function trackContactFormStart(startTrigger = "field_focus") {
    if (formStarted) return;

    formStarted = true;
    formStartedAt = Date.now();

    const payload = {
      ...activeContactPayload(),
      form_start_trigger: startTrigger,
      ...journeySnapshot()
    };

    trackEvent("contact_form_start", payload);
    trackContactEvent("contact_form_start", payload);
  }

  function handleContactFormFocus(event) {
    if (event.target?.name === "websiteCompany") return;
    trackContactFormStart("field_focus");
  }

  function handleContactFormInput(event) {
    if (event.target?.name === "websiteCompany") return;
    trackContactFormStart("field_input");
  }

  function trackContactFormAbandon(abandonReason) {
    if (!formStarted || submissionAttempted || abandonTracked || status.type === "success") return;

    abandonTracked = true;
    const payload = {
      ...activeContactPayload(),
      abandon_reason: abandonReason,
      form_age_seconds: formStartedAt ? Math.round((Date.now() - formStartedAt) / 1000) : 0,
      ...journeySnapshot()
    };

    trackEvent("contact_form_abandon", payload);
    trackContactEvent("contact_form_abandon", payload);
  }

  function trackContactSelect(fieldName, value) {
    trackEvent("contact_form_select", {
      form_id: "request-form",
      field_name: fieldName,
      selected_value: value || "not_selected"
    });
  }

  async function scrollToRequestFormIfNeeded(url = page.url) {
    if (url.hash !== "#request-form") return;
    await tick();
    window.requestAnimationFrame(() => {
      // Cancel the router's smooth hash scroll after the source note has rendered.
      document.getElementById("request-form")?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  }

  beforeNavigate(() => {
    trackContactFormAbandon("navigation");
  });

  afterNavigate(() => {
    applyContactSourceFromUrl(page.url);
    ensureContactSourceContext(page.url);
    scrollToRequestFormIfNeeded(page.url);
  });

  onMount(() => {
    formLoadedAt = String(Date.now());
    applyContactSourceFromUrl(page.url);
    ensureContactSourceContext(page.url);
    trackContactEvent("contact_page_view", { form_id: "request-form", is_form_fill: false });

    const handlePageHide = () => trackContactFormAbandon("left_page");
    const handleHashChange = () => scrollToRequestFormIfNeeded(new URL(window.location.href));
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("hashchange", handleHashChange);

    const unregisterTools = registerWebMcpTools([inquiryTool({
      name: "submit_website_request",
      description: "Send The Web Guy a free quote request, one-time website task, project brief or recurring support inquiry. The visitor must approve the details before sending. A submitted inquiry starts the quote discussion.",
      additionalFields: {
        company: { type: "string", description: "Company or agency name" },
        service: { type: "string", description: "Closest service fit", enum: [...[aiDevelopmentHub, ...aiDevelopmentPages].map(service => service.eyebrow), ...servicePages.map(service => service.h1), "Not sure yet"] },
        skill: { type: "string", description: "Relevant technical skill", enum: skillPages.map(skill => skill.eyebrow) },
        location: { type: "string", description: "Relevant service location", enum: [...locationPages.map(location => `${location.city}, ${location.state}`), "Remote / not location-specific"] },
        workType: { type: "string", description: "Type of engagement", enum: workTypes },
        hours: { type: "string", description: "Approximate monthly hours for ongoing support" }
      },
      async execute(values, signal) {
        if (formLocked || agentSubmitting) return { ok: false, message: "A request is already sending or has been submitted on this form." };
        agentSubmitting = true;
        try {
          await waitForContactFormAge(formLoadedAt);
          if (signal?.aborted) return { ok: false, message: "The request was cancelled." };
          if (!formElement?.isConnected || formLocked) return { ok: false, message: "The request form is no longer available." };
          const inferredService = inferServiceFromSource(contactState.draft.sourcePagePath);
          const inferredSkill = inferSkillFromSource(contactState.draft.sourcePagePath);
          const inferredLocation = inferLocationFromSource(contactState.draft.sourcePagePath);
          values.service ||= inferredService?.contactLabel || inferredService?.h1 || "";
          values.skill ||= inferredSkill?.eyebrow || "";
          values.location ||= inferredLocation ? `${inferredLocation.city}, ${inferredLocation.state}` : "";
          Object.assign(contactState.draft, values, { sourceCta: "webmcp_quote_request" });
          await tick();
          if (signal?.aborted) return { ok: false, message: "The request was cancelled." };
          if (!formElement.reportValidity()) return { ok: false, message: "Please correct the highlighted contact form fields." };
          return await submitRequest();
        } finally {
          agentSubmitting = false;
        }
      }
    })]);

    return () => {
      unregisterTools();
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("hashchange", handleHashChange);
    };
  });

  async function submitRequest(event) {
    event?.preventDefault();
    if (formLocked) return { ok: false, message: "A request is already sending or has been submitted on this form." };

    trackContactFormStart("submit");
    submissionAttempted = true;
    status = { type: "loading", message: "Sending your request…" };

    ensureContactSourceContext(page.url);
    const attribution = inquiryAttribution(contactState.draft.service, contactState.draft.workType, contactState.draft.sourceCta);
    const formData = { ...contactState.draft, websiteCompany: botTrap, formLoadedAt, attribution };
    const trackingPayload = contactTrackingPayload(formData);
    let responseStatus = "network";
    trackEvent("contact_form_submit", { ...trackingPayload, ...journeySnapshot() });
    trackContactEvent("contact_form_submit", { ...trackingPayload, ...journeySnapshot() });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(formData)
      });
      responseStatus = response.status;
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Request failed.");
      if (result.mode === "filtered") {
        // Preserve the honeypot response without recording a delivered inquiry.
        status = { type: "success", message: "Request received." };
        return { ok: false, message: "Delivery could not be confirmed." };
      }
      if (!result.ok || !["gmail-api-email", "smtp-email"].includes(result.mode)) {
        throw new Error("Delivery could not be confirmed. Please try again.");
      }

      contactState.lastSubmittedAt = new Date().toISOString();
      contactState.lastService = formData.service;

      trackEvent("contact_form_success", { ...trackingPayload, response_status: responseStatus, ...journeySnapshot() });
      trackContactEvent("contact_form_success", { ...trackingPayload, response_status: responseStatus, ...journeySnapshot() });
      verifiedInquiry(result, { ...trackingPayload, response_status: responseStatus, ...journeySnapshot() }, attribution);
      status = { type: "success", message: "Your request was submitted. Thank you for sharing the details. I will review the request and follow up about the next step." };
      return { ok: true, message: status.message };
    } catch (error) {
      trackEvent("contact_form_error", {
        ...trackingPayload,
        response_status: responseStatus,
        error_type: responseStatus === "network" ? "network_or_client" : "server_response",
        ...journeySnapshot()
      });
      trackContactEvent("contact_form_error", {
        ...trackingPayload,
        response_status: responseStatus,
        error_type: responseStatus === "network" ? "network_or_client" : "server_response",
        ...journeySnapshot()
      });
      status = { type: "error", message: error.message || "Your request could not be submitted. Your details are still here. Please try again." };
      return { ok: false, message: status.message };
    }
  }
</script>

<Seo
  title="Contact The Web Guy | Get a Free Website Quote"
  description="Get a free quote from a U.S.-based 1099 website contractor for WordPress, SEO implementation, website fixes, landing pages, tracking, or agency overflow work."
  schema={seoSchema}
/>

<main class="contact-page">
  <Hero
    eyebrow="Free website quote"
    h1="Get a free website quote."
    intro="Tell me what is happening, what you need to change, or what you want to build. I will use that context to scope the next step and provide a quote. You do not need to know the technical cause before getting in touch."
    cta="Get a Free Quote"
    ctaHref="#request-form"
    compact={true}
    showCapabilityLinks={false}
    secondary=""
    image={staticHeroImages.contact}
  />

  <Breadcrumbs items={breadcrumbs} />



  <section class="section contact-section">
    <div class="contact-grid">
      <div>
        <SectionHeading
          eyebrow="Free quote request form"
          h2="Start with the URL and the result you need."
          body="The page URL and expected result are useful. Screenshots or a short description of recent changes help when something is broken. Do not send passwords, API keys, or private customer information."
        />
        <RequestSignal />
        <div class="contact-next-steps">
          <h3>What happens next</h3>
          <ol>
            <li>I review the request and confirm whether the work is a fit.</li>
            <li>We agree the next step, scope, and cost.</li>
            <li>Paid investigation or implementation starts after your approval.</li>
          </ol>
          <p class="contact-channel-note">{updates.static["/contact/"].copy["Contact-channel paragraph"]}</p>
        </div>
      </div>

      <form id="request-form" class="contact-form contact-form--tight" bind:this={formElement} onsubmit={submitRequest} onfocusin={handleContactFormFocus} oninput={handleContactFormInput}>
        {#if hasSourceContext}
          <div class="source-context-note">
            <span>Starting point</span>
            <strong>{sourceContextLabel}</strong>
            <p>This page context will be included with the request.</p>
          </div>
        {/if}

        <fieldset><legend>01 / Your details</legend>
        <div class="form-row">
        <label>Name<input bind:value={contactState.draft.name} name="name" type="text" autocomplete="name" placeholder="Your name" required /></label>
        <label>Email<input bind:value={contactState.draft.email} name="email" type="email" autocomplete="email" placeholder="you@example.com" required /></label>
        </div>
        </fieldset>
        <fieldset><legend>02 / Project brief</legend>
        <label>Website URL (optional)<input bind:value={contactState.draft.url} name="url" type="url" placeholder="https://example.com/page" /></label>
        <label>What is happening or needed?<textarea bind:value={contactState.draft.details} name="details" rows="6" placeholder="Example: The contact form shows a success message, but no email arrives. It started after an update. The form is on the page linked above." required></textarea></label>
        <label>Timeline<input bind:value={contactState.draft.timeline} name="timeline" type="text" placeholder="ASAP, this week, this month, flexible" /></label>

        </fieldset>
        <details class="optional-contact-details">
          <summary>Optional: company, service fit, and ongoing details</summary>
          <div class="optional-contact-grid">
            <label>Company or agency name<input bind:value={contactState.draft.company} name="company" type="text" autocomplete="organization" placeholder="Company, agency, or team" /></label>
            <label>What service does this fit?
              <select bind:value={contactState.draft.service} name="service" onchange={() => trackContactSelect("service", contactState.draft.service)}>
                <option value="">Choose the closest fit</option>
                {#each [aiDevelopmentHub, ...aiDevelopmentPages] as service}<option>{service.eyebrow}</option>{/each}
                {#each servicePages as service}<option>{service.h1}</option>{/each}
                <option>Not sure yet</option>
              </select>
            </label>
            <label>Skill area if relevant
              <select bind:value={contactState.draft.skill} name="skill" onchange={() => trackContactSelect("skill", contactState.draft.skill)}>
                <option value="">Choose if relevant</option>
                {#each skillPages as skill}<option>{skill.eyebrow}</option>{/each}
              </select>
            </label>
            <label>City/location
              <select bind:value={contactState.draft.location} name="location" onchange={() => trackContactSelect("location", contactState.draft.location)}>
                <option value="">Choose if relevant</option>
                {#each locationPages as location}<option>{location.city}, {location.state}</option>{/each}
                <option>Remote / not location-specific</option>
              </select>
            </label>
            <label>One-time or ongoing?
              <select bind:value={contactState.draft.workType} name="workType" onchange={() => trackContactSelect("work_type", contactState.draft.workType)}>
                <option value="">Choose one</option>
                {#each workTypes as workType}<option>{workType}</option>{/each}
              </select>
            </label>
            <label class="optional-wide">Approximate monthly hours<input bind:value={contactState.draft.hours} name="hours" type="text" placeholder="Not sure, 5-10, 10-20, as needed" /></label>
          </div>
        </details>
        <label class="bot-field" aria-hidden="true" tabindex="-1">Leave this field blank<input bind:value={botTrap} name="websiteCompany" type="text" autocomplete="off" tabindex="-1" /></label>
        <input type="hidden" name="formLoadedAt" value={formLoadedAt} />
        <p class="form-note">Your quote is free. Engineering review, diagnostics, and implementation are paid work, with scope and cost agreed before they begin. A repository URL is not required. Do not send passwords, API keys, or private customer information. <a href="/privacy/" title="Read how The Web Guy handles your website quote request and personal information">How your request is handled</a>.</p>
        <div role="status" aria-live="polite" aria-atomic="true">{#if status.message}<p class={`form-status ${status.type}`}>{status.message}</p>{/if}</div>
        <button class="button button-primary cta-animated cta-animated--primary" type="submit" disabled={formLocked} aria-disabled={formLocked}>{submitLabel}<span aria-hidden="true">{status.type === "success" ? "✓" : "↗"}</span></button>
      </form>
    </div>
  </section>

  <section class="section soft-section split-section section-effect section-effect--signals section-effect--low">
    <div>
      <SectionHeading
        eyebrow="U.S. contract availability"
        h2="For agencies and contracting teams"
        body="I am available for hire as an independent contractor under a 1099 arrangement for one-time projects, recurring support, and agency overflow work."
      />
    </div>
    <div>
      <ul class="check-list">
        <li>U.S. citizen eligible to work in the United States</li>
        <li>No work visa or employer sponsorship required</li>
        <li>Available for project-based and ongoing contract work</li>
      </ul>
    </div>
  </section>

  <details class="contact-service-details">
    <summary>Need service details or pricing before requesting a quote?</summary>
  <TopicalLinks
    eyebrow="Helpful context"
    heading="Want to learn more before sending a request?"
    intro="These service pages explain the work. You can also send the form above with a rough description and I will help identify the right starting point."
    items={contactTopicalLinks}
  />
  </details>
</main>
