# Funnel State Design: Step Order, Server State, Versioning

> Design discussion, 2026-11-28. Benjie's questions + assistant's proposed position
> (marked) for Benjie to react to. Feeds the server-state contract flagged as an early
> priority (`notes/discussion-bank.md`, back-end collaboration section).

## Benjie's framing

- Flow is linear — the only requirement is **reordering steps**, no real branching.
- A state machine might be overkill, but it's a reliable model: explicit transitions,
  actions, and side effects (e.g., updating server-side state) are easy to reason about.
  Open to it.
- Reviewing the flow (`notes/user-flows.md`), little depends on a previous step's
  information → modularity looks achievable.
- Open questions: if state machine, do we save the *entire machine state*? Overkill or
  exactly right? Or does the server just store a step ID, with step order from config?
- Edge cases he spotted: user returns after the flow config changed — step ID no longer
  exists? Store a history and place them at the last completed step? Step moved
  position? Do we need a version ID — and if the flow changed beyond recognition, start
  the user over?

## Assistant's position (for Benjie to react to)

**State machine: adopt the model, skip the framework.** No branching means a state
machine *library* is overkill — but the *model* is exactly right, because its value
isn't branching, it's that **transitions become the single seam** where side effects
live: persist progress, emit analytics, validate step output. Implement as an ordered
step registry + a pure `nextStep(config, completedSteps)` function. That's a state
machine in the trivial sense; you get the reasoning discipline without the machinery.

**The key design move: store facts, derive position.**
- **Store:** the set of completed steps + their outputs (data), plus the config/arm
  version pinned at funnel entry. Optionally an append-only event log.
- **Derive:** "current step" = first incomplete step in config order. Never store
  position; always compute it.

Why this dissolves Benjie's edge cases:
- *Step removed from config* → derivation skips it; no special handling.
- *Step moved* → the resumed user follows the new order — arguably the desired behavior
  (nobody maintains the old flow just for stragglers).
- *Step ID gone* → same as removed.
- *Config version pinned at entry* → an experiment arm never silently changes mid-
  flight for a user, and we know which funnel version any user saw (also exactly what
  support agents need — `notes/discussion-bank.md` §3.1).

**Restart only when facts go stale, not when config changes.** Completion records
carry the *step's version*. If a step's semantics change (new version), its old outputs
are invalid → re-run that step only. That's the entire restart policy — rare and
surgical, instead of "flow changed, start over."

**Answering "entire machine state vs step ID":**
- Entire machine state: overkill — serializes config into user records; every config
  change becomes a data migration.
- Step ID alone: too fragile — it's precisely the failure modes Benjie spotted, and it
  discards the outputs.
- Completed-set + outputs + version: the small, correct version of "the whole machine
  state" — you store the machine's *facts*, not the machine.

**History/event log:** keep one (append-only, step_completed events) — but for
analytics, debugging, and ops visibility. Routing never depends on it; "last completed
step" is derivable. History is a diagnostic, not a routing input.

## Open for Benjie

- Does "derive position, store facts" feel right, or does he want stored position with
  explicit migration? (Trade-off: derivation is stateless and config-change-proof;
  stored position is simpler to read but needs migration logic.)
- Pin config version at entry — agree? (Seems necessary for clean experiments.)
- Restart policy: re-run only stale-version steps — agree, or would he rather force
  restart beyond a config-version boundary?
