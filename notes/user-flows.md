# Fig Loan Journey — Where We're Moving Flinks

> Source: `assets/user_flow.png` (extracted from the case-study materials). Mermaid
> transcriptions below preserve the diagram's structure.

**The change in one line:** TODAY: Offer → Flinks → Decision. FUTURE: Flinks → Offer → Decision.
**Stated goal:** more precise offers, better risk selection, smarter upfront decisions.

## Current Flow (Flinks happens later)

```mermaid
flowchart TD
    subgraph PREQUAL["PREQUAL"]
        A1["1 Start Prequalification<br/>(personal info, soft check)"]
        A2["2 Fig Pulls Bureau Data<br/>(soft pull to estimate eligibility)"]
        A3["3 Prequal Result<br/>(Approve / Counter / Decline)"]
        A4["4 Guaranteed APR Offer<br/>(based on bureau only)"]
        A1 --> A2 --> A3 --> A4
    end
    subgraph LOS["FIG LOS (if approved)"]
        B1["5 Begin LOS / Application"]
        B2["6 Identity Verification (Onfido)<br/>KYC / Document / Liveness"]
        B3["7 🏦 Flinks Bank Connection<br/>(user connects bank account)"]
        B4["8 Cash Flow Underwriting<br/>(analyze transactions & income)"]
        B5["9 Final Decision + Booking<br/>Verify → Authorize → Fund"]
        B1 --> B2 --> B3 --> B4 --> B5
    end
    A4 --> B1
```

**Note:** the offer was already shown before Flinks.

## Future Flow (Flinks moved earlier)

```mermaid
flowchart TD
    subgraph PREQUAL["PREQUAL"]
        A1["1 Start Prequalification<br/>(personal info, soft check)"]
        A2["2 Fig Pulls Bureau Data<br/>(soft pull to estimate eligibility)"]
        A3["3 🏦 Flinks Bank Connection<br/>(user connects bank account)"]
        A4["4 Cash Flow Preview<br/>(instant / near-real-time data)"]
        A5["5 Guaranteed APR Offer<br/>(Bureau + Cash Flow)"]
        A1 --> A2 --> A3 --> A4 --> A5
    end
    subgraph LOS["FIG LOS (if offer accepted)"]
        B1["6 Begin LOS / Application<br/>(pre-filled with bank + bureau data)"]
        B2["7 Identity Verification (Onfido)<br/>KYC / Document / Liveness"]
        B3["8 Full Underwriting<br/>(Bureau + Cash Flow decisioning)"]
        B4["9 Final Decision + Booking<br/>Verify → Authorize → Fund"]
        B1 --> B2 --> B3 --> B4
    end
    A5 --> B1
```

**Note:** Flinks is completed before the offer.

## Key Observations for the Case Study

1. **Flinks is relocated, not added** — it exists in both flows (step 7 → step 3). Total
   friction is roughly conserved, but *where the user feels it* changes dramatically.
2. **The trust dynamic is the big change.** In the current flow, the customer sees a
   *guaranteed* APR offer before ever being asked to connect their bank. In the future
   flow, they must hand over bank credentials before seeing any offer at all. Benjie's
   "spooked customer" concern applies precisely to this seam.
3. **Real friction benefits exist too.** The future-flow LOS step is explicitly
   "pre-filled with bank + bureau data," and applicants who proceed never repeat the
   connection step. Faster time-to-offer-decision and no surprise ask later in the funnel.
4. **Declined users now connect their bank for nothing.** In the future flow, a user who
   is declined (or countered poorly) has already completed Flinks. In the current flow,
   declined users never touch it. Wasted friction + potential resentment — needs a
   mitigation story (e.g., use the bureau pre-check to filter before Flinks, or message
   why the connection still benefits them).
5. **"Cash Flow Preview" (step 4) is a new front-end surface** — instant/near-real-time
   data shown before the offer. Loading states, partial-data handling, and error UX for
   this step are front-end-owned and differentiation material.
6. **Two third-party verifications straddle the offer in the future flow** — Flinks
   (before) and Onfido (after). Both are external dependencies in the critical path;
   flakiness monitoring applies to both.
7. **The "Guaranteed" offer language matters.** With bureau-only data, Fig guarantees an
   APR it may have to re-price later at underwriting (steps 8→9 in the current flow —
   where declined-after-acceptance risk lives). Bureau + cash flow before the offer makes
   the guarantee safer for Fig. This is the strongest argument *for* the move: not just
   precision, but promise accuracy.

Legend from source: blue = prequal steps, purple = LOS steps, orange = Flinks (bank
connection), green = offer decision.
