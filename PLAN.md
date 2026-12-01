# Plan: Fig Senior Front-End Case Study

## The deliverables

Two artifacts, one interview:

1. **Written response** — the `response/` folder: `response.md` (Benjie's own rewrite, the one-page summary) plus one document per section of the brief (`01`-`06`), the break-even model, and two appendices (funnel state design, security/PII). Benjie will polish the section documents further in his own voice.
2. **The 60-minute discussion** — this is where the decision gets made. Prep depth behind every bullet: states, tradeoffs, metrics, stories.

**Slides: dropped (2026-12-01).** An HTML/reveal.js deck was built, iterated, and rewritten plainer, but Benjie decided not to use it; `slides.html` and the vendored reveal assets were deleted.

## Integration decisions (made)

- **Stay on Flinks Connect (hosted iframe) — the default offering.** Rationale (Benjie,
  2026-11-26): Flinks ships active a11y work (October 2026 screen-reader fix on the
  credential screen, within the last month), the demo-markup findings were not deeply
  egregious and are manually verifiable, and it's what we already use. The custom-API
  direction (`notes/flinks-custom-api.md`) is ruled out for this initiative — its
  a11y advantage doesn't justify the OAuth plumbing and compliance surface, and the
  legacy credential-capture path is off the table entirely.
- **Consequence:** our a11y ownership is the embedding contract + everything around the
  iframe + the fallback path (see `notes/flinks-demo-a11y.md`), plus a hands-on
  verification pass of the live widget before launch, with findings raised to Flinks
  via their changelog/account channel.

## Strategy

- **This is a judgment interview, not a coding task.** The rubric ("What We're Looking For") maps 1:1 to the six sections. Every bullet in our response should make it easy for them to tick a box.
- **Take a clear, defensible position.** ~~Wishy-washy "it depends" loses.~~ **DECIDED (Benjie, 2026-11-28): Yes, pursue it.** Ideally with support to build the foundation first if it's missing: a modular, configurable funnel and server-side state. Rationale: funnels are exactly the places we adjust frequently and want to experiment fast, so architecting for easy change is something he'd want to see anyway. If that support isn't there (pressure not to spend the time), still proceed — but flag it as a risk that makes him nervous about the initiative's future.
- **Front-end ownership is the differentiator.** Anyone can talk underwriting. We win on: connection-flow states and edge cases, progressive disclosure, accessibility, failure recovery, and how to instrument the journey to *prove* whether friction increased.
- **The AI Usage section is free marks.** We're doing the prep with AI right now — keep an honest log (`notes/ai-usage-log.md`) of what AI did vs. what was our judgment. That section writes itself and is authentic.

## Phases

1. **Frame** — agree on the recommendation stance and 3–4 core arguments. This is the spine everything hangs on.
2. **Research** (timeboxed) — Fig's product and market, Canadian bank-connection landscape (Flinks/Plaid, open banking status), typical lender funnel drop-off patterns. Enough to sound informed, not a thesis.
3. **Draft** `response.md` — one page, all 6 sections, headings matched to their task list.
4. **Go deep** — `notes/discussion-bank.md`: the material behind each bullet. Edge-case catalogue, metric definitions, continue/adjust/stop thresholds, stakeholder map, failure-mode stories.
5. **Personalize** — mine the user's real experience for the leadership/collaboration answers. Their stories, not invented ones.
6. **Rehearse** — `notes/anticipated-questions.md`: likely follow-ups and crisp answers.

## Repo layout

- `case-study.md` — transcribed source (done)
- `PLAN.md` — this file
- `response/` — the written deliverable: `response.md` summary, `01`-`06` section documents, `break-even-model.md`, appendices
- `demo/` — React prototype of the modular, resumable funnel
- `notes/` — working material: discussion bank, AI usage log, rehearsal Q&A

## Open questions

- ~~When is the interview?~~ Interview is 2026-11-30 (5 days from kickoff). Phases 4 and 6 go deep.
- ~~Which real projects/stories from the user's background can anchor the leadership and collaboration sections?~~ Dropped per Benjie — keep the prep focused on the proposal itself.
- Any known details about Fig's stack or the team setup? (Helps make execution-strategy answers concrete; captured as "what we need to validate" in `notes/execution-architecture.md`.)
