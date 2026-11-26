# The Hypothesis (working draft)

> **Attribution:** drafted by the AI assistant from conversation on 2026-11-26; Benjie
> intends to rewrite in his own voice. Refine here.

## Business hypothesis (the anchor)

> Using cash-flow data in pre-offer decisioning produces enough risk/pricing improvement
> to outweigh the funnel cost of collecting bank credentials before the offer.

"Enough" is defined by the break-even model (`notes/break-even-model.md`); the threshold
values are owned by data/commercial stakeholders.

## Sub-hypotheses (each falsifiable on its own)

- **H1:** Cash-flow features measurably improve decision quality over bureau-only.
  Measured in shadow mode — collect the data where it's already collected today, score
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
