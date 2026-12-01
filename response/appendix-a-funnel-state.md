# Appendix A - Funnel State Design Detail

The flow is linear - the requirement is reordering steps, not real branching. I initially wondered whether a state machine was overkill. My conclusion: it's a reliable model, and the transitions and side effects (like updating server-side state) are easy to reason about, so it earns its place. The interesting questions are in what we store and how we handle change.

## Store facts, derive position

The server stores:

- the set of completed steps and what each step produced,
- the config version the user started under.

Position is never stored - it's derived within the user's pinned version. A step is eligible only when its declared required inputs are satisfied by what's already completed, so derivation is dependency-aware, not just "first incomplete step."

Why derive instead of storing a step ID: config changes can't strand anyone. If a step moves position or disappears, we don't hold a stale pointer - we recompute from facts.

## Version pinning

Users belong to the funnel version they started; config changes affect new entrants only. Three reasons this matters:

- Steps have dependencies - the offer needs bureau and cash-flow data, later steps need the personal info collected at entry. Treating the funnel as a bag of independent steps breaks that.
- The user consented to a specific journey. The "why we ask" disclosure describes that flow; silently re-routing them could taint consent.
- An experiment arm must stay pure for cohort integrity.

## Version changes: the drain and the restart

When the config changes, the old version enters a **drain period** - the window in which it keeps serving in-flight users while new entrants get the new version. The length ties to the funnel's natural completion time. Users who return after the window closes get an explicit restart:

- A friendly notice: "Welcome back! Our process has changed since you started with us, and we may need you to provide some information again."
- Auto-fill every step whose data we still hold and that's still valid - completed ID verification carries over, for example - so the restart costs them only the genuinely new steps.
- Worst case: bank connection is now required earlier and offers without the full data set are no longer supported. Only that step, plus anything that depends on it, gets redone.

## What this means for the state machine

The machine a user is in is *their version's* machine, not the platform's current one. That keeps experiments clean, consent intact, and "which version is this user on" a trivial query for support agents and analysis.
