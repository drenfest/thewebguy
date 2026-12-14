<script>
  import { onMount } from "svelte";
  import { trackEvent } from "$lib/analytics.js";

  let { context = "faq_list", dark = false } = $props();

  let question = $state("");
  let websiteUrl = $state("");
  let challengeAnswer = $state("");
  let challengeA = $state(2);
  let challengeB = $state(3);
  let formLoadedAt = $state("");
  let status = $state({ type: "idle", message: "" });
  const locked = $derived(status.type === "loading" || status.type === "success");

  function questionBucket(value = "") {
    const length = value.trim().length;
    if (length < 40) return "short";
    if (length < 140) return "medium";
    return "long";
  }

  function contentSuggestion(value = "") {
    const text = value.toLowerCase();
    if (/why|how|what if|steps|guide|compare|difference|best|should i|when should/.test(text) || value.length > 120) return "blog_post_candidate";
    return "faq_candidate";
  }

  onMount(() => {
    formLoadedAt = String(Date.now());
    challengeA = Math.floor(Math.random() * 4) + 2;
    challengeB = Math.floor(Math.random() * 4) + 2;
  });

  async function submitQuestion(event) {
    event.preventDefault();
    if (locked) return;

    const trimmedQuestion = question.trim();
    status = { type: "loading", message: "Checking the question..." };

    const payload = {
      question: trimmedQuestion,
      websiteUrl,
      challengeA,
      challengeB,
      challengeAnswer,
      formLoadedAt,
      pagePath: window.location.pathname,
      pageTitle: document.title,
      pageUrl: window.location.href,
      pageSection: context,
      pageType: document.body.dataset.pageType || ""
    };

    try {
      const response = await fetch("/api/faq-question", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "The question could not be sent.");

      const suggestedContentType = contentSuggestion(trimmedQuestion);
      trackEvent("faq_question_asked", {
        faq_question_text: trimmedQuestion,
        faq_question_length: trimmedQuestion.length,
        faq_question_length_bucket: questionBucket(trimmedQuestion),
        suggested_content_type: suggestedContentType,
        asked_on_page_path: window.location.pathname,
        asked_on_page_title: document.title,
        asked_from_context: context,
        bot_check_passed: true
      });

      status = {
        type: "success",
        message: suggestedContentType === "blog_post_candidate" ? "Question received. This may be worth expanding into a deeper post." : "Question received. This may fit the FAQ."
      };
      question = "";
      challengeAnswer = "";
    } catch (error) {
      trackEvent("faq_question_rejected", {
        asked_on_page_path: window.location.pathname,
        asked_from_context: context,
        error_message: error.message || "unknown"
      });
      status = { type: "error", message: error.message || "The question could not be sent. Please try again." };
    }
  }
</script>

<form class="faq-question-form" class:living-question={dark} onsubmit={submitQuestion}>
  <div>
    {#if dark}<h3>Still have a question?</h3><p class="question-intro">Ask in your own words. You don’t need to know the technical terms.</p>{:else}<p class="eyebrow">Ask the FAQ</p><h2>Still have a question?</h2>{/if}
  </div>
  <label>
    <span>Your question</span>
    <textarea bind:value={question} name="question" rows="4" minlength="8" maxlength="500" required placeholder="Ask the thing you expected this page to answer."></textarea>
  </label>
  <div class="faq-question-check">
    <label>
      <span>Bot check: {challengeA} + {challengeB}</span>
      <input bind:value={challengeAnswer} name="challengeAnswer" inputmode="numeric" pattern="[0-9]*" required placeholder="Answer" />
    </label>
    <label class="bot-field" aria-hidden="true" tabindex="-1">
      Leave this field blank
      <input bind:value={websiteUrl} name="websiteUrl" type="text" autocomplete="off" tabindex="-1" />
    </label>
  </div>
  <input type="hidden" name="formLoadedAt" value={formLoadedAt} />
  {#if status.message}<p class={`form-status ${status.type}`} role="status">{status.message}</p>{/if}
  <button class="button button-primary button-small" type="submit" disabled={locked} aria-disabled={locked}>
    {status.type === "loading" ? "Sending..." : status.type === "success" ? "Question Sent" : "Send Question"}
  </button>
</form>

<style>
  :global(body.twg-ui) .faq-question-form.living-question { margin-top:18px; padding:22px; border:1px solid #b6d9e325; border-radius:12px; background:#101c25b8; box-shadow:none; clip-path:none; gap:14px; color:#eef4f8; }
  :global(body.twg-ui) .living-question h3 { margin:0 0 6px; font-size:23px; line-height:1.2; letter-spacing:-.04em; color:#eef4f8; }
  :global(body.twg-ui) .living-question .question-intro { font-size:13px; color:#aebfca; line-height:1.55; margin:0; }
  :global(body.twg-ui) .living-question label { color:#c8dbe3; font-size:12px; font-weight:500; }
  :global(body.twg-ui) .living-question :is(textarea,input):not([type=hidden]) { background:#0a141d; border:1px solid #8ab8c43b; border-radius:6px; color:#eff6f8; box-shadow:none; padding:12px; font-family:inherit; font-size:14px; line-height:1.5; }
  :global(body.twg-ui) .living-question textarea { min-height:92px; resize:vertical; }
  :global(body.twg-ui) .living-question :is(textarea,input)::placeholder { color:#90a9b8; }
  :global(body.twg-ui) .living-question button { justify-self:start; background:#a5e2d2; color:#10232b; border:1px solid #a5e2d2; border-radius:5px; padding:11px 15px; font-size:13px; font-weight:750; box-shadow:none; }
  :global(body.twg-ui) .living-question :focus-visible { outline:2px solid #a5e2d2; outline-offset:4px; }
  :global(body.twg-ui) .living-question .form-status { color:#b4f2df; margin:0; font-size:13px; }
  :global(body.twg-ui) .living-question .form-status.error { color:#ffc6b7; }
</style>
