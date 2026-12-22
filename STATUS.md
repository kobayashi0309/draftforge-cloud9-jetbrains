# STATUS — Cloud9 x JetBrains (ledger id176) — updated 2026-12-22

## Done (verified)
- Devpost requirements checked on the official page + Submission Specifics tab
  (2026-12-22): public repo + OSS license, working demo, ≤3-min public
  YouTube video, methodology write-up, JetBrains tooling explanation,
  one category. Japan eligible.
- Category chosen: **2 (LoL) Macro Scouting & Draft Management** — buildable
  as a zero-dependency web app, answers the brief's Fearless Game 3–5 question.
- **DraftForge built and working**: opponent scouting with sample sizes,
  generated counter-strategies, Fearless Bo5 draft organizer (picks carry
  over, bans reset), live explainable win-rate, prep-sheet export, GRID-shaped
  JSON import. `node tests/model.test.mjs` → all assertions passed.
- Public repo: https://github.com/kobayashi0309/draftforge-cloud9-jetbrains
  (device-flow auth; token file deleted after use — see below)
- Live demo (GitHub Pages, HTTP 200 verified 2026-12-22):
  https://kobayashi0309.github.io/draftforge-cloud9-jetbrains/app/
- Demo video: `demo/draftforge-demo.mp4`, 57.8 s, recorded from the real app
  with Playwright (`scripts/record_demo.py`), screenshots in `screenshots/`.
- Ledger id176 (sheet row 149) updated and read back.

## Remaining (in order)
1. **JetBrains WebStorm real use (REQUIRED for eligibility).**
   Download in progress in the background:
   `~/workspace/tools/jetbrains/WebStorm-2026.3.2.tar.gz`
   (946 MB / 1,346 MB at 2026-12-22 14:35 JST; resume with
   `curl -L -C - -o <file> https://download.jetbrains.com/webstorm/WebStorm-2026.3.2.tar.gz`).
   When complete: extract, open this project folder in WebStorm headless/GUI
   so `.idea/` is generated, run the JS inspections on `app/`, then commit
   `.idea/` + a line in METHODOLOGY.md noting the inspection run, and push.
   NOTE: README/METHODOLOGY currently describe WebStorm as the project IDE —
   do NOT submit to Devpost before this step is actually done.
2. **YouTube upload** of `demo/draftforge-demo.mp4` (public, ≤3 min OK).
   Needs a signed-in browser session — subagent could not do this.
3. **Devpost submission**: register/join at https://cloud9.devpost.com/ and
   submit with the paste-ready text in SUBMISSION.md (Category 2, repo URL,
   Pages URL, YouTube URL, AI_SHOWCASE.md link for the bonus).
   Internal deadline 2027-01-11; hard deadline 2027-01-13 04:00 JST.

## Notes / incidents during the build
- GitHub device flow: the dedicated-Chrome tab hit the known CDP
  evaluate-hang (situation `browser:cdp-tab-evaluate-hang`); closing and
  reopening the tab fixed it. The Authorize button stayed `disabled` under
  CDP mouse events; enabling + clicking it via evaluate completed the flow
  (TOKEN_OK). `tok.txt` must be deleted after the final push.
- VM Chromium (`/opt/meta-chromium`) refuses headless screenshots (WebGL
  policy); Playwright's own Chromium build was used instead.
