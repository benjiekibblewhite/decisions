# Decision Map: Unresolved Decisions, Owners, and Benjie's Rulings

> Consolidates the leadership/alignment material (section 5 of the case study).
> Assistant-drafted map; **Benjie's rulings recorded 2026-11-26** and marked below.

## The mechanism (Benjie's position)

He involves himself in decision conversations as an equal participant; his job is to
surface information so people make holistic decisions — including technical information
that might favour someone else's position. He raises it clearly. With unresolved
technical or policy decisions, he helps by: (1) making the decision cheap (AI-pre-built
plans for both directions, per his AI-usage point), (2) making the cost of deferral
visible (deadlines/clocks), (3) naming who can answer what — many "unresolved decisions"
are unassigned questions.

## The map

| # | Unresolved decision | Who can answer | Status / ruling |
|---|---|---|---|
| 1 | Is bank connection mandatory, or is there a fallback path (manual upload)? | Product + credit risk + compliance | **Open — key CX fork.** "Block vs. route" is a policy decision, not a UI one. Front-end builds whichever is decided. |
| 2 | Can we truthfully say "we delete your data if you don't proceed"? | Data lifecycle owners + legal | **Open** — gates the headline trust line (`notes/cx-trust-cognitive.md`). |
| 3 | What does cash-flow data do to the *guaranteed* APR promise (counter/decline shifts)? | Underwriting/credit risk | **Open** — the business case itself. |
| 4 | Fairness/governance of background (shadow-mode) scoring | Compliance + model risk | **Open, owned by data/compliance — and actionable right now (Benjie, 2026-11-26):** shadow mode runs on data the current flow already collects, so the team can validate whether cash-flow data is even worth it *before any front-end work*. Recorded as one of the first things to learn/validate. Not a front-end implementation concern — only instrumentation events touch us. |
| 5 | CDBA / open-banking transition planning | Legal/compliance | **Ruled out of scope (Benjie):** appendix-level context risk only — it could eventually make the credential-sharing question moot, but it's not relevant to the front-end implementation. |
| 6 | Flinks as the external partner: communication channel, issue escalation, a11y findings follow-up | Flinks account team (Benjie owns the relationship work) | **Position set (Benjie, 2026-11-26):** Flinks *is* the external development partner. He expects open communication with their team and would **own** raising issues/questions — e.g., communicating manual a11y-test findings and following up until fixed. Assume reliable partners; the ownership is ours even if the fix is theirs. |
| 7 | Experiment thresholds — acceptable conversion loss before stop | Data/commercial + finance | **Open** — they own the values (`notes/break-even-model.md`); front-end owns measuring against them. |
| 8 | Funnel architecture investment (config-driven orchestration vs. hacking the move into the current chain) | Engineering leadership + product | **Open — Benjie's escalation.** Where delivery risk lives; a prioritization conversation, not a technical one. State model refined: client-side storage fine for same-device resume; server-side still needed for cross-device resume and follow-up "where you left off" emails. See `notes/execution-architecture.md` §3. |

## Interview-ready summary

"I'm an equal participant in those conversations. My job is to make sure the people
deciding have the technical information — including information that might favour
someone else's position — in a clear form, and to make the cost of not deciding visible.
And with AI, exploring both directions of an unresolved policy decision is nearly free,
so the team can spend its energy on the choice itself."
