# Flinks Integration & Accessibility Research

> Researched 2026-11-25 via web (official Flinks docs/help center + cited third parties).
> Facts are cited; inferences are marked. Unknowns listed at the end.

## 1. Product shape — how the integration works

- **Flinks Connect** is the flagship embedding product: a hosted flow that "lives in an
  iframe that you build into your site." **Flinks owns the entire connection UI** —
  consent, institution selection, credential entry, MFA, account selection — including
  "multi-factor authentication, edge cases, errors, and more."
  ([docs.flinks.com — Flinks Connect](https://docs.flinks.com/guides/connect/flinks-connect/flinks-connect))
- Integration model: add an iframe with URL params, listen for JS events (`loginId`,
  error events), exchange `loginId` → `requestId` server-side to pull data.
- No JS SDK that renders UI was found — it's iframe + URL params + event listeners.
- **Flinks Express**: fully hosted no-code alternative (Flinks hosts a branded flow).
- **API-only** (build your own bank-connection UI, custom OAuth 2.0) exists but is
  rep-gated — clearly the non-default option.
  ([Getting Started with Connect](https://docs.flinks.com/guides/connect/getting-started))

## 2. Customization

- Language EN/FR via param (all screens incl. MFA).
- Theme: **light / dark / system only — no custom brand colors.** Layout controls:
  show/hide close/back/header/Flinks logo, consent screen toggle, institution
  preselection, `customerName` for brand name on consent/login/success screens.
  ([Widget params](https://docs.flinks.com/guides/connect/flinks-connect/widget))
- True white-labelling = client-hosted wrapper: hide Flinks header, host your own consent
  page, custom success redirect. **No arbitrary CSS/color control documented.**
  ([White-labelling](https://help.flinks.com/support/solutions/articles/43000778811-flinks-connect-iframe-white-labelling))

## 3. Accessibility — the headline finding

- **No formal accessibility commitments** — no WCAG, VPAT/ACR, or accessibility-conformance
  content found in Flinks' docs, help center, or marketing site via targeted search.
  `flinks.com/accessibility` returns an empty page. No accessibility statement located.
- **Promising counter-signal: Flinks is actively doing a11y work.** The
  [Flinks changelog](https://docs.flinks.com/changelog#flinks-connect) (October 2026)
  ships: *"Screen reader support on the credential screen: The username and password
  fields on the Connect credential screen are now correctly announced by screen
  readers… supports your accessibility requirements."* So no conformance *claims*, but a
  real, recent a11y *fix inside the widget itself* — and a changelog channel we can use
  to raise further findings as vendor diligence. (Adjacent changelog items also relevant
  to us: September 2026 bank-outage warning banners inside Connect; April/May 2026
  resume/pre-filled account selection on reconnect.)
- **Demo-markup inspection (2026-11-26) found avoidable defects in Flinks' *host wrapper*
  code** — untitled iframe, mislabeled form fields, no focus management on step
  transitions. The wrapper is not what Fig embeds, and the wrapper findings are
  Fig-ownable surface when *we* write the embed code. Interior-widget analysis and the
  Fig-owned embedding contract: `notes/flinks-demo-a11y.md`.
- **Inference:** Flinks appears responsive on a11y but doesn't certify conformance, and
  the merchant can't restyle widget internals. Any WCAG obligations on the funnel rest
  on the embedding page plus whatever the iframe happens to provide. The mitigations
  available: own everything around the iframe (embedding contract: iframe title, focus
  handoff, surrounding UI), raise a11y issues as vendor diligence via the changelog/
  account channel, and consider a manual fallback path that is fully accessible.

## 4. Connection flow & documented edge cases

User flow: consent → institution selection → username/password → MFA if required →
account selection → `loginId`.

Documented error cases (each with in-widget UI + JS event code; testable via dummy
institution "Flinks Capital") — includes:
`INVALID_USERNAME`, `INVALID_PASSWORD`, `INVALID_LOGIN`, `INVALID_SECURITY_RESPONSE`
(MFA wrong answer), `RETRY_LATER` (FI under maintenance), `UNAUTHORIZED` (deactivated
account), `NEW_ACCOUNT`, `AGGREGATION_ERROR` (typically Flinks-side),
`DISABLED_INSTITUTION`, `DISABLED_LOGIN`.
([Handled Errors](https://help.flinks.com/support/solutions/articles/43000436142-handled-errors-in-flinks-connect),
[Test Users](https://docs.flinks.com/guides/connect/flinks-connect/test-users))

**Inference:** repeated-MFA-failure and FI-maintenance cases are dead-ends the merchant's
funnel must design recovery for (retry later, manual document upload fallback).

## 5. Uptime / reliability

- Public status page: **status.flinks.com** with per-component uptime (Data Aggregation,
  Connect Widget, Enrichment, etc.) and incident reporting (e.g., a BMO
  degraded-performance incident on 2026-11-24).
- Published Service Schedule obligates status updates + support escalation.
- **Unknown:** numeric SLA / historical uptime percentages.

## 6. Data freshness & lending products

- **Flinks Enrich**: transaction categorization, cash-flow trends, 4,500+ real-time
  attributes covering income, cash flow, liabilities, **NSF, overdrafts, loan
  stacking** — aimed squarely at lending underwriting. Up to 12 months of enriched
  transaction data. ([flinks.com/products/enrich](https://www.flinks.com/products/enrich))
- Webhooks for automatic data refresh.
- **Inference:** no hard latency SLA found — "instant / near-real-time" is marketing
  language, not a documented number. The "Cash Flow Preview" step in the future flow
  should be designed for variable latency.

## 7. Ownership & recent context

- **Flinks is owned by National Bank of Canada** (majority acquisition finalized Sept
  2021, ~CA$103M). Not part of ValidiFI (that was RIBBIT, US, 2023).
- Docs active with 2025–2026 updates: Flinks Connect "v2" design, new webhooks, active
  changelog. Product line broadened: Enrich, Upload (documents/fraud), Pay (EFT).
- **Inference:** bank-owned makes Flinks the likely default aggregator under Canada's
  open-banking framework — good context for vendor-stability framing.

## Unknowns / couldn't verify

- Any accessibility conformance claim (WCAG level, VPAT/ACR) — treat as uncommitted.
- Numeric uptime SLA and historical uptime percentages.
- Hard data-latency figures for initial aggregation or refresh.
- Whether widget v2 custom colors/CSS are available under enterprise contracts.
- Session timeout / MFA expiry durations in the hosted widget.
- Flinks Express details (pricing, branding scope).
