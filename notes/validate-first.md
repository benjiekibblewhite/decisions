# What to Learn or Validate Before Committing to a Broader Rollout

> Consolidated ordered list (2026-11-26), answering case-study §1: "What would you want
> to learn or validate before committing to a broader rollout?" Sources: Benjie's
> rulings + research notes; ordering endorsed with shadow mode first (Benjie).
> Distinct from the recommendation itself — this list serves *any* stance.

## Tier 1 — cheap, high-information, start immediately

1. **Shadow mode: does cash-flow data actually improve decisions?** Runs on data the
   current flow already collects (post-offer Flinks connections) — background re-scoring,
   zero customer impact, zero front-end work. Owned by data/Risk; we raise it and
   support instrumentation. If this fails, nothing else on this list matters.
   (`notes/hypothesis.md`, `notes/decision-map.md` #4)

## Tier 2 — front-end due diligence (what we must know before building)

2. **How is the funnel built today?** Config-driven orchestration or hard-coded step
   chain? Existing feature flags? This decides whether moving the step is a config
   change or a refactor — the single biggest delivery-risk input.
   (`notes/execution-architecture.md` validate list)
3. **Does a fallback path exist?** What happens when Flinks fails, an institution is
   unsupported, or the user has no online banking — block, save-and-resume, or manual
   document route? A policy decision we build around, not one we can make alone.
   (`notes/decision-map.md` #1)
4. **What does the current "why we ask" copy look like**, and is the retention claim
   true ("we delete your data if you don't proceed")? The pre-step trust screen depends
   on both. (`notes/decision-map.md` #2, `notes/cx-trust-cognitive.md`)
5. **Cash Flow Preview latency reality.** No published Flinks SLA — measure the real
   distribution before designing the loading/partial-data states.
   (`notes/flinks-research.md` §6)

## Tier 3 — partner and compliance inputs (parallel, not blocking design)

6. **Hands-on a11y pass of the live Flinks widget** (screen reader, keyboard, zoom, FR
   locale), with findings raised to Flinks and owned through to fix by us.
   (`notes/flinks-demo-a11y.md`)
7. **Experiment thresholds from data/commercial:** what conversion loss is acceptable
   before stop (the break-even values). They own the numbers; we own measuring against
   them. (`notes/break-even-model.md`, `notes/decision-map.md` #7)
8. **Underwriting's read on the guaranteed APR promise** once cash-flow data enters
   pre-offer decisioning — does the counter/decline behaviour change, and is "guaranteed"
   still accurate? (`notes/decision-map.md` #3)

## What "validated" looks like

Shadow mode shows lift (Tier 1) + funnel is modular or funded to become so (2) +
fallback and trust-copy questions answered (3–4) + thresholds agreed (7) → proceed to
the A/B with confidence. Anything unresolved in Tier 2 is a named risk in the response,
not a silent assumption.
