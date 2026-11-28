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

## Assistant's position — REVISED after Benjie's pushback (2026-11-28)

**Benjie's correction (correct):** the "derive under whatever config exists today" framing
treats the funnel as a bag of independent steps. It isn't — steps have *dependencies*
(the offer requires bureau + cash-flow; later steps require the personal info collected
at entry), the user consented to a *specific* journey (the "why we ask" disclosure
describes that flow — fluid re-routing could taint consent), and an experiment arm must
stay pure for cohort integrity. Fluid re-routing of returning users is a bug, not a
feature.

**Revised model: users belong to the funnel version they started; version changes
affect new entrants only.**
1. **Pin config version at entry** — ideally resolve and pin the actual config
   *content*, so superseded versions keep serving until their cohort drains (the way
   experimentation platforms treat flag cohorts).
2. **Derive position only within the pinned version**, and make derivation
   *dependency-aware*: a step is eligible only when its declared required inputs are
   satisfied by the completed-set (`nextStep(config, completed, outputs)` returns the
   first *eligible* incomplete step in order — not merely the first incomplete one).
   The "steps declare inputs" contract is what makes this sound.
3. **"Changed beyond recognition" is a policy decision, not router behavior.** Sunset a
   version with a drain period — the window in which the old version keeps serving
   in-flight users (new entrants get the new version) until they complete or the window
   closes, at which point stragglers get the explicit restart/migration policy. Length
   is tied to the funnel's natural completion time; resume capability extends the tail.
   Owned by product/compliance, executed deliberately, and rare.
   - **Restart UX (Benjie, 2026-11-28):** a returning user who must restart gets an
     explicit, friendly explanation — *"Welcome back! Our process has changed since you
     started with us, and we may need you to provide some information again."* — and we
     **auto-fill every step whose data we still hold and that's still valid** (e.g., IDV
     already completed carries over), so the restart costs them only the genuinely new
     steps. Worst case in his example: bank connection is now required earlier, offers
     without the full data set are no longer supported, and only that step (plus
     dependents) must be redone.
4. **Store, unchanged from before:** completed-set + outputs + version pins. The event
   log stays a diagnostic, not a routing input.

**What this concedes:** no platform-level fluidity; a user mid-flight is structurally
unaware of config evolution. **What it keeps:** position never stored (still derived
within-version), stale *step semantics* still handled by step-versioned outputs
(re-run only what actually changed), and "which version is this user on" remains a
trivial query for support agents and experiment analysis.

**State machine verdict, refined:** the model still earns its keep — but the machine a
user is in is *their version's* machine, not the platform's current one.

## Open for Benjie

- Does "derive position, store facts" feel right, or does he want stored position with
  explicit migration? (Trade-off: derivation is stateless and config-change-proof;
  stored position is simpler to read but needs migration logic.)
- Pin config version at entry — agree? (Seems necessary for clean experiments.)
- Restart policy: re-run only stale-version steps — agree, or would he rather force
  restart beyond a config-version boundary?
