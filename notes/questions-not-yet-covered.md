# Case-Study Questions: Coverage Audit

> Assistant audit (2026-11-26): every question asked in `case-study.md`, checked against
> what Benjie has actually thought about or answered so far. Excludes the final
> recommendation (open by design) and the AI Usage section (per Benjie's instruction).
> Status: ✅ covered · 🟡 thin/partial · ❌ not addressed.

## 1. Recommendation

- ❌ "Would you pursue the initiative? Why or why not?" — stance deliberately open.
- 🟡 "What would you want to learn or validate before committing to a broader rollout?"
  The substance exists but is scattered: shadow mode (now recorded as *first* validation,
  `notes/decision-map.md` #4), funnel architecture as-built (`notes/execution-architecture.md`
  validate list), fallback-path existence, data-retention claim (`notes/decision-map.md`
  #1–2), Flinks a11y hands-on pass, Cash Flow Preview latency. Needs consolidation into
  one answer — and the ordering (what *first*) is now clear.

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
  `notes/execution-architecture.md` §5). **Defer: ❌ nothing named.** Natural candidates
  already implied: custom-API direction (ruled out), Flinks white-labelling beyond
  defaults, anything beyond Cash Flow Preview v1.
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
  - **External partners: ❌ never mentioned**, despite being called out in the scenario's
    assumptions. Partitioning of work, review/onboarding, ownership after handover.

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
2. **Defer list** — section 3, first bullet.
3. **Operations + external partners coordination** — section 3, third bullet.
4. **Continue/adjust/stop signals in your voice** — section 4, third bullet.
5. Consolidate the "learn or validate" list into one ordered answer — section 1.
