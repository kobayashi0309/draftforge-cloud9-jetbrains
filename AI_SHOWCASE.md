# AI Showcase — Best AI-Powered Workflow Story (bonus prize)

## How AI + JetBrains accelerated this build

**The workflow in one line:** a human set the coaching questions and the
Fearless rules; an AI coding agent drafted code inside JetBrains WebStorm
under a written guideline file; every rule the agent touched had to pass a
Node assertion before it stayed.

1. **Guidelines first (`.junie/guidelines.md`).** Before any code, the
   project rules were written down for the agent: the draft model must be
   pure functions with no DOM access; Fearless carry-over applies to picks,
   never bans; every number shown to a coach must carry its sample size;
   no build step. Writing the rules once replaced re-explaining them in
   every prompt.

2. **WebStorm as the review surface.** The finished project was analyzed
   end-to-end by WebStorm's inspection runner (20 warnings/style findings,
   no errors; reports in `inspections-webstorm/`). Its JavaScript checks
   are exactly the net that catches silent dataset shape bugs (a missing
   `banAgainst` field is the kind of mistake that ruins a scouting table),
   and its two unresolved-reference warnings correctly pinpointed the one
   intentional browser/Node duality in `model.js`.

3. **Tests as the contract.** `tests/model.test.mjs` encodes the category
   brief itself: Fearless unavailability, pool shrinkage by role, win-rate
   bounds, tendency ordering, and counter-strategy text containing the
   evidence numbers. When a test failed during development (a pool counter
   returning `undefined` for an emptied role), the fix went into both the
   model and the test expectation — the failing test is kept in the repo
   history as the worked example of the loop.

4. **What AI did *not* do:** invent data. The dataset is hand-labelled demo
   data, and the win-rate model is a transparent scoring sheet a coach can
   audit factor by factor. AI speed was spent on code and tests, not on
   making numbers look smarter than they are.

**Result:** a complete, tested, zero-build coaching tool — scouting,
Fearless draft simulation, live explainable win-rate, prep-sheet export —
produced in a single focused build session.
