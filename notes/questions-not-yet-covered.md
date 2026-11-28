# Case-Study Questions: Coverage Audit

> Assistant audit (2026-11-26): every question asked in `case-study.md`, checked against
> what Benjie has actually thought about or answered so far. Excludes the final
> recommendation (open by design) and the AI Usage section (per Benjie's instruction).
> Status: ✅ covered · 🟡 thin/partial · ❌ not addressed.

## 1. Recommendation

- ❌ "Would you pursue the initiative? Why or why not?" — stance deliberately open.
- ✅ "What would you want to learn or validate before committing to a broader rollout?"
  Consolidated into one ordered list: `notes/validate-first.md` (shadow mode first, then
  front-end due diligence, then partner/compliance inputs).

## 2. Customer Experience and Technical Tradeoffs

- ✅ "How would you think about introducing bank connection earlier?" — trust asymmetry
  + pre-step screen (`notes/cx-trust-cognitive.md`), relocation-not-addition framing.
- 🟡 "What customer states and edge cases… loading, connection failure, delayed
  responses or incomplete data?"
  - Connection failure: ✅ strong (Flinks error codes → router-level recovery,
    save-and-resume, no dead-ends).
  - Loading/delayed: ✅ Benjie's "processing" state design (leave open or we'll notify
    you) — `notes/discussion-bank.md` §2.
  - **Incomplete data: ✅ (Benjie, 2026-11-28)** — manual-upload idea raised, then
    reconsidered on fraud grounds (his IDV experience: uploaded images > live capture
    for fraud). Current leaning: route to offer-without-cash-flow instead. Open items
    recorded in `notes/discussion-bank.md` §2. Adjacent staleness/refresh question still
    open.
- ✅ "Balance a clear and accessible experience with collecting the required
  information?" — the trust screen + COGA/persona material; this is the strongest-covered
  question in the whole case.

## 3. Execution Strategy

- 🟡 "What would you build or investigate first, and what would you defer?" — build-first
  is ✅ (instrument → decouple dark → shadow plumbing → A/B → rollout,
  `notes/execution-architecture.md` §5). **Defer: ✅ (Benjie, 2026-11-26):** session-resume
  if it doesn't already exist; the non-negotiable is the modular, configurable funnel —
  flag-driven step order so moving a step is a client-side switch.
- ✅ "How would you structure the front-end work so the team can test the change
  safely?" — config-driven orchestration, flags, dark launch, kill switch, staged
  rollout.
- 🟡 "How would you coordinate with Product, Risk, Operations, Compliance, back-end
  Engineering and external partners?" — the general mechanism is ✅ (decision map, equal
  participant, surface information). By name:
  - Product / Risk / Compliance: 🟡 covered via decision-map rows (thresholds, fallback,
    retention, shadow-mode governance).
  - **Operations: ❌ never mentioned.** Detractors explicitly cite "operational impacts";
    support load, manual-review queues, agent tooling for the new flow are all unaddressed.
  - Back-end Engineering: 🟡 only implicitly (server-side state contract, webhook HMAC,
    analytics events).
  - **External partners: ✅ (Benjie, 2026-11-26):** Flinks *is* the external partner. He
    expects open communication with their team and would **own** raising issues and
    following up on fixes — e.g., manual a11y findings go to Flinks through him, tracked
    to resolution.
  - **Operations: 🟡 in progress (2026-11-28)** — question list drafted for Benjie in
    `notes/discussion-bank.md` §3 (agent visibility, exception queues, notifications/
    CASL, knowledge base, kill-switch authority, funding-time verification, pilot
    volume, fraud-ops handoff).

## 4. Success Criteria

- ✅ "What front-end or customer journey metrics would you monitor?" — drop-off at the
  bank-link step, end-to-end net conversion, Flinks error rates/uptime observed,
  time-to-fund, FPD30, vintage curves (research-backed, `notes/cohort-measurement-research.md`).
- ✅ "How would you tell whether the change is creating too much friction?" — conversion
  drop worse than expected quality gain; localized to the bank-link step.
- ✅ "What signals would lead you to continue, adjust or stop?" — Benjie's explicit
  rules (2026-11-28): stop on error-rate threshold; stop on drop-off beyond the
  break-even number; continue otherwise; adjust when close-but-improvable (worked
  example: drop-off at the *explanation* step → improve benefit positioning). See
  `notes/discussion-bank.md` §4.

## 5. Leadership and Alignment

- ✅ "Help the team make decisions when stakeholders have different priorities?" —
  the dig-into-why practice + equal-participant position; well covered.
- ✅ "CX depends on unresolved technical/policy decisions?" — decision map, AI
  parallel-plans, make deferral visible, name who answers. Well covered.

## The short list to close

1. **Data staleness/refresh** (connection weeks old by funding — refresh at booking?) —
   section 2. *(Incomplete data itself now answered — `notes/discussion-bank.md` §2.)*
2. **Operations coordination** — question list drafted in `notes/discussion-bank.md` §3;
   Benjie to answer. *(Signals now answered — `notes/discussion-bank.md` §4.)*

(Closed since the first audit: defer list ✅, external partners ✅, validate-first
consolidation ✅ — see `notes/validate-first.md`.)
