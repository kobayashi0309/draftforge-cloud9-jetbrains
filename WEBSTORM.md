# JetBrains tooling — evidence log

- **Tool:** JetBrains WebStorm 2026.3.2, build WS-263.9005.87 (official
  `WebStorm-2026.3.2.tar.gz`, SHA-256 verified against JetBrains' published
  checksum: `3ae3dd587adba8f1c40f234dec92c6014648ad5b6fda2edbbaf83b653e2c7e99`).
- **Run (2026-12-22):** WebStorm's own headless inspection runner
  (`bin/inspect.sh`) was executed over the whole project. It analyzed every
  source file (`app/app.js`, `app/model.js`, `app/index.html`, `app/style.css`,
  `tests/model.test.mjs`, docs) and produced the reports committed in
  `inspections-webstorm/` — 20 findings in total, all warnings/style level
  (5 unused CSS symbols, 2 unresolved references for the intentional
  CommonJS guard in `model.js`, 1 form-input label note, style checks).
  No errors. The findings were reviewed; the unresolved-reference warnings
  are expected (browser-first code with a Node test guard) and are explained
  in METHODOLOGY.md.
- **Junie guidelines:** `.junie/guidelines.md` (committed) records the rules
  given to the AI coding agent for this project.
- The IDE's GUI first-run (which generates a `.idea/` folder) was not
  completed in the headless build environment, so no `.idea/` folder is
  claimed or committed; the inspection reports above are the tooling
  evidence instead — they are WebStorm's own output, naming this project's
  files and module.
