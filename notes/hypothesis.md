# The Hypothesis (working draft)

> **Attribution:** drafted by the AI assistant from conversation on 2026-11-26; Benjie
> intends to rewrite in his own voice. Refine here.

## Business hypothesis (the anchor)

> Using cash-flow data in pre-offer decisioning produces enough risk/pricing improvement
> to outweigh the funnel cost of collecting bank credentials before the offer.

"Enough" is defined by the break-even model (`notes/break-even-model.md`); the threshold
values are owned by data/commercial stakeholders.

## Sub-hypotheses (each falsifiable on its own)

**Backtest, in plain terms:** *(renamed from "shadow mode" at Benjie's call, 2026-11-29 —
it's not a live mode, it's a static analysis: the industry term for re-scoring past
applicants against what actually happened is a backtest, and it'll land better with the
Risk side.)* Fig's current flow already connects Flinks after the
offer, so cash-flow data on approved applicants is *already being collected today*.
Backtest means: for a sample of those applicants, the data team also scores them
using cash-flow features **in the background and changes nothing** — no different offer,
no moved step, nothing the customer can see. Then compare: "what decision *would* we
have made with the cash-flow data?" vs "what did we actually make?" If the answers
barely differ, the data doesn't buy anything and the whole initiative fails before we
ask a single customer to feel new friction. If they differ a lot (better approvals,
fewer defaults), H1 is validated on real Fig customers for near-zero cost. It's a
data-team experiment, not a front-end project — the only front-end involvement is the
instrumentation/events already in the plan. (Benjie: interesting and worth raising with
the data team; explicitly **not** a front-end implementation concern.)

- **H1:** Cash-flow features measurably improve decision quality over bureau-only.
  Measured in a backtest — collect the data where it's already collected today, score
  in the background, change nothing for the customer; compare what decisions *would
  have been* against what they were. Validated on decision-divergence first, then on
  vintage outcomes.
- **H2:** Moving the connection step earlier causes a bounded, measurable funnel cost.
  Measured by an A/B of step position only, with offer logic identical in both arms —
  step-level drop-off, end-to-end net conversion (not gross step drop-off, since the
  step is relocated rather than added), and time-to-fund.
- **Decision rule:** H1 ∧ H2 within break-even bounds → proceed, staged rollout.
  Otherwise → don't move the step (H1 false: no lift to buy; or H2 out of bounds:
  friction costs more than the lift is worth).

## Why the decomposition matters

Bundling both claims into one experiment makes a negative result uninterpretable — you
couldn't tell whether the data failed or the friction overwhelmed it. Clean experiments,
clear hypothesis, one variable at a time. (This is the part Benjie has personally pushed
for in past work.)

## Candidate's framing of ownership

- **Data/commercial stakeholders:** define success metrics, threshold values, and why
  the tradeoff is valuable to the business.
- **Front-end (this role):** validate what must be true before committing — instrument
  and measure H2, reduce the friction cost, manage the customer experience around the
  step, and own everything the user touches: explanation, error states, fallback path,
  accessibility of the embedding.
