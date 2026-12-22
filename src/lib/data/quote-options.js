// Starting-point choices from the supplied quote section reference.
export const quoteOptions = [
  {
    "label": "I have an idea.",
    "description": "Try a small working version before committing to a full build.",
    "overline": "01 / Start small",
    "heading": "See what’s possible.",
    "detail": "Tell me what you’re imagining. We can discuss a small first step to see if it makes sense."
  },
  {
    "label": "I need something done.",
    "description": "Hand off a fix, a new page, a review, or an entire project.",
    "overline": "02 / Get it done",
    "heading": "Take it off your list.",
    "detail": "Show me what needs doing. We’ll agree on the work and what you should expect back."
  },
  {
    "label": "I need an extra pair of hands.",
    "description": "Get help keeping up with website work, using the tools your team already knows.",
    "overline": "03 / Keep things moving",
    "heading": "Get the help your team needs.",
    "detail": "Tell me where work is piling up. We can discuss one-time or recurring help within your existing workflow."
  },
  {
    "label": "I need to work within a budget.",
    "description": "Discuss hourly help or a project price, depending on the work.",
    "overline": "04 / Plan the cost",
    "heading": "Know what you’re committing to.",
    "detail": "Tell me your priorities and budget. We can discuss hourly help or a project price when the work is clearly defined."
  }
];

export const hourlyRateUsd = { minimum: 70, maximum: 90 };
export const quoteWorkTypes = ["One-time fix", "Small project", "One-time AI review", "Ongoing AI release review", "Ongoing monthly help", "Agency overflow"];

export const quotePricing = [
    ["Hourly", `$${hourlyRateUsd.minimum} – $${hourlyRateUsd.maximum} per hour`, "Hourly pricing generally falls within this range. Project-based pricing is also available when the scope and deliverables are clear."],
    ["Volume", "Lower rates for more work", "The hourly rate can decrease for larger engagements, recurring support, or a consistent quantity of scheduled work. Defined scopes can also be quoted at a project-based price."],
    ["Fixed scope", "Project-based quotes", "When the scope and deliverables are clear, work can be quoted at a fixed project price instead of billed by the hour."]
  ];

export const quoteQuestions = [
    ["Is the quote really free?", "Yes. There is no charge to describe the work and request a quote. Code review, testing, diagnosis, implementation, and ongoing support are paid services with scope and cost agreed first."],
    ["What is your hourly rate?", `Hourly pricing generally ranges from $${hourlyRateUsd.minimum} to $${hourlyRateUsd.maximum} per hour. Project-based pricing is also available when the scope and deliverables are clear. The exact hourly rate depends on the work, and it may decrease for a larger, recurring, or consistently scheduled volume of work.`],
    ["Can work be quoted as a project?", "Yes. When the scope and deliverables are clear, the work can be quoted at a fixed or project-based price instead of hourly billing."],
    ["What if you need to investigate before quoting a fix?", "Some problems need technical investigation before a reliable fix can be scoped. I will explain what needs checking and quote that diagnostic work first. You approve it before it starts."],
    ["Do I need a complete brief?", "No. Start with the website, the problem or goal, and your timeline. You do not need to know the technical cause. I will ask questions to clarify fit and scope."],
    ["Can I request ongoing or agency support?", "Yes. We can define a recurring scope, priorities, communication, and billing terms that fit the work. One-time tasks and ongoing support are both available."],
    ["What happens if the scope changes?", "Changes that affect the agreed work or cost are discussed before proceeding. You should know what is included and what needs a separate decision."]
  ];
