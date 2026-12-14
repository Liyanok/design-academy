# Project status — current snapshot

Updated: 2026-12-14 | Workstream 00 | Reconciled against main e70a806e and specific CI runs checked today.

This file describes the current documented state, not the chronological record. See [PROJECT_JOURNAL.md](PROJECT_JOURNAL.md) for the process, [DECISIONS.md](DECISIONS.md) for approvals, and the [frozen previous status](docs/history/PROJECT_STATUS-before-2026-12-14.md) for the complete historical text. Historical relative links in the archived copy resolve correctly from the [original commit](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/PROJECT_STATUS.md). Workstream owners remain responsible for their detailed evidence and approval gates.

## Current phase
Standalone pilot preparation and validation; public development preview and isolated technical experiments in parallel. No formal course release or measured learner outcomes.

## Workstream status
| ID | Current documented state | Canonical reference / unresolved evidence |
|---|---|---|
| 00 | Management snapshot reconciled; prior history preserved | [Journal](PROJECT_JOURNAL.md), [decisions](DECISIONS.md), [ownership](docs/workstreams.md) |
| 01 | Seven draft Skills v0.1.1, eight knowledge domains, 91 draft clusters, 300 in_review claims documented; limited manual use handoff. Eight transfer runs completed, none fully passed preliminary rubric. | [SKILL-01](docs/handoffs/SKILL-01-draft-use.md), [transfer summary](evals/results/TR-UXP-01-windows-summary.md); independent human review, Gate C and formal validation open; not native installation. |
| 02 | Curriculum v1.0 approved planning baseline: 9 modules, 36 units, 108 topics, 300 estimated hours over 2–3 months (12-week default); M01-U02 selected | [Curriculum](docs/curriculum.md), [CUR-01](docs/handoffs/CUR-01-pilot.md); actual time and outcomes unmeasured. |
| 03 | Source foundation delivered; registry v0.20 with 301 R records and 97 initial cluster mappings. Eight additional aliases reconciled. R01 consolidation prepared with 0.3 delta review. | [Registry](sources/registry.md), [R01](docs/handoffs/R01-pilot-source-recommendation.md), [RB-SYNC-02](sources/reviews/RB-SYNC-02.md); exact final freeze, target-network, human sample and scoped approval pending. |
| 04 | Methodology stages 1–8 approved; pilot execution not authorized | [Methodology](docs/learning-methodology.md), [LEARN-01](docs/handoffs/LEARN-01-pilot.md); stage 9 requires actual evidence. |
| 05 | M01-U02 frozen standalone candidate 0.3; R02 author reconciliation complete, 300 estimated minutes; isolated Chromium preflight 24/24 passed | [R02 / delivery 0.3](content/drafts/M01-U02/delivery-candidate-v03.md), [run 49255544124](https://github.com/Liyanok/design-academy/actions/runs/49255544124), [CONTENT-01](docs/handoffs/CONTENT-01-pilot.md); 01/03 delta, 06 final confirmation and independent QA/approval outstanding. |
| 06 | R02 alignment checked on actual candidate 0.3; private v0.3 HTML/MD parity and bounded offline Chromium layout/keyboard tests passed; blind worksheet ready. | [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md); R03 human calibration pending; target-machine file access/full AT and task difficulty equivalence unverified. No gate passed. |
| 07 | D21 product planning baseline and D24 limited gamification approved; personal learning environment, not full LMS | [PRD](docs/product-prd.md), [MVP](docs/product-mvp.md); account continuity requested in 12; production scope revision not yet approved. |
| 08 | Design directions and brand display assets handed off; initial actual-app review recorded findings | [DESIGN-02](docs/handoffs/DESIGN-02-pilot-implementation.md), [DESIGN-03](docs/handoffs/DESIGN-03-brand-assets.md), [actual-app review](docs/design/actual-app-review-v01.md); clean current visual verification/final signoff open. |
| 09 | Approved code-first stack; public development preview, synthetic demo only. Isolated Playwright 1.66.0 trial passed 110 Chromium +34 Firefox +34 WebKit, smoke and performance. Integrated 695f4b6 build and Chromium step passed; remaining checks pending. | [TECH-19](docs/handoffs/TECH-19-browser-recovery-design-retest.md), [trial 49256721533](https://github.com/Liyanok/design-academy/actions/runs/49256721533), [integration 49257577484](https://github.com/Liyanok/design-academy/actions/runs/49257577484); last documented live revision 6a8a0eb, no new deploy claim yet. Independent design/QA and real approved content integration remain open. |
| 10 | QA-R09: independent standalone 0.3 browser retest 37/37 passed; 30 findings, 8 scoped closures, 22 open. | [QA-R09](docs/qa/review-reports/QA-R09.md), [register](docs/qa/findings-register.md), [run 49256347206](https://github.com/Liyanok/design-academy/actions/runs/49256347206); QA-0029/0030, manual visual/AT, target access and final readiness pending. |
| 11 | All eight measurement planning stages approved; no empirical data | [MEASURE-01](docs/handoffs/MEASURE-01-pilot-protocol.md); private record and execution only after pilot readiness. |
| 12 | Firebase and Neon isolated trials; local engine tests passed. Neon hosted denial role simulation passed; real JWT/browser positive saves not verified. Firebase Spark setup reported and inspected; deny-all, no Auth provider at last documented setup. | [CLOUD-05](docs/cloud/CLOUD-05-hosted-preflight.md), [CLOUD-06](docs/cloud/CLOUD-06-neon-hosted.md), [CLOUD-09](docs/cloud/CLOUD-09-firebase-setup.md); Firebase harness [run 49244089400](https://github.com/Liyanok/design-academy/actions/runs/49244089400) checked completed/success on 14 Dec, CI only, no hosted test pass. No provider selection, paid upgrade or production cloud integration. |

## Dependencies
[DEP-01 — dependency and blocker map](docs/dependencies.md) separates standalone pilot, website and isolated cloud/Skill validation tracks. It maps 11 dependency relationships and all 13 workstreams; no new gate or change of approval.

## Pilot preparation plan
[PILOT-READY-01](docs/pilot-readiness-plan.md) maps the six existing gates to owner actions, required evidence, parallel preparation, human calibration and GO/NO-GO. The plan's initial 0.2 snapshot is historical; [current 0.3 candidate](content/drafts/M01-U02/delivery-candidate-v03.md) has author-side checks and a passing automated preflight; no gate passed or run permission granted.

## Weekly coordination
[WEEK-2026-51 — 14–20 Dec](docs/plans/WEEK-2026-51.md) assigns a focused deliverable and stop condition to all 13 workstreams. Priority: pilot-critical P0, parallel site/cloud P1, targeted AI maintenance P2. Windows are conditional planning targets, not commitments or authorization.

## Concurrent content changes
After the prior readiness snapshot, content edits landed through bfb37896. The latest learner HTML blob at that revision is 9df8bf1183b278f07bbf82bf0acab2023cbbf569. Earlier frozen 0.2 references are historical; verify the revised candidate and delivery manifest before any scoped approval/retest. No new gate pass inferred.

## Management risk and case-study evidence
[RISK-01](docs/risk-register.md) records 16 qualitative risks with owners, triggers, mitigation and response; [CASE-01](docs/case-study.md) synthesizes the case-study narrative, evidence, limitations and future presentation outline as of 14 Dec. Six management preparation stages completed; no risk or readiness gate closed by documentation.

## Readiness (existing LEARN-01 gates)
- P01: in_review; [R01](docs/handoffs/R01-pilot-source-recommendation.md) consolidated and 0.3 delta reviewed; final freeze, target-network, human sample and explicit approval pending.
- P02: frozen 0.3 delivered; 05/06 alignment and independent public prompt/link checks in scope passed; correct L03 hash in manifest (QA-0029) and finish integrated acceptance. Not a gate pass.
- P03: private matched task/support design reviewed, bounded layout/keyboard checks passed; human rubric calibration and actual difficulty equivalence not verified. P03 not passed.
- P04: 05 preflight 24/24 and independent 10 Chromium retest 37/37 passed on exact 0.3, including actual 200% zoom, keyboard traversal, scroll and selected axe. QA-0029/0030, manual visual/bidi/AT and target access checks remain; not a gate pass.
- P05: prerequisite M01-U01, availability, private storage and explicit run permission not verified.
- P06: not_run.

The standalone pilot does not depend on final website completion, a cloud provider decision or formal Skill activation. Full course release remains blocked. See [LEARN-01](docs/handoffs/LEARN-01-pilot.md), [QA-R09](docs/qa/review-reports/QA-R09.md) and [KB-PILOT-02](docs/research/KB-PILOT-02-final-source-review.md). No gate changed by this reconciliation.

## Decisions and constraints
- Approved learning plan, methodology, product baseline and gamification remain unchanged (D13–D24).
- TECH-06 approved React, TypeScript, Vite, Tailwind, shadcn/ui with Base UI, Tabler, code-first workflow, Markdown/structured content, Playwright/axe and GitHub Pages initial hosting; Figma optional for site implementation, not removed from curriculum.
- Owner authorized public development preview, not official course release. [Development site](https://liyanok.github.io/design-academy/) is not a released course.
- Free-first, public-safe content only; no real learner data, credentials or private assessment materials in public Git.
- Prior initial-state statements are historical, not current contradictions. See journal reconciliation entry and archive.

## Update convention
Keep this snapshot concise and current. For significant changes first record prior state, decision/evidence, reason, limitations and source revision in PROJECT_JOURNAL.md; then update affected rows. Append approval history to DECISIONS.md when appropriate; do not erase approved decisions or historical records. Recheck exact evidence before marking any gate passed. This convention implements existing D09 and the owner's 14 Dec clarification, not a new product decision.
