# 4. Success Criteria

## What I would monitor

- **Step-level drop-off**, with two steps watched closely: the explanation screen and the connection itself. Where people drop tells us *why*.
- **End-to-end net conversion.** The step is relocated, not added - some users who abandon here would have dropped later anyway. Gross step drop-off overstates the real cost, so we measure the whole funnel.
- **Flinks error rates and observed uptime.** A third party now sits in a critical part of the funnel. If their service has problems, we need to see it before our users do.
- **Time-to-offer and time-to-fund.**
- **Cohort quality:** first-payment default (FPD30), early delinquency curves, approval/APR mix between arms, and vintage curves over time.
- **Satisfaction:** CSAT right after funding (while the connection experience is fresh) and after the first successful payment, NPS at 90 days.

## Too much friction

Friction is too high when conversion loss exceeds the break-even number - the point where the expected gain from better data stops paying for the drop-off. That threshold is owned by data/commercial stakeholders; we own measuring against it. The model is in `break-even-model.md`.

One nuance I'd insist on: a drop on the bank-connection step specifically is the signal to watch, versus a drop spread evenly across the funnel. Localized drop-off tells us it's the ask, not the journey.

## The timeline

- **2-6 weeks:** funnel metrics. Loan demand is seasonal, so the test should span at least one full payday cycle - 4-8 weeks is safer.
- **30-90 days:** guardrails. FPD30 and early delinquency by vintage, approval/APR mix, Flinks uptime. Pre-registered stopping rules so early peeks don't burn the later read.
- **~12 months:** the success call on repayment. Vintage curves need about a year before we can honestly say the cohort performs better. 30-90 days gives early signals; it doesn't settle the question.
- **12-24 months:** repeat rate, cohort LTV, NPS trend. Rolling tracking, not a test-stop condition.

## Continue / adjust / stop

- **Stop** if Flinks error rates breach the acceptable threshold - kill switch back to the current flow.
- **Stop** if conversion loss exceeds the break-even number.
- **Continue** in the absence of both.
- **Adjust** when it's close but improvable. Example: heavy drop-off on the *explanation* screen rather than the connection itself means users aren't convinced the ask is good for them - so we iterate on the pitch, not on the step's existence.
