# Benjie's Reactions to AI Commentary

> **Attribution:** Benjie's own reactions, given 2026-11-26, responding point-by-point to
> `notes/ai-commentary.md`. Recorded as given; the assistant's responses follow in
> conversation and in `notes/execution-architecture.md`.

1. **Relocation-not-addition:** Yes — good point to remember.
2. **Break-even/unit economics:** Less central to the front-end deliverable. Assume
   data/commercial stakeholders define success metrics and the business rationale; our
   job is to determine what we need to validate before committing, reduce risk, and
   manage the customer experience. The research is still useful to demonstrate business
   understanding is part of my thinking.
3. **Shadow mode:** Asked for a fuller explanation (see assistant's reply). Strong
   personal approval for *clean* experiments — has often pushed back on experiments that
   change too many things. Draft hypothesis: *"Improving underwriting precision by
   gaining cash-flow data before we make an offer is worth the increased friction of
   moving the bank account connection step to earlier in the funnel."* — wants
   refinement; this should be an anchor.
4. **Flinks failure / fallback:** Really important. Add to the list of things to learn
   or validate: What happens on a Flinks failure? Is there a fallback? Can customers come
   back later and jump straight to this step? Would want persistent server-side funnel
   state.
5. **Flinks a11y:** Will do more manual investigation — ideally there's a demo to
   assess personally.
6. **Consent/"why" copy:** Agreed. Fig likely already has something explaining why this
   matters; want to know what it looks like.
7. **AI parallel-plans:** Correct that cost isn't nil but it's small — could spin up two
   agents to produce detailed implementation plans for two build approaches within
   minutes. Decision-forcing mechanisms matter, and so does being able to make a
   recommendation either way. When stakeholders are unsure, part of the job is
   surfacing information that helps them decide. Be direct and clear — an equal
   participant even if final decision-making isn't mine.

## Missing-entirely section

- Recommendation: still not deciding yet.
- Placement options: no flexibility — the proposal fixes where the step goes (see
  `notes/user-flows.md`).
- "Bureau" information: we know the data buys cash flow + bureau, but what does "bureau"
  actually mean here?

## Additional thought: what are the detractors worried about?

From the case study's stakeholder map: customer friction (covered — core thing to
measure), implementation complexity (real, but manageable — depends on how the funnel is
constructed), operational impacts, and **delivery risk** — very valid. Depending on how
coupled things are, delivering on time could be a concern. Would want to know how
flexibly the funnel is built: how do we manage which step to show? How tightly coupled
is one step to the previous one?

**Spend real time on this — it's part of execution strategy.** Ideal: a funnel with a
lot of flexibility in which step shows in which order, even managed by remote config
changeable for A/B experiments.
