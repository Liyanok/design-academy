# Design Academy — MVP scope and release roadmap
2026-12-09 | v0.3 | Workstream 07 | Planning scope approved D21 and D24; detailed implementation and release pending
Inputs: [requirements v0.2](requirements.md), [definition](product-definition.md), [IA/flows](product-ia-flows.md), [roadmap](roadmap.md), [curriculum](curriculum.md) v1.0, [methodology](learning-methodology.md) v0.6, [CUR-01](handoffs/CUR-01-pilot.md), [decisions](../DECISIONS.md) D01–D19. Stages 1–5 approved, stage 6 proposed; D19 approves assessment principles but not calibrated scores. Earlier product docs reflect historical snapshots; this document updates planning status only. No new learning taxonomy or changes to syllabus.

## Scope rationale
Select the smallest end-to-end useful personal learning environment, not a full LMS or a static reading-only site. MoSCoW plus value, dependencies, risk and rough implementation complexity (qualitative only; no engineering estimates). Mandatory learning needs may be satisfied by authored content or manual mentor/external workflow rather than software. Accessibility, privacy and content integrity are release gates, not optional extras.
- M-product: minimum behavior in first product version, shared features cover multiple requirement IDs; not 37 distinct features.
- M-content/manual: mandatory learning need initially met by authored content/external/human process; may use shared product features, no dedicated automation.
- S-next: should have after core works; fallback exists; no release blocker in first version.
- Could/Won't now: additional backlog outside existing requirements or richer variants, not promised.
All mappings are proposed, not final release commitments or measured effort.

## Complete FR allocation
| ID | Requirement | Allocation | Minimum scope / deferred depth |
|---|---|---|---|
| FR-01 | Orientation | M-product | Public orientation, bypass for reference users |
| FR-02 | Diagnostic | M-content/manual | Diagnostic as authored task + mentor/manual interpretation; no automated profile |
| FR-03 | Resume | M-product | Resume last valid saved activity; manual fallback |
| FR-04 | Recommended next action | M-product | Simple next eligible core action, active task or explicitly marked review/revision; explain reason; no adaptive engine |
| FR-05 | Browse | M-product | Browse published content freely |
| FR-06 | Orientation in path | M-product | Module/unit context, parent/back links |
| FR-07 | Curriculum map | M-product | Canonical curriculum map; unavailable planned content labeled |
| FR-08 | Objectives | M-product | Objectives from content metadata |
| FR-09 | Time estimates | M-product | Estimated time by activity category; no timers |
| FR-10 | Prerequisites | M-product | Prerequisites and links to support |
| FR-11 | Lesson types | M-product | Four lesson types using shared blocks |
| FR-12 | Rich content | M-product | Text, accessible images/diagrams, examples, links; no custom video platform |
| FR-13 | Content classification | M-product | Core/support/enrichment distinction |
| FR-14 | Summary and sources | M-product | Summary and approved source links |
| FR-15 | Retrieval | M-content/manual | Authored retrieval tasks linked at appropriate units; manual scheduling |
| FR-16 | Activity completion | M-product | Explicit completion per activity, idempotent |
| FR-17 | Task brief | M-product | Task brief using common content template |
| FR-18 | Expected artifact | M-product | Expected output/evidence; no compulsory upload |
| FR-19 | Criteria | M-product | Criteria visible before attempt |
| FR-20 | Tools and inputs | M-product | Tool links, prerequisites and approved alternatives |
| FR-21 | External work | M-content/manual | External Figma/tool work; learner returns manually; no integration |
| FR-22 | Hints and support | M-content/manual | Authored hints or links according to support level; no adaptive tutor |
| FR-23 | AI conditions | M-content/manual | Authored AI rules and manual assistance note where needed |
| FR-24 | Self-check | M-content/manual | Authored checklist/rubric, manual self-check; no automated design scoring |
| FR-25 | Worked solutions | M-product | Reveal permitted practice solution after attempt; no independent keys in public assets |
| FR-26 | Retry | M-product | Retry and preserve prior assessed outcome; no rich attempt analytics |
| FR-27 | Objective questions | M-product | Small objective question component (single selection/true-false, only if reviewed items available); open tasks manual |
| FR-28 | Immediate feedback | M-product | Explanatory feedback for reviewed deterministic exercises |
| FR-29 | Open-ended evaluation | M-content/manual | Human evaluation outside site using agreed rubric; site supplies criteria |
| FR-30 | External mentor feedback | M-product | Manual local indication of feedback receipt; label learner-reported, no transmission claim |
| FR-31 | Revision actions | M-product | Private next-action/revision marker, no full comment platform |
| FR-32 | Reassessment | M-content/manual | Human reassessment and record outcome; no automated regrading |
| FR-33 | Competency evidence | M-product | Basic target/outcome with provenance and relevant assistance; no automatic CF |
| FR-34 | Critical dependency | M-content/manual | Authored critical prerequisites + manual mentor gate decisions, show guidance for unmet/unknown; no global locking |
| FR-35 | Milestones/gates | M-content/manual | Display existing milestones and manual gate results; G0 non-graded; no new gates |
| FR-36 | Activity progress | M-product | Unique assigned published core completed/total count; no misleading percentage |
| FR-37 | Feedback progress | M-product | Separate feedback status, manual report; no false delivery or overdue |
| FR-38 | Competency overview | S-next | Detailed competency visualization deferred; basic outcomes FR-33 available at MVP |
| FR-39 | Personal review summary | M-product | On-screen private learner progress/next-action summary; no dedicated mentor dashboard |
| FR-40 | Save/recover progress | M-product | Device/browser-local persistence candidate subject to feasibility; explicit errors and manual fallback |
| FR-41 | Reset and portability | M-product | Minimal private portable backup export/import with validation and reset confirmation if supported; no cloud sync; if storage design changes reassess |
| FR-42 | Knowledge topics | M-product | Topic index links to canonical published content |
| FR-43 | Glossary | M-product | Hebrew/English glossary with simple browse/term filter |
| FR-44 | Search | S-next | Full content search deferred; simple glossary filtering and topic navigation in MVP |
| FR-45 | Reference and return | M-product | Contextual reference return without losing active task |
| FR-46 | Help and limitations | M-product | Help and limitations: how to learn, tools, AI, privacy, storage |
| FR-47 | Content publication | M-product | Content-only update workflow, exclude draft rendering, no CMS UI |
| FR-48 | Stable identities/version | M-product | Stable IDs/version checks and conservative migration; material changes flagged |
| FR-49 | Broken content recovery | M-product | Missing content and link recovery |
| FR-50 | Meaningful achievement recognition | M-product | Minimal recognition of meaningful artifacts and assessed accomplishments; reuse evidence and local progress, stable IDs/provenance; no XP, reward economy or separate trophy system required. |
| FR-51 | Flexible learning goals | M-content/manual | Authored daily/weekly objective and flexible manual planning with next-action/summary; optional private stored goal field subject to feasibility; no scheduler or penalty. |

Coverage: 51 unique FR IDs, 38 M-product, 11 M-content/manual, 2 S-next. 49 mandatory needs overall, heavily reduced implementation depth; not 49 independent features. FR-33 basic evidence/outcome on activity/progress covers core of FR-38; FR-44 full-site search postponed, not all retrieval. Basic glossary filter is FR-43 candidate. FR-41 backup is recommended at first tracked release because local-only loss across a 300-hour plan is material; backup contains minimal private records, optional user-controlled, no personal artifacts by default. Import validation precedes mutation, explicit replace/cancel, no silent merge; decide supported format/migration during technical planning. If not feasible, do not promise persistence durability: agree alternative private manual backup before ongoing tracked training. No mandatory accounts.

## Feature packages and qualitative prioritization
| Package | FR | Value / risk of deferral | Relative complexity (hypothesis) |
|---|---|---|---|
| E01 Orientation/path/navigation | 01–10,46,49 | high: learner lost without context | low–medium |
| E02 Reusable content and publishing | 11–15,47–48 | high: content scaling and continuity | medium |
| E03 Practice and help | 16–26 | high: active learning and independent help | medium, predominantly shared content |
| E04 Knowledge check/feedback | 27–35 | high: evidence and improvement; human gates | medium; manual external workflow |
| E05 Progress/resume/backup | 03–04,33,36–37,39–41 | high: repeated use and data loss | medium–high, test persistence first |
| E06 Reference | 42–43,45 | high: find context and terms | low–medium |
| E07 Enhancements | 38,44 | medium until corpus grows; basic alternative | medium, validate after pilot |
No numerical scoring/effort invented. Workstreams 08/09 estimate after scope approval.

## Release roadmap (content and software independent)
P0 standalone pilot: M01-U01 diagnostic prerequisite then M01-U02 (5 net hours, CF3, no Figma). Approved original explanations, 3 topic headings, baseline, example, guided/partial practice, post-task, criteria, human feedback/revision and planned delayed retrieval; private progress record/check-in; no website needed. Readiness per CUR-01: sources/rights, reviewed content and rubric, accessibility, availability and privacy. Collect observed task outcomes, support/time, mentor minutes, errors, questions and revision quality. No claims that pilot completed.
R1 product MVP: personal learning portal with public browse, path/orientation, basic next action, reusable lesson/activity blocks, basic deterministic knowledge check, private local-state candidate and backup, simple progress/feedback/outcome markers, glossary/topic index, help and fallback. First verified content slice includes M01-U01 and M01-U02 and enough reviewed subsequent core material for any actual continuing cohort. Do not force ongoing training to wait on site or release a broken path. Architecture supports all 9 modules, 36 units and 108 topic headings without requiring all content at launch. Clearly mark planned/unavailable content and denominator of assigned/published core; no completion claim for unfinished curriculum. Before pilot-to-continuous transition, plan next approved content batch and check readiness against actual learner pace.
R2 expand course coverage: publish reviewed batches of remaining modules per canonical curriculum, add required activity blocks when genuinely needed, validate each new pattern and regression-test prior flows. Keep learning outcomes, visual craft, complex systems, Figma and reverse-engineering coverage; this is content rollout, not arbitrary pedagogical reduction.
R3 product enhancements: full bilingual content search (FR44), detailed competency overview (FR38), better filtering, flexible review queue and spaced retrieval recommendations if validated. Accounts/sync/mentor dashboard only after demonstrated multi-device or remote mentoring need and privacy/cost approval. No automatic competency award, advanced gamification beyond D24, certificates, community, file submission system, embedded AI/API, authoring CMS or paid services in R1. No commitment to timeline, funding or implementation stack.

## Persistence alternative analysis (proposal)
A session/manual only: minimal software, useful P0, insufficient continuity alone for 300h tracked program.
B local browser state + voluntary private backup/restore: recommended feasibility candidate for R1, no account, low operations; no guaranteed durability/sync, shared device exposure and cross-tab risks. Minimal fields, explicit storage location, clear/reset option, validation/versioning, safe fallback; no raw learner submissions in public repo. Do not claim cryptographic privacy on shared device.
C authenticated sync: multi-device/mentor access, introduces service, identity, access controls, data lifecycle and maintenance; defer until evidence and explicit approval. No vendor or storage technology selected.
Test B storage unavailable, browser data cleared, reload, invalid import, conflicting tab, version update, backup recovery and no-record state. No silent resets or false saved status.

## Quality gates and release criteria
All 12 NFR apply as relevant to shipped scope; accessibility target WCAG 2.2 AA (proposed), Hebrew RTL, responsive reading, performance budget, reliability, privacy, free-first access, supported browser matrix, content quality, recovery, extensibility. No telemetry to measure CWV; lab checks and manual pilot. No weakening privacy/accessibility to meet MVP.
R1 go/no-go: (1) owner approves product scope and open design/tech decisions as appropriate; (2) approved learning slice and assessment keys not in public assets; (3) critical end-to-end UF01–08 available by product or manual alternative, UF09 content update reviewed; (4) acceptance criteria for included behavior tested; (5) EC01–27 triaged with applicable tests executed, no unresolved critical accessibility/privacy/data-loss/core-flow blockers; (6) persistence contract and backup tested or approved equivalent fallback; (7) formative usability with representative learner, no blocker navigating/starting/resuming/understanding criteria/finding knowledge/identifying next action; record findings, no population inference; (8) clear support for mentor unavailable and unavailable planned content; (9) content pipeline and cadence feasible, no indefinite learner gaps. Explicit signoff required before deployment, no test results yet.
Success measures per PG01–07 and CUR-01; threshold calibration remains with 06; proposed SL stage 6 daily/weekly rhythm and retrieval supported through authored activities/manual summaries, not mandatory scheduler. Track outcomes privately, no unapproved analytics.

## Next and QA
Full mapping generated from exact current 49 FR IDs (unique/complete), NFR retained, D19 reflected; no changes to curriculum or methodology, no new service or implementation. Open: approval of B direction/scope, technical feasibility and costs, backup contract, exact supported devices and content readiness, 04 stage 6+ and 06 rubrics, tree test/primary pilot. Product direction, labels, FR/NFR and thresholds not blanket-approved by continuation. Next: consolidate product specification, resolve dependencies, prepare 08/09 handoff after explicit approval. 


## Owner approval — 2026-12-09 (D21)
The 37/10/2 allocation and personal learning portal scope are approved as the planning baseline. Local progress + manual backup is approved as the leading feasibility candidate only. Historical proposal wording above does not override D21; design planning can begin. No final storage technology, implementation estimate, measured validation or release approval. No change to any FR allocation.


## D24 approved engagement scope — 2026-12-09
R1 includes GM01–06 in [engagement v0.2](product-gamification.md). GM01/03/04/06 reuse existing journey, feedback, practice and retrieval blocks. FR50 adds minimal recognition; FR51 covers flexible goals with authored/manual workflow, optional persisted field only after feasibility. GM07/FR38 remains deferred, FR44 unchanged. All original 49 allocations preserved; new totals 38/11/2 (51 FR); apply EC28–32 and GBR01–10 to relevant release QA. Test meaningful recognition and goal flexibility with existing P0 tasks, no extra hours. If effort threatens core, propose scope change to owner; do not silently reduce pedagogy or change approved allocation. No tested feasibility or estimated delivery.

## D25 — Progress experience prioritization (2026-12-16)
Approved [PEX01–08](product-progress-experience-proposal.md) within D21/D24 and [PROD-02 handoff](handoffs/PROD-02-progress-experience.md). High work priority: personal home, resume/next action, visual path and completion/feedback states; medium sequencing: meaningful recognition, completion summary, flexible goals and existing retrieval. All current R1 allocations remain (38/11/2), no added FR or curriculum hours; GM07/FR38 and FR44 deferred. Reuse implementation; if feasibility conflicts with approved scope, seek owner decision rather than omit silently. Exact design, storage compatibility, assessment rules, QA and release still open. Standalone pilot remains independent.
