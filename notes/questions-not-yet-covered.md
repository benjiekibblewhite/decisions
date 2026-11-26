# Questions Not Yet Covered

> Assistant-generated gap review of `case-study.md` (2026-11-26), while Benjie is away.
> Excludes the final recommendation stance and the AI Usage section, per his instruction.
> These are prompts for Benjie to consider — not positions.

## 1. Data staleness between connection and funding *(the biggest uncovered one)*

The connection now happens *weeks* before booking. Cash-flow data is a snapshot; by
final decision + funding (steps 8–9) the applicant's situation may have changed. Open
questions: do we **refresh the data at booking** (Flinks has a documented Reconnect
flow, and the changelog ships `resumeSelectedAccounts` for exactly this)? Is there a
staleness threshold beyond which re-verification is required? This is a real state to
design ("your connection has expired, we need to re-confirm") and a genuine risk to the
*precision* argument — worth raising in CX or Success Criteria.

## 2. External development partners

The brief explicitly says internal teams **and external partners** will be involved, and
section 3 asks how we'd coordinate with them. Not yet covered anywhere. Worth a position:
how work gets partitioned, code review/security onboarding for external contributors,
definition-of-done parity, who owns what after handover.

## 3. Account ownership / fraud check

Connecting a bank account early lets us verify the account actually **belongs to the
applicant** (Flinks FieldMatch exists for exactly this — and their changelog keeps
improving it). Mule/third-party accounts are a fraud vector. One line in the response —
"we'd verify account-holder name match before the offer, which we *can't* do as cleanly
today" — turns the move into a fraud win, not just a precision win.

## 4. Mobile vs desktop

The Flinks demo runs `desktopLayout=true`; we have no position on the mobile journey
(mobile browser, webview, future RN app given AsyncStorage came up). Mobile is where
2FA friction is worst (bank app switching). At minimum: a sentence on how the step
behaves on mobile and how we measure it separately.

## 5. French / Quebec

FR came up only in the a11y validation plan. But Quebec language obligations (Bill 96)
plus the "limited market first" rollout choice interact: *which* market we pilot in
changes the language and consent-copy requirements. Worth one line in Execution Strategy
(the pilot market choice is itself a stakeholder question — see decision map #8's
neighbourhood).

## 6. "Counter" offers

The current prequal produces Approve / **Counter** / Decline. In the new flow the counter
also becomes cash-flow-informed. We haven't thought about the counter-offer UX at all —
it's arguably where precision pricing shows the customer the *benefit* of the data
("because you connected, your rate improved"). A missed opportunity to make the friction
feel worth it.

## 7. PII in the resume/funnel state we want to build

Our server-side state (for cross-device resume + reminder emails) stores in-progress
applicant data — which is itself PII with retention obligations. The privacy promise
("we delete it if you don't proceed") and the architecture choice interact. Small point,
but it connects section 2 (states), section 3 (architecture) and compliance neatly.

## 8. Defer list (explicitly)

Section 3 asks "what would you build or investigate first, and what would you **defer**?"
We have a strong build-first list but no named deferrals. Natural candidates: custom API
direction (ruled out), white-labelling/Flinks styling beyond defaults, mobile app
support, anything past the initial Cash Flow Preview v1. Naming deferrals is free points
for "practical prioritization."

## What this changes

Nothing structural — the six-section skeleton holds. But #1 (staleness/refresh) is the
one I'd most want an answer for before drafting `response.md`; it's the kind of
follow-up a sharp interviewer will ask, and it touches CX, execution, *and* success
criteria at once.
