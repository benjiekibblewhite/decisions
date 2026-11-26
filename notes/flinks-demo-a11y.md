# Flinks Demo Markup — Accessibility Analysis

> Source: three captures in `notes/flinks-demo-markup/` ("Enter your bank credentials",
> "Answer the security question", "Bank verification"/account-selection), pulled from
> Flinks' live demo Toolbox on 2026-11-26 by Benjie.
>
> **Critical caveat first:** the three files are ~95% identical. They are the *host
> wrapper page* (Flinks Toolbox), and the actual step UI — credentials form, security
> question, account selection — lives inside a **cross-origin iframe**
> (`toolbox-oauth-iframe.private.fin.ag/v2/...`). The only per-step difference in the
> host markup is the header text (`data-step-state="current-text"`). So:
> - Findings below cover the **wrapper code quality** and the **iframe embedding
>   patterns** — both directly relevant to how Fig would embed Flinks Connect.
> - The a11y of the *contents* of the Flinks widget itself **cannot be assessed from
>   this markup**; it requires hands-on testing of the live flow (screen reader,
>   keyboard, zoom). That remains a to-do.
> - Also note: Fig's real integration would embed the iframe in *Fig's* funnel, not
>   this Toolbox wrapper — but the iframe-embedding findings transfer.

## Findings (wrapper/host page)

### Major

1. **iframe has no `title`** (all three files). `<iframe id="iFrame" ...>` with no
   `title` attribute. WCAG 4.1.2 / technique H64 — screen readers announce an untitled
   frame ("frame"), giving users no idea they've entered a bank-connection flow. This
   finding **transfers directly to Fig's integration**: embedding Flinks without a
   title on the iframe is a defect we'd own in an audit.
2. **Broken label associations in the identity form.** Every label has
   `for="referenceNumber"` — including Date of Birth, Email, and Phone number, whose
   inputs have ids `birthdate`, `email`, `phone`. Screen-reader users in that form hear
   the wrong label or none. (Fig may not use this Toolbox form step, but it's Flinks'
   own shipped code — a code-quality signal.)
3. **No focus management on step transitions.** Steps are toggled with `d-none` in a
   JS stepper; there is no focus target (no `tabindex="-1"` on step headings) to
   suggest the JS moves focus into the newly shown step. Without it, screen-reader and
   keyboard users are left with stale context after each transition. Unverifiable from
   markup alone (needs `bundle.js`), but nothing in the DOM supports it.

### Moderate

4. **Progress bar announces wrong/stale values.** `role="progressbar"` with
   `aria-valuenow="0"` while the bar renders `width: 30%` on a "Step 3 / 4" page, no
   label or `aria-valuetext`. The textual "Step 3 / 4" indicator isn't programmatically
   linked to the bar.
5. **Tooltip-only information.** The "?" badge ("This number is found in your welcome
   letter") and the phone-hours tooltip are hover-dependent Bootstrap tooltips on
   non-focusable elements — the info is unreachable by keyboard or reliably by screen
   reader (WCAG keyboard/1.4.13 concerns).
6. **No visible `h1` on the bank step.** The only `h1` ("Let's get started.") sits in a
   hidden step; the active step renders nav `h2`s plus the iframe. Heading structure is
   noisy (eyebrow text marked up as `h2`).
7. **"Get started" is an `<a>` with a `disabled` attribute** — invalid HTML; `disabled`
   does nothing on anchors, so the control can look/feel enabled when it isn't.

### Minor / code-quality smells

8. Empty/dead links: Terms & Conditions `href=""`, and the `disclaimerText` block is an
   empty `<b></b>` + empty anchor — screen readers announce contextless links.
9. "Powered by: Flinks" collapse toggle lacks `aria-expanded`/`aria-controls`.
10. No skip-link / bypass mechanism on the wrapper.
11. `type="number"` for the reference field (spin-button side effects) — nit.

### Not-a11y finding worth keeping

12. The iframe URL carries PII in the `tag` query param (email, phone, birthdate).
    URLs leak into logs/analytics — in production this should be passed via a
    server-issued token, not the query string. (Demo config, but worth flagging as an
    integration-review item.)

## What this supports for the case study

- Confirms the research finding that Flinks makes **no accessibility commitments** —
  and now we have evidence of **avoidable defects in their own shipped wrapper code**
  (untitled iframe, mislabeled form fields), not just an absence of claims.
- Sharpens the strategy: Fig can't fix the widget's interior, but Fig **owns the
  embedding contract** — title on the iframe, focus handoff into/out of the frame,
  everything around it — plus vendor diligence escalation. This is concrete senior
  front-end material.
- Remaining validation: hands-on screen-reader/keyboard pass of the live widget
  contents (inside the iframe), which this markup cannot settle.

## Verdict (host wrapper only, pending live widget test)

The wrapper would **not pass a WCAG 2.1 AA audit** as-is (untitled iframe + broken
labels alone are failures). Treat the embedding contract and fallback path as
Fig-owned accessibility surface; treat widget internals as a vendor-diligence item.
