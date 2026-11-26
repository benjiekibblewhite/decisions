# Research: Underwriting Precision vs. Funnel Conversion Trade-off

> Researched 2026-11-25. Source credibility noted throughout — vendor marketing is
> labeled as such. Unknowns at the end.

## 1. Evidence that cash-flow data improves credit decisions

**Independent / academic / regulator-adjacent (high credibility):**

- **FinRegLab empirical study (2019)** — first major independent validation that
  cash-flow data materially improves underwriting, especially thin-file and subprime
  borrowers. [Report PDF](https://finreglab.org/wp-content/uploads/2023/12/FinRegLab_2019-07-25_Research-Report_The-Use-of-Cash-Flow-Data-in-Underwriting-Credit_Empirical-Research-Findings.pdf)
- **Di Maggio, Ratnadiwakara & Carmichael, "Invisible Primes" (NBER WP 29840, 2022;
  180+ citations)** — an alternative-data model identified "invisible primes": thin-file
  borrowers who performed like prime. Expanded credit access vs bureau-only decisions.
  [NBER PDF](https://www.nber.org/system/files/working_papers/w29840/w29840.pdf)
- **Doerr et al., "Privacy Regulation and Fintech Lending" (BIS WP 1103, 2023)** —
  when privacy regulation improved consumer trust/control over data sharing, loan rates
  *and* default rates declined, denials rose. Better data access → better screening and
  pricing, at scale. Also the closest published framework treating both sides of the
  trade-off simultaneously. [BIS](https://www.bis.org/publ/work1103.pdf)
- **FinRegLab follow-up (2025)** — ML + cash-flow features in consumer underwriting.
  [PDF](https://finreglab.org/wp-content/uploads/2025/06/FinRegLab_07-01-2025_Advancing-the-Credit-Ecosystem-Main.pdf)

**Vendor claims (treat as marketing):**

- Prism Data (Plaid) consortium research — "approvals up, defaults down" (vendor-published).
- KoraConnect white paper: 30+ DPD delinquency 6.2% cash-flow-underwritten vs 16.4%
  traditional (vendor, no peer review).
- Hlongwane et al. (2024, PMC) peer-reviewed meta-analysis: alternative data improves
  scoring accuracy vs bureau-only, but magnitude varies widely — a good "yes, but it
  depends" citation. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11108212/)

## 2. Funnel friction from bank-data sharing

- **FCAC open banking research (2023) — the key Canadian stat: 52% of Canadians would
  NOT participate in an open banking system after hearing a definition; only 9% had
  even heard of it; only 7% of those "very" familiar.** Protections that increase
  participation: full loss protection (70%+), ability to revoke consent.
  [Open Banking Expo](https://www.openbankingexpo.com/news/fcac-canadians-value-consumer-protections-and-strong-governance-to-participate-in-open-banking/)
- FCAC has publicly warned Canadians against sharing online banking credentials with
  third parties (2018) — a reputational headwind for any credential-sharing step.
- Digital onboarding abandonment cited at 40–75% (agency research, directional only);
  84% of abandonments occur at form/field steps — bank linking is exactly such a step.
- UK calibration: open banking consent uptake remains low even in a mature market
  (sub-20% referenced by CIBC 2024).
- **No public, reliable stat isolates drop-off at the bank-connection step in a
  personal-loan funnel** — vendors won't publish losses.

## 3. Break-even / trade-off analysis

- No published generic break-even model exists (conversion loss × acquisition value vs
  risk-pricing gain × approved volume). **This is open space — Fig can own it in the
  case study.** We should sketch the elasticity model ourselves.

## 4. Case studies of earlier vs later bank connection

- **None found.** No public A/B or sequential case study of moving bank connection
  earlier in a loan funnel. Flinks claims 95%+ connection success across 15,000+ FIs
  (vendor claim), but nothing on funnel position.

## 5. Prequal / guaranteed APR mismatch

- **US**: soft-pull prequal declines generally aren't FCRA adverse actions (not yet an
  application), but adverse action *is* required once a consumer applies and is declined
  or re-priced. [ABA Banking Journal](https://bankingjournal.aba.com/2023/10/compliance-question-of-the-month/)
- Industry norm: prequal shows a **rate range** ("as low as") to avoid committing to a
  guaranteed rate. Fig's "Guaranteed APR" is a stronger promise than industry norm —
  worth noting: cash-flow-before-offer makes that guarantee safer.
- **Canada**: no direct FCAC rule on prequal-to-offer APR mismatch found. Relevant
  incoming context: the open banking framework was enacted via Bill C-69 (2024), then
  **repealed and replaced by the Consumer-Driven Banking Act (Bill C-15, Royal Assent
  2026-03-26)** — Bank of Canada supervision, an accreditation registry, a statutory
  (not-yet-in-force) screen-scraping prohibition, and liability even when using third
  parties. Details and sources: `notes/flinks-custom-api.md` §2. This will change the
  credential-sharing UX Fig currently relies on.

## Unknowns / couldn't verify

1. Neutral, quantified drop-off at the bank-connection step (no public study).
2. Any published break-even model (appears unwritten — we build our own).
3. Any public case study of earlier-vs-later connection position (none found).
4. Canadian % unwilling to share credentials *in a borrowing context*.
5. Canada-specific quantified Gini/AUC lifts for Fig's segment.
6. Canadian regulatory treatment of prequal-to-final APR mismatch (may need counsel).
