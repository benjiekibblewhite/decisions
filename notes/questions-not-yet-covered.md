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
  - Loading/delayed: 🟡 research-level only (no documented Flinks latency SLA;
    variable-latency Cash Flow Preview) — not yet in Benjie's own words.
  - **Incomplete data: ❌ the weakest of their named examples.** Thin/new accounts,
    sparse transaction history, partial coverage — never deeply addressed. Also adjacent:
    **data staleness** (connection is weeks old by funding — does the data refresh at
    booking via Flinks Reconnect?), which their question doesn't name but an interviewer
    will.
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
  - **Operations: ❌ still unaddressed** — support load, manual-review queues, agent
    tooling for the new flow. Benjie will visit this later.

## 4. Success Criteria

- ✅ "What front-end or customer journey metrics would you monitor?" — drop-off at the
  bank-link step, end-to-end net conversion, Flinks error rates/uptime observed,
  time-to-fund, FPD30, vintage curves (research-backed, `notes/cohort-measurement-research.md`).
- ✅ "How would you tell whether the change is creating too much friction?" — conversion
  drop worse than expected quality gain; localized to the bank-link step.
- 🟡 "What signals would lead you to continue, adjust or stop?" — thresholds are
  explicitly delegated to data/commercial stakeholders, and the staged guardrails exist
  in research, but there is **no explicit signal→action articulation in Benjie's voice**
  (e.g., "Flinks error rate > X for Y hours → config kill-switch back to current flow").
  One crisp table would close this.

## 5. Leadership and Alignment

- ✅ "Help the team make decisions when stakeholders have different priorities?" —
  the dig-into-why practice + equal-participant position; well covered.
- ✅ "CX depends on unresolved technical/policy decisions?" — decision map, AI
  parallel-plans, make deferral visible, name who answers. Well covered.

## The short list to close

1. **Incomplete-data edge cases** (their example) + staleness/refresh — section 2.
2. **Operations coordination** (support load, manual-review queues, agent tooling) —
   section 3, third bullet.
3. **Continue/adjust/stop signals in your voice** — section 4, third bullet.

(Closed since the first audit: defer list ✅, external partners ✅, validate-first
consolidation ✅ — see `notes/validate-first.md`.)
