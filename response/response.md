# Case Study Response - Moving Bank Account Connection Earlier

## Should we?  

**Yes** - but: 

- This step requires a high degree of trust from the user.
- And, it involves a high degree of friction. 
- Thus, moving it before the user has accepted an offer (implicitly trusting us) means it will likely result in users dropping at this step.
- I want to know before committing: Have we validated that the benefit for the business is worth a drop in conversions? At what point does the cost outweigh the benefit? If we have not validated this, I would want us to run that backtest before we invest in this experiment. 
- Then, we run an experiment with this change to see if we remain within safe bounds of conversion loss. 
- And: I want to make sure the funnel is flexible and resilient before we start making changes
- Also, we need to be mindful of how we present this step to users to encourage trust. 

## Strategy

- **Validate before building** - We already get a user's cashflow data after we have made them an offer. I would want to know: What analysis have we done to see how the offer the user received would change? If that same user received a different offer, have we modeled what the promised gain to the business would be? This will help us understand what level of conversion loss is acceptable, and will guide decisions to pause or stop the experiment. 
- **Trust** - Users connecting their bank account gives us access to a lot of sensitive information. Right now, users have already accepted an offer before we ask them to do this. We probably already explain why we need this data, but this change requires a more careful handling. We must explain, in clear language, in a cognitively accessible way: why we need this, what we will do with it, and how we will protect their data. 
- **Flexibility** - I don't know how the funnel is currently built, but the worst architecture for this would be one where each step is tightly-coupled to the one before. It's still possible to run this experiment in that case, but it could make the flow more brittle. If that is what we have, I would push to refactor so that the funnel is modular, and remotely configurable. One step, as much as possible, should not depend on a previous step. We should also be able to easily change the order of steps, or add new ones. This will help us run this experiment smoothly, but also enable us to run further experiments in the future. Important, as onboarding funnels are where we tend to experiment and iterate the most. 
- **Resumability** - It's important that a user can leave and come back at any time. A few reasons: they may want time to consider this request. They may not have their bank password saved on their current device. They may need a different device for 2FA. After the connection, we might experience a delay getting the data. We should store their funnel state on the server, so they can resume at any time, from any device. (We can build the funnel so that this can be a fast follow as well)
- **Measurement** - We need to measure where users drop off in the funnel, and watch
  this step closely. A few important nuances:
  - **Net conversion, not step drop-off.** The step is relocated, not added - some users who abandon here would have dropped later anyway.
  - **Guardrails on our third party.** Flinks error rates and uptime. If they have a bad day, our funnel shouldn't. Above a certain threshold during the experiment, we could fall back to the later-connection funnel, and still present users with offers today. If their stability is unacceptable, it might cause us to reconsider this change. It's easier to get an already converted user to return, than a new one.
  - **Follow the cohort.** The point of this change is better customers. Part of measuring the long-term success will also be observing the user behaviour over longer times (30-90 days). 
  - **Decision rules.** Stop if error rates breach the threshold. Stop if conversion loss exceeds the break-even number (that threshold is owned by data/commercial - we own measuring against it). Continue otherwise. Adjust when it's close: if users drop at the *explanation* step rather than the connection itself, the pitch is the problem, not the step - iterate on the benefit positioning.

## Working with others

- I am an equal participant in the decisions that affect what I build, even when the final call isn't mine. My job is to surface information that helps people make holistic decisions - including technical information that might favour someone else's position.
- When stakeholders have different priorities, I dig into why. Open, non-judgemental questions, asked the same way on both sides, usually get to a solution that meets both needs - or a trade-off we can accept consciously.
- When a decision is unresolved, I help make it cheap to decide. With AI, exploring both directions of a policy decision in detail costs almost nothing, so the team can spend its energy on the choice itself.

---

*The detail behind each section of the brief lives in this folder: `01-recommendation.md`, `02-customer-experience.md`, `03-execution-strategy.md`, `04-success-criteria.md`, `05-leadership-alignment.md`, `06-ai-usage.md`, plus the break-even model and appendices.*
