# 2. Customer Experience and Technical Tradeoffs

## The trust problem

Today, customers connect their bank account after they've accepted an offer. They've decided to move forward with us - trust is assumed, and the connection feels like a formality on the way to money.

The proposal moves that ask to before they've seen an offer. They're still assessing us, and we're asking for the most sensitive credentials they own - their bank username and password. That's the core of this change: we're requesting a high-trust action from people who haven't decided to trust us yet. FCAC research says 52% of Canadians wouldn't participate in open banking after hearing it described. We should expect some drop-off here, and design to earn as much of that trust back as we can.

That makes the screen immediately before the connection the most important screen in the funnel.

## The pre-connection screen

- One screen, in plain language, covering three things: **why** we need this, **what** we do with the data, and **how** we protect the user.
- Layered disclosure. A one-sentence headline ("This helps us give you an accurate, guaranteed rate - it takes about two minutes"), three short scannable blocks, then expandable detail for whoever wants it. Never a wall of legal text.
- If we discard the data when someone doesn't proceed, say so prominently. That's a trust asset, not fine print. (We need to confirm with compliance that the claim is true before we put it on the screen.)
- Privacy and security policy links open in a new tab, clearly labelled. The user never loses their place in the flow.
- No pressure mechanics. No countdowns, no scarcity patterns. A "save and finish later" that actually works. People need time to consider a request like this - let them take it.
- Grade 6-8 reading level, short chunks, one idea per block, ample white space. No internal jargon - "bureau," "underwriting," "NSF" never appear on this screen.
- Conventional, labelled iconography - padlock, bank building, "eye-off" for "we can't move money." Icons reinforce the text; they never replace it.

## Accessibility

Accessibility here is more than "can blind people use it."

**Language is part of accessibility.** How we word things matters as much as how the page is built. Plain language, grade 6-8 reading level. Short sentences, active voice, "we" and "you." Numbers written out. No acronyms or internal terms - Sophie shouldn't have to decode "bureau" or "underwriting" to understand what we're asking of her. And we test readability, not just correctness - a screen can be factually accurate and still inaccessible.

The WCAG/COGA personas are a useful frame for this screen specifically: Sophie has Down syndrome and struggles with jargon. Yuki has ADHD and loses the thread in dense text. Tal has dyslexia and needs unambiguous buttons. Gopal has dementia and can't recognize non-standard icons. Maria has memory loss - so the flow shouldn't rely on her remembering what she entered two steps ago.

Designing for them helps everyone, including the temporarily disabled: stressed, tired, hungry, the parent of a newborn at 3am. Our average applicant isn't disabled, but our average applicant on a bad day benefits from the same design.

Concrete side of that: allow password-manager paste (never block it), generous timeouts, a one-line "why" reminder repeated above the iframe itself - the iframe is a context switch, and context switches are where people fall off.

**What we own vs what Flinks owns.** Everything inside the iframe is Flinks' UI; we can't restyle or remediate it. Everything outside - the explanation screen, the embed markup, the error and fallback paths - is ours and fully remediable. Our embedding contract: a descriptive `title` on the iframe, focus moved into the widget on entry and back into our flow on completion, a visible heading before the frame, and an accessible fallback path.

Flinks publishes no WCAG conformance claim, but their changelog shows active accessibility work inside the widget (screen-reader support on the credential screen shipped in October). That's promising. Before launch, I'll do a hands-on pass of the live widget - screen readers, keyboard-only, zoom, French locale - and raise anything I find to Flinks as vendor diligence. Raising those issues and following up on fixes is mine to own.

## States and edge cases

- **Loading / delayed response.** After a defined wait: "We're processing your options to give you the best offer. You can leave this screen open, or we'll send you an email when your offers are ready." This leans on the same server-side record and notification infrastructure as reminder emails.
- **Connection failure.** Flinks' error states (invalid login, retry later, MFA issues) become router-level outcomes, not dead ends. Retryable errors get a clear retry path. Otherwise we save their place and promise we can pick up where they left off.
- **Incomplete data / unsupported institution.** My first instinct was a manual upload of bank statements - it's a known pattern, I did it for my mortgage. But from my experience building ID verification: manually uploaded images were consistently more fraud-prone than live captures, and AI-generated statements are only getting easier to produce. So instead: route the user to an offer without cash-flow data. A less tailored offer, but they get something, and we keep a clean fraud posture. I'd want Risk's read on how falsifiable statements really are for us before reopening the upload option.
- **Flinks downtime.** Guardrails on error rates and uptime, and a kill switch: above a threshold we flip routing back to the current funnel and still show offers today. It's easier to get an already converted user to return than a new one.
- **Leaving and returning.** Users can walk away at any point - to think, to find a password saved on another device, to do 2FA elsewhere - and resume where they left off. Server-side state makes that work across devices.
