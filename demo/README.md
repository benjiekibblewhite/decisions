# Fig Funnel Demo

Minimal React (Vite) demo of the funnel architecture from
`../notes/funnel-state-design.md`. Built for the case-study discussion.

## Run it

```bash
cd demo
npm install
npm run dev
```

## What it demonstrates

1. **Config-driven step order** — `src/funnel/configs.ts` holds two flow versions
   (v1: Flinks late; v2: Flinks early). The engine derives everything from config;
   reordering is a config change, not a refactor.
2. **Derived position, stored facts** — the "server" (localStorage stand-in,
   `src/state/service.ts`) holds only the completed-set + outputs + the pinned
   config. `nextStepId` is computed, never stored (`src/funnel/engine.ts`).
   The session schema is typed in `src/types.ts` — `SessionState` is the contract
   the demo argues for.
3. **State resumption** — refresh the page mid-flow; the applicant resumes at the
   derived position. Same mechanism would power server-side resume + reminder
   emails in production.
4. **Version pinning** — change the platform version in the harness: in-flight
   users are unaffected; only *new* applicants get the new order. (Consent and
   cohort purity, per the design notes.)
5. **Sunset with restart UX** — the harness "Sunset" button forces an in-flight
   user onto the new version: they get the welcome-back notice, and only the
   completions still valid after the first divergent step are carried forward
   (in v1→v2, the bureau-only offer and everything after must be redone).
6. **Derived step output** — the Offer step renders "bureau only" vs
   "bureau + cash flow" depending on what exists in the completed-set when it is
   reached — the same component, no branching logic.

## Deliberately out of scope (per the case-study defer decisions)

- Real backend (the state service interface is the contract)
- Branching/state-machine library (linear flow, model without the machinery)
- Flinks iframe (simulated widget only)
