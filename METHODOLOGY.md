# Methodology — DraftForge

## Approach

We built the smallest tool that answers the three coaching questions in the
Category 2 brief, end to end, with evidence attached to every claim:

1. **“What pick/ban tendencies repeat most often for this opponent?”**
   The scouting table ranks champions by *presence* (picks + bans-against,
   divided by games sampled) and shows pick rate, win rate and the raw sample
   size side by side. A 70% win rate on n=3 never looks like a 70% win rate
   on n=16 — the `n=` is part of the number, not a footnote.

2. **“How does their draft shift in a Fearless Game 3, 4 or 5?”**
   The organizer implements Fearless rules literally: picks (not bans) carry
   over. After each finished game, those champions are struck through for the
   rest of the series and the per-role pool counter updates, so a coach can
   *see* that, say, only 2 of 6 demo junglers remain by Game 4 — and plan
   pick order around that scarcity instead of discovering it on stage.

3. **“What should we do about it?”**
   Counter-strategy sentences are generated from the tendency data itself
   (highest-presence champion, comfort picks at ≥60% win rate on n≥6, and
   pool-depth arithmetic for late-series games). They are templates filled
   with the opponent's actual numbers, so importing a real GRID-shaped export
   regenerates the advice for that opponent.

## Win-rate estimate

Deliberately a transparent scoring model, not a trained black box: phase
power (early/mid/late spikes, weighted 0.25/0.35/0.40) plus composition-core
bonuses (engage, teamfight, pick, scaling). Every contributing factor is
listed with its points next to the percentage, so a coach can disagree with
a specific factor instead of distrusting the whole number. The model is
unit-tested for bounds (5–95%) and factor reporting.

## Data

The shipped dataset is **demo data** — three fictional opponents with
plausible, internally consistent numbers (42/37/45 games) — labelled as demo
data in the UI, this file, and the video. It exists so judges can evaluate
the tool with zero setup. The import box accepts the same JSON shape
(`games`, `picks{name:{pick,banAgainst,win}}`) that a GRID export can be
reduced to with a few lines of code, which is the intended real-data path;
GRID data is optional for this category.

## JetBrains tooling

- **WebStorm 2026.3.2** (build WS-263.9005.87, checksum-verified official
  download) was run over the whole project through its headless inspection
  runner: it analyzed every source file and reported 20 warnings/style
  findings and no errors (reports committed in `inspections-webstorm/`,
  log in WEBSTORM.md). Its JavaScript inspections are the review surface
  cited in AI_SHOWCASE.md.
- **Junie guidelines** (`.junie/guidelines.md`) record the project rules the
  AI coding agent was given (pure model functions, tests first for rule
  changes, no build step) — see AI_SHOWCASE.md for the workflow story.
