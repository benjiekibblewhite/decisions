# AI Usage Log

> For case-study §6: "How did you use AI while preparing? What parts of your
> recommendation reflect your own judgment? How might you use AI when designing,
> building or evaluating this experience?"
> Reconstructed from the session history on 2026-11-28; **Benjie should review for
> honesty before the interview** — "what reflects your own judgment" is a graded
> question.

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
  reactions (relocation-not-addition framing, the shadow-mode decomposition of the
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

## Where AI was wrong (and how it was handled)

- Linked to a non-existent Flinks demo — Benjie found the correct one himself.
- Cited a COGA persona ("Stefan") that doesn't exist in the current drafts — corrected
  to the current personas (Yuki/Tal) after fetching the sources.
- Proposed fluid config-based re-routing of in-flight users — Benjie pushed back
  (dependencies, consent, cohort purity); the design was revised to version pinning.
- An early regulatory note (Bill C-69) was superseded by deeper research (CDBA/Bill
  C-15) — corrected in the notes with the source.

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
