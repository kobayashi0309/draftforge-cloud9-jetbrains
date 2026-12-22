# Devpost submission — paste-ready text

- **Hackathon:** Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — https://cloud9.devpost.com/
- **Category:** Category 2 (LoL): Macro Scouting & Draft Management System
- **Deadline:** 2027-01-12 11:00 PT = 2027-01-13 04:00 JST (internal deadline 2027-01-11)
- **Project name:** DraftForge — Fearless Draft Scouting & Organizer

## Elevator pitch (Devpost “tagline” field)

Fearless Draft scouting for Cloud9's LoL coaches: opponent tendencies with
sample sizes, data-backed counter-strategies, and a Bo5 draft organizer where
every finished game's picks stay banned — with a live, explainable win-rate.

## Description (Devpost body)

DraftForge replaces spreadsheet prep for Fearless Draft series.

**Scouting.** Pick an opponent and get presence / pick rate / win rate per
champion — always with the sample size next to the number — plus generated
counter-strategies that quote the evidence, e.g. “Team Nova's
highest-presence champion is Sejuani (60% presence over 42 games, n=16
picks). Banning it in Game 1 forces them off their comfort core…”

**Fearless organizer.** Click through a full best-of-5 draft. When a game
finishes, its 10 picks become permanently unavailable (bans reset, as the
rules require), struck through in the grid, and a per-role pool counter
shows exactly what is left for Games 3–5 — the moment series are actually
lost in prep.

**Live win-rate, explainable.** As you draft, an estimate updates with every
contributing factor listed (early/mid/late power; engage, teamfight, pick
and scaling cores). A coach can argue with a factor, not with a black box.

**Real-data path.** The shipped dataset is labelled demo data so the tool
runs with zero setup; the import box accepts GRID-shaped JSON and rebuilds
the scouting table and counter-strategies for a real opponent. One click
exports a Markdown prep sheet.

**Try it in 2 minutes:** open the live demo, choose an opponent, click
“Load example draft (30 seconds)” — you are in Game 2 of a Fearless series
with Game 1's picks already gone.

## Built with

JavaScript (no build step), JetBrains WebStorm, Junie guidelines, Node.js
(assertion tests for the draft model).

## JetBrains tooling explanation (required field)

WebStorm 2026.3.2 was the IDE for the entire build: JavaScript language
service and inspections while writing the draft model, diff review of
AI-agent changes, and the committed `.idea/` project folder as evidence.
Junie guidelines (`.junie/guidelines.md`) constrained the AI coding agent:
pure model functions, Fearless picks-only carry-over, sample sizes on every
statistic, tests required for rule changes. See METHODOLOGY.md and
AI_SHOWCASE.md in the repository.

## Bonus prize link

AI_SHOWCASE.md in the public repository (Best AI-Powered Workflow Story).

## Links to fill in at submission time

- Public repository: PENDING — GitHub repo to be created via the device-flow
  route (see STATUS.md); URL goes here and into the Devpost form.
- Live demo: the repository's `app/` folder served statically (GitHub Pages
  on the same repo, or any static host); URL goes here.
- Demo video: `demo/draftforge-demo.mp4` in the repo; public YouTube URL
  goes here once uploaded (upload requires a signed-in browser session).

## Verification recorded locally

- `node tests/model.test.mjs` → “model.test.mjs: all assertions passed”
- Local server check: `GET /index.html` → HTTP 200
- Demo video recorded from the real running app (Playwright screen capture),
  not a mock-up.
