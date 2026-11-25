# Research: Cohort Measurement Timelines in Consumer Lending

> Researched 2026-11-25. Facts cited; inferences marked. Unknowns at the end.

## 1. Standard measurement horizons

- **First-Payment Default (FPD)** — borrower misses the first scheduled payment, commonly
  flagged at 30+ days past due; one of the earliest and most reliable risk indicators,
  surfacing within ~30–45 days of origination.
  ([Experian](https://www.experian.com/blogs/insights/first-payment-default/))
- **Early Payment Default (EPD)** — 30+ DPD within the first 3 installments; some
  lenders extend to a 6-month early-default window.
- **Vintage/cohort analysis** — loans grouped by origination month; cumulative
  charge-offs ÷ original principal tracked by months-on-book. Standard CECL methodology.
  ([ListenData](https://www.listendata.com/2019/09/credit-risk-vintage-analysis.html))
- Experian explicitly recommends a **12-month risk window** to surface fraud/default
  patterns.

**Synthesis (industry norm, not one citable standard):** FPD at 30–90 days → early
delinquency curves (30/60/90 DPD, roll rates) at 3–6 months → vintage "known" at
**12 months** → full charge-off curves at 12–24 months.

## 2. Leading indicators for the 12-month read

- FPD30, % ever 30+ DPD in first 90 days, 30→60 DPD roll rate.
- For a funnel-order experiment specifically: compare **approved-APR and approval-rate
  mix** between arms — a treatment that shifts applicant mix moves 12-month loss even at
  equal per-borrower risk. (Important for the confound we flagged: shadow mode.)

## 3. A/B testing norms with slow-maturing outcomes

- Loan demand is strongly seasonal (OppFi 10-K: Q4 holiday peak, Q1 tax-refund trough;
  payday/month-end spikes in Canada too) — funnel tests must span at least one full
  payday cycle, preferably 4–8 weeks.
- Use **group sequential designs / alpha-spending** for interim peeks so the 90-day
  read doesn't burn alpha for the 12-month read.

**Recommended staged methodology (the interview answer):**

1. **2–6 weeks (min. one full payday cycle):** funnel metrics — conversion, drop-off at
   the bank-link step, time-to-fund, Flinks error rates.
2. **30–90 days:** guardrails — FPD30, early DPD curves by vintage, approval/APR mix,
   Flinks uptime-observed. Sequential testing with pre-registered stopping rules.
3. **6–12 months:** cohort-quality readout — vintage curves, treatment vs control on
   matched segments. **12 months = minimum defensible success call** on repayment.
4. **12–24 months:** repeat rate, LTV, NPS trend — rolling cohort tracking, not a
   test-stop condition.

## 4. Repeat-customer / retention

- Cohort LTV tracked per acquisition cohort (standard practice); repeat-loan rate
  directly drives lender LTV.
- For 6–24-month loan terms: repeat rate at 12 months (second loan within 12 months of
  payoff), LTV per cohort at 12–24 months. Public lenders (CURO/Elevate) report
  returning-customer share quarterly — a good benchmark cadence.

## 5. Satisfaction measurement timing

- Transactional CSAT/CES within ~24h of the interaction; banks predominantly use
  post-transaction surveys.
- **For this experiment:** measure at two points — immediately post-funding (captures
  bank-connection friction while memory is fresh) and after first successful payment.
  NPS at 90 days as the relational check.
- Hypothesis (no direct study found): moving a step earlier may lower short-term
  conversion but raise post-funding satisfaction via better-personalized offers.

## 6. Canadian specifics

- OSB bankruptcy discharge: 9–21 months (first, depending on surplus income). True
  default/insolvency picture not readable before ~12 months, arguably 24.
- Payday cadence matches US seasonality patterns (inference).

**Recommended synthesis:** funnel read at 4–8 weeks → risk guardrails at 90 days →
success call on cohort quality at 12 months → full picture at 24 months, with FPD +
early roll rates as pre-registered proxy gates.

## Unknowns / couldn't verify

- Primary-source correlation strength for "30/90-day predicts 12-month."
- Published norms for lending-funnel A/B test durations.
- Empirical study linking funnel friction to CSAT/NPS in lending (hypothesis only).
- Promise-to-pay kept rate (collections practice; no citable source found).
- Canadian repeat-rate benchmarks (public filers are mostly US).
