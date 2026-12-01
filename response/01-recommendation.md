# 1. Recommendation

**Yes - I would pursue it. On two conditions.** We validate that cash-flow data actually improves our decisions before we ask any customer to feel new friction. And we make sure the funnel is modular and configurable before we build on top of it.

## Why yes

- The business case is plausible. Independent research (FinRegLab 2019, NBER's "Invisible Primes" work) shows cash-flow data improves underwriting, especially for thin-file and near-prime borrowers. That's our segment.
- The step is relocated, not added. We already collect this data through Flinks - just later, after the offer. The question is ordering, not a brand new ask.
- Our offer is a "Guaranteed APR." Today we make that guarantee on bureau-only data and carry the re-price/decline risk through underwriting. Cash flow before the offer makes the guarantee honest. That's worth a lot.

## What I want to validate before committing (in order)

1. **Backtest: does cash-flow data actually change our decisions?** The current flow already connects Flinks after the offer, so we already have this data on approved applicants. Re-score a sample of them with cash-flow features, change nothing for the customer, and compare what we *would* have decided against what we did. If the decisions barely differ, the initiative fails before we spend anything. If they differ meaningfully, we know the lift is real before any customer feels friction. This is a data-team exercise - near-zero cost, and we can start it now.
2. **How is the funnel built today?** Config-driven, or a chain of pages that each assume what came before? This decides whether moving the step is a config change or a refactor. It's the single biggest delivery-risk input.
3. **Does a fallback path exist?** When Flinks fails, an institution is unsupported, or the user has no online banking - do we block, save-and-resume, or route them somewhere? That's a policy decision we build around, not one front-end can make alone.
4. **What does the current "why we ask" copy look like?** And is the retention claim true - can we honestly say "we delete your data if you don't proceed"? The pre-connection screen depends on both.
5. **Flinks latency in practice.** There's no published SLA for the cash-flow data. I want to measure the real distribution before we design loading and delayed-response states.
6. **Hands-on accessibility pass of the live Flinks widget.** Screen reader, keyboard, zoom, French locale. Findings get raised to Flinks and I own following up on fixes.
7. **The break-even thresholds.** What conversion loss is acceptable before we stop? Data/commercial owns those numbers; we own measuring against them.
8. **What cash-flow data does to the guaranteed APR promise.** Does counter/decline behaviour change? Is "guaranteed" still accurate? That's the business case itself.

## What "validated" looks like

Backtest shows real lift, the funnel is modular or funded to become so, the fallback and trust-copy questions have answers, and thresholds are agreed. Then we run the experiment with confidence. Anything unresolved from the list above is a named risk, not a silent assumption.
