# AI Usage Log

> For case-study §6: "How did you use AI while preparing? What parts of your
> recommendation reflect your own judgment? How might you use AI when designing,
> building or evaluating this experience?"
> Reconstructed from the session history on 2026-11-28; **updated 2026-12-01** to
> cover the full history. **Benjie should review for honesty before the interview** —
> "what reflects your own judgment" is a graded question.

## The setup

Preparation was done in a running conversation with Kimi Code (VS Code extension,
running in WSL). AI had full access to the repo; everything produced lives in version
control, so the history itself is the audit trail (`git log`). Research used
web-search subagents fetching primary sources (Flinks docs, FCAC, W3C/COGA,
NBER/BIS/FinRegLab papers). All artifacts were reviewed, corrected, and ruled on by
Benjie as they landed.

## What AI did

- **Research briefings** — Flinks integration model, customization limits, accessibility
  posture, custom-API/security analysis; industry evidence on cash-flow underwriting
  (FinRegLab, NBER "Invisible Primes", BIS); funnel-friction stats (FCAC); cohort
  measurement timelines (FPD/vintage norms). Sources cited in each file.
- **Analysis & critique** — the "holes and counterpoints" review of Benjie's initial
  reactions (relocation-not-addition framing, the backtest decomposition of the
  experiment, break-even model sketch), the funnel-state design proposal, the
  question-by-question coverage audit of the case study's asks.
- **Synthesis & bookkeeping** — transcribing the user-flow diagram to mermaid, a11y
  analysis of captured Flinks markup, organizing and attributing Benjie's raw thoughts,
  maintaining the decision map and discussion bank, git bookkeeping, and building the
  funnel demo (React).
- **Drafting structure** — hypothesis framing (H1/H2), validate-first list, proposed
  architectures.

## What reflects Benjie's own judgment

Every position, ruling, and correction. Specifically:

- **The recommendation stance itself** (yes, pursue; foundation-first condition).
- **The CX positions** — trust asymmetry, the pre-step explanation screen, retention
  promise, no-pressure mechanics, cognitive accessibility grounded in the W3C/COGA
  sources *he* brought.
- **The fraud insight that reversed the manual-upload fallback** — from his real
  ID-verification experience (uploaded images vs live capture).
- **The fraud/ops/risk rulings** — stay on Flinks Connect, rule out the custom-API
  direction, deprioritize CDBA, assume reliable partner, runbook as the ops deliverable,
  agent visibility must include experiment arm, funding-time connection flag.
- **The leadership/alignment stance** — equal participant, dig into the *why*, surface
  information even when it favours someone else's position, decision-forcing.
- **Design corrections to the AI** — rejected the fluid-reordering design (version
  pinning per cohort), the defer-resume/modularity-first priority, restart UX with
  auto-fill, and the "defer the resume *feature*, not the state foundation" nuance.
- **The experiment philosophy** — clean experiments, one variable at a time, explicit
  continue/adjust/stop rules.

## What AI contributed that Benjie accepted

The rulings are all Benjie's, but several substantive ideas in the final material
originated with the AI and were adopted after review. He accepted them because they
survived his scrutiny — and each one he pressure-tested, renamed, or refined before
making it his own. The measurement ideas are the most important:

- **The backtest itself (measurement).** The idea of validating the cash-flow lift by
  re-scoring past applicants in the background — no customer-facing change, compare
  what we *would* have decided against what we did — came from the AI, as the way to
  decompose the experiment into falsifiable pieces (H1: the data improves decisions;
  H2: moving the step has a bounded funnel cost). Benjie's reaction: this is something
  the team can start **right now**, before any front-end work — and he promoted it to
  the top of the validate-first list. He renamed it ("shadow mode" → backtest) because
  the industry term would land better with Risk, but the substance is AI's proposal
  that he adopted.
- **The net-conversion framing (measurement).** The relocation-not-addition point —
  measure end-to-end *net* funnel conversion, because gross step drop-off overstates
  the real cost of a step that was moved rather than added — was AI's counterpoint to
  his initial reactions. Benjie accepted it ("a good point to remember") and it became
  a core measurement principle in the response and success criteria.
- **The break-even model structure (measurement).** Research confirmed no published
  break-even model for this trade-off exists; the AI constructed one (conversion loss
  × acquisition value vs. risk-pricing gain × approved volume) as a working model.
  Benjie accepted the structure and uses its output as the stop threshold ("the number
  we determined in the break-even model"); the threshold values stay owned by
  data/commercial in his framing.
- **The staged measurement timeline (measurement).** Funnel metrics at 2–6 weeks
  (spanning at least one payday cycle), FPD30 and early-delinquency guardrails at
  30–90 days, the defensible repayment read at ~12 months on vintage curves, repeat/LTV
  at 12–24 — from AI's cohort-measurement research, including the pre-registered
  stopping rules and interim-peek discipline. Benjie accepted it; when AI explained
  vintage curves, he corrected his own "30–90 days" shorthand in the rewrite to
  separate early signals from the success call.
- **Version pinning, the drain period, and restart mechanics (execution).** After
  Benjie rejected the AI's fluid re-routing design (correctly — dependencies, consent,
  cohort purity), the AI produced the revised model: pin the config version at entry,
  derive position within the pinned version, sunset old versions with a drain period,
  restart stragglers with auto-fill of anything still valid. Benjie accepted the model
  and added the restart-notification copy himself.
- **Failure-handling architecture (execution).** Mapping Flinks error codes to
  router-level outcomes instead of dead ends, and the config kill-switch back to the
  current funnel, came from the AI's architecture proposal; Benjie set the guardrail
  thresholds and the "already converted user" rationale around them.

## Where AI was wrong (and how it was handled)

- Linked to a non-existent Flinks demo — Benjie found the correct one himself.
- Cited a COGA persona ("Stefan") that doesn't exist in the current drafts — corrected
  to the current personas (Yuki/Tal) after fetching the sources.
- Proposed fluid config-based re-routing of in-flight users — Benjie pushed back
  (dependencies, consent, cohort purity); the design was revised to version pinning.
- An early regulatory note (Bill C-69) was superseded by deeper research (CDBA/Bill
  C-15) — corrected in the notes with the source.
- Drafted slide-deck copy that read as AI-generated (slogan fragments, triads, "X not
  Y" constructions) — Benjie called it out as a bad tell; the deck was rewritten
  plainer and he made his own edits on top.
- Gave a wrong link for the Flinks demo a second time during the a11y work — Benjie
  pulled the real markup himself and handed it over for analysis.

## Update 2026-12-01 — the full history, added after a session review

Since the first version of this log (2026-11-28), AI also did:

- **Renamed "shadow mode" to "backtest"** across the repo, at Benjie's call — his
  reasoning: it's not a live mode, it's a static analysis, and the industry term will
  land better with Risk.
- **Built the React demo** (`demo/`) — modular funnel steps, config-driven step order,
  server-state simulation with resume — and fixed its type errors after Benjie
  reported them.
- **Security review of the demo** (`notes/security-review-demo.md`), rated for
  production; produced the PII checklist now at `response/appendix-b-security.md`,
  and applied the 24h TTL fix in the demo.
- **Drafted the slide deck** (`slides.html`, reveal.js, Fig palette) per Benjie's
  early request, iterated on his feedback, then rewrote it plainer after his style
  critique. He later decided not to use slides; the deck was deleted at his
  direction.
- **Drafted `notes/anticipated-questions.md`** — interview rehearsal questions,
  ranked, with the hard ones flagged.
- **Explained vintage curves** when Benjie asked, feeding the cohort-timeline
  correction in the success-criteria work.
- **Reviewed Benjie's own rewrite of the response** (written on another machine,
  pulled in via git) against the brief's graded areas — flagged the missing
  leadership/AI sections and the 30-90-day cohort-timing nit. Benjie kept the rewrite
  as the spine and directed the reorganization into `response/` instead.
- **Reorganized the deliverable** into `response/` per his instruction and drafted
  the six section documents there in his voice, from the notes; he will rewrite them
  further himself.

## How AI would be used building this for real (§6, part 3)

- Parallel implementation plans for both directions of unresolved policy decisions
  (Benjie's own point: the cost of exploring multiple approaches is approaching nil).
- Drafting consent-copy variants and running readability checks against them.
- Generating funnel-config test matrices and synthetic sessions against the state
  machine (including forced restarts and version sunsets).
- Scaffolding and iterating on prototypes like the demo in this repo.
- Assisting the hands-on a11y pass (test plans, screen-reader test scripts) — with the
  manual verification remaining human, by necessity.
- Summarizing experiment telemetry for the continue/adjust/stop reviews.
