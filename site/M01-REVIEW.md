# M01 integrated review — 2026-12-22

**NONPUBLIC REVIEW ONLY. No publication, learner delivery, release-mode enablement or merge.** The isolated app is based on the existing corrected pilot review shell (03e4b17); ordinary site and live 0.4 remain untouched. Source of truth: PR #4 a216c5f651b33cdf45f207254ea6be1717545197 and PR #5 65a8449a454a6fa5f8a39ae21ed46104782e25aa, including QA-0040 and QA-0035. Only exact learner files are copied; U01/U02/U04 reviewed HTML sections are projected; U03 reviewed Markdown is converted by Pandoc (including native details), with the 5 original PNGs and comparison. No raw HTML injection. Links are routed within the unit or to known learner pages; external links require explicit clicks. No new content, grading, mandatory submission, timing, cloud, tracking or competency claims.

## Reproduce
Use Node 24 (author environment), Python 3 with lxml, Pandoc and full Git fetch of source commits (both content branches). From site/:
```sh
npm ci
npx tsc --noEmit
node scripts/build-m01-review.mjs
```
The command prints a fresh OS temporary directory with site/ and manifest.json; it never writes into dist or release. Serve the site directory over loopback HTTP (e.g. nested under /design-academy/m01/); set M01_REVIEW_URL to the loopback URL with trailing slash. Run focused tests with an installed Chromium:
```sh
M01_CHROMIUM_EXECUTABLE=/path/to/chromium M01_REVIEW_URL=http://127.0.0.1:8765/design-academy/m01/ npx playwright test -c playwright.m01-review.config.ts
```
A source byte mismatch fails the build; exact manifest lists source Git commits/SHA-256 and served files. The author artifact was built separately from ordinary dist; no deploy workflow is enabled for this branch. Static export is not access control. Do not upload or serve publicly until 00 authorization and source distribution intent is resolved.

## Author evidence
- 28 cold routes and reloads (overview + 27 pages), 12 lessons, four unit maps, all source texts and external link multisets preserved after whitespace-normalized projection, all five PNGs successfully decoded. Local routes and U01 diagnostic return, U03 Hebrew alternative disclosure/RTL/control wording/spacing comparison return, U02 v01 position and U04 visible shared facts checked. No runtime errors or failed requests in tested routes.
- 48 core-route layout checks (320/768/1440), 8 targeted practice axe scans (4 units × 2 themes) after fixing a navigation contrast transition, explicit local completion toggle/reload/undo. Typecheck, ordinary synthetic build and isolated review build pass. All 3 focused Playwright cases passed in Chromium; sampled desktop/module, U04 figure, mobile U03 inspected visually. This is author evidence, not independent acceptance.
- Existing design tokens, Rubik, brand, shell, Button/Progress, RTL, dark and native details reused. Progress records only explicit local completion in isolated source-version key; 15 learning stations (12 lessons, three standalone practice pages; U03 practice embedded within its lessons). Multi-exercise pages remain consolidated to preserve source boundaries, not a new proficiency or rewards model. Checklist ticks reset; no submission, stored answers, or cross-device sync. Independent review to validate this scoped progression representation; no claim PEX production completion.
- No repeated pilot suite, source research, playback/CC or personal evaluator calibration. Remaining: 08/10 independent integrated visual/keyboard/native zoom/AT review incl expanded figures and disclosure routes; real Figma workflow and intended device/network; 03/00 public unlisted source intent; 05/06 exact projection acceptance; 11 private reader evidence. 00 owns release/learner GO. Do not infer readiness gates from this author run.
