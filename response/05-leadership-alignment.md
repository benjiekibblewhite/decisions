# 5. Leadership and Alignment

## When stakeholders have different priorities

My practice is to dig into *why* people hold a priority. Open, non-judgemental questions get to the root of what matters to them. Then I do the same with the person holding the conflicting priority. That process alone resolves a surprising amount - and when it doesn't, it puts both sides in a position to come up with a solution that meets both needs, or to accept a trade-off consciously because one need matters more in this context.

I involve myself in these conversations as an equal participant, even when the final call isn't mine. Part of my job is to surface information that helps people make holistic decisions - including technical information that might favour someone else's position over my own. When stakeholders are unsure, even senior ones, being direct and clear about what I know is part of the job.

## When the desired experience depends on unresolved decisions

Three things:

- **Name who can answer.** Many "unresolved decisions" are really unassigned questions. For this initiative the map is: fallback policy belongs to Product + Risk + Compliance; the retention claim belongs to data lifecycle owners and legal; the APR promise belongs to Underwriting; experiment thresholds belong to data/commercial; funnel architecture investment belongs to engineering leadership and product. Once each question has an owner, it can be followed up on.
- **Make the decision cheap.** It's much faster to develop things now. If a policy decision can go one of two ways, we can use AI to produce detailed implementation plans for both directions in advance, at almost no cost. When the decision lands, we update the plan and go. The team spends its energy on the choice itself, not on speculating about consequences.
- **Make the cost of deferral visible.** Some decisions have clocks on them. The configurable-funnel investment is my escalation example: if we build this change onto a coupled funnel, we're carrying delivery risk into every future experiment. That's a prioritization conversation, not a technical one, and I'd push to have it explicitly.

The architecture helps here too. A config-driven funnel keeps both directions of a policy fork cheap - "block vs. route" on connection failure is a policy decision, and front-end can build whichever is decided without re-planning.
