# CX Framing: Trust & Cognitive Accessibility at the Bank-Connection Step

> Benjie's position (2026-11-26), expanded with WAI/COGA persona research. This is
> material for the CX & Technical Tradeoffs section and the discussion bank.

## The trust asymmetry (Benjie's core point)

- **Today (step 7):** the customer has already accepted a guaranteed offer. Trust is
  assumed; handing over bank credentials feels like a formality on the way to money.
- **Future (step 3):** the customer is still *assessing* Fig. They haven't decided
  anything, and we're asking for the most sensitive credential class they own — before
  they've seen a single reason to trust us. This is the single biggest CX risk of the
  move, and it's where the FCAC numbers bite (52% of Canadians unwilling to participate
  in open banking — `notes/tradeoff-research.md` §2).
- **So the step immediately before Flinks becomes the most important screen in the
  funnel.** It has to *earn* the ask.

## Benjie's position on that screen

- A really clear step right before the connection, in very accessible language:
  **why** we need this, **what we do with it**, and **how we protect the user**.
- If we discard the data after making the offer (or after a retention window), say so —
  prominently. That's a trust *asset*, not fine print.
- Privacy and security policy links open in a **new tab** so the user never loses their
  spot in the flow.
- The user must not feel rushed or pressured — no countdowns, no scarcity patterns.
- This screen is also where the **cognitive** side of accessibility design matters, not
  just "can a screen reader use it."

## Persona grounding (sources Benjie cited)

[WAI Stories of Web Users](https://www.w3.org/WAI/people-use-web/user-stories/) and
[COGA "Making Content Usable"](https://www.w3.org/TR/coga-usable/#persona) (note:
WCAG/COGA personas were renamed in the current drafts — the closest current analogues to
"Stefan" are **Yuki**, a yoga teacher with AD(H)D, and **Tal**, a student with dyslexia;
**Sophie** in the WAI stories has Down syndrome). Personas most relevant to this step:

- **Sophie (WAI)** — Down syndrome; struggles with acronyms, abbreviations, unfamiliar
  words → plain language, no jargon ("bureau," "underwriting," "NSF" never surface).
- **Yuki (COGA)** — ADHD; loses focus mid-task, can't extract key points from dense text
  → short chunks, one idea per block, visible progress, easy reorientation.
- **Tal (COGA)** — dyslexia; overlooks important information, needs unambiguous buttons
  → clear primary actions, generous spacing, instructions that don't disappear.
- **Gopal (COGA)** — dementia; can't recognize non-standard icons → conventional,
  labeled iconography only.
- **Maria (COGA)** — memory loss; can't remember what was entered in a previous step →
  don't rely on memory across the flow.

COGA objectives that map directly onto this screen: clear purpose; clear language; help
users focus; **processes must not rely on memory**; provide help and support.

## Design suggestions for the "why" screen

1. **Layered disclosure, three layers.** Headline promise in one sentence ("This helps
   us give you an accurate, guaranteed rate — it takes about two minutes"), then three
   short scannable blocks — *Why we ask* / *What we can see* / *How you're protected* —
   then expandable detail for those who want it. Never one wall of legal text.
2. **The retention promise as the headline trust line.** e.g. "We only use this to make
   your offer. If you don't proceed, we delete it within X days." (Must be verified with
   compliance/data teams that it's true — add to validate list.) Benjie: this is
   something he'd really want to highlight.
3. **Plain language, grade 6–8 reading level.** Short sentences, active voice, "we/you,"
   no internal jargon, numbers written out. Test readability, not just correctness.
4. **One idea per chunk, ample white space, clear visual grouping** (COGA: borders and
   shading to group). Generous line height; don't fear a taller page — scrolling beats
   density for this audience.
5. **Conventional, labeled iconography** — padlock, bank building, "eye-off" for "we
   can't move money." Icons reinforce text, never replace it (Gopal).
6. **Policy links open in a new tab, visibly annotated** ("opens in new tab") — Benjie's
   requirement; also a WCAG-adjacent courtesy for orientation.
7. **No pressure mechanics.** No timers, no "only X left." A visible **"Save and finish
   later"** that actually works (server-side state — `notes/execution-architecture.md`),
   and a graceful back path.
8. **Design for low attention budgets — the "temporarily disabled" user.** Stressed,
   tired, hungry, new-parent-at-3am: all the above serves them too. This is the
   curb-cut argument: cognitive accessibility improvements lift completion for *every*
   applicant in a high-stakes financial moment. Good line for the interview: *"Our
   average applicant isn't disabled, but our average applicant on a bad day benefits
   from the same design."*
9. **Don't rely on memory inside the flow (COGA Objective 6 → Benjie's friction
   points).** Allow password-manager paste (never block paste), generous session
   timeouts, and repeat a one-line "why" reminder on/above the iframe itself — the
   iframe is a context switch, and context switches are where memory-load users fall
   off.
10. **Test with real users, including people with cognitive disabilities** — COGA's own
    guidance; even 3–5 sessions would catch the "wall of text" failure mode
    immediately.

## Validate / learn

- Is the retention claim ("we delete it if you don't proceed") true? What's the actual
  data lifecycle? (Compliance + data teams.)
- What does the current "why we ask" copy look like? (Benjie asked this earlier.)
- Legal review of the layered explanation as consent-adjacent disclosure under PIPEDA /
  the incoming Consumer-Driven Banking Act.
