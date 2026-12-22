# DraftForge — Fearless Draft Scouting & Draft Organizer

**▶ Live demo (works in your browser in under 2 minutes, no install, no login):**
https://kobayashi0309.github.io/draftforge-cloud9-jetbrains/app/
Click **Load example draft (30 seconds)** to see a Fearless series already in
Game 2, with Game 1's ten picks permanently removed.

**▶ Demo video (≤3 min):** `demo/draftforge-demo.mp4` in this repository
(58 seconds, recorded from the real running app; also to be mirrored on
YouTube as the public Devpost video — see SUBMISSION.md).

**Category:** 2 (LoL) — Macro Scouting & Draft Management System,
Cloud9 × JetBrains “Sky's The Limit” Hackathon 2026.
**Built with:** JetBrains WebStorm 2026.3.2 (headless inspections over the
whole project — reports in `inspections-webstorm/`, log in WEBSTORM.md;
Junie guidelines in `.junie/guidelines.md`). Details: METHODOLOGY.md.
**Bonus entry:** AI_SHOWCASE.md (Best AI-Powered Workflow Story).

## The problem

Before a best-of-5, Cloud9's LoL coaches juggle spreadsheets of opponent
pick/ban history — and Fearless Draft makes it worse: every champion picked in
an earlier game is banned for the rest of the series, so the usable pool
shrinks by 10 picks per game and Game 3–5 prep is where series are lost.

## What DraftForge does

1. **Opponent scouting with evidence.** Presence, pick rate and win rate per
   champion, always with the sample size (`n=`) next to the number, for three
   demo opponents (demo data is labelled as such everywhere it appears).
2. **Data-backed “how to win” counter-strategies**, generated from those
   tendencies — e.g. *“Team Nova's highest-presence champion is Sejuani (60%
   presence over 42 games, n=16 picks)…”* — the exact form the category
   brief asks for.
3. **A Fearless Draft organizer.** Run a full Bo5 draft by clicking champions:
   finished games' picks become permanently unavailable, bans reset per game,
   and a live pool counter shows what is left per role for Games 3–5.
4. **A live, explainable win-rate estimate.** Every point in the estimate is
   listed (early/mid/late power, engage / teamfight / pick / scaling cores).
   No black box a coach cannot interrogate.
5. **One-click prep-sheet export** (Markdown) and **GRID-shaped JSON import**,
   so real GRID exports replace the demo dataset without code changes.

## Run it

```sh
cd app && python3 -m http.server 8931   # then open http://127.0.0.1:8931/
# or simply open app/index.html in a browser — there is no build step.
```

## Tests

```sh
node tests/model.test.mjs   # Fearless pool rules, win-rate bounds, tendency maths
```

All assertions pass (output recorded in SUBMISSION.md).

## Layout

- `app/` — the tool itself (`index.html`, `style.css`, `data.js`, `model.js`, `app.js`)
- `tests/` — Node assertions for the draft model
- `inspections-webstorm/`, `WEBSTORM.md`, `.junie/` — WebStorm's own inspection reports over this project, the tooling evidence log, and the Junie guidelines
- `METHODOLOGY.md` — approach and how the tool answers the category's coaching questions
- `AI_SHOWCASE.md` — bonus-prize workflow story
- `SUBMISSION.md` — the exact Devpost form text, ready to paste

MIT licensed. Original project; champion names are factual game data.
Not affiliated with Cloud9, Riot Games, or JetBrains.
