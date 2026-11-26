# Flinks Widget (iframe contents) — Accessibility Analysis

> Source: three captures in `notes/flinks-demo-markup/` from Flinks' live demo Toolbox,
> 2026-11-26. Rewritten 2026-11-26 to scope the analysis to what **Flinks controls** —
> the contents of the Flinks Connect iframe. Findings about the host/wrapper page were
> removed as Fig-ownable surface; only the embedding contract items we must handle
> ourselves are kept (short section at the end).

## Scope: who owns what

- **Inside the iframe = 100% Flinks' UI.** Confirmed by the integration model
  (`notes/flinks-research.md`): Flinks Connect is a hosted flow; the consent screen,
  institution selection, credential form, MFA/security-question screens, account
  selector, and all in-widget error screens are Flinks-rendered. Fig cannot restyle or
  remediate their internals — only Flinks can.
- **Outside the iframe = 100% Fig-owned and remediable.** The explanation screen, the
  embed markup, error/fallback paths, everything around the frame.

## What the captures actually show about the iframe contents

**The widget contents are not in the captured markup.** The three files are the host
wrapper; the real step UI loads inside a cross-origin iframe
(`toolbox-oauth-iframe.private.fin.ag/v2/...`), so its DOM is not inspectable from these
captures. The three demo steps Benjie pulled — "Enter your bank credentials", "Answer
the security question", "Bank verification" (account selection) — are precisely the
screens that live *inside* the iframe.

**Consequence:** Flinks publishes **no WCAG conformance claim** (`flinks-research.md` §3),
but — promising — their [changelog](https://docs.flinks.com/changelog#flinks-connect)
shows **active a11y work inside the widget**: October 2026 shipped screen-reader support
on the credential screen (username/password fields now correctly announced). So the
vendor is responsive on a11y without certifying it. The markup we have still cannot
settle the widget's current interior accessibility either way — this remains strictly a
**hands-on validation** item, with the changelog/account channel as the escalation path
for anything we find.

## Known structural risks for the iframe contents (to verify live)

These are inherent to the embedded-widget pattern and the flow we observed — each is a
test, not yet a finding:

1. **Focus entry/exit across the frame boundary.** Keyboard and screen-reader users
   must land inside the widget sensibly on step entry and return to Fig's flow on
   completion/error. Cross-origin frames are a classic focus-handoff problem; also the
   classic keyboard-trap risk.
2. **Focus management *within* the widget's step transitions** (credentials → security
   question → account selection). Like the wrapper's stepper (which had none), internal
   transitions need focus moved to each new step's heading.
3. **MFA/security-question screen** — the highest-friction screen: does it announce
   errors accessibly, is the question programmatically associated with its answer field,
   is there a perceivable timeout/limit before lockout (Benjie's edge case: repeated MFA
   failure)?
4. **In-widget error screens** (`INVALID_LOGIN`, `RETRY_LATER`, etc. — see
   `flinks-research.md` §4): perceivable announcements, actionable recovery text,
   keyboard-reachable options.
5. **Account selection**: is it a real radio-group/fieldset semantics or click-handled
   divs? Are account numbers read accessibly (not as one long digit string)?
6. **Contrast and text sizing** under the `theme=light` configuration, and reflow at
   200%/400% zoom and 320px width (the demo params include `desktopLayout=true` — the
   mobile layout is a separate variant to check).
7. **French localization** (`language=fr`) — a11y of the translated screens, since FR is
   a Canadian requirement.

## Validation plan (hands-on, against the live demo)

Run the demo flow with:
- NVDA + Chrome/Firefox and VoiceOver + Safari (the two stacks that matter for Fig's
  customers), keyboard-only pass for every step;
- the widget's documented error states injected via the "Flinks Capital" test
  institution (wrong password, MFA failure, FI maintenance);
- zoom/reflow checks; FR locale pass.

Deliverable from that pass: a short defect list to raise with Flinks as **vendor
diligence** (their obligation to fix their UI), plus anything that forces a Fig-side
mitigation (e.g., fallback path).

## Fig-owned embedding contract (outside the iframe — kept for completeness)

Short checklist of what we control and must get right, regardless of Flinks' interior:

- `title` attribute on the iframe describing the step ("Connect your bank account —
  Flinks");
- focus moved to the iframe container on step entry; focus returned to Fig's flow on
  completion/cancellation;
- visible heading + explanation before the frame (the "why" copy, layered disclosure);
- no information conveyed by iframe content alone without a Fig-side equivalent;
- the fallback path (Flinks failure/unsupported institution) fully accessible —
  Fig-owned by definition.

## Verdict

Interior accessibility of the Flinks widget: **unverified, with known structural risks,
zero vendor conformance commitments on file, but a live a11y-fix changelog channel —
decided acceptable** (Benjie, 2026-11-26): we stay on the default Connect offering, run
a hands-on verification pass of the live widget before launch as a checklist item (not
a blocker), and raise findings to Flinks as vendor diligence. Fig's own surface around
the iframe: fully ownable and remediable — the embedding contract above plus the
fallback path is the deliverable we control end-to-end.
