# 6. AI Usage

## How I used AI while preparing

I prepared in a running conversation with an AI coding assistant (Kimi Code, in VS Code), with everything it produced committed to a git repo - the history is the audit trail. It did four kinds of work:

- **Research briefings.** How Flinks' integration works, their accessibility posture, industry evidence on cash-flow underwriting (FinRegLab, NBER, BIS), Canadian friction stats (FCAC), cohort-measurement norms. Sources cited throughout; I checked the ones that mattered.
- **Analysis and critique.** It reviewed my initial reactions for holes, proposed the backtest decomposition of the experiment, drafted the funnel-state design, and audited my coverage of the brief's questions.
- **Synthesis and bookkeeping.** Transcribing the user-flow diagram, analyzing captured Flinks markup for accessibility, organizing my notes, maintaining the decision map, git housekeeping.
- **Prototypes.** A React demo of the modular, resumable funnel architecture, and an early slide deck I later dropped.

## What reflects my own judgment

Every position, ruling, and correction. Concretely: the recommendation itself and its conditions. The trust framing and the design of the pre-connection screen. The fraud insight that ruled out manual statement upload - that comes from my experience building ID verification, where uploaded images were far more fraud-prone than live captures. The decision to stay on Flinks' hosted widget. The continue/adjust/stop rules. The leadership stance. And the corrections to AI proposals - I rejected its fluid re-routing design in favour of version pinning, pushed resume down the priority list while keeping the state schema early, and renamed its "shadow mode" suggestion to what it actually is: a backtest.

Some substantive ideas originated with the AI and I adopted them after review, mostly around measurement: the backtest itself as the way to validate the data lift before any customer feels friction, the net-conversion framing (relocated, not added), the structure of the break-even model, and the staged measurement timeline (guardrails at 30-90 days, the defensible repayment read at about 12 months on vintage curves). I pressure-tested each one before taking it on - that's what review is for - but credit where it's due.

AI was wrong a few times in ways that mattered - it linked to a demo that doesn't exist, cited a persona that doesn't exist, and proposed a design I had to push back on. I caught each one because I checked. That's the job.

## How we can use AI building this for real

(Beyond just having the tool write the code)

- Parallel implementation plans for both directions of an unresolved policy decision - the cost of exploring multiple approaches is vastly decreased, so decide on evidence.
- Drafting variants of the consent/explanation copy and running readability checks against them.
- Generating test matrices and synthetic sessions against the state machine - forced restarts, version sunsets, error paths.
- Scaffolding prototypes like the demo, fast enough that throwing one away costs nothing.
- Preparing the accessibility test plan for the Flinks widget - with the manual verification itself staying human, by necessity.
- Summarizing experiment telemetry for the continue/adjust/stop reviews.

The full log is at `../notes/ai-usage-log.md`.
