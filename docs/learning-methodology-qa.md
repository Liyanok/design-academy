# Learning methodology — Stage 8 quality review
2026-12-09 | v0.1 | Workstream 04 | QA completed within stated scope; owner approved stage 8 and handoff (D23). No pilot release.
Audited snapshot: dd58ecb78cde1f3c719b8ccfaab8c276511d2755. Editorial changes based on 78106aeb22ce77bc988f08ec9ca18b1f63f64a8e. Canonical [methodology](learning-methodology.md), [curriculum](curriculum-detail.md), [templates](../templates/learning/README.md), [DA-006 QA](standards/quality-checklist.md), [CUR-01](handoffs/CUR-01-pilot.md), [SRC-01](handoffs/SRC-01-pilot.md), [KM-08](handoffs/KM-08-pilot.md), [KM-01 cross-review](research/KM-01-cross-review.md), [PRD](product-prd.md). Review is not an independent evidence appraisal, live content review or UI test.
## Checks executed
| Check | Result | Scope/limit |
|---|---|---|
| Curriculum identifiers | pass | 36 distinct units, 108 distinct topic headings, 9 modules; no missing/later prerequisite IDs in unit rows |
| Time arithmetic | pass | 75+164+61=300; module totals 20/45/35/30/30/25/30/30/55; 12 weekly allocations of 25h match modules; actual duration not measured |
| Practice taxonomy | pass | PT-01–16 unique; CF, K, S distinct by definitions; no new competence model |
| Template inventory and links | pass | 15 templates + guide, 41 relative link occurrences to existing paths at audited snapshot; no external link/anchor validation; existing nine research templates not replaced |
| Alignment and pilot design | pass for planning | M01-U02 after M01-U01; no Figma requirement; four proposed O, CF3/S4; 120/120/60 minutes. Dry mapping in LEARN-01, not authored tasks |
| Assessment validity | not_checked in practice | 0–3 anchors and thresholds proposed for 06 calibration; compare only matched conditions/criteria for baseline/post; no validated outcomes |
| Evidence | blocked for release | HF-02/HF-07/PD-01 and relevant pedagogy have draft KB and reviewed claims; still in_review; rights, review and claim approval needed |
| Accessibility and language | pass for planning constraints; not_checked in actual materials | Hebrew/RTL, free/equivalent access, alternate descriptions; no WCAG conformance claim; English difficulty separate from competence |
| Privacy and role separation | pass for documented constraints | No learner data or live exam keys in public repo, no AI-only gate, no new paid/technical dependency; no implementation security test |
| Pilot readiness | blocked | Missing approved lesson package, calibrated assessment, evidence/rights, accessibility checks, actual availability and private recording setup |
## Findings and resolution
- QA-04-01 editorial: stage 7 approval not reflected in templates/status; record D22, version guide/templates v0.2 and methodology v0.8. Existing structural approval retained; edits are clarifications, not curriculum changes.
- QA-04-02 semantics: feedback required but not yet recorded is not 'not required' nor 'waiting'. Keep D17 three independent domains and four feedback statuses; record requirement and absent record separately, 'not recorded yet' descriptive only. No claim that a request was sent. Clarify completion criteria vs competence evidence and source of assessment in template and handoff. Product team owns presentation/schema. 
- QA-04-03 language: reconcile SRC-01 2026-12-09 owner decision. Hebrew core, quality-first sources; formative check for English reading difficulty distinct from professional skill, no mandatory language grade or extra reading/time; translation decisions after pilot and rights review. 
- QA-04-04 timing/assessment: existing 10-minute baseline and 20-minute transfer differ; do not interpret raw total difference as pure improvement. 06 to define matched criteria and comparable conditions, or restrict comparison to common subset and explicitly document differences (time/support). Keep 300min budget; time is redesign signal, not pass/fail.
- QA-04-05 traceability: source decisions and curriculum owners retained. Detailed historical status references in older product/research records are snapshots, current DECISIONS governs; no silent edits to other workstreams. 07 reconcile PRD/OPN-03/04/05 in its workstream. No duplicate pilot curriculum. 
- QA-04-06 remaining gaps: evidence/rights and human review; learner task and score anchors, accessibility testing, actual workload, mentor time, setup; not_checked is not pass. See [LEARN-01](handoffs/LEARN-01-pilot.md).
## Outcome
Planning and authoring handoff approved by owner (D23), pilot delivery blocked. 05/06 may draft one unit in parallel with 01/03 resolving evidence gaps, not publish it. Gate before delivery: review and approve content, assessment and source scope; verify accessible standalone materials, mentor/learner availability and private record; capture baseline and after, support and times, and later retention. No need to wait for website or all 91 knowledge clusters. Stage 9 actual pilot cannot be marked done without observations. No new research, sources or Skill validation claimed.

Concurrency follow-up: D21 is the separately approved product planning baseline (07); D22 records stage 7. Preserved concurrent changes and reconciled against faee40e10ad0c40abd186feb0b844bd1fd4a6928. Gate A approval enables design workstream; implementation/release remain open. No product decisions changed by this audit.


## D27 delta (2026-12-16)
Methodology v1.0 now approved LM01–10. Historic stage-8 report remains scoped to original snapshot; not proof of the new package. Required targeted checks: no learner locks for published content, no routine submission or formal quiz grade; core skipped not completed; human evidence only for professional attainment, no numeric learner grade or AI competency; four windows preserve all G evidence; pilot 0–2 local anchors unchanged; same objectives/CF/PT/K/S and 300-hour planning budget; private records and key handling, source/rights, accessible RTL and target-device; preserve all P01–P06 delivery gates. Documentation checks by 04 are not independent artifact QA. 10 checks actual revised frozen package and records reuse/new/not_checked with reason. [LEARN-03](handoffs/LEARN-03-pilot-studio.md).
