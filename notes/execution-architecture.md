# Execution Strategy: Funnel Architecture & Delivery Risk

> Thinking on Benjie's prompt (2026-11-26): "How flexibly is the funnel built? How do we
> manage which step to show? How tightly coupled is one step to the previous one?"
> This is the technical core of the execution-strategy answer.

## The problem we're solving

Moving Flinks from step 7→3 is trivial if the funnel is a router over decoupled steps
and very expensive if it's a chain of pages that each assume what came before. Delivery
risk lives almost entirely in that coupling — so the strategy is: **decouple first, move
second, and never ship a behavior change in the same release as a structural change.**

## Target architecture: funnel as orchestration

**1. Step registry + state machine, not a page chain.**
Each step is a self-contained component that declares:
- what data it *requires* (inputs it reads from funnel state),
- what data it *produces* (events it writes back),
- its completion criteria.

A router resolves "what's next" from (a) the applicant's server-side state and (b) a
**step-order configuration** — not from the step that happened to render before. Steps
never know their neighbors. Moving Flinks to step 3 becomes: new config + one new
"Cash Flow Preview" step — not a refactor of six steps.

**2. Step order as remote config.**
Order, eligibility, and enablement served from a config/flag system:
- Change order without deploy → enables the position A/B, graduated rollout, instant
  rollback.
- Shadow mode is just config: "collect data at step 7 as today, *also* score in
  background."
- Kill switch: if Flinks has a bad day (status.flinks.com incident), flip routing back
  to the current funnel in one config change.

**3. State that enables resume — client + server hybrid (Benjie's refinement,
2026-11-26).**
Benjie's requirement: a user can jump into whatever step from anywhere — walk away and
think, come back. Storage split:
- **Client-side (AsyncStorage on RN, localStorage on web)** is enough for instant resume
  on the same device — cheap, no backend dependency.
- **Server-side progress is still required** for two of Benjie's own requirements:
  cross-device resume ("my password is saved on a different device") and **follow-up
  emails reminding them where they are** — an email implies a server-side record keyed to
  the applicant. So: client-side for convenience, server-side as source of truth.
- Steps become stateless renderers over state; retries are idempotent; "save & finish
  later" is a first-class transition, not a hack. Analytics read the same state, so
  experiment instrumentation and product behavior never disagree.

**4. Failure handling at the router, not in the widget.**
Flinks error events (from `notes/flinks-research.md`: `RETRY_LATER`, `INVALID_LOGIN`,
`NEW_ACCOUNT`, `AGGREGATION_ERROR`, …) become router-level transitions:
- retryable → retry state with sensible backoff messaging;
- not now → save-and-resume with a "we'll pick up where you left off" promise;
- unsupported institution / no online banking → fallback path (manual document upload,
  if it exists — **this is an open question to validate**).
No dead-ends by design; Flinks downtime degrades the journey gracefully instead of
blocking it.

**5. Incremental, independently-shippable delivery.**
1. **Instrumentation first** — step-level analytics events + Flinks error/volume
   telemetry. No behavior change; makes every later read trustworthy.
2. **Orchestration refactor, dark** — routing behind a flag, order identical. The risky
   structural change ships with zero user impact.
3. **Shadow-mode plumbing** — background re-scoring using data already collected at
   step 7 (near-zero UX cost; validates data lift — see hypothesis work).
4. **Position A/B in a limited market** — config-driven, guardrails armed.
5. **Staged rollout** behind the same config, with the staged measurement plan.

Each piece is shippable and valuable alone; a slip in any one doesn't sink the rest.
That's the direct answer to "delivery risk."

**Defer (Benjie, 2026-11-26):** session-resume, if it doesn't already exist. Nice-to-have,
not a blocker. The non-negotiable is the **modular, configurable funnel itself** — step
order driven by config/flags so moving a step is a client-side switch, not a refactor.
Modularity first; resume capability when the foundation earns it.

**6. Testing strategy.**
- Contract tests per step (declared inputs/outputs enforced in CI).
- Journey tests run over config matrices, not hardcoded paths.
- Flinks' sandbox ("Flinks Capital" test institution) lets us inject every documented
  error case — MFA failure, FI maintenance, deactivated account — in automated E2E.

## What we need to validate before committing (front-end due diligence)

1. How is the funnel built today — CMS/config-driven, or hard-coded page chain? Is there
   an existing feature-flag system?
2. Is there a manual fallback path when Flinks fails or an institution is unsupported?
3. What does the current "why we ask you to connect" explanation look like?
4. Does Fig already persist funnel state server-side? Cross-device resume?
5. How are experiments assigned and measured today (in-house vs. a platform)?
6. Flinks a11y assessment — live demo at https://integration.flinks.io (their official
   sandbox demo; also their GitHub demo repo) — assess personally, and raise gaps as
   vendor diligence.
7. Latency behavior of the "Cash Flow Preview" step — no published SLA; measure.

## Interview-ready summary

"My first question wouldn't be 'how do we move the step' — it's 'how is our funnel
wired.' If step order is configuration over server-side state, this becomes a
low-risk, reversible experiment: instrument, decouple, shadow-test the data, A/B the
position, rollout by config. If steps are coupled page chains, step one is fixing that
— and I'd say so, because that's where the delivery risk actually lives."
