# Plan: Fig Senior Front-End Case Study

## The deliverables

Three artifacts, one interview:

1. **Written response** — ~1 page, 5–7 bullets under clear headings, covering the 6 sections in `case-study.md`. Short and sharp; it frames the discussion, it doesn't win the interview by itself.
2. **Slide deck** (optional per the brief, but we're doing one) — an HTML deck we present and use to structure the discussion. Build it *after* `response.md` is locked so slide content is final.
3. **The 60-minute discussion** — this is where the decision gets made. Prep depth behind every bullet: states, tradeoffs, metrics, stories.

## Deck decisions (made)

- **Tech**: reveal.js in a single self-contained HTML file (`slides.html`), vendored locally (no CDN) so it works offline. No build step; opens in any browser.
- **Branding**: Fig palette pulled from fig.ca — deep green `#083633`, sand `#F7F7EB`, mint `#7AF0D4`, teal `#005151`, orange accent `#E3522B`. Logo saved at `assets/fig-logo.svg` (uses `currentColor`, so it's recolorable via CSS). Custom theme CSS; elegant serif headings + clean sans body.
- **Shape**: ~10 slides — title, agenda, scenario recap, then roughly one per case-study section, closing on a discussion prompt. Speaker notes included.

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
- `response.md` — the written deliverable (the thing we hand over)
- `notes/` — working material: discussion bank, AI usage log, rehearsal Q&A

## Open questions

- ~~When is the interview?~~ Interview is 2026-11-30 (5 days from kickoff). Phases 4 and 6 go deep.
- ~~Which real projects/stories from the user's background can anchor the leadership and collaboration sections?~~ Dropped per Benjie — keep the prep focused on the proposal itself.
- Any known details about Fig's stack or the team setup? (Helps make execution-strategy answers concrete; captured as "what we need to validate" in `notes/execution-architecture.md`.)
