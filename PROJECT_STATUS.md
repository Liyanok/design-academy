# Project status — current snapshot

Updated: 2026-12-16 | Scoped update 04 D27 approved; pilot alignment pending. D26 operating policy and prior CLOUD-25, D25 and Rubik evidence retained; unaffected workstream evidence not revalidated. | 06 D27 assessment delta recorded; no joint gate closure. | 05 D27 candidate 0.4 frozen; gates open. | 17 Dec: 09 isolated website review integration; no P gate change.

This file describes the current documented state, not the chronological record. See [PROJECT_JOURNAL.md](PROJECT_JOURNAL.md) for the process, [DECISIONS.md](DECISIONS.md) for approvals, and the [frozen previous status](docs/history/PROJECT_STATUS-before-2026-12-14.md) for the complete historical text. Historical relative links in the archived copy resolve correctly from the [original commit](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/PROJECT_STATUS.md). Workstream owners remain responsible for their detailed evidence and approval gates.

## Current phase
Pilot preparation and validation; owner intends website delivery on 20 Dec subject to P01–P05 and site checks. Exact standalone candidate retained, isolated website review now implemented alongside unchanged public synthetic preview. No formal course release or measured learner outcomes.

## Workstream status
| ID | Current documented state | Canonical reference / unresolved evidence |
|---|---|---|
| 00 | Management snapshot reconciled; prior history preserved | [Journal](PROJECT_JOURNAL.md), [decisions](DECISIONS.md), [ownership](docs/workstreams.md) |
| 01 | Seven draft Skills v0.1.1, eight knowledge domains, 91 draft clusters, 300 in_review claims documented; limited manual use handoff. Eight transfer runs completed, none fully passed preliminary rubric. | [SKILL-01](docs/handoffs/SKILL-01-draft-use.md), [transfer summary](evals/results/TR-UXP-01-windows-summary.md); independent human review, Gate C and formal validation open; not native installation. |
| 02 | Curriculum v1.0 approved planning baseline: 9 modules, 36 units, 108 topics, 300 estimated hours over 2–3 months (12-week default); M01-U02 selected | [Curriculum](docs/curriculum.md), [CUR-01](docs/handoffs/CUR-01-pilot.md); actual time and outcomes unmeasured. |
| 03 | Registry v0.21 passed structural QA across 301 records, 97 clusters, 52 aliases and 36 units. Eight pilot URLs responded locally. | [R01](docs/handoffs/R01-pilot-source-recommendation.md), [verification](sources/reviews/RB-VERIFY-03.md). Final integrated freeze, target access, human sample and approval pending. |
| 04 | D27 approved; methodology v1.0 (LM01–10), four professional reviews, no learner locks or routine submissions; stage 9 not authorized | [Methodology](docs/learning-methodology.md), [LEARN-02](docs/handoffs/LEARN-02-studio-transition.md), [LEARN-03](docs/handoffs/LEARN-03-pilot-studio.md); pilot delta/QA/GO pending. |
| 05 | M01-U02 standalone candidate 0.4 frozen: D27 + ASSESS-03 learner delta, six public files changed; 300 estimated minutes unchanged; final exact browser author QA 88/88 passed | [CONTENT-02 / 0.4 manifest](content/drafts/M01-U02/delivery-candidate-v04.md), [run 49892694080](https://github.com/Liyanok/design-academy/actions/runs/49892694080), [CONTENT-01](docs/handoffs/CONTENT-01-pilot.md); 01/03 exact-use, 06 final acceptance and independent QA/owner GO open. Old PDF 0.3 not a candidate. |
| 06 | D27 assessment-side P0 delta prepared (learner checklist, post-attempt examples, voluntary private samples); 0–2 calibration and target rule unchanged, private r1 ZIP CRC/6 entries and pinned hashes rechecked. Feedback model maps G0 + four reviews. | [ASSESS-03](docs/handoffs/ASSESS-03-pilot-studio-delta.md), [model](docs/assessment-feedback-model.md), [ASSESS-02](docs/handoffs/ASSESS-02-integrated-review.md). 13/13 structural/readback assertions, not independent QA; joint freeze and P03 open. |
| 07 | D21/D24 approved; D25 professional progress direction PEX01–08 approved — personalized workspace, actionable next step, visual journey, meaningful achievements and separate feedback/competency; R1 unchanged | [PRD](docs/product-prd.md), [MVP](docs/product-mvp.md), [PEX v0.2](docs/product-progress-experience-proposal.md), [PROD-02](docs/handoffs/PROD-02-progress-experience.md); detailed design, criteria, feasibility and validation open; no production scope revision. |
| 08 | Design directions and brand display assets handed off; owner approved Rubik for development site typography on 16 Dec; initial actual-app review recorded findings | [DESIGN-02](docs/handoffs/DESIGN-02-pilot-implementation.md), [DESIGN-03](docs/handoffs/DESIGN-03-brand-assets.md), [actual-app review](docs/design/actual-app-review-v01.md), [typography](docs/design/typography-rubik-2026-12-16.md); clean current visual verification/learner reading check/final signoff open. |
| 09 | Isolated local website projection of exact M01-U02 0.4 implemented; author CI 26 tests, build, isolation, parity, navigation and browser accessibility passed. Public synthetic preview remains at 71dd2fc, unchanged. | [TECH-20](docs/handoffs/TECH-20-pilot-website-integration.md), [CI 50014064521](https://github.com/Liyanok/design-academy/actions/runs/50014064521), [review branch](https://github.com/Liyanok/design-academy/tree/dev/pilot-m01-u02), [TECH-19](docs/handoffs/TECH-19-browser-recovery-design-retest.md); 05/06 projection acceptance, 08/10 independent review, target device/network, P01–P05 and explicit approved release export/deployment pending. |
| 10 | QA-R09: independent standalone 0.3 browser retest 37/37 passed; 30 findings, 8 scoped closures, 22 open. | [QA-R09](docs/qa/review-reports/QA-R09.md), [register](docs/qa/findings-register.md), [run 49256347206](https://github.com/Liyanok/design-academy/actions/runs/49256347206); QA-0029/0030, manual visual/AT, target access and final readiness pending. |
| 11 | All eight measurement planning stages approved; no empirical data | [MEASURE-01](docs/handoffs/MEASURE-01-pilot-protocol.md); private record and execution only after pilot readiness. |
| 12 | Firebase Spark synthetic lab verified at 9e0314b: CI success, 10/10 local + reported 5/5 hosted; CLOUD-25 D25 compatibility review completed. Existing transaction/session architecture reusable, current contract limited to two fixtures. | [CLOUD-25 review](docs/cloud/CLOUD-25-D25-compatibility.md), [handoff 07/08/09](docs/handoffs/CLOUD-25-PEX-compatibility-handoff.md), [CLOUD-24 results](https://github.com/Liyanok/design-academy/blob/06714d1e29937efa2816f17edf2fd06f697376ee/docs/cloud/CLOUD-24-integration-results.md), [CI](https://github.com/Liyanok/design-academy/actions/runs/49653666064). Detailed contracts, independent QA and production gates open; no deployment/real data/paid services. |

## D27 transition — immediate priority
Target next Sunday (20 Dec), not a delivery promise: 05/06 align existing standalone M01-U02 materials to LM01–10, 01/03 verify changed claims/rights only (resolve existing P01), 02 confirm unchanged objectives/budget, 10 independently review exact revised artifacts and remaining critical findings, 11/04 prepare private evidence plan; owner P05 approval still needed. [LEARN-03](docs/handoffs/LEARN-03-pilot-studio.md) governs the delta, [LEARN-02](docs/handoffs/LEARN-02-studio-transition.md) has per-stream prompts. Prior checked candidate 0.3 and private v0.4-r1 evidence preserved but only reusable if unchanged in relevant scope; no gate or empirical outcome newly verified. 09 now has the isolated website pilot integration per owner request; no public pilot/cloud deployment, no course release. 05/06/08/10 verify exact website projection in parallel with existing P01–P05. No Firebase, new home, gamification or Skills activation dependency.

## Dependencies
[DEP-01 — dependency and blocker map](docs/dependencies.md) separates standalone pilot, website and isolated cloud/Skill validation tracks. It maps 11 dependency relationships and all 13 workstreams; no new gate or change of approval.

## Pilot preparation plan
[PILOT-READY-01](docs/pilot-readiness-plan.md) maps the six existing gates to owner actions, required evidence, parallel preparation, human calibration and GO/NO-GO. The plan's initial 0.2 snapshot is historical; [current 0.4 candidate](content/drafts/M01-U02/delivery-candidate-v04.md) has exact author-side checks (88/88); 0.3 preflight and independent retest are historical; no gate passed or run permission granted.

## Weekly coordination
[WEEK-2026-51 — 14–20 Dec](docs/plans/WEEK-2026-51.md) assigns a focused deliverable and stop condition to all 13 workstreams. Priority: pilot-critical P0, parallel site/cloud P1, targeted AI maintenance P2. Windows are conditional planning targets, not commitments or authorization.

## Concurrent content changes
After the prior readiness snapshot, content edits landed through bfb37896. The latest learner HTML blob at that revision is 9df8bf1183b278f07bbf82bf0acab2023cbbf569. Earlier frozen 0.2 references are historical; verify the revised candidate and delivery manifest before any scoped approval/retest. No new gate pass inferred.

## Management risk and case-study evidence
[RISK-01](docs/risk-register.md) records 16 qualitative risks with owners, triggers, mitigation and response; [CASE-01](docs/case-study.md) synthesizes the case-study narrative, evidence, limitations and future presentation outline as of 14 Dec. Six management preparation stages completed; no risk or readiness gate closed by documentation.

## Readiness (existing LEARN-01 gates)
- P01: in_review; [R01](docs/handoffs/R01-pilot-source-recommendation.md) consolidated and 0.3 delta reviewed; final freeze, target-network, human sample and explicit approval pending.
- P02: 05 revised and froze the single HTML 0.4 candidate and manifest, integrating [ASSESS-03](docs/handoffs/ASSESS-03-pilot-studio-delta.md) and preserving objectives, titles, original rubric and budget per [CUR-01 v1.1](docs/handoffs/CUR-01-pilot.md). Author-side exact checklist/examples match and browser checks passed. 06 exact final acknowledgment, 01/03 and independent QA remain; not passed.
- P03: bounded aided human calibration and 34/34 named + 810/810 synthetic eligibility rule checks retained for unchanged script; no rerun or change of criteria. r1 private ZIP CRC/hashes rechecked and voluntary sampling overlay ready. 10 independent QA/target-device, 05/11 coordination, actual consent/exposure unknown. Prior overall target discrepancy not independently retested; actual equivalence unverified. Not passed.
- P04: 05 exact final 0.4 author browser QA 88/88 passed (1280/640/390/320, keyboard disclosure, selected axe). Prior 0.3 author 24/24 and independent 37/37 including 200% zoom apply only to 0.3. QA-0029/0030 author corrections, independent retest, final manual visual/bidi/AT/zoom and target access checks remain; not a gate pass.
- P05: prerequisite M01-U01, availability, private storage and explicit run permission not verified.
- P06: not_run.

The standalone pilot does not depend on final website completion, a cloud provider decision or formal Skill activation. Full course release remains blocked. See [LEARN-01](docs/handoffs/LEARN-01-pilot.md), [QA-R09](docs/qa/review-reports/QA-R09.md) and [KB-PILOT-02](docs/research/KB-PILOT-02-final-source-review.md). No gate changed by this reconciliation.

## Decisions and constraints
- D13–D24 approved baselines preserved except D27 explicitly revises learner progression/assessment delivery. D25 progress experience and D26 AI-EFF-01 apply; no new release or product implementation approval.
- TECH-06 approved React, TypeScript, Vite, Tailwind, shadcn/ui with Base UI, Tabler, code-first workflow, Markdown/structured content, Playwright/axe and GitHub Pages initial hosting; Figma optional for site implementation, not removed from curriculum.
- Owner authorized public development preview, not official course release. [Development site](https://liyanok.github.io/design-academy/) is not a released course.
- Free-first, public-safe content only; no real learner data, credentials or private assessment materials in public Git.
- Prior initial-state statements are historical, not current contradictions. See journal reconciliation entry and archive.

## Update convention
Keep this snapshot concise and current. For significant changes first record prior state, decision/evidence, reason, limitations and source revision in PROJECT_JOURNAL.md; then update affected rows. Append approval history to DECISIONS.md when appropriate; do not erase approved decisions or historical records. Recheck exact evidence before marking any gate passed. This convention implements existing D09 and the owner's 14 Dec clarification, not a new product decision.


## AI resource efficiency (2026-12-16)
[D26 / AI-EFF-01](docs/ai-resource-efficiency.md) adopted as operating policy; baseline owner-reported, savings unverified. Existing workstream autonomy and gates unchanged. No other status revalidated in this update.


## 00 coordination — 20 Dec P0 (16 Dec)
[DEP-01](docs/dependencies.md), [PILOT-READY-01](docs/pilot-readiness-plan.md), [WEEK-2026-51](docs/plans/WEEK-2026-51.md), risk register and case study synchronized to D27. Active P0 owner evidence requests in readiness plan; 05/06 freeze, 01/03 exact-use, 02 objectives, 10 independent QA, 11/04 private protocol, owner P05. 05 final freeze and evidence now recorded in CONTENT-02; routing to 01/03, 02, 06, 10, 04/11/00 is documented there; awaiting their scoped confirmations. No new gate pass, no GO, no other evidence revalidated. D26 retained.
