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

## §3 Operations — questions for Benjie to answer

1. **Agent visibility:** when a stuck customer calls support mid-funnel, can agents see
   their funnel state (especially bank-link status and Flinks error codes)? If not,
   that's a build item for us.
2. **Manual exception queues:** which new exceptions land on ops — unsupported
   institution, incomplete data, stale connection at funding — and who processes them?
   What's the SLA?
3. **Notification operations:** who owns sending reminder/follow-up emails and texts
   (templates, sending infra, CASL consent records, opt-outs)?
4. **Agent knowledge base:** agents need the answer to "why do you need my bank info?"
   in their own words — the trust copy we write for customers becomes their script; is
   there a process to feed it to them?
5. **Kill-switch authority:** during a Flinks outage, who flips the routing config, and
   who owns customer communication while it's off?
6. **Funding-time verification:** with the connection now weeks old at booking, does ops
   re-verify anything before disbursement — and is that a manual step or automated?
7. **Pilot volume:** can ops absorb the manual-exception spike a limited-market pilot
   creates, or do we throttle the rollout to their capacity?
8. **Fraud-ops handoff:** if any document-upload fallback survives the fraud review,
   who reviews flagged uploads, and do they have tooling (or do we need to build it)?
