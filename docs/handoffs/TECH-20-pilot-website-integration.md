# TECH-20 — M01-U02 pilot website integration (isolated development)
17 Dec 2026 | Workstream 09 → 05/06/08/10/00 | author implementation and QA; not GO, not publicly deployed.

## Authority and exact pins
Owner requested website delivery for Sunday 20 Dec, with local/test integration now and publication only after P01–P05 and website checks. This is a narrow P0 technical delivery path, not a change to D27, D25, curriculum, assessment, or cloud/provider decisions. [LEARN-03](LEARN-03-pilot-studio.md), [ASSESS-03](ASSESS-03-pilot-studio-delta.md), [CONTENT-02](../../content/drafts/M01-U02/delivery-candidate-v04.md), [CUR-01](CUR-01-pilot.md), [PILOT-READY-01](../pilot-readiness-plan.md).
- Content main `67a9d913918474f28610ec319c06fbd71bee0850`, frozen learner HTML blob `ff70c5216768897fc1a904cea27bd2d28976d530`, SHA-256 `639ba366a19cfc1b3ee56efd3e2e603d4f5e2f2c042ce8e37dc19242921cded3`. The 0.3 PDFs are superseded candidates; no inference about learner exposure. No content source altered by 09.
- Site public development base `71dd2fc4bd9b796c81814bfaca868c1cf935ccbc` (Rubik and approved brand), unchanged. Isolated [dev/pilot-m01-u02](https://github.com/Liyanok/design-academy/tree/dev/pilot-m01-u02) revision `108ff6c4b893f9d5b993e1f79f1ee83a1c397eac`. No merge to deploy branch; no Pages deployment workflow, artifact upload or learner delivery.
- Reuse prior planning/validator and synthetic CI evidence by scope only. The synthetic release validator requires independently authorized published blocks; do not mark any candidate as published or manufacture approvals. This implementation is the separately guarded *development* projection, not an approved runtime export.

## What is working
The guarded Vite mode `pilot-local` serves one explicitly supplied exact learner HTML from outside the site tree, loopback only, with SHA check and no-store header. The ordinary Vite build and live preview remain synthetic; pilot and release build modes are refused. The React adapter parses but does not mount raw HTML, reconstructing an allowlisted document with safe known links, local stable routes, scope-limited attributes and native semantic HTML. No broad draft-folder import, no private evaluation file, answer, key, score/rubric internals, learner records or external AI calls. No new package dependencies.
Use existing site brand assets, Rubik, Button, LearningNotice, ReadingBoundary, theme tokens, navigation and reading styles. Instructional mock screens preserve source palette and data in both app themes. Intentionally use a narrow pilot entry in the same app code rather than mix an unapproved real unit into synthetic progress/home/library; no new personal home, account, Firebase, telemetry or gamification. Checklist state is temporary and never counted as competency, grade, submission or completion. The existing versioned demo progress contract is explicitly demo-only; no migration or real local record implemented in this increment.
| Public review route suffix | Content |
|---|---|
| `/path/entry/m01-u02` | start/A02 orientation, goals, recommended path and voluntary before-exposure framing |
| `-l01`, `-l02`, `-l03` | exact three lessons; five figure/caption/text alternatives; retrieval prompts and optional English sources |
| `/practice` | overview, R01–04-derived four-question interactive checklist, AI boundaries |
| `-a03`, `-a04`, `-a05` | original three public practice tasks and scenarios/screens, S2/S3/S4 progression, examples initially collapsed; reusable checklist after activity, not a gate |
| `/assessment` | public optional professional conversation/revision guidance only (not A01/A06 instrument or task route) |
| `/summary`, `/glossary` | original A09 reflection, 17 terms |
All 11 pages freely available in the local review; broken/private A01/A06 IDs resolve to not found. No mandatory prerequisite, submission, timer or Figma. Heading levels and links adapted to route structure; exact lesson/practice data and text maintained. Four external pilot activities remain privately coordinated by 06/11; no external-score claim. The original standalone HTML remains unchanged; the website projection is a changed delivery artifact and requires its own review, not automatic acceptance by a standalone test.

## Reproduction (reviewers, not learner delivery)
In a local copy of the repo, checkout the isolated branch/revision, then materialize only the pinned public learner document in a temporary path (no private files). Example Bash, from repo root:
```sh
git fetch origin 67a9d913918474f28610ec319c06fbd71bee0850
git show FETCH_HEAD:content/drafts/M01-U02/learner/pilot-standalone.html > /tmp/da-pilot-standalone.html
cd site
npm ci
export PILOT_CANDIDATE_FILE=/tmp/da-pilot-standalone.html
npm run pilot:dev
# Open http://127.0.0.1:5173/#/path/entry/m01-u02 in the local browser.
# npm run pilot:test (after npx playwright install chromium)
# npm run build && node scripts/check-pilot-isolation.mjs
```
PowerShell: set `$env:PILOT_CANDIDATE_FILE` to the equivalent local exact file path. The server never requires an account, exposes no learner package to the public site, and must not be tunneled/shared. The CI test workflow is read-only and does not deploy/upload candidate artifacts. See [run instructions](https://github.com/Liyanok/design-academy/blob/108ff6c4b893f9d5b993e1f79f1ee83a1c397eac/site/PILOT-IMPORT.md).

## Verification scope and evidence
- Local build/typecheck and isolation script passed; direct loopback endpoint response SHA matched the exact source. Tested refusal of release build, pilot static build, missing source and wrong SHA; checked regular dist for five candidate-only markers including endpoint/digest and scenario text, none found (ordinary curriculum title is expected pre-existing outline metadata).
- Initial Chromium shim missing and direct Playwright CDN binary download blocked in local executor. Alternate temporary Chromium 158.0.8127.0 successfully launched; npm dependency lock unchanged (temporary browser binary only). Local exact-branch author matrix covers 11 routes × 320/768/1440 × light/dark (66 page states), plus expanded disclosures/checklists in 3 practices × 6 (18 states). Selected WCAG 2/2.1 A/AA axe tags, document reflow, no page errors; separate tests exercise example keyboard open/close and checklist, free navigation, deep-link focus, private route rejection, exact section text + eight figure/screen texts + eight unique source links, 17 glossary rows, first Tab/skip/multi-route mobile focus and heading spacing. 
- First integration [CI 50012947380](https://github.com/Liyanok/design-academy/actions/runs/50012947380), job 154166871460, passed 8 pilot + 17 existing targeted tests, build, isolation and PREVIEW_SMOKE_OK. On visual author review (15 initial opening/lesson/practice/checklist first-view captures at 320/768/1440 plus selected dark) noticed visible heading focus outline too near review label; fixed initial route focus behavior and margin, added expanded-state axe scans and keyboard check. Second [CI 50013583755](https://github.com/Liyanok/design-academy/actions/runs/50013583755), job 154169016969, passed nine pilot tests and regular regression steps. Inspected 12 targeted captures of revised unit start, mock figure and expanded A05 example light/dark at all three widths; no unintended clipping observed in sampled regions. Final scoped CSS adjustment retains original mock-screen colors in both themes rather than recoloring instructional items with the Academy palette; test asserts source button color in both themes. Rechecked four final mock-figure captures at 320/1440, light/dark: source screen colors fixed, no unintended clipping in sampled figures. Exact final revision `108ff6c4b893f9d5b993e1f79f1ee83a1c397eac` [CI 50014064521](https://github.com/Liyanok/design-academy/actions/runs/50014064521), job 154170661622, completed success; retrieved actual job logs: SHA OK; 9 pilot +17 regular targeted tests =26 passed; build, PILOT_ISOLATION_OK and PREVIEW_SMOKE_OK; no deployment or candidate artifact upload.
- These are author tests, selected automated checks, and sampled visual inspection. Not an independent review, complete visual audit, screen-reader test, physical-device/target-network check, source/rights approval, native zoom assessment or empirical learner outcome. Do not close QA findings or P gates based on TECH-20.

## Coordinated next work (before conditional Sunday delivery)
| Owner | Requested evidence / boundary |
|---|---|
| 05 | Confirm the exact pinned 0.4 projection and order, objectives, all captions/text/links; jointly confirm no change from the approved learner criteria or private materials. Review presentation-only changes (separate routes, page headings, mock palette, checklists). If source changes, supply new freeze/manifest and revalidate affected pages; no unseen data import. |
| 06 | Verify four questions verbatim, S2/S3/S4 examples after attempt and voluntary professional conversation; no private instruments/routes, submission, grading or inferred eligibility. Confirm separation of P03/human evidence from checklist. |
| 08 | Retest actual branch at 320/768/1440, both themes: reading widths, Rubik/bidi, diagrams and static practice screens, responsive navigation, example disclosure and keyboard focus. Confirm training mock interfaces retain their source semantics/colors; independent design signoff pending. |
| 10 | Review exact branch/source SHA independently, including P04 QA-0029/0030 deltas, actual content rendering/coverage, open+closed example accessibility, native 200% zoom, AT and target device/network, privacy/isolation/ordinary preview regression, 05/06's evidence and all relevant P01–P05. Automated author checks are not equivalent to this review. |
| 00/04/11 and owner | Retain P05 prerequisite/availability/private record/consent/exposure and explicit authorization, no forced A01 baseline. Confirm website delivery exact artifact and target device access as part of GO. |
After joint acceptance and P01–P05, 09 must prepare the explicit approved static export + catalog/route registration, exact hash approval manifest, final bundle review, deployment check and live deep-link smoke. The current local review loader is not a public URL or an enabled release build. P06 follows actual authorized pilot, not this dev work. No decision or spend needed now from owner beyond eventual P05/publication approval and any blocker requiring human judgment.
Repository handoff only, not notification receipt or acknowledgment by the other chats. 
