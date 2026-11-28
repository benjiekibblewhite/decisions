# Case Study Response — Moving Bank Connection Earlier

_Benjie — Senior Front-End Engineer case study, November 2026. Prepared with AI, per
the brief; what's mine is noted in §6._

## 1. Recommendation

- **Yes, pursue it** — with one condition. Moving Flinks before the offer makes the
  "Guaranteed APR" promise more honest and enables cash-flow-informed pricing and
  fraud checks (account ownership) at decision time.
- **The condition is the foundation, not the feature:** a modular, config-driven funnel
  and server-side state. Funnels are where we iterate fastest, so I'd want this
  architecture anyway. If it's missing, build it first; if the org won't fund that, we
  can still ship — but I'd flag the delivery risk and say plainly that it makes me
  nervous about the initiative's future.
- **Validate before broader rollout:** (1) shadow mode — re-score recent approved
  applicants with cash-flow data in the background, change nothing, and see if the data
  actually buys better decisions; the current flow already collects this data, so we can
  start now at zero customer impact; (2) how the funnel is built today; (3) whether a
  fallback path exists; (4) whether our data-retention claim is true; (5) Cash Flow
  Preview latency; (6) break-even thresholds from data/commercial.

## 2. Customer Experience & Technical Tradeoffs

- **The step is relocated, not added — but the trust dynamic changes.** Today users see
  a guaranteed offer before we ask for anything; in the new flow we ask for the most
  sensitive credential they own while they're still assessing us. The screen before the
  connection is therefore the most important screen in the funnel: plain-language why /
  what we do with the data / how we protect them, policy links in new tabs, no pressure
  mechanics, save-and-finish-later.
- **States I'd own:** loading (variable-latency "we're processing your options — leave
  this open or we'll notify you"), connection failure (map Flinks error codes to retry /
  resume paths; no dead-ends), incomplete data or unsupported institutions (route to an
  offer without cash-flow data — I'd avoid manual statement upload: in my ID-verification
  experience, uploaded documents are far more fraud-prone than live capture, and
  AI-falsified statements make this worse), and decline-after-connection (run the bureau
  pre-check first so nobody connects for nothing).
- **Accessibility is mostly cognitive, not just screen readers** (W3C/COGA personas:
  Down syndrome, ADHD, dyslexia — plus temporarily impaired users: stressed, tired,
  new parents). We own everything around the iframe — title, focus handoff, surrounding
  copy. I'd run a hands-on audit of the widget interior and raise findings to Flinks,
  who are actively shipping a11y fixes.

## 3. Execution Strategy

- **Order of work:** instrumentation → server-side state schema (co-authored with
  back-end, early priority) → modular config-driven funnel shipped dark → shadow-mode
  plumbing → position A/B in a limited market → staged rollout by config. **Defer:**
  resume UX, any custom-API direction, anything past Cash Flow Preview v1.
- **Safe to test:** applicants pin to a funnel version at entry (in-flight users finish
  what they started — consent and cohort purity), config kill-switch for instant
  rollback, and a runbook for operations — how to disable the flag or experiment in an
  outage. That runbook is our interface with ops.
- **Coordination:** joint planning and standups with back-end. Product/Risk/Compliance
  via a decision map — each unresolved decision gets an owner, a deadline, and a default.
  Flinks is our external partner: I'd own raising issues to their team and following up
  to resolution. Support agents must be able to see a user's funnel state *and* which
  experiment arm they're on.

## 4. Success Criteria

- **Monitor:** drop-off at the bank-link step specifically, end-to-end *net* conversion
  (the step is relocated, so step-level drop-off overstates the cost), Flinks error
  rates and uptime, time-to-fund; later, first-payment default and vintage curves vs
  control (defensible read at ~12 months).
- **Too much friction** = net conversion loss beyond the break-even number agreed with
  data/commercial. They own the values; we own measuring against them.
- **Continue/adjust/stop:** stop on error-rate breach (kill-switch back to the current
  flow); stop on conversion loss beyond break-even; continue otherwise; adjust when
  close — e.g., if drop-off concentrates on the *explanation* step, iterate the benefit
  positioning, not the step's existence.

## 5. Leadership & Alignment

- **I'm an equal participant.** I dig into *why* each stakeholder's priority matters
  with open questions, and I surface technical information even when it favours someone
  else's position — part of the job is making holistic decisions possible.
- **For unresolved decisions** (fallback policy, retention claim, thresholds): make them
  cheap to decide. With AI, detailed implementation plans for both directions are nearly
  free, so the team spends its energy on the choice — then assign an owner, a deadline,
  and a default. I'd also make the cost of *not* deciding visible.

## 6. AI Usage

- I prepared with AI throughout: cited research briefings, critique of my initial
  reactions, accessibility analysis of Flinks' demo markup, the funnel-state design, and
  a working React prototype demonstrating the modular funnel, state resumption, version
  pinning and restart UX. Everything lives in a git repo as an audit trail.
- **The judgment is mine:** the recommendation and its condition, the CX stance, the
  fraud-driven fallback decision from my ID-verification experience, the leadership
  approach — and the corrections I made to the AI's proposals, e.g. rejecting its
  fluid-reordering design in favour of version pinning. AI got facts wrong several
  times; the record shows each correction.
- **Going forward I'd use it for** parallel implementation plans, consent-copy variants,
  test matrices over funnel configs, and a11y test support — with verification staying
  human.

---

_Backup artifacts (available on request): research briefings with sources, decision map,
funnel-state design notes, and the React demo._
