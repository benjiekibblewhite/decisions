# Kibben's Raw Thoughts

> **Attribution:** These are Benjie's own thoughts, recorded as given on 2026-11-25 and
> organized under the six numbered sections from `case-study.md`. No AI commentary or
> additions — commentary happens separately, on request.

## 1. Recommendation

- The core question: is the trade-off worth it? Does underwriting precision and pricing
  accuracy — even though we might lose clients — make enough of a difference in the
  bottom line?
- How would we measure that? What information and research from the industry can we find?

## 2. CX & Technical Tradeoffs

- This will absolutely impact conversions. It might spook customers who don't fully trust
  us yet and don't understand why we need to do this. They might be wary of sharing their
  information and data like this before they've made a decision.
- It's also just plain friction. I now need to sign in to my bank account, and maybe I
  can't remember my password, and it's saved on a different device. Or I have to go get my
  phone to do 2FA, if it's not in my hand already.
- How will we explain to the user why we need them to connect their bank account? Coming
  back to that thing about trust, but also acknowledging that users Do. No. Read.
- Edge cases: if the tool from Flinks fails, do we block the user from proceeding? What is
  the risk there? Do we delay showing them offers? Do we direct towards support?
- Relying on a third-party service in a critical funnel like this is a risk. If their
  service has problems, is buggy, or is unstable, we want to measure that.
- **Todo:** Do an accessibility assessment of Flinks' UI. Flinks (https://www.flinks.com/)
  is the tool we use to integrate their banking information. We already use it in this
  scenario.

## 3. Execution Strategy

- We would absolutely want to A/B test this, first in a limited market, and then rolling
  out to larger groups, and compare versus control.
- We likely need to measure success also by following that cohort — are they more likely
  to repay on time? Do they become repeat customers? Do they report higher levels of
  satisfaction?
- Open question: I do not know the most appropriate timeline for measuring over-time
  success of the cohort versus control — research this in the industry.

## 4. Success Criteria

- What signals tell us a customer is likely to be one that performs better for the
  business? That's what we want to optimize for here, rather than raw conversions.
  (Also an open question for the team — may not get an answer before the interview.)
- On "how would we tell whether the change is creating too much friction": the answer is
  that we see a drop in conversions that is more negative than the expected gain from
  higher-quality conversions.
- We would also want to specifically note if the drop is on the step where users must
  link their bank account.
- Other signals: the flakiness of the connection — measure third-party stability, bugs,
  and instability.

## 5. Leadership & Alignment

- Re: different priorities — it's kind of a more general question. My practice usually is
  to dig into _why_ people have specific priorities. I find you can get very far by asking
  open, non-judgemental questions, getting to the root of why something is important, and
  then repeating the process with the person that has a conflicting priority. This really
  helps with communicating to BOTH parties about the disconnect, and collaboratively
  coming up with a solution that meets all needs, OR accepting trade-offs because one need
  is more important than another in that specific context.
- **(Added 2026-11-26)** I involve myself in those conversations as I can. I am an equal
  participant. Part of my job is to surface information to help people make holistic
  decisions. If there is a technical reason we might favour one stakeholder's position
  over another, and my information might help make an informed choice, my responsibility
  is to raise that in a clear way. Open question I'm working on: with unresolved
  technical or policy decisions, how can I help those decisions get made, and who do I
  need to follow up with?
- Re: unresolved technical or policy decisions — the nice thing is that it's much faster
  now to develop things. If, say, there is a policy decision that will affect how we build
  something, and it can go one of two ways, then we can use AI to develop detailed
  implementation plans for either direction. We can prepare in advance with little cost.
  It's easy then to feed in the final decision, update the implementation plan, and hit Go
  and build it relatively quickly once a decision has been made.

## 6. AI Usage

- The cost of exploring multiple possibilities is approaching nil. (See section 5 —
  parallel implementation plans for unresolved decisions.)

---

## Open Questions / Research List (from the thoughts above)

1. Industry research: underwriting precision/pricing accuracy vs. conversion loss —
   what do we know about the bottom-line trade-off?
2. What signals indicate a customer likely to perform better for the business?
   (Question for the team — may not get an answer before the interview.)
3. Industry norms: appropriate timeline for measuring long-term cohort outcomes
   (repayment, repeat business, satisfaction) vs. control.
4. Accessibility assessment of Flinks' UI (todo).
