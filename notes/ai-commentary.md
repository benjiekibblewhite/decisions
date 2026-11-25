# AI Commentary on Benjie's Initial Reactions

> **Attribution:** Analysis by the AI assistant (not Benjie), delivered in conversation
> on 2026-11-25 in response to `notes/benjie-thoughts.md`, recorded here for the record.
> Benjie has seen this commentary; nothing here is endorsed or rejected yet.

## Where the thinking is on the mark

- The friction inventory is concrete and real (password on another device, 2FA phone not
  in hand) — front-end/CX specificity is what the case grades.
- Optimizing for customer quality over raw conversion is the right economic instinct.
- Flinks flakiness as a first-class risk is senior-engineer thinking.
- The leadership answer (dig into *why*, non-judgmentally, both sides) reads as practiced
  behavior, not a rehearsed framework.
- The AI parallel-plans point is fresh and honest.

## Holes and counterpoints

1. **Friction analysis treats the step as net-new. It isn't.** Flinks already exists in
   the flow; the case moves it earlier. Friction is relocated, not added. Moving it
   earlier can *reduce* total pain (LOS pre-fills with bank data, faster time-to-fund)
   and filters out would-be-late-failures earlier and cheaper. The flow diagram
   (`notes/user-flows.md`) confirms all of this. The concerns aren't wrong, but the
   answer must frame sequencing with costs and benefits on both sides.
2. **"Drop in conversions more negative than expected gain" is unfalsifiable without a
   break-even sketch.** Need the unit-economics arithmetic — see
   `notes/break-even-model.md`.
3. **A/B test design has a confound:** if treatment offers change while control's don't,
   outcomes are confounded between the moved step and different underwriting. Fix:
   **shadow mode** (collect cash-flow data, score in background, change nothing yet).
   Separates two bundled questions: (a) does moving the step hurt the funnel? (b) does
   the data improve decisions?
4. **Blocking on Flinks failure is bigger than an edge case.** Missing cases: unsupported
   institutions (credit unions), thin/sparse data (new accounts), joint accounts, session
   expiry, no online banking. The pivotal question: is there a manual fallback path? If
   no, Fig hard-rejects real customers over vendor downtime — a policy decision.
5. **Flinks accessibility needs a caveat:** Fig doesn't control Flinks' UI (hosted
   iframe). A11y of the widget is a vendor-diligence item; the a11y Fig *owns* is
   everything around it — explanation screen, error states, fallback path. (Research
   confirms: no WCAG/VPAT claims exist from Flinks at all.)
6. **The consent/"why" point is partly regulatory, not just copy.** Layered explanation
   (short headline + expandable detail + plain-language consent) designed with
   compliance; users not reading is exactly why layering matters.
7. **Small critique of AI parallel-plans:** the cost isn't nil, it's front-loaded, and
   two maintained plans can become a way to *avoid* deciding. Strengthen with
   decision-forcing: an owner, a deadline, a default if no decision lands.

## Missing entirely

- A recommendation (section 1 asks for a position — still open).
- Placement options: pre-application, mid-application, or
  post-pre-approval-before-final-offer — different friction/trust/data-value profiles.
- What the data buys: income verification, NSF/overdrafts, loan stacking, fraud
  reduction — grounds "underwriting precision" concretely.
- Leading indicators: can't wait 12 months; FPD30 and early delinquency are standard
  proxies (see `notes/cohort-measurement-research.md`).
