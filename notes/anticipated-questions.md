# Anticipated Questions — Rehearsal Bank

> Drafted by the assistant 2026-11-29 for tomorrow's discussion. Answers are in my
> voice; Benjie should rewrite any that don't sound like him. Grouped by likelihood of
> coming up, not by section. The point of each answer is to show judgment, not to be
> complete — every answer should be deliverable in 30–60 seconds, with depth available
> if they follow up.

## The hard ones (most likely, most dangerous)

**"Why not just let users upload their statements manually? It's the obvious fallback."**
It was my first instinct too — I did exactly that for my mortgage. But in my
ID-verification work, uploaded documents were consistently the fraud vector versus live
capture, and AI-generated forgeries are getting cheap. So I'd rather route to a
bureau-only offer: the customer still gets something, and we don't open a fraud channel
to save a funnel step. That said — it's a risk-team decision; my job is to make sure
they make it with the trade-off visible.

**"What if Flinks is down during the experiment?"**
Three layers. In-product: their error codes map to retry and save-and-resume paths, and
their status page shows per-institution degradation so we'd know quickly. Operationally:
a kill-switch in config flips routing back to the current flow, and ops has a runbook so
they can do it without us. Analytically: we monitor Flinks error rates as a first-class
experiment metric, and a breach is a stop condition — a third-party outage shouldn't
contaminate the read either way.

**"What would make you stop the experiment?"**
Two explicit stop conditions: Flinks error rates breach threshold, or net conversion
loss exceeds the break-even number. And one distinction I care about: dropping out at
the explanation screen versus the connection step tells us different things. Drop-off on
the explanation screen is an *adjust* signal — we fix the positioning. Drop-off at the
credential step beyond break-even is a *stop* signal.

**"What would you change about your own recommendation?"**
The condition is the weakest point — it's a real constraint, and if the org won't fund
the modular funnel, my "yes" gets riskier. I still say yes in that case, but I say it
with the risk named out loud. If I'm honest, that's the part of my recommendation I'd
most expect to be negotiated.

**"Isn't shadow mode just asking for permission to do nothing?"**
No — it's the cheapest possible falsification of the core assumption. The current flow
already collects the data post-offer; re-scoring in the background costs almost nothing
and zero customer impact. If it shows no lift, we've saved the entire initiative's
budget. If it shows lift, we have evidence on our own customers before we ask anyone
for their bank credentials. That's not stalling; that's sequencing.

## Customer experience

**"Won't people just abandon at the bank-connection step?"**
Some will — I predict a drop, and that's priced into the experiment design. FCAC's own
research says 52% of Canadians wouldn't participate in open banking, and the regulator
has warned against credential sharing. So the skepticism is a national default, and
the screen before the connection exists because of it: plain-language why, what we do
with the data, retention, no pressure mechanics. We measure drop-off at that step
specifically, separated from end-to-end net conversion.

**"How do you handle the latency of cash-flow analysis?"**
We don't have a published SLA from Flinks, so I'd measure the real distribution first
and design for variability: a "we're processing your options" state with a leave-open
or we'll-email-you path. That leans on the same server-side state and notification
infrastructure as resume.

**"What about people who can't connect — credit unions, no online banking, joint accounts?"**
Route them to a bureau-only offer rather than a dead-end. The principle: failure of a
step should never be failure of the application.

**"Someone connects, then gets declined. Isn't that a terrible experience?"**
Yes — which is why the bureau pre-check runs first. Nobody connects their bank unless
there's a realistic chance of an offer. The sequencing matters: cheap, low-sensitivity
checks filter before the expensive, high-sensitivity ask.

## Technical

**"How do you run the experiment safely with people mid-funnel?"**
Version pinning. An applicant pins to a funnel version at entry and finishes that
version; config changes only affect new applicants. That protects consent — the "why we
ask" disclosure describes a specific journey — and keeps cohorts pure. If we ever
sunset a version, returning users get a welcome-back message and auto-fill of
everything still valid.

**"Why not just store the user's current step server-side?"**
Because position isn't a fact, it's a derivation. Storing "step 5 of 8" breaks the
moment the config changes. Storing the completed-set plus outputs survives reordering
and lets position always be computed. The only thing we version is the steps themselves
— if a step's semantics change, its old outputs are invalid and it re-runs.

**"What did you build for this?"**
A small React prototype: two JSON flow configs, derived position, resume across page
reload, version pinning, and a forced sunset with the welcome-back + auto-fill flow.
It's a few hundred lines — deliberately minimal. The point is the mechanics are simple
if the architecture is right, and painful if it isn't.

**"How would you handle the PII in funnel state?"**
Server-authoritative state; the client holds an opaque token. Resume requires
re-authentication — the reminder email doubles as the re-auth channel. Flinks data
comes from their API server-side keyed by loginId, never trusted from the browser.
Iframe events get origin validation. Analytics are step-level events only, never field
values. And abandoned applications expire on a retention TTL — which is also the
privacy promise.

## Business & measurement

**"How much conversion loss is acceptable?"**
I'd want data/commercial to own that number — it's a business judgment. What I can
contribute is the break-even structure: a roughly 0.1-point improvement in loss rate
on funded volume pays for about a point of funnel drop at typical loan sizes. The bar
for the data to clear is low — which is why shadow mode is such a cheap first test.

**"How long until you know if it worked?"**
Staged. Funnel metrics in 4–8 weeks, spanning at least one payday cycle — loan demand
is that seasonal. Risk guardrails at 90 days: first-payment default, early delinquency,
approval mix. A defensible success call at about 12 months on vintage curves. Repeat
rate and LTV at 12–24 months as rolling cohort tracking, not a stop condition.

**"What if the treatment cohort performs worse but converts better?"**
Then the data is selecting worse borrowers and converting more of them — that's exactly
what the guardrails are for. Approval/APR mix is a metric precisely because a treatment
that shifts *who* gets approved moves twelve-month loss even at equal per-borrower risk.

## Leadership & process

**"Risk wants this, Product is worried about conversion. Who's right?"**
Both, potentially — and that's the point of decomposing it. Shadow mode tells us if
Risk's premise is true without costing Product anything. The position A/B tells us if
Product's fear is real without changing underwriting. Most stakeholder conflicts
collapse when you separate what they're each actually claiming. And if they still
conflict, my job is to make both positions legible, not to pick a winner.

**"What do you do when a decision you need isn't getting made?"**
Make it cheap to make: with AI, detailed implementation plans for both directions cost
almost nothing, so the meeting is about choosing, not imagining. Then assign an owner,
a deadline, and a default. And make the cost of *not* deciding visible — most
"unresolved decisions" are just unassigned questions.

**"This is a front-end role. Why are you talking about underwriting?"**
Because the offer screen renders decisions the customer has to trust, and my job is to
make sure the promise the UI makes is one the data can keep. I don't set underwriting
policy — but I do own whether "Guaranteed APR" is an honest sentence.

## AI usage

**"How much of this is you versus the AI?"**
The judgment is mine — the recommendation and its condition, the CX positions, the
fraud call from my ID-verification experience, the leadership stance. AI did research,
critique, and synthesis — and got several things wrong that I corrected, like an
over-fluid routing design I replaced with version pinning. The git history is the
audit trail, and there's a written inventory of exactly what did what.

## If they ask something I don't know

Stay honest: "I don't know — here's how I'd find out" beats bluffing. The validate-first
list is the honest inventory of what I don't know yet: how the funnel is built today,
whether a fallback exists, whether the retention claim is true, the break-even values.
Saying so is the answer, not a weakness.
