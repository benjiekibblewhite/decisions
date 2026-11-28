# Discussion Bank

> The depth behind the response bullets — case-study §2 (edge cases) and §4 (signals)
> first, growing as we rehearse. Benjie's positions marked; assistant context marked.

## §2 Edge cases

### Incomplete data / unsupported institutions (Benjie's position, 2026-11-28)

- If bank connection is mandatory, the natural fallback is **manual upload (last three
  months of statements)** — Benjie did exactly this for his mortgage; it's a known,
  user-tolerated pattern. Whether Fig's systems can ingest and underwrite from it is a
  **team question** (validate, don't assume).
- **But — fraud reconsideration (Benjie's ID-verification experience):** manually
  *uploaded* images were consistently more fraud-prone than *live-captured* ones in his
  IDV work. AI-falsified bank statements are only getting easier to produce. Static
  uploads are a weaker trust signal than a live connection.
- **Current leaning (Benjie):** instead of manual upload, **route the user into the
  offer-without-cash-flow path** — a less tailored offer, but they get *something*, and
  Fig keeps a clean fraud posture. Open: confirm with Risk/fraud team how falsifiable
  statements really are for us, and whether a live-capture variant (camera capture with
  on-device checks, like his IDV work) would change the calculus.

### Delayed responses — "processing" state (Benjie's design, 2026-11-28)

After a defined wait: *"We're processing your options to give you the best offer. You
can leave this screen open, or we'll send you an email/notification/text when your
offers are ready."* Depends on the server-side funnel record + notification
infrastructure (the same foundation as reminder emails and cross-device resume — see
`notes/execution-architecture.md` §3). Canadian note: reminder emails/texts are CASL-
regulated — notification consent must be captured in-flow.

## §4 Continue / adjust / stop signals (Benjie's explicit rules, 2026-11-28)

- **Stop outright** if error rates exceed the acceptable threshold (Flinks error-rate
  guardrail → config kill-switch back to current flow).
- **Stop** if drop-off exceeds the number from the break-even model (conversion loss
  worse than the expected quality gain — the threshold values owned by
  data/commercial, `notes/break-even-model.md`).
- **Continue** in the absence of both.
- **Adjust** when signals show it's close but improvable — worked example: heavy
  drop-off on the *explanation* step (not the connection itself) means users aren't
  convinced the ask is good for them → iterate on positioning ("here's what you get
  for this"), not on the step's existence.

## §3 Operations — Benjie's answers (2026-11-28)

1. **Agent visibility: ✅ build it.** Support agents need a view of funnel state (bank-link
   status, Flinks error codes) — and critically, **agents must be able to tell which
   version of the funnel / experiment arm a user is in**, if they don't already have
   that. Flag as a must-have.
2. *(exception-queue ownership — unanswered, low priority)*
3. **Agent knowledge base:** linking-account content presumably already exists; the only
   new material is *"we use this data to get you an offer that's a better fit for your
   needs and situation."*
4. **Outage response: runbook is the deliverable.** Assume an on-call rotation /
   automated alerting exists. Core part of how we work with ops: **we provide a runbook**
   covering how to disable the flag/experiment during an outage or any other issue.
5. *(notification-sending ownership — out of scope for this answer)*
6. **Experiment launch comms:** flag to ops when the experiment launches and what users
   should expect to see — light-touch, but worth doing.
7. **Funding-time verification — bigger question, out of scope here.** Possible answer:
   require bank connection before funds are disbursed (as the current flow effectively
   does). **Flag: this is something we'd definitely want to see in place, if it isn't
   already implemented.**

## §3 Back-end collaboration (Benjie's position, 2026-11-28)

- Closely embedded with back-end devs: joint planning, same standups, no throw-over-
  the-wall handoffs.
- Collaborate on the schema for any new/changed server contracts. Expectation: the
  server↔client contract doesn't change *much* for this initiative — the step relocation
  is mostly client-side routing over existing data.
- **Nuance on the state model:** if server-side state management doesn't exist yet,
  locking down that contract is an *early priority* even though the resume *feature* is
  deferred. Defer the resume UX, not the foundation — the schema is cheapest to get
  right before multiple consumers depend on it, and it unblocks ops visibility
  (agent view), notifications, and the delayed-response design later.
  (Refines `notes/execution-architecture.md` §3 and the defer position in §5.)
