# Break-Even Model: Conversion Loss vs. Risk-Pricing Gain

> Working model for the case study. **No published version of this exists** (confirmed
> by research) — this is our own construction. Numbers are illustrative placeholders to
> be calibrated with Fig's actuals; the structure is the point.

## The core inequality

The move is worth it when:

```
(conversion_loss × applications × avg_acquisition_value)
    <
(risk_pricing_gain × approved_volume) + (downstream_savings) + (promise_accuracy_gain)
```

## Left side: what the friction costs

- **conversion_loss** = % of applicants who abandon (or are effectively lost) because
  Flinks now sits before the offer. Decompose it:
  - Abandon at the bank-link step itself (measurable: step drop-off).
  - Never-start effect (people who see the ask and don't begin) — visible as a
    prequal-start rate shift if the ask is telegraphed early.
- Key subtlety: **Flinks is relocated, not added.** The gross step-level drop-off
  overstates net loss — some of these users would have dropped later in the LOS anyway.
  Measure *net funnel* conversion, end-to-end, not step-level drop-off.

## Right side: what the data buys

- **risk_pricing_gain** = per-loan improvement from cash-flow decisioning:
  - Fewer defaults (Flinks Enrich attributes: income, NSF, overdrafts, loan stacking).
  - Better APR calibration — price risk correctly instead of pricing uncertainty.
  - Possible *approval* expansion for thin-file "invisible primes" (NBER research) —
    more funded volume at equal risk.
- **downstream_savings**: fewer re-prices/declines after acceptance, fewer manual
  document reviews, faster time-to-fund (fewer fall-outs during LOS).
- **promise_accuracy_gain**: the offer is "Guaranteed APR." Today it's guaranteed on
  bureau-only data; Fig carries re-price/decline risk through underwriting. Cash flow
  before the offer makes the guarantee honest. Hard to quantify, but it's the strategic
  heart of the case.

## Illustrative sketch (placeholder numbers)

Assume 100,000 applicants/mo, 8% end-to-end funnel conversion today, avg loan value
$12,000, 2-year term.

| Variable | Conservative | Optimistic |
|---|---|---|
| Net funnel conversion loss | −1.5 pts (≈ −230 funded loans/mo) | −0.5 pts |
| Loss severity reduction (cash-flow vs bureau-only) | −0.5 pts of charge-off rate | −1.5 pts |
| Extra thin-file approvals | +5% of declineds | +15% |
| Manual-review cost avoided | $X/app | — |

Break-even intuition: with ~$12k loans, a **0.1 pt charge-off-rate reduction on the
remaining ~7,700 funded loans/mo ≈ $92k/mo** of loss avoided — against the margin lost
from ~230 fewer loans. The bar for the data to clear is *low*; the real question is
whether Flinks' data actually delivers the lift in Fig's segment — **which is exactly
what shadow mode measures before any customer faces the friction.**

## How this frames the recommendation (either way)

- **If pursuing:** the model says the bar is low, but we don't assume the lift — we
  measure it in shadow mode first, and we cap downside with the A/B + guardrails.
- **If deferring:** the model says the math could work, but the *inputs are
  unvalidated* for Fig's Canadian near-prime segment and the consent UX is about to
  change under Bill C-69 — so buy information cheaply first (shadow mode) rather than
  moving the funnel.

Either stance uses the same model; they differ on sequencing, not on economics.

## Interview-ready one-liner

"I'd want us to be able to say: a 0.1-point improvement in loss rate pays for a
1-point drop in funnel conversion — and then go measure whether the data actually
delivers that lift before asking any customer to feel the friction."
