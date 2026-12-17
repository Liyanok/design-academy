# Pilot import candidate — offline preflight
This is a proposed technical interchange format, not an approved new content template or a runtime import. The standalone pilot remains the approved preparation route. Do not copy draft materials, evaluator keys or learner records into the app.
1. Obtain exact reviewed public unit + eight learner-facing blocks and the independently approved version/hash/decision records (pilot-package.ts).
2. Supply supplemental manifest and independent manifest approval plus actual PNG/WebP byte map (pilot-supplements.ts). Existing source and glossary records are reviewed separately; no private slots may receive supplemental content.
3. preparePilotRenderPlan in pilot-render-plan.ts validates the bundle and projects nine candidate pages, twelve ordered slot records, and 300 planned minutes. The four external activities have no route/body. Orientation and summary retain their own kinds; no invented lesson or completion rule.
4. Candidate Markdown uses the same parser as the app. Only explicit public candidate routes (#/path/entry/<lowercase-id>), reviewed source URLs associated with the page and asset:<FIG-id> images with matching alt are accepted. Reference-style links work; literal code is not treated as a link. Relative draft paths and raw HTML fail rather than being silently rewritten. Actual migration from approved source documents requires mapping and review by 05/06/09/10. Asset headers/hashes do not certify decode, rights or semantic accessibility; source URLs are not live-availability checks.
5. Output is preflight-only, in memory, not part of the deployed catalog. No approval references in projected page data. Production catalog, orientation/summary routing, approved asset registry, availability/progress decisions and release artifact review remain pending. Vite release mode remains blocked. The exact real export format must be coordinated before use.
Run synthetic regression: npx playwright test tests/pilot-supplements.spec.ts. No external requests or credentials required.

## D27 candidate 0.4 — local website integration (TECH-20, 17 Dec 2026)
The learner HTML at main `67a9d913918474f28610ec319c06fbd71bee0850` is the sole 05 frozen candidate. Do not clone its draft prose into a second published catalog. The local pilot adapter in `src/pilot/` projects that exact document into site-native reading pages with the existing brand lockup, Rubik, semantic palette, Button, notice and reading-boundary components. The fictional mock interfaces retain their source palette in both themes to preserve their instructional visual meaning. It requires no Firebase, gamification or new home. Not the final approved release route.

With the frozen learner HTML available outside the site tree, run:
```sh
cd site
npm ci
export PILOT_CANDIDATE_FILE=/absolute/path/to/pilot-standalone.html
npm run pilot:dev
# Open http://127.0.0.1:5173/#/path/entry/m01-u02 on the same computer
# Separate author suite, after Playwright Chromium install:
npm run pilot:test
npm run build
node scripts/check-pilot-isolation.mjs
```
On PowerShell set `$env:PILOT_CANDIDATE_FILE = 'C:\path\to\pilot-standalone.html'` before running. The Vite plugin accepts only SHA-256 `639ba366a19cfc1b3ee56efd3e2e603d4f5e2f2c042ce8e37dc19242921cded3` (CONTENT-02). Missing or different files fail closed. Local loopback only; don't tunnel, share server access or use it to deliver a not-yet-approved candidate. The ordinary site build and live development preview remain synthetic. Both release and pilot static-build modes are blocked. No actual learner content entered the site tree, dist or Git branch.
The 11 pages are start/orientation, three lessons, practice overview/checklist/AI guidelines, three public practices, optional professional conversation (public guidance only), summary and glossary. The three practice details stay collapsed initially; second checklists are identical copies of the four learner criteria for self-use, no score or submission; state is transient, intentionally not stored in the demo-progress namespace. New visual styling, route links, heading normalization and checkboxes are a changed delivery projection requiring 05/06 and independent 08/10 review; approval of the standalone bytes alone does not authorize this website rendering.
Private A01/A06 sample instruments, keys, rubric internals and learner data never enter the adapter. No route with those private activity IDs. The public conversation guidance is not the private assessment.
Release next step after P01–P05 and site checks: exact authorized learner export and review of its projection, explicit approved static loader/catalog registration and build-asset boundary checks, tested release navigation, target network/device and deployment confirmation; never disable the current guard merely to share the candidate.
