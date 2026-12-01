# 3. Execution Strategy

## First question: how is the funnel wired?

Not "how do we move the step." If the funnel is a router over decoupled steps, moving Flinks earlier is a config change. If it's a chain of pages that each assume what came before, it's a refactor - and that's where the delivery risk lives. I'd want to know this before we commit to anything, and I'd say so plainly, because it's the difference between a low-risk experiment and a brittle one.

## Target architecture: the funnel as orchestration

- Each step is a self-contained component that declares what data it requires, what it produces, and its completion criteria. Steps never know their neighbours.
- A router resolves "what's next" from server-side state plus a **step-order configuration** served remotely. Moving Flinks to step 3 becomes new config, not a refactor of six steps.
- Config-driven order means the position A/B test, graduated rollout, and instant rollback are all the same mechanism. If Flinks has a bad day, we flip routing back to the current funnel in one config change.
- This pays off beyond this experiment. Funnels are where we iterate and experiment the most - building the funnel so we can change it easily is something I'd want regardless of how this initiative lands.

## State: store facts, derive position

- Server-side state is the source of truth (needed for cross-device resume and reminder emails); client-side storage covers instant resume on the same device.
- We store what the user has completed and what each step produced, pinned to the config version they started under. Position is derived, never stored - so config changes don't strand anyone mid-flow.
- Users belong to the funnel version they started; version changes affect new entrants only. Old versions keep serving their cohort until it drains, with an explicit restart path (and auto-fill of anything we still hold) for stragglers.
- Detail in `appendix-a-funnel-state.md`.

**An important nuance on priorities:** I'd defer the resume _feature_ if it doesn't exist yet, but not the state _schema_. Locking down the server-side contract is an early priority - it's cheapest to get right before multiple consumers depend on it, and it unblocks ops visibility, notifications, and the delayed-response design later.

## Build order

1. **Instrumentation first.** If not already present, analytics for each step and Flinks error telemetry. No behaviour changes, we just want a reliable baseline.
2. **Orchestration refactor, dark.** The new routing ships behind a flag with identical order. The risky structural change lands with zero user impact. Never ship a structural change and a behaviour change in the same release.
3. **Backtest plumbing.** Background re-scoring using data already collected at step 7. Validates the data lift before any customer feels friction.
4. **Position A/B in a limited market.** Config-driven, guardrails armed.
5. **Staged rollout** behind the same config.

Each piece ships independently and is valuable alone. A slip in one doesn't sink the rest - that's the answer to delivery risk.

## Testing

- Contract tests per step: declared inputs and outputs enforced in CI.
- Journey tests run over config matrices, not hardcoded paths.
- Flinks' sandbox lets us inject every documented error case - MFA failure, institution maintenance, deactivated account - in automated end-to-end tests.
- A working prototype of this architecture (modular steps, config-driven order, state resume) is in `../demo/`.

## Coordination

- **Back-end engineering:** closely embedded. Joint planning, same standups, no throw-over-the-wall handoffs. We co-author the schema for anything the server provides - the state contract above all.
- **Product, Risk, Compliance:** via the decision map - every open decision has a named owner (fallback policy, retention claim, the APR promise, experiment thresholds). I surface technical information to those decisions; they own the calls.
- **Operations:** we provide a runbook - how to disable the flag or experiment during an outage or any other issue. Support agents need to see a user's funnel state, and critically, which version of the funnel / experiment arm they're in. Knowledge base gets one new addition: "we use this data to get you an offer that's a better fit." And we tell ops when the experiment launches and what users will see.
- **Flinks (external partner):** an existing relationship, and I assume reliable partners. I expect open communication with their team, and I'd own raising issues and questions - accessibility findings from the manual pass, for example - and following up until resolved.
