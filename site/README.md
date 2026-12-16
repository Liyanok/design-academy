# Design Academy — development site
Public development preview: https://liyanok.github.io/design-academy/
Branch: dev/site-foundation. Approved planning metadata plus synthetic learning content only. The official course release is blocked. See RELEASE.md, PERFORMANCE.md and ../docs/handoffs/.
## Local development (Node 22)
From site/:
```sh
npm ci
npm run dev
npm run build
npx playwright install --with-deps chromium firefox webkit
npm test
npx playwright test tests/browser-accessibility.spec.ts --browser=firefox
npx playwright test tests/browser-accessibility.spec.ts --browser=webkit
node scripts/preview-smoke.mjs
node scripts/performance-check.mjs
```
Use Node 22, committed package-lock.json and exact direct versions. Browser dependency install command above is intended for supported Linux; on Windows use npx playwright install chromium firefox webkit. Do not run the historical bootstrap workflows routinely. The build output is dist/; the app uses relative Vite base and hash routes for GitHub Pages subdirectory hosting.
## Where to make changes
- src/Shell.tsx, navigation.ts: shell, route table, contextual navigation, keyboard focus and recovery.
- src/components/ui/: generated shadcn Base UI primitives; src/components/LearningUI.tsx, UnitNavigation.tsx, LearningGallery.tsx: shared learning components.
- src/styles.css: semantic CSS variables, RTL layout, responsive states. Use existing tokens; DESIGN-02/03 are current design handoffs, not final visual approval.
- content-fixtures/: separate synthetic catalog, learning plan, glossary, formative questions, structured blocks and approved syllabus outline. Do not add real learner drafts to fixture files.
- src/content/: strict validators, Markdown/structured reader, approved-only candidate pilot preflight. See pilot-package.ts and pilot-supplements.ts. Not a production importer.
- src/progress/: versioned local demo progress, backup/migration/reset and reported evidence. Cloud/auth belongs to workstream 12; do not add a parallel provider.
- /#/components: live catalog uses actual shared components, examples do not write progress.
- tests/: pure contract tests, Playwright route/interaction/accessibility and review screenshots. Browser-specific diagnostic is evidence, not a substitute for full scanning.
## Typography
Rubik Variable, pinned via Fontsource 5.3.1 (OFL-1.1), is the owner-approved development-site family since 2026-12-16. Normal and italic are served locally; existing font sizes, line spacing and weights remain unchanged. The prebuild copies the license to public/licenses/rubik.txt; the font regression tests require Hebrew and Latin loading with no external requests. End-user long-form reading validation remains open.
## Safe changes and deployment
Keep main project documentation in sync, use explicit branch and latest file SHA. CI installs locked dependencies, builds, verifies release remains blocked, runs browser checks and performance budget, and only then deploys the development artifact to Pages. A failing check preserves the last deployed version. Never bypass a failing browser gate or publish private evaluation material. GitHub Pages is public; noindex is not access control. Do not enter real learner data. For a rollback, choose a reviewed known-good source revision, revert the changes on the development branch and run the same checks; do not force-push or bypass review. See GitHub Actions logs for exact commit/run evidence.
## Before adding a real lesson
Obtain exact owner approval and content/asset/source review. Prepare validated public-only content export, stable ID/version mapping and public/private boundary; verify every asset and link, then run candidate integration and independent QA. No production release authorization exists. 
## Known open items
Firefox accessibility scanner crashes on course routes; plain functional navigation passed, full matrix remains mandatory. Native zoom, real device, screen-reader and independent design reviews remain open. Actual pilot import and cloud selection are not complete. See TECH-15/16/17 for evidence, not a general accessibility or release certification.
