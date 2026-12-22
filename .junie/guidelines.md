# DraftForge — Junie / AI agent guidelines

- The draft model (`app/model.js`) is pure functions only: no DOM, no globals
  beyond the explicit export. It must stay loadable from Node for tests.
- Fearless Draft rule: PICKS carry over between games of a series; bans never do.
- Every statistic rendered for a coach must include its sample size.
- No build step, no framework, no external network calls in `app/`.
- Any change to a draft rule requires a matching assertion in
  `tests/model.test.mjs`, and `node tests/model.test.mjs` must pass.
- Dataset entries are demo data and must stay labelled as such in the UI.
