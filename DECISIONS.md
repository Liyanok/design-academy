# Decision log

Updated: 2026-12-16 (D27 added; D26 policy recorded; dated historical entries preserved). Approved decisions are separate from proposals.

| ID | Status | Decision | Rationale |
|---|---|---|---|
| D01 | Approved | Dedicated UX/UI learning portal | Reusable training product |
| D02 | Approved | Beginner audience; product thinking and complex systems | Teach transferable professional skills |
| D03 | Approved | Public/general or fictional material only; Hebrew and RTL with English terms | Accessibility, privacy and usability |
| D04 | Approved | GitHub as central source of truth; public repository | Versioned documentation and future public site |
| D05 | Approved | Prefer free tools; no new paid dependency without approval | Sustainable cost |
| D06 | Approved, refined by D08 | Learning needs and initial content guide design and development | Avoid designing around unvalidated assumptions |
| D07 | Approved | Topic-based workstreams, early research on Skills and knowledge | Continuity and clear ownership |
| D08 | Approved | Iterative parallel workstreams; one complete pilot unit, then improve | Early learning and feedback; not waterfall |
| D09 | Approved | Maintain PROJECT_JOURNAL.md for case study, evidence and lessons | Preserve process and rationale |
| D10 | Approved at architecture level | Seven Skills, eight knowledge domains and nine architecture enhancements; see docs/knowledge-architecture.md | Separate instructions, evidence and professional knowledge |
| D11 | Approved | Public-safe documentation may be synchronized to GitHub | Repository intentionally public |
| D12 | Approved (DA-004/005/006) | Knowledge map, initial source inventory, research standards and templates | Incremental claim-level review, beginning with Learning Science; source inventory approval is not claim validation |
| D13 | Approved in curriculum conversation | Training duration 2–3 months; no prior Figma assumed; visual craft and graphic-to-interface transition are core; transferable design-system skills and multiple libraries; at least one reverse-engineering exercise, not a mandated curriculum axis | Learner needs and project owner clarification; see [curriculum](docs/curriculum.md) |
| D14 | Approved | Learning framework (workstream 04): 4C/ID, guided practice, visual craft, critique and reverse engineering, retrieval, flexible mastery, mentor/AI boundaries and pilot iteration | [Methodology](docs/learning-methodology.md) stage 1 approved; stage 2 subsequently approved; not claim-level evidence approval |
| D15 | Approved baseline (workstream 02) | Curriculum v0.3 approved by owner; v1.0 planning baseline with 9 modules, 36 units, 108 topic headings, 300-hour target, 12-week default and pilot M01-U02 | [Curriculum detail](docs/curriculum-detail.md); [pilot handoff](docs/handoffs/CUR-01-pilot.md). QA clarifications and proposed thresholds are not measured or independently approved. |
| D16 | Approved | Stage 2 implementation principles (workstream 04): LP-01–15, four axes, CF alignment, adaptive scaffolding, Visual QA and AI boundaries | [Methodology v0.3](docs/learning-methodology.md); stage 3 learning architecture subsequently approved, timings and pilot outcomes not validated |
| D17 | Approved | Stage 3 learning architecture (workstream 04): program/module/unit/lesson/activity, four lesson types, content classifications and separate progress/feedback/competency semantics | [Methodology v0.4](docs/learning-methodology.md); stage 4 practice methodology subsequently approved; no time validation or site decision |
| D18 | Approved | Stage 4 practice methodology (workstream 04): PR-01–12, PT-01–16, complexity K1–4, support S1–5, focused and integrated tasks, visual craft and transfer | [Methodology v0.5](docs/learning-methodology.md); stage 5 assessment and feedback subsequently approved; no calibrated thresholds or measured outcomes |
| D19 | Approved | Stage 5 assessment and feedback methodology (workstream 04): AS-01–10, criterion-based analytic rubrics, G0–G6, critical failures, reassessment, human gate decisions and formative AI | [Methodology v0.6](docs/learning-methodology.md); numerical thresholds still require calibration; stage 6 independent learning subsequently approved |
| D20 | Approved | Stage 6 guided independent learning (workstream 04): SL-01–12, flexible pacing, retrieval, help-seeking, mentor allocation and minimal private tracking | [Methodology v0.7](docs/learning-methodology.md); time estimates remain untested; stage 7 templates subsequently approved |
| D21 | Approved planning baseline (workstream 07) | Personal learning environment (not full LMS); hybrid IA with curriculum, progress and knowledge library; MVP allocation 37 product / 10 content-manual / 2 deferred; local progress plus manual backup as leading feasibility candidate | Owner explicitly approved four product decisions on 2026-12-09. [PRD](docs/product-prd.md), [MVP](docs/product-mvp.md), [PROD-01](docs/handoffs/PROD-01-design.md). Gate A passed; design may begin. Technical choice, detailed design, validation, release and implementation authorization remain open. |
| D22 | Approved | Stage 7 learning authoring templates: 15 templates + guide, shared lesson base and four extensions, author/learner/evaluator separation | [Methodology v0.8](docs/learning-methodology.md); template kit structure approved; [QA and handoff](docs/learning-methodology-qa.md) stage 8 subsequently approved; no course content approval |
| D23 | Approved | Stage 8 methodology QA and LEARN-01 pilot authoring handoff (workstream 04); stages 1–8 form the approved planning baseline; prepare one standalone pilot in coordinated parallel workstreams | [Methodology v0.9](docs/learning-methodology.md), [QA](docs/learning-methodology-qa.md), [LEARN-01](docs/handoffs/LEARN-01-pilot.md). Stage 9 not run; source/rights, content, calibrated assessment, accessibility, availability and private recording remain release gates |
| D24 | Approved planning extension (workstream 07) | Lightweight professional-growth gamification GM01–06 in R1; GM07 detailed skill map remains deferred; no XP, leaderboards, punitive streaks, reward locks or new gates | Owner explicitly approved on 2026-12-09. [Engagement](docs/product-gamification.md), [PRD](docs/product-prd.md), [MVP](docs/product-mvp.md). Extends D21: FR-50 achievement recognition (minimal product), FR-51 flexible goals (content/manual). Optional stored goal field subject to feasibility; assessment conditions, effort, pilot, design and implementation remain open. |
| D25 | Approved product direction (workstream 07) | Professional learning journey PEX01–08: personal home, concrete next action, visual path, separate completion/feedback/competency, informative completion moments, evidence-linked recognition, flexible goals and existing retrieval; mature accessible style | Owner explicitly approved on 2026-12-16. [PEX v0.2](docs/product-progress-experience-proposal.md), [PROD-02](docs/handoffs/PROD-02-progress-experience.md). Refines D21/D24; no FR allocation/syllabus/assessment thresholds or implementation/release change. GM07/FR38 and FR44 remain deferred; criteria, design, feasibility and pilot validation open. |

| D26 | Approved operating policy | AI-EFF-01: quality-preserving resource efficiency; targeted context, batching and evidence reuse | [Policy](docs/ai-resource-efficiency.md); target savings unverified; all quality gates remain. |
| D27 | Approved pedagogical revision (workstream 04) | Guided Independent Learning Studio (LM01–10): self-practice without routine grades/submissions, free navigation of published content, progressive support, two rubric views, formative AI, four professional reviews retaining G0–G6 evidence | Explicit owner approval 2026-12-16. [Methodology v1.0](docs/learning-methodology.md), [LEARN-02](docs/handoffs/LEARN-02-studio-transition.md), [LEARN-03](docs/handoffs/LEARN-03-pilot-studio.md). Refines D14–D20/D23/D25, learner progression semantics of D15; P01–P06, curriculum outcomes, hours, quality, privacy and release authority remain. No deployment or pilot GO. |

Management-level decision IDs are summaries; detailed professional decisions retain their DA identifiers. See [DA-006](docs/decisions/DA-006-standards-and-research.md) and [knowledge map](knowledge/knowledge-map.md). Do not create independent competing decision records.

## Proposed / open

- Curriculum v1.0 and methodology stages 1–8 as revised by D27 are approved planning baselines (D15/D23); actual workload, mentor calibration, learner outcomes and empirical validation remain open.
- Six-week proposal superseded by D13/D15: 2–3 months; 300 hours and 12-week default are planning targets, not measured durations.
- TECH-06 approved initial technology/hosting; owner authorized ongoing public development preview on 10 Dec. Final course release, design signoff, accessibility and real content integration remain open. The earlier stack/hosting candidate wording is historical.
- D21/D24/D25 approved MVP planning scope, lightweight gamification and professional progress direction. Account-based continuity requested and cloud workplan approved on 10 Dec; production provider, scope revision, security, durable sync/migration and any spend remain open. Local progress/backup remains prior baseline; no silent scope revision.
- Frozen M01-U02 learner candidate 0.2 and private assessment materials exist; P01–P05 still open, P06 not_run. Rubric calibration, source rights/access, independent QA, prerequisite and explicit permission are required.
- Seven draft Skills and initial source/knowledge foundation exist; no formal Skill validation or global claim approval. Independent human evaluation remains open.
- Original asset licensing and formal course publication remain open where not expressly resolved.

Historical rationale: [PROJECT_JOURNAL.md](PROJECT_JOURNAL.md). Previous exact open-section wording retained in the reconciliation entry and [prior decision revision](https://github.com/Liyanok/design-academy/blob/e70a806e1053ae22198c1fde020fade286edb73e/DECISIONS.md). No new approval or decision ID created by this reconciliation.


## Source methodology clarification (workstream 03, 2026-12-08)
Owner approved methodology and continuation. [Implementation note](sources/source-methodology.md) records weighted triage and reuse checks; DA-006 remains governing. Canonical YAML retained instead of proposed JSON. Individual source or claim approval is not implied.

- Workstream 07 proposals (not approved): see [product discovery draft](docs/product-discovery.md). Training/practice/reference scope, benchmark research plan, measurement candidates and progress semantics require validation. No new approved decision IDs.

## Workstream 01 — scope note (2026-12-08)
Continuation after RB-LS-02 authorizes focused RB-LS-03; not claim approval. Proposed learner diagnostics, competency mapping and guided SRL remain in review; prior decisions unchanged.

## Workstream 01 — scope note RB-LS-04 (2026-12-08)
Continuation authorized after RB-LS-03; no blanket approval. Proposed LXD, training evaluation and AI support boundaries remain in review; D14 and prior decisions unchanged. No decision to integrate AI into website or collect analytics.

- Workstream 07 follow-up proposals (not approved): [product research and benchmark](docs/product-research.md), including progress semantics, recommended path/reference access, mentor workflow and deferral candidates. Align with existing D13–D15; no new decision ID or architecture approval.


- Workstream 03 RB-UI-01 (2026-12-08): implementation of D13/D15/DA-006, cross-system comparison and source handoff for pilot. No new approved decision or curriculum change. [Review](sources/reviews/RB-UI-01.md).

## Workstream 01 — KM-08 review proposal (2026-12-08)
No new approved methodology or license decision. Recommend limited planning only; keep knowledge in_review, no external Skill adoption. Continue pilot-critical professional evidence before Skill release. D14/D15 unchanged.


- Workstream 03 RB-CX-01 (2026-12-08): source discovery under D02/D13/DA-006, no new approved decision. [Review](sources/reviews/RB-CX-01.md) distinguishes implementation patterns and empirical/technical sources; all candidates in_review.

- Workstream 07 clarification: derive pedagogical requirements from D14/D16/D17 and D15, and use user research for context and unmet needs. Proposed product translations in [product research](docs/product-research.md); no new approved scope or technical decision.


- Workstream 03 RB-PD-UR-01 (2026-12-08): source discovery and pilot reference supplement under DA-006/D15; no new approved curriculum or claim decision. [Review](sources/reviews/RB-PD-UR-01.md).

- Workstream 07 proposal: [Product definition v0.1](docs/product-definition.md) — learner-centered portal, four connected capabilities, external/manual mentoring initially, separate activity/feedback/competency states and measurable product goals. Owner review pending; no new approved decision ID, MVP, architecture or implementation.

- Workstream 07 proposal: [IA and flows v0.1](docs/product-ia-flows.md), hybrid logical IA with integrated learning/practice and cross-cutting progress/reference access. Navigation labels, task grouping and persistence open; product definition still working proposal. No new approved decision ID.


- Workstream 03 RB-AX-01 (2026-12-08): source intake under existing accessibility/RTL goal and DA-006. No new approved decision; WCAG 2.2 AA remains project target, not legal or conformance certification. [Review](sources/reviews/RB-AX-01.md).

- Workstream 07 proposal: [Requirements v0.2](docs/requirements.md) — detailed FR/NFR, acceptance criteria, status semantics and edge cases; WCAG 2.2 AA proposed as target, not verified compliance. No new approved decision ID or priority, technical stack, storage or MVP. Assessment thresholds pending 04/06.

## Workstream 01 — RB-HF-02 scope note
Continuation within approved map; no new curriculum, UX score, site requirement or external adoption. Knowledge remains in_review; planning only.

- Workstream 07 proposal (2026-12-09): [MVP scope and roadmap v0.1](docs/product-mvp.md), 37 minimal product behaviors + 10 content/manual needs + 2 next-release enhancements; private local-state/backup feasibility candidate, release gates, progressive content delivery. No new approved decision ID, architecture or MVP approval. D19 respected; threshold calibration and stage 6 pending.


- Workstream 03 RB-CW-01 (2026-12-09): owner clarification — English sources acceptable, quality and relevance first; primary teaching language Hebrew unchanged (D03). Learner English proficiency pending; no change to mandatory reading or syllabus. [Methodology](sources/source-methodology.md), [source review](sources/reviews/RB-CW-01.md).

- Workstream 07 proposal (2026-12-09): [consolidated PRD v1.0-draft](docs/product-prd.md) and [PROD-01 handoff](docs/handoffs/PROD-01-design.md). D20 reflected; stage 7 content templates proposed. Direction B, hybrid IA, 37/10/2 allocation, local+backup candidate and gate A await owner scope approval. Feedback required but not yet requested gap proposed for coordination, not a new approved status. No new decision ID, design/development authorization, technology or release approval.


- Workstream 03 language follow-up (2026-12-09), owner confirmed: retain quality-first professional sources, decide translation/support needs based on the pilot. Supersedes the pending proficiency-check action in the earlier language clarification, not D03 (Hebrew instruction). Translation scope is open. [Source methodology](sources/source-methodology.md); [pilot handoff](docs/handoffs/SRC-01-pilot.md).


- Workstream 03 RB-DS-01 (2026-12-09): comparative source intake under D13/DA-006; no new approved decision, library/stack selection, or paid integration. [Review](sources/reviews/RB-DS-01.md).


## Workstream 07 — scope approval (2026-12-09)
D21 supersedes earlier pending-approval notes for these four product decisions only. Approval is a planning baseline, not measured evidence, blanket approval of every detailed behavior, storage implementation or deployment. Proceed to workstream 08, coordinate pilot and validate navigation. OPN-01 closed; OPN-02–10 remain open.


- Workstream 03 RB-FIG-01 (2026-12-09): source intake and free-plan feasibility mapping under D05/D13/D15/DA-006. [Review](sources/reviews/RB-FIG-01.md). No new approved decision, library choice, paid dependency or syllabus change.

- Workstream 07 proposal (2026-12-09): [Gamification & engagement v0.1](docs/product-gamification.md), GM01–07. Owner authorized exploration, not detailed scope approval. D21 unchanged; limited recognition and optional goal field pending approval/estimate; no new CF, gates, points/streaks, paid services or telemetry. Coordinate with 04/06 and 08 before adoption.


- Workstream 05 (2026-12-09): [CONTENT-01](docs/handoffs/CONTENT-01-pilot.md) proposes pre-authoring coordination for existing M01-U02 O01–04, lesson structure and fictional example. No new approved decision, rubric, source approval or change to D15/D22/D23. Await 06 agreement; P01 release gap remains.


- Workstream 03 RB-AI-01 (2026-12-09): source intake under D03/D05/D13/D15/DA-006; AI remains cross-cutting with independent assessment unchanged. No new approved tool, AI feature integration, procurement, or syllabus decision. [Review](sources/reviews/RB-AI-01.md).


- Workstream 06 proposal (2026-12-09): [M01-U02 assessment draft v0.1](docs/assessment-pilot.md), R01–04 core anchors and local ≥2 candidate for calibration, no new gate or curriculum change. Private diagnostic/post variants and mentor keys excluded from public Git history. Owner/mentor review pending; no new approved decision.


## Workstream 07 — engagement approval (2026-12-09)
D24 supersedes pending scope approval of GM01–06 only. The original 49 FR allocations are unchanged; 51 total = 38 minimal product / 11 content-manual / 2 deferred. No change to approved curriculum, CF, G0–G6, hours or assessment thresholds. Recognition is not competence verification; no new paid service or telemetry. Coordinate 04/06 criteria, 05 content, 08 design, 09 feasibility, 10/11 validation.


- Workstream 03 RB-SYNC-01 (2026-12-09): reconciled local source aliases under DA-006, not new knowledge approval. [Alias map](sources/alias-reconciliation.md), [review](sources/reviews/RB-SYNC-01.md). Preserve historical claim IDs and references, use canonical IDs in subsequent revisions. No syllabus change.


- Workstream 01 RB-CX-KM-01 (2026-12-09): research organization only under DA-006; distinct batch name avoids 03's RB-CX-01 collision. Six draft clusters and 18 claim records, no new approved decision or claim promotion. [Batch](docs/research/RB-CX-KM-01.md).


- Owner clarification (2026-12-09), approved exception within D05/D13: an existing paid Figma seat is available and authorized for the designated learner. Starter-only constraint superseded for this training; free alternative for future learners, no new purchase, exact entitlement/AI credits/Dev Mode unverified. Curriculum goals/hours unchanged. [Methodology](sources/source-methodology.md); [curriculum detail](docs/curriculum-detail.md).
- Workstream 03 RB-QA-01: registry status normalization and metadata QA under DA-006, not new claim/source approval. [Report](sources/reviews/RB-QA-01.md).


- Workstream 05 (2026-12-09): 05 checked the draft assessment-pilot O/R map, allowing draft authoring of L01 under existing D15/D22/D23; no new approved rubric, curriculum, source, site schema or release decision. [CONTENT-01 update](docs/handoffs/CONTENT-01-pilot.md).


- Workstream 06 proposal (2026-12-09): [assessment v0.2](docs/assessment-pilot.md) and [internal review](docs/assessment-pilot-review.md) refine practice representations, R03/R04 distinction, incomplete evidence and neutral matched task conditions. Existing D15/D23/D24 retained; local target remains proposed pending mentor calibration. No approved new decision.


- Workstream 01 RB-CX-KM-02 (2026-12-09): completed KM-05 draft coverage and structural cross-review under DA-006. Bounded empirical studies and original civilian examples, no new approved decision, claim promotion, implementation or curriculum change. [Audit](docs/research/KM-05-cross-review.md).


- Workstream 06 proposal (2026-12-09): [self-assessment, deterministic checks and AI feedback v0.1](docs/assessment-feedback-model.md) operationalizes existing AS/SL, FR-22–33 and D24. Optional manual AI only; R1 single-select/true-false, no open semantic scoring or automatic competence. Candidate recognition ACH01–03, task-specific support conditions and feedback/reassessment rules for 04/07 review; no approved new decision, scope, threshold or technology.


- Workstream 05 (2026-12-09): initial three-lesson M01-U02 draft with unit glossary/sequence and author review completed under existing D15/D22/D23; no new approved decision, source/assessment approval or release. [Unit](content/drafts/M01-U02/README.md).


- Workstream 03 RB-CURATE-01 (2026-12-09): proposed resource projection under D15/D23/DA-006 and Figma clarification. [Map](sources/learner-resources.md). 1–3 learner candidates per unit, optional by default. No new curriculum, reading requirement, hours, source approval or site schema. Review before use.


- Workstream 01 RB-AX-KM-01 (2026-12-09): integrated KM-06 draft coverage under DA-006; existing WCAG 2.2 AA planning target unchanged, no conformance/legal claim, approved new decision, release or skill installation. [Audit](docs/research/KM-06-cross-review.md).


- Workstream 03 SRC-02 (2026-12-09): foundation handoff and focused pilot-source check under DA-006; [handoff](docs/handoffs/SRC-02-source-foundation.md). Propose transition to targeted maintenance after owner review. Scoped link/original-Hebrew use recommendation only; no new claim/source approval or P01 closure, no syllabus, procurement or release decision.


- Owner approval (2026-12-09), workstream 03: close initial source-foundation setup and transition to targeted research and maintenance, as recommended in [SRC-02](docs/handoffs/SRC-02-source-foundation.md). Existing DA-006 scope and approval gates remain unchanged. This is process approval only, not approval of individual sources, claims, lessons or pilot release. Prioritize P01 with 01/05 and source checks driven by actual unit needs.


- Owner approval (2026-12-09), workstream 10: adopt QA workflow, eight domains, iterative gates and findings classification. [QA procedure](docs/qa/README.md). Existing canonical gates remain; no release approval or changes to reviewed deliverables.


- Workstream 01 RB-CW-KM-01 (2026-12-09): completed KM-07 draft coverage under DA-006. No new approved decision, claim promotion, voice/gender policy, release or Skill installation. [Audit](docs/research/KM-07-cross-review.md).


- Workstream 06 proposal (2026-12-09): [practice pattern library v0.1](docs/practice-pattern-library.md) expands existing PT-01–16 with candidate briefs, evidence, criteria, feedback and transfer variants, not new canonical templates, activities, gates or curriculum. Eight families are authoring organization only. Specific timings/anchors remain proposals, not approved assessment thresholds or site navigation. No new decision approval.


- Workstream 05 (2026-12-09): modular learner-view draft + five static HTML illustrations created under existing D15/D22/D23. Temporary editorial format, not approved technical stack or release. Single HTML assembly unsuccessful; independent QA and source/assessment gates open. [Review](content/drafts/M01-U02/review.md).


- Workstream 06 proposal (2026-12-09): [ASSESS-01](docs/handoffs/ASSESS-01-pilot-readiness.md) documents integrated alignment, equivalent static public/private representations and matched comparison conditions; rubric v0.2 and 300 minutes unchanged. Separate private mentor calibration materials v0.3; human calibration and QA retest pending. No new decision or release approval.


- Workstream 01 KB-INDEX-01 (2026-12-09): file-based retrieval index implementation proposal under DA-006; original knowledge and approvals unchanged. Seven proposed slugs and 12 routing profiles are draft implementation details, not new approved architecture, paid dependency or activated Skill. [Verification](docs/research/KB-INDEX-01.md).


- Workstream 01 SKILL-KEM-01 (2026-12-09): proposed draft Skill directory and shared-repo references under DA-006, first v0.1.0 candidate, no new approved architecture/activation or claim promotion. [Structural review](docs/research/SKILL-KEM-01.md). Runtime validation, Evals, human review and owner approval pending.


- Workstream 01 SKILL-UXP-01 (2026-12-09): UX & Product Design v0.1.0 draft under DA-006, proportionate method with optional E04 research lenses and complex-system workflow reference. [Structural review](docs/research/SKILL-UXP-01.md). No new approved scope, library choice, external Skill adoption, knowledge promotion or activation; Evals and human review pending.


## Workstream 11 — measurement stages 1–2 (2026-12-09)
Owner approved the measurement approach and metrics planning in chat. Use mixed methods, baseline/post/delayed evidence, private manual records, no causal claims from one learner. Existing D23 CF1–4/S1–5 and calibrated 06 rubric prevail over proposed duplicate scales; no change to approved curriculum or gate. [Toolkit](docs/feedback-measurement-toolkit.md) stage 3 is proposed, not release approval. No new telemetry or time allocation.


- Workstream 01 SKILL-UIDS-01 (2026-12-09): UI & Design Systems v0.1.0 draft and visual/component workflow under DA-006. Existing owner Ant instruction for authorized Figma design and component decision order retained; academy library choice remains separate. [Structural review](docs/research/SKILL-UIDS-01.md). No new approved scope, library selection, external Skill adoption, claim promotion or activation; Evals and human review pending.


- Workstream 11 owner approval (2026-12-09): stage 3 measurement toolkit approved in chat; [v0.2](docs/feedback-measurement-toolkit.md). Stage 4 [MEASURE-01](docs/handoffs/MEASURE-01-pilot-protocol.md) proposed; existing P01–P06, CF/S and 300-minute budget unchanged. Separate learning, usability and integrated pilots proposed, not release authorization.


- Workstream 01 SKILL-DCR-01 (2026-12-09): Design & Content Review v0.1.0 draft under DA-006, reuses workstream 10 approved finding classification, severity and gates. [Structural review](docs/research/SKILL-DCR-01.md). No new QA policy, score scale, approved scope, claim promotion, release or activation; actual Evals and human review pending.


## Workstream 09 — owner approval (2026-12-09)
Owner explicitly approved React, TypeScript, Vite, Tailwind CSS, shadcn/ui with Base UI, Tabler, code-first component catalog (Figma optional for site development), Markdown/structured content, Playwright/axe and GitHub Pages as initial hosting target. Local progress and backup remain feasibility-dependent; no deployment approval, final design or learner content approval. Evidence: [TECH-06](https://github.com/Liyanok/design-academy/blob/docs/tech-feasibility-2026-12-09/docs/technology/TECH-06-stack-decision-proposal.md), [browser run](https://github.com/Liyanok/design-academy/actions/runs/48374715646). Earlier open stack/library wording superseded for this decision. Foundation implementation authorized in separate branch; D21/D24 and pilot gates unchanged.


- Workstream 11 owner approval (2026-12-09): stage 4 [MEASURE-01 v0.2](docs/handoffs/MEASURE-01-pilot-protocol.md), three pilot types and preparation protocol approved in chat; not authorization to run. Stages 5 analysis preparation and 6 improvement workflow [proposed](docs/feedback-analysis-improvement.md), reuse QA classification and register, no new gates.


- Workstream 01 SKILL-CUR-01 (2026-12-09): Curriculum Design v0.1.0 draft under DA-006; reusable backward alignment, whole-task progression and prerequisite/budget checks consistent with approved curriculum and methodology. [Structural review](docs/research/SKILL-CUR-01.md). No new curriculum, competency scale, threshold, hours, approved scope or release decision; actual Evals and human review pending.


- Workstream 11 owner approval (2026-12-09): stages 5 analysis preparation and 6 improvement workflow approved in chat ([v0.2](docs/feedback-analysis-improvement.md)); actual analysis remains pending. Stages 7–8 [longitudinal measurement and retrospective](docs/feedback-longitudinal-retrospective.md) proposed; reuse existing C/CF/S/G, no new thresholds, learner hours, telemetry or release authorization.


- Workstream 01 SKILL-LCD-01 (2026-12-09): Learning Content Design v0.1.0 draft under DA-006, uses existing methodology and four approved lesson types, objective-driven media and separate author/learner views with protected assessment keys. [Structural review](docs/research/SKILL-LCD-01.md). No new curriculum, methodology, source approval, assessment, scope or release decision; actual Evals and human review pending.


- Workstream 11 owner approval (2026-12-09): stages 7–8 [longitudinal measurement and retrospective v0.2](docs/feedback-longitudinal-retrospective.md) approved in chat. All eight measurement planning stages complete; transition to readiness and evidence-driven maintenance. No pilot authorization, new gates, personal-data publication, telemetry or empirical efficacy claim.


- Workstream 01 SKILL-PA-01 (2026-12-09): Practice & Assessment v0.1.0 draft under DA-006, reuses approved methodology and existing assessment artifacts; evidence-specific tasks, protected live keys, support boundaries, proposed anchors subject to human calibration. [Structural review](docs/research/SKILL-PA-01.md). All seven Skills drafted, not approved or active; no new gate, scoring threshold, scope, automation or release decision. Next stage 18 cross-skill evaluation and dependency review.


- Workstream 01 SKILL-SYSTEM-01 (2026-12-09): [cross-skill coordination contract](skills/coordination-contract.md) proposed under DA-006, lead-by-deliverable and bounded retrieval/fallback, no new approved architecture or active router. Corrected EV-UIDS-12 fixture against existing TECH-06 approval, seven Skill versions unchanged. [Audit](docs/research/SKILL-SYSTEM-01.md). QA and actual Evals/human approval pending.


- Workstream 01 KB-METADATA-01 (2026-12-09): optional version-matched documentary metadata overlays proposed under DA-006; retain original raw fields and claims, distinguish missing confidence from low evidence, use proposed synonym mapping only as navigation and preserve unresolved types/aliases. [Audit](docs/research/KB-METADATA-01.md). No approved schema migration, source/claim promotion, new registry IDs or QA closure; targeted appraisal and runtime validation remain pending.


- Workstream 01 EVAL-SETUP-01 (2026-12-09): [evaluation setup](evals/README.md) proposes local Codex using existing included entitlement where available, pinned text-only A/B/C/D fixture comparisons distinct from native runtime tests; 7 seed cases, maximum 40 runs, staged smoke first. No new subscription, API spend, automatic activation, CI credentials, approved runtime adoption or new release gate. Preparation checks executed; actual model runs and human approval pending.


- Workstream 01 EVAL-SMOKE-PREFLIGHT-01 (2026-12-09): original EV-UXP-04 retained for smoke/rehearsal due to documented worked-example overlap; frozen observable rubric and separate supplementary TR-UXP-01 transfer probe proposed for testing. [Protocol](evals/protocols/EV-UXP-04-smoke.md), [blocked execution record](evals/results/EV-UXP-04-preflight.md). No new approved gate, change to Skill versions/catalog count, model result, activation, QA closure or paid service.


- Workstream 01 EVAL-CLOUD-ATTEMPT-01 (2026-12-09): [Cloud execution attempt](evals/results/EV-UXP-04-smoke-attempt.md) records successful reported A/D fixture preparation but blocked model startup; inventory cross-check passed. Recommend deferring repeated nested Cloud execution, retaining all behavioral tests not_run and using supported local Codex or separately labeled qualitative review if appropriate. No new approved runtime, paid dependency, Skill activation or Gate C change.


- Workstream 01 QUAL-01 (2026-12-09): owner accepted proceeding with qualitative review after Cloud blocker. [Documentary walkthrough](evals/results/qualitative-pilot-walkthrough-01.md) and [fresh-chat protocol](evals/protocols/qualitative-chat-v0.1.md) distinguish manual application from independent qualitative samples and controlled/native Evals. No replacement of Gate C, change to approved lesson/assessment or Skill activation. Actual fresh-chat results pending.


- Workstream 01 SKILL-REV-01 (2026-12-09): seven v0.1.1 draft revisions link proposed coordination contract and unify bounded retrieval and missing-repo fallback. [Revision evidence](docs/research/SKILL-REV-01.md). Original v0.1.0 experiment inputs preserved, no new approval, runtime adoption, behavioral verification or gate change; limited draft-use handoff proposed next.


- Workstream 01 SKILL-01 (2026-12-09): [limited draft-use handoff](docs/handoffs/SKILL-01-draft-use.md) delivered under existing DA-006 boundaries, discoverable from AGENTS/README/manifest. Proposed transition from initial foundation to scoped manual authoring and targeted maintenance; owner said to proceed, not an approval of individual Skills/claims or Gate C. No native installation, new architecture, paid dependency, pilot release or change to P01–P06. Formal validation remains pending.


- Workstream 05 (2026-12-10): candidate 0.2 single-file offline HTML now exists for M01-U02 under D15/D22/D23; scoped KB-01 edits and v0.3 public practice mockups included. Temporary delivery choice, not site schema or new approved decision. [Frozen handoff](content/drafts/M01-U02/delivery-candidate.md); release gates remain open.


- Workstream 03 RB-PILOT-SRC-02 (2026-12-10): exact-use source verification for frozen M01-U02 candidate 0.2 under DA-006/D23. [Review](sources/reviews/RB-PILOT-SRC-02.md). Scoped use recommendation only; NIST optional link access exception and 01/05/owner approval remain. No new approved source/claim status, curriculum or release decision.


- Workstream 01 KB-PILOT-02 (2026-12-10): [exact-use candidate 0.2 professional/source review](docs/research/KB-PILOT-02-final-source-review.md) completed within scoped review, recommendation for P01 approval subject to 03 final rights/access and owner/human sample review; no approved status change, no global source/claim promotion, no release or new decision. All eight optional links accessed in review environment; P02–P05 independent.

- Stage 18.4 (2026-12-10). The owner authorized one replacement A1 and the first D1 under identical verified conditions. The earlier A1 remains a separate access-failure record. Skill promotion and Gate C remain pending. [EV-UXP-04 Windows smoke pair](evals/results/EV-UXP-04-windows-pair.md)

- Stage 18.4 (2026-12-10). Owner authorized the first A1/D1 transfer pair with pinned inputs and the existing rubric. Both runs completed. Independent review and Gate C remain open. [TR-UXP-01 Windows transfer probe](evals/results/TR-UXP-01-windows-pair.md)

- Stage 18.4 (2026-12-10). Owner authorized D2 followed by A2 with the existing isolation, inputs and rubric. Both completed. The results do not close Gate C. [TR-UXP-01 round two and comparison](evals/results/TR-UXP-01-windows-round-2.md)

- Stage 18.4 (2026-12-10). Owner authorized one Skill-only and one Knowledge-only transfer run under the existing protocol, using a supplemental manifest. Both completed. [TR-UXP-01 B/C supplement](evals/results/TR-UXP-01-windows-bc.md)

- Stage 18.4 (2026-12-10). Owner authorized C2 followed by B2 with the existing inputs and controls. The eight-run comparison is recorded for review. [TR-UXP-01 eight-run summary](evals/results/TR-UXP-01-windows-summary.md)


- Workstream 09 implementation (2026-12-10): owner authorized ongoing live development publication in chat, not official course release; existing GitHub Pages passing-check deployment retains this scope. DESIGN-03 original display assets integrated as development comparison candidate (TECH-12); no new logo or functional palette approval, exact header sizing/placement await 08 review. No change to P01–P05, content approval or recognition rules.


## Workstream 12 — cloud accounts and persistence (2026-12-10)
Owner approved the ten-stage workplan in chat and requested account-based continuity. [CLOUD-01 proposed requirements](docs/cloud/CLOUD-01-requirements.md) and [CLOUD-02 proposed experiment](docs/cloud/CLOUD-02-poc.md) record the planning scope; Firebase and Neon are trial candidates, Supabase reserve. No final provider, production scope, real-data processing, billing, account creation, implementation, deployment or pilot release approved. D21 and existing learning gates unchanged until explicit scope revision.


## Workstream 12 — CLOUD-11 Firebase setup evidence and auth checkpoint (2026-12-14)
Owner supplied Codex report, verified repository file at [7cc3f589](https://github.com/Liyanok/design-academy/blob/7cc3f589f2b583c3932bb114102d77e348918d13/docs/cloud/CLOUD-09-firebase-setup-report.md): Spark/no cost immediately before setup, one Web app registered without Hosting, one default Firestore Standard Native in London europe-west2, Production deny-all rules inspected, scheduled backup off, no Auth provider. Separate Cloud Billing linkage and actual client denial unverified. London trial creation approved and executed by Codex; no production region decision. Proposed owner approval for Email/Password test only and two synthetic example.com accounts, no real identities, no permissions or rules changes until preflight results. Added [Firebase local auth checkpoint](https://github.com/Liyanok/design-academy/tree/experiment/cloud-poc-local/experiments/cloud-poc/firebase-browser) at 5e1ace1, config guard, two separate accounts/contexts, logout/relogin and guest/authenticated actual deny probes. CI 49244089400 in_progress/pending; no hosted Firebase browser results yet. Neon run 49242420039 all three jobs success and log marker confirms no-config Chromium fails closed; no hosted JWT/positive save verified. Both providers: run controlled auth preflight sequentially via Codex on isolated worktree; only after verified denial proceed with membership and scoped rules. No new provider settings, no credentials, spend, actual learner data, live site deployment or provider selection by this chat.


- Workstream 05 (2026-12-14): under existing D15/D22/D23 and owner authorization to proceed within approved scope, fixed duplicate practice navigation and applied 03-recommended R010 optional-source fallback; frozen candidate 0.3 and isolated browser preflight verified. [R02 evidence](content/drafts/M01-U02/delivery-candidate-v03.md). This is an editorial correction and author verification, not a new curriculum/architecture decision, source or release approval. No gate closed; historical 0.2 retained.


- Workstream 06 (2026-12-14): owner authorizes autonomous continuation within previously approved decisions, with explicit stops for material new decisions/scope/budget, inaccessible account/device action, required human review or real blocker. [ASSESS-01 R02/R03 recheck](docs/handoffs/ASSESS-01-pilot-readiness.md) records current candidate 0.3 alignment and bounded actual private browser tests. Human calibration required; P03 not passed, no new rubric threshold, content approval, release or GO decision. Existing D15/D23/P01–P06 unchanged.


- Workstream 03 (2026-12-14): owner authorized independent maintenance within existing approved scope. [R01](docs/handoffs/R01-pilot-source-recommendation.md) and [RB-SYNC-02](sources/reviews/RB-SYNC-02.md) preserve scoped recommendations, reconcile source IDs and no claim/approval promotion. P01 remains in_review.


- Workstream 06 proposal (2026-12-14): [calibration refinement](docs/assessment-calibration-refinement.md) follows actual first human rating round. Proposed simpler anchor descriptions and neutral separate response areas, unchanged objectives, hours, criteria and candidate threshold. Human retest and confirmation pending; P03 not passed; no new approved decision, release or site scope change.


- Workstream 06 proposal (2026-12-14): second human calibration completed with full alignment in three synthetic cases. [Scale decision proposal](docs/assessment-calibration-refinement.md): simplify introductory M01-U02 to 0–2 attainment, preserve above-target reasoning in qualitative feedback; alternative retain 0–3 for meaningful diagnostic differentiation. Owner decision pending; no change to active scale, target semantics, hours, objectives or gates. P03 open.


- **Approved — M01-U02 pilot assessment scale (2026-12-14, owner in chat):** 0–2 attainment only for this introductory pilot. 0 reviewed non-demonstration, 1 partial, 2 meets; separate not-assessed/provisional/critical status; above-target reasoning in qualitative feedback. Preserve prior ratings and version history, no global scale change. [Assessment v0.4](docs/assessment-pilot.md), [calibration](docs/assessment-calibration-refinement.md). Target semantics unchanged; no new validated threshold, time, objectives, gate or release. Private format updated and bounded checks passed; P03 pending final focused mentor confirmation/target-device and coordination checks. No GO.

- Workstream 03 (2026-12-14), maintenance under DA-005/006. [RB-VERIFY-03](sources/reviews/RB-VERIFY-03.md) documents R298 selected sections, structural checks and a manifest reference correction. No new decision, approval or change to the scale.


- Workstream 06 (2026-12-14): focused v0.4 human check aligned at criterion and flag level; overall target judgment needs clarification. [Decision reminder](docs/assessment-pilot.md) restates existing all-core/three-pair/completeness/S4/flag rule, no new threshold or scale decision. Human confirmation pending. P03 not passed, no GO.


- Workstream 06 (2026-12-14): independent follow-up revealed remaining duplicate-observation and target-decision discrepancy. Clarified existing distinctness rule and proposed manual decision aid; focused human calibration reopened. No change to owner-approved 0–2 scale, target, time, objectives or gates. [Refinement](docs/assessment-calibration-refinement.md); P03 open, no GO.


- Workstream 06 (2026-12-14): aided R03 confirmation aligned 2/2; owner-recommended adjacent evidence and removal of redundant target question incorporated in private mentor guide r1. Proposed reviewer UI/derived conclusion handoff for 07/08/09/10; no site feature approval, no automatic semantic scoring or change to target/scale/gates. Human scoring calibration complete in bounded aided scope; P03 open for target-device/coordination/QA. [Refinement](docs/assessment-calibration-refinement.md).


- Workstream 06 (2026-12-14): [ASSESS-02](docs/handoffs/ASSESS-02-integrated-review.md) documents final assessment-side alignment and 34/34 isolated named decision-routing tests plus 810/810 eligibility combinations. Reproducible public-safe script, private ZIP verified locally; no change to approved 0–2 scale, objectives, local target semantics, hours, source status, site scope or gates. Independent QA and target-device/coordination checks outstanding; no GO.


## Workstream 12 — CLOUD-12 authorized browser test preparation (2026-12-15)
Prior snapshot: 042bd64e16e34ef66983535aaafcc9c7f4079d2f. Verified Codex report at 31c95fe4d78ea7e315e6e8335f389605cddc3a6b (Firebase 12/12, Neon 2/2 limited UI preflight), CI 49244089400 success. Neon rechecked 2 auth accounts, zero memberships/progress/ops. Prepared parallel authorized SDK/browser tests at ac5c0e181a182395b6f7ad626010b6a950cef6f6; CI 49569780473 in_progress/pending. No actual hosted positive writes, grants, changes to provider configuration, spend or live site. [CLOUD-12](docs/cloud/CLOUD-12-authorized-checkpoint.md) sets scope, credential recovery/fresh pair recommendation, and execution gate. Needs owner/Codex local browser and explicit verified synthetic membership. Existing account credentials not recoverable from current evidence, no deletion/reset. No provider selection or C01–C14 closure.


## Workstream 12 — CLOUD-13 hosted evidence and concurrency diagnosis (2026-12-15)
Codex report [CLOUD-12 hosted results](https://github.com/Liyanok/design-academy/blob/63acc165047f16e34bb0b2f6750f8cd79b3ec79d/docs/cloud/CLOUD-12-hosted-results.md) verified in repository. CI 49569780473 success. Both providers confirmed positive authorized save and independent-session reread, isolation checks within differing scope, replay/stale rejection. Firebase independent writes passed, same-activity race unverified; Neon independent writes failed (only L1 rev2 persisted), same-activity skipped. Both logout checks passed separately. Firebase A L1 rev3/L2 rev1, Neon A L1 rev2 only; B empty per report. Direct Neon read corroborates one progress row, two ops, 4 auth accounts, 2 memberships, default read committed. Log query unavailable, no root cause verified. No trustworthy measured quota delta. Prepared [CLOUD-13 diagnostics](https://github.com/Liyanok/design-academy/blob/97a89a2d22f92988b3e7f9945852da68f2fe12de/experiments/cloud-poc/CONCURRENCY-DIAGNOSTIC.md) at 97a89a2d22f92988b3e7f9945852da68f2fe12de; exact partial-state guard, unique operation IDs, per-request sanitized outcomes, no new accounts or reset, Firebase 2 and Neon 2–4 logical writes only. CI 49579934074 in_progress/pending; hosted diagnostic not run. No cloud writes or permission changes by this chat. Owner reports 5% Codex quota remaining: defer local diagnostic until replenishment, no new Codex request now. No provider selection, live change, paid upgrade or C04 closure. Offline durability, mentor, expiry/revoke, resume, migration/restore and comparative resource measurements remain open.


## Workstream 12 — CLOUD-14 targeted diagnostic correction (2026-12-15)
Verified [CLOUD-13 hosted report](https://github.com/Liyanok/design-academy/blob/0acee8e976031b51413ac1caa755eda64e1b968f/docs/cloud/CLOUD-13-diagnostic-results.md), CI 49579934074 success. Firebase one save succeeded, second permission-denied; L1 rev4 completed and L2 unchanged. Data preservation observed, original rejection cause and explicit conflict behavior unverified. Neon stopped before baseline snapshot or any saves; direct read confirms L1 rev2 in_progress only, four auth accounts, two active learners, two operations. No new concurrency conclusion. Prepared [CLOUD-14](https://github.com/Liyanok/design-academy/blob/39a3c1f0acae5833bd6ded7634346fa2bfd6839a/experiments/cloud-poc/CLOUD-14.md) at 39a3c1f0acae5833bd6ded7634346fa2bfd6839a: classify stale Firebase update only after same-identity server reads confirm missing operation and newer revision, preserve original error code and evidence, no retry/overwrite; 8/8 isolated logic tests passed, hosted verification pending. Instrument fixed preflight steps and safe error categories, distinguish Neon login/session failure, update exact baseline and assert winner state, optional read-only mode. CI 49623056824 in_progress/pending. No cloud writes, accounts, grants, rules, billing or live site change. Next small Codex execution after successful CI using existing credentials, max two Firebase and two to four Neon logical saves; stop on preflight failure, report exact sanitized step, no automatic reruns. C04 and selection remain open.


## Workstream 12 — CLOUD-15 Neon identity diagnosis (2026-12-15)
Verified [CLOUD-14 hosted results](https://github.com/Liyanok/design-academy/blob/6ee5be2da8dcf8439c5020eee989908f488904ab/docs/cloud/CLOUD-14-diagnostic-results.md), exact CI 49623056824 success. Firebase same-activity test passed: L1 rev5 completed, L2 rev1 unchanged, losing request classified conflict by server-revision evidence while retaining permission-denied. No claim original denial cause resolved. Neon login A/A2/B and identity matching passed, read-A denied before any writes. Direct SQL confirmed 2 active learner members matching auth IDs, L1 rev2 in_progress unchanged. Reviewed current read/save definitions and authenticated execution. Added sandbox-only restricted academy_api.identity_probe(expected_actor text), three booleans only, authenticated execute, anonymous/public revoked, fixed search_path; SQL authenticated-role no-JWT simulation all false. No existing auth grants, policies, progress or accounts changed. New [CLOUD-15](https://github.com/Liyanok/design-academy/blob/36dffe71a62d28e29159bd0bc264bdf8109b52e4/experiments/cloud-poc/CLOUD-15.md) records probe and runner at 36dffe71a62d28e29159bd0bc264bdf8109b52e4, preserves 42501 and checks all three contexts. CI 49624615415 in_progress/pending; actual JWT probe not yet run. Next Codex bounded Neon-only read-first investigation, permits justified focused client fixes and up to two read-only retests, writes only if baseline matches (max 4 logical saves). Owner prefers balanced token use, not under-testing. Firebase no rerun for this issue. No billing, production changes, provider selection or Neon C04 closure.


## Workstream 12 — CLOUD-16 API cache refresh and bounded retest (2026-12-15)
Verified CLOUD-15 report at 3a8d3671: first read-only pass, second PGRST202 at identity-probe-B before writes; CI 49624615415 passed. Hosted Neon catalog and grants confirmed; used Data API update to refresh schema cache. Initial partial update unexpectedly omitted max rows/CORS; immediately restored complete previous configuration and verified exact readback. No progress, membership, grants, billing or live site changed. Cache inconsistency remains hypothesis. [CLOUD-16](docs/cloud/CLOUD-16-neon-cache-retest.md) specifies two read-only passes then one bounded write test only if prerequisites pass, safe request metadata, and stop rule if recurrence persists. No repeated indefinite investigation; if blocked focus remaining Firebase tests while keeping Neon as trial candidate. No C04 Neon closure/provider selection.


## Workstream 12 — CLOUD-17 provider investigation checkpoint and recovery candidate (2026-12-15)
Reviewed [CLOUD-16 hosted retest](https://github.com/Liyanok/design-academy/blob/434cfb69c979bb7aa9f64652941b02b1d0321451/docs/cloud/CLOUD-16-neon-results.md): first read-only run had identity false despite bearer header; second passed. No writes, cause unresolved; direct SQL verification unavailable to Codex. Per CLOUD-16 stop boundary, pause Neon C04 investigation and preserve sandbox, no final provider choice. Firebase leading candidate on observed evidence, continue remaining recovery/security tests. Prepared [CLOUD-17](https://github.com/Liyanok/design-academy/blob/974127bdf91966e07a81b594c7a0a4a7473c22a2/experiments/cloud-poc/CLOUD-17.md) at 974127bdf91966e07a81b594c7a0a4a7473c22a2: candidate pending journal and 14 local unit scenarios, memory-only default, explicit trusted-device opt-in only for synthetic POC, account-scoped validation, no auto overwrite, stable operation ID, server reread before clearing. CI 49640748468 queued at check; no unit or hosted success yet claimed. Local browser storage privacy, multi-tab journal, actual restart/network, UI, resume, migration/export/restore and mentor/revoke remain open. No cloud settings, accounts, grants, charges or site changes. No production provider/retention policy approved.


## Workstream 12 — CLOUD-18–20 local recovery, portability and revocation verification (2026-12-15)
Owner requested autonomous work until local operator required. Verified CLOUD-17 CI 49640748468 success, 14/14 recovery controller cases. Prepared Hebrew local synthetic recovery UI with actual Chromium persistent profile restart, real browser offline flag, intercepted mock API and lost ACK simulation; Web Locks per actor/profile, trusted-device opt-in, no untrusted durable journal, explicit conflict discard confirmation and re-read. CI 49642912967 success on e5821b2; logs job 152894411519 confirm R01–R14, BR01–BR08, P01–P12, prior 8 conflict evidence assertions. Portability uses actual site v1/v2 parser (identical to dev 695f4b6); synthetic-only preview, ownership, no overwrite, source preserved, no automatic real-data import. Official docs checked 15 Dec: Firebase Standard free 1 GiB/50k reads/20k writes/20k deletes daily and 10 GiB outbound monthly; managed backups, PITR, restore, clone/export-import require billing. App-level progress export is not full backup. See [CLOUD-19](https://github.com/Liyanok/design-academy/blob/97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877/experiments/cloud-poc/CLOUD-19.md). Extended local Firestore emulator tests F01–F10 passed in job 152896732804, run 49643566102 at 7be3e86: scoped mentor assignments, existing-client revocation, synthetic export and restore into fresh emulator state, idempotent replay and stale preview rejection. No actual hosted restore/deletion. Prepared [CLOUD-20](https://github.com/Liyanok/design-academy/blob/97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877/experiments/cloud-poc/CLOUD-20.md) recovery/mentor hosted runners at 97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877; latest CI 49643735130 in_progress/pending. Owner/Codex required for actual Firebase browser and authorized admin setup; one existing-pair logical recovery save and, only after success and explicit synthetic mentor approval, one new mentor account and limited membership followed by deactivation in same session. No cloud writes, grants, account creation, billing or live site changes by this chat. Remaining hosted C03/C07, expiry, actual lost ACK, lifecycle/retention, quota/latency and provider/production decisions; Neon paused, no provider selected. No routine manual export requirement. Local controller/UI are POC, not integrated site or full QA.


## Workstream 12 — CLOUD-21 hosted recovery/mentor evidence and final scoped checkpoint (2026-12-15)
Verified [CLOUD-20 report](https://github.com/Liyanok/design-academy/blob/9b1d235455514d98cb80fd69d67a93001e4b4e28/docs/cloud/CLOUD-20-firebase-results.md) and exact CI 49643735130 success. Hosted recovery 5/5 and mentor 3/3: offline queue/restart/replay verified; A L1 rev5 completed/L2 rev2 in_progress, B empty, synthetic mentor deactivated and same-session denied. No metered usage counts. Firebase provisional first choice, Neon paused, no provider or production approval inferred. [Evidence review](docs/cloud/CLOUD-21-evidence-review.md) records comparative limits, current official pricing, illustrative usage assumptions and production gaps. Prepared final hosted runner at 52360e894ed8f028dde130b09b725ecf93fd23fb, CI 49648019109 in_progress/pending: token refresh/invalid signature REST checks (not natural expiry), five read samples, A owner-bound export, one independent synthetic B fixture restore and idempotent retry; no deletion, new user, grant, spend or live change. Operator needed only for hosted execution; latest CI pending at check. Actual backup/recovery policy, physical-device and independent QA, privacy/retention and provider approval remain open.


## Workstream 12 — CLOUD-22 provider recommendation, pending owner decision (2026-12-15)
Verified [CLOUD-21 hosted report](https://github.com/Liyanok/design-academy/blob/0a2f9298e1ef1cdc6b38a53d578464678a05933a/docs/cloud/CLOUD-21-firebase-results.md) and exact CI 49648019109 success. Six stages passed: forced auth refresh, invalid signature denied 403, five warm reads median 250 ms, private export ownership checks, independent synthetic B-owned fixture restore one logical save 1504 ms, idempotent replay with A unchanged. No isolated metered delta; cumulative counters not attributed to run. No actual token expiry, full disaster recovery or production release. [CLOUD-22](docs/cloud/CLOUD-22-provider-recommendation.md) records scoped evidence disposition C01–C14, recommends Firebase Spark for next isolated synthetic integration only and requests owner approval. Neon paused, preserved alternative; no provider universally disqualified. No further Codex run for this decision. No new cloud changes, costs, accounts or live site changes by this chat; no waiver of production gates.


## Workstream 12 — CLOUD-23 owner decision and isolated integration (2026-12-15)
Owner explicitly approved Firebase free plan and autonomous architecture/isolated synthetic integration in chat. Scope: Firebase Authentication + Firestore Standard Spark as implementation candidate, no production region/real accounts/data, paid services, change to live site or release. CLOUD-22 proposed selection is now approved for that scope; other production gates unchanged. Neon paused, sandbox retained. [CLOUD-23 architecture](docs/cloud/CLOUD-23-integration-architecture.md) defines branch experiment/firebase-site-integration pinned at 695f4b6c1223e46112ab82e3ccff577ff1b0e6b5, provider-neutral port, existing two-fixture mapping, default memory-only, separate lab entry, no demo migration, remaining decisions/handoff. Branch created; implementation/test results tracked separately.


## Workstream 12 — CLOUD-24 isolated integration implementation (2026-12-15)
Following explicit CLOUD-23 approval, created actual React/TypeScript site lab on experiment/firebase-site-integration, exact fb761273ae8fb55c9b27b74ac8709dc01b964422, using existing catalog, LessonReading, UI components and tokens; typed session/port/mock and guarded modular Firebase adapter. Normal build excludes lab and release blocked. Initial CI 49650493071 build, isolation and lab build steps successful; full workflow completed/cancelled at check. Latest strengthened revision CI 49650873481 in_progress/pending. No unrun test success claimed. [CLOUD-24](docs/cloud/CLOUD-24-integration-handoff.md) records handoff and scoped hosted operator runner, one logical existing-pair mutation only; updated lock and CI required. No production region, real data, persistent-device policy, resume pointer or release approval. One pending op memory-only in lab; durable recovery separately verified in POC. Dev head 695f4b6c1223e46112ab82e3ccff577ff1b0e6b5, no cloud changes, charges or live site changes.

## Workstream 07 — D25 progress experience (2026-12-16)
Owner approved the product direction in [PEX v0.2](docs/product-progress-experience-proposal.md), following 15 Dec research/proposal. See [PROD-02](docs/handoffs/PROD-02-progress-experience.md) and journal. D21/D24 and all existing R1 allocations retained, with prioritization inside scope (not an estimate or change in release criteria). Detailed design and evidence/assessment specifications remain open; no development, production sync or release approved here.


## Workstreams 08/09 — Rubik site typography (2026-12-16)
Owner explicitly approved replacing Noto Sans Hebrew Variable with Rubik for the development preview after a technical and reading-evidence comparison with Heebo (Assistant excluded by owner preference). [Research and handoff](docs/design/typography-rubik-2026-12-16.md); [implementation](https://github.com/Liyanok/design-academy/commit/71dd2fc4bd9b796c81814bfaca868c1cf935ccbc). Use one local self-hosted variable family, Rubik 5.3.1, OFL-1.1; keep existing text sizes, weights, spacing, colors and layout. No claim of superior Hebrew reading performance. Normal/italic, Hebrew and Latin, license and local-only requests covered by targeted regression; npm lock generated and read back, local npm ci and license script passed; CI build and release-block check passed; full browser/preview deployment [run 49829147020](https://github.com/Liyanok/design-academy/actions/runs/49829147020) still in progress. No official course release, content, cloud, assessment, or brand-palette change. Human and independent typography QA remain open.


Rubik follow-up 16 Dec: [CI/deploy 49829147020](https://github.com/Liyanok/design-academy/actions/runs/49829147020) passed all 184 tests, smoke/build/performance and deployment; direct external home/lesson CSS and visual spot check verified Rubik and unchanged reading scale. [Evidence](docs/design/typography-rubik-2026-12-16.md). Human reading and independent manual QA remain open; no new release decision.


## Workstream 00 — D26 AI resource efficiency (2026-12-16)
Owner supplied preliminary Codex diagnosis and authorized cross-project operating policy [AI-EFF-01](docs/ai-resource-efficiency.md). Target 25–40% is a hypothesis, not measured savings or a hard cap. Preserve quality gates, research depth, autonomy and pinned eval conditions. Targeted startup reads, deterministic batching, valid evidence reuse, checkpoints and lightweight routine measurement; no new architecture, telemetry, broad experiments or paid usage.


## Workstream 04 — D27 Guided Independent Learning Studio (2026-12-16)
Owner explicitly approved the researched proposal after expressing concern that approval/submission/testing routines felt school-like. Approved policy LM01–10: preserve 4C/ID, CF/K/S/PT, local criteria, practice and learning objectives; no routine grades or submissions, no navigation locks for published content, self-check and optional bounded AI, mentor-initiated early support and learner-initiated consultation, project-based authentic critique. Four planned human review windows (G1, G2+G3, G4+G5, G6), G0 informal, intermediate review where important; evidence remains required to claim attainment, not to access content. Pilot 0–2 calibration local only; no formal numeric grade exposed routinely. Refines D14–D20, D23, D15 learner gate semantics and D25 product semantics; 300 hours and 9 modules/36 units/108 topic anchors retained, internal allocation review by 02. [LEARN-02](docs/handoffs/LEARN-02-studio-transition.md) and [LEARN-03](docs/handoffs/LEARN-03-pilot-studio.md) define priority, evidence and responsibilities; prior baseline pinned in journal. Existing P01–P06 readiness and independent/human quality checks remain, no changes to code, deployment or release/GO authority. Research is a focused design review, not direct proof of an optimal number of reviews, full claim approval or learner outcomes.


## Workstream 00 — D28 limited publish-first pilot validation (2026-12-17)
Owner explicitly approved publishing the exact reviewed 0.4 pilot first and checking the actual published site afterward; approved targeted prerequisite reinforcement instead of requiring M01-U01 completion and temporary restricted local private retention through pilot analysis then deletion of identifiers/raw personal records, retaining generalized professional conclusions. Authorize 09 to deploy only exact approved learner-facing static RC `03e4b17a37196423fb1e824260509de826bec8d6` to a separate public validation path on existing GitHub Pages, preserve preview and release protections for unrelated content, manifest verification, rollback and immediate live smoke. Publicly retrievable, not access-controlled; no private materials or personal data, no commercial/full-course release, cloud or paid service. Narrow sequencing exception: deployment for validation before final P03–P05 closure; not learner-run GO, not removal of P01–P06 quality requirements. Resolve applicable learner readiness/target access before delivery and private runtime/consent before optional samples. Previously accepted limited screen-reader deferral remains not verified, revisit for broader launch. [Evidence](https://github.com/Liyanok/design-academy/blob/6cb17433d07856d0422f3096b52fd6cfe6f1170c/PROJECT_JOURNAL.md). No actual deployment by 00.


## Workstream 14 — FEEDBACK-01 approved pilot survey and completion (2026-12-18)
Owner explicitly approved all 19 FEEDBACK-01 questions unchanged and the professional end-of-unit screen following the independent pilot audit: reflection, return to learning and optional survey, no grade or lock. Approval covers isolated implementation and author checks, not deployment. Local-only draft/export, no identifiers/cloud/telemetry, existing D27 and P gates preserved. [FEEDBACK-01 exact implementation and handoff](docs/handoffs/FEEDBACK-01-pilot-survey.md#2026-12-18--owner-approval-and-exact-implementationauthor-qa-supersedes-v01-pending). Independent 10 validation and 00/09 release coordination remain.


## Workstream 00/10 — D29 bounded instructional clarity trial (2026-12-21)
Owner approved proceeding with the QA-R11 proposal and sample revisions. Scope: isolated M01-U02 0.5 source candidate, shared C1–C10 standard and existing LCD/DCR v0.1.2 candidate extensions, targeted eval and private novice verification; no new Skill, no activation, no general rollout, merge or deployment before independent exact review, reader evidence and subsequent approval. D27, approved objectives/criteria, prior frozen 0.4 and current live pilot remain unchanged. [Draft PR #5](https://github.com/Liyanok/design-academy/pull/5) and CLARITY-01 handoff. No raw personal feedback or learner records.

## Workstream 03 — M01 integrated-source approach (owner approval, 2026-12-21)
Owner approved the approach in [SRC-M01](docs/handoffs/SRC-M01-integrated-learning-route.md): use exact selected existing learning segments where suitable, Hebrew bridging/equivalent fallback, original practice and feedback; M01 first, no expansion to other modules pending evaluation. Preserve D27, syllabus, CF, objectives, budget and existing frozen/live 0.4. 04/05/15 review, authorized Campus IL content verification, exact-source/rights and independent QA remain; no specific new source approval, merge, publication, site/curriculum change or gate change implied. 00 to reconcile decision numbering and cross-stream coordination as needed.

## Workstream 08 — owner approval of Calm & Playful learner design (2026-12-23)
After reviewing the private interactive design on a separate URL, the owner explicitly approved this design direction and authorized updating the actual learner site now, iterating on it subsequently. Scope is the existing published M01, not M02 or broad course release. [DESIGN-PEX-02 review](https://github.com/Liyanok/design-academy/blob/ace8a2aeaab52a6f0e4d1f362a3fdd247b0ced37/docs/handoffs/DESIGN-PEX-02-calm-playful.md), [learner source](https://github.com/Liyanok/design-academy/commit/9b9db58f84590ca49b7d0fb700c070d02ebb6c97), [release overlay](https://github.com/Liyanok/design-academy/commit/fdc945f1a1fa78531596c9b225741e647fda8811). D25/D27 remain; existing learner progress contract retained, no demo data, no professional achievement or competence assertions without evidence rules, no cloud/paid dependency. Old /m01 and pilot preserved. This approval authorizes scoped design rollout contingent on checked deployment, not independent or learner outcome acceptance.
