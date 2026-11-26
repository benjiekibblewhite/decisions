# Flinks Custom API Direction: Legacy vs Current, and the Security Surface

> Researched 2026-11-26 (follow-up to `notes/flinks-research.md`). All claims cited;
> inferences marked. Unknowns at the end.

## 1. What "Legacy" means

- The page Benjie found ([legacy-api-integrations](https://docs.flinks.com/guides/connect/legacy-api-integrations))
  is specifically the **direct credential-capture integration**: your backend sends the
  user's bank username/password in the `/Authorize` body and handles every MFA variant
  itself (RBC triple-MFA, Laurentienne image selection, National SecurID, TD SMS/call,
  trusted-device push — 7 documented flavors). Its own banner says it exists "mostly to
  support customers who already live with this methodology" — Flinks Connect was built
  to replace it (conversion, bank-flow maintenance, no OAuth support).
- **So "Legacy" ≠ API-only is dead.** The non-legacy custom-UI path is the
  **OAuth 2.0 custom integration** ([getting-started](https://docs.flinks.com/guides/connect/getting-started),
  [setup-authorization](https://docs.flinks.com/guides/connect/setup-authorization)):
  call `/OAuth/Authorize` with an institution param → **redirect the user to their
  bank's own login/MFA screens** → bank redirects back to your whitelisted `redirect_uri`
  with a `loginId` → exchange server-side. You own consent copy, institution selection,
  and redirect plumbing; the bank owns credential entry and MFA.
- A third, newest path: the **[Open Banking API](https://docs.flinks.com/guides/open-banking-api-overview)**
  — FDX-formatted data, OAuth consent at the bank, "credentials never leave the bank."
  Requires registering as a **Data Recipient** with Data Providers. Flinks recommends
  it where supported, Connect elsewhere.

## 2. Security ramifications

**The liability split depends entirely on which path:**

- **Legacy credential API (the scary one):** the merchant's systems transit and Flinks
  stores bank usernames/passwords; the merchant handles all MFA. Merchant becomes a
  PIPEDA-regulated handler of banking credentials — breach-reporting, breach-damages
  exposure, consent records. Also a flow Flinks no longer recommends and that the
  incoming screen-scraping prohibition endangers. *(Verified: credentials in `/Authorize`
  body per the legacy docs; inference: the PIPEDA duties.)*
- **Custom OAuth / Open Banking API:** "the user's credentials are never shared with
  your application… they authenticate directly with their financial institution"
  ([open-banking-api-overview](https://docs.flinks.com/guides/open-banking-api-overview)).
  The merchant's security surface becomes: `loginId`/token custody ("save it securely on
  your servers. Do not make a `loginId` public"), secret key server-side only,
  HMAC-SHA256-signed webhooks (constant-time comparison), HTTPS-only whitelisted
  redirect URIs, consent-record obligations for data received. MFA is the *bank's*
  problem; you own pop-up/redirect mechanics (pop-up blockers, WebView, universal
  links — [oauth-integration](https://docs.flinks.com/guides/connect/oauth-integration)).

**Big regulatory update (corrects `notes/tradeoff-research.md`):** the original open
banking framework (Bill C-69, 2024) was **repealed and replaced by the Consumer-Driven
Banking Act (Bill C-15, Royal Assent 2026-03-26)** ([DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/04/the-new-consumer-driven-banking-act-explained)).
- Supervision moves from FCAC to the **Bank of Canada**; public accreditation registry;
  third parties doing consent management, authentication, or data movement must be
  **accredited**.
- **Screen scraping becomes a statutory offence** — but draft regulations say the
  prohibition won't be in force until the framework is operational (transition period).
- Participating entities liable for security-safeguard breaches **even when using a
  third-party provider**; penalties up to CA$10M; PIPEDA amended with a data-mobility
  right.
- **Inference:** under CDBA, a lender building its own consent/auth UI and moving data
  may itself need accreditation — which makes an accredited aggregator partner (plausibly
  Flinks' strategic role, National Bank-owned, with Open Banking API ready) the natural
  architecture. Direct credential custody sits badly next to the Act's
  "don't share your password" premise.

**Flinks' own security posture (verified):** SOC 2 Type II, TLS 1.2+, encryption at
rest incl. credentials, PCI DSS N/A ([security](https://docs.flinks.com/guides/security)).

## 3. Trade-off summary

| | Flinks Connect (iframe) | Custom OAuth (non-legacy) | Legacy credential API |
|---|---|---|---|
| UI control / a11y | None (iframe) | Full — every screen you render | Full incl. credential form |
| Credential custody | Flinks | Bank | **You** |
| MFA handling | Flinks | Bank | You (7 flavors) |
| Bank-flow maintenance | Flinks | Bank | You |
| Compliance surface | Minimal | Consent records, tokens, redirect plumbing | Full credential liability |

**The key insight:** the a11y-vs-security trade-off as originally framed largely
*dissolves* in the current architecture. Full WCAG control of the connection UX does
**not** require touching passwords — the OAuth custom path gives you control of consent,
institution selection, and every screen you render, while the bank renders credential
entry. The legacy credential-capture API is the only path with real credential liability,
and it's the one Flinks steers new customers away from.

## Unknowns / couldn't verify

- Whether the custom **OAuth** integration covers Canadian institutions or is primarily
  US-focused ([oauth-integration](https://docs.flinks.com/guides/connect/oauth-integration)
  says "many US financial institutions"); Canada's strategic path looks like the FDX
  Open Banking API.
- Whether Flinks onboards *new* customers to the legacy flow at all.
- CDBA regulation in-force dates; whether Flinks seeks accreditation as a third-party
  provider; whether a merchant building consent/auth UI independently triggers
  accreditation.
- "Delegate token" as a named Flinks feature — not in current docs (likely legacy
  terminology); current analogues: authorize token, `loginId`, AuthSecret/Access-Token
  partner-sharing pair.
- Authorize-token TTL docs inconsistency (15 vs 30 min).
