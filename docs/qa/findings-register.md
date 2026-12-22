# Findings register
2026-12-09 | Initial bounded review. See [QA-R01](review-reports/QA-R01.md).
| ID | Type | Severity | Finding | Owner | Status |
|---|---|---|---|---|---|
| QA-0001 | Suspected | P1 | Diagnostic/post differences may undermine interpretation of gain | 06 + 04 | Private variant checks reported by 06; matched conditions verified in docs; human calibration and independent private checks pending |
| QA-0002 | Improvement | P2 | Current status summary contains historical statements without clear snapshot boundary | 00 | Closed (current snapshot separated; prior archive blob exactly verified) |
| QA-0003 | Suspected | P1 | 300h plan has no external reserve; feasibility unmeasured | 02 + 04 | Open; pilot and early module timing |
| QA-0004 | Suspected | P1 | Text-only representations may weaken interface analysis transfer | 05 + 06 | Closed (scoped visual assets verified; P04 pending) |
| QA-0005 | Improvement | P2 | Consider earlier meaningful practice | 04 + 05 + 06 | Rationale reviewed; timing/checks pending |
| QA-0006 | Confirmed | P1 | Clean learner package not yet assembled (known draft gap) | 05 + 09 | Closed (scoped separation verified; final delivery P04/QA-0023 pending) |
| QA-0007 | Improvement | P2 | Include opportunity framing at appropriate scope | 01 + 05 | Open |
| QA-0008 | Suspected | P1 | Heterogeneous claim metadata and 91 null parsed confidence values | 01 | Partial: 91 genuine confidence gaps and 47 types unresolved; overlay pins stale after registry/alias update |
| QA-0009 | Suspected | P2 | 22 claims lack lexical source references in index | 01 + 03 | Partial: original locators traced; alias intake recorded; refresh version-matched overlay and recheck access |
| QA-0010 | Suspected | P1 | Skill runtime depends on repository-relative paths outside package | 01 + 09 | Open; target-runtime and fallback tests |
| QA-0011 | Improvement | P2 | Extend baseline evaluation to distinguish skill and knowledge contribution | 01 + 10 | Closed (A/B/C/D x2 comparison exists; efficacy and independent human review not passed) |
| QA-0012 | Improvement | P2 | Add cross-skill coordination evaluations | 01 + 10 | Open |
| QA-0013 | Suspected | P1 | Early independent performance targets need validation | 02 + 04 + 06 | Open |
| QA-0014 | Improvement | P2 | Explicit earlier use of existing design system instances | 02 + 05 + 06 | Open |
| QA-0015 | Confirmed | P2 | Module versus unit prerequisite semantics ambiguous | 02 + 07 + 09 | Open |
| QA-0016 | Improvement | P2 | Introduce relevant accessibility basics before component/form practice | 02 + 04 + 05 | Open |
| QA-0017 | Suspected | P1 | Mentor workload estimate unvalidated | 04 + 06 + 11 | Open |
| QA-0018 | Confirmed | P2 | No explicit zero-eligible-next-action acceptance case | 07 + 08 + 09 | Open |
| QA-0019 | Suspected | P1 | Published progress denominator changes may mislead | 07 + 08 + 09 | Open |
| QA-0020 | Suspected | P1 | Local persistence recovery and backup freshness untested | 07 + 09 | Open |
| QA-0021 | Improvement | P2 | Recognition identity across rule versions | 07 + 06 + 09 | Open |
| QA-0022 | Suspected | P1 | MVP implementation effort and end-to-end slice unvalidated | 07 + 09 | Open |
| QA-0023 | Suspected | P2 | Modular learner package delivery/navigation untested | 05 + 09 | Closed (scoped exact 0.3 and 0.4 offline/browser/navigation retests passed; P04 manual checks pending) |
| QA-0024 | Confirmed | P1 | Component bootstrap failed; planned component source absent | 09 | Closed (planned components and Tabler present; build/Chromium checks passed; Firefox separate) |
| QA-0025 | Confirmed | P1 | Dependency lockfile absent; routine CI uses npm install | 09 | Closed (committed lockfile and npm ci verified at tested head) |
| QA-0026 | Suspected | P1 | Generated-source write workflow and final-head CI provenance | 09 | Partial: exact isolated site tree, build/refusal/normal-dist isolation verified; generator write workflow/merge permissions open |
| QA-0027 | Improvement | P2 | Expand gallery tests to actual component and lesson flows | 08 + 09 + 10 | Partial: exact 0.4 site Chromium independent route/reflow/keyboard/zoom checks passed; TECH-19 synthetic Firefox recovery; pilot alternate engines, manual AT/design/target review pending |
| QA-0028 | Improvement | P2 | Reconcile design handoff with optional Figma/code-first process | 08 + 09 | Closed (DESIGN-02 code-first handoff supersedes prior Figma parity requirement; visual approval separate) |
| QA-0029 | Confirmed | P2 | Candidate 0.3 manifest has truncated L03 learner blob SHA | 05 + 01/03 informed | Closed (scoped 0.3 correction and 13/13 current 0.4 manifest pins independently verified) |
| QA-0030 | Confirmed | P2 | Three h2→h4 jumps in standalone lesson headings | 05 | Closed (scoped exact 0.4 source and site browser heading hierarchy no jumps) |
| QA-0031 | Confirmed | P1 | M01-U02 0.4 v01 does not visibly connect role/context to several claimed design implications; common system and comparison factors under-specified | 05 + 04 + 10 | Open; [QA-R11 #3](review-reports/QA-R11.md#3-focused-evidence-review-12-locations-grouped-into-register-findings); reader effect not measured, proposal pending owner approval |
| QA-0032 | Confirmed | P1 | M01-U02 0.4 v02 alternative screens change appointment data and omit the visual baseline needed for the comparison | 05 + 10 | Open; [QA-R11 #3](review-reports/QA-R11.md#3-focused-evidence-review-12-locations-grouped-into-register-findings); data parity and reader check after proposed revision |
| QA-0033 | Confirmed | P1 | M01-U02 0.4 essential beginner explanations include ambiguous term/scenario wording and insufficient text-to-figure mapping across L01–03 | 05 + 04 + 01 + 10 | Open; [QA-R11 #3](review-reports/QA-R11.md#3-focused-evidence-review-12-locations-grouped-into-register-findings); actual comprehension and possible cumulative burden not independently measured; [QA-R11 §11](review-reports/QA-R11.md#11-2026-12-21--comparative-teaching-structure-and-context-of-use-extension) confirms residual terminology in 0.5, no closure |
| QA-0034 | Suspected | P1 | Existing broad beginner-suitability criterion, practice instruction/redundancy patterns and limited first-reading evidence may miss core comprehension barriers across releases | 04 + 01 + 05 + 06 + 10 + 11 | Open; [QA-R11 #5–8](review-reports/QA-R11.md#5-proposed-editorialteaching-standard-extension-to-existing-content-review-and-lesson-workflow-not-a-new-gate); proposed process extension and human validation pending |
| QA-0035 | Confirmed | P1 | M01-U02 0.4 and 0.5 source retain delayed combined self-check and weak local signaling between concept clusters; L01 first-use and transitions complicate isolated context distinction | 04 + 05 + 10 + 11 | Open; [QA-R11 §11](review-reports/QA-R11.md#11-2026-12-21--comparative-teaching-structure-and-context-of-use-extension); course comparison lesson access and effect on comprehension not_checked; proposed sequencing review, independent render/reader retest pending |
| QA-0036 | Confirmed | P1 | M01-U03 0.2 L01 does not guide safe start when the editable file has no blank page; page-switch action is conditional without early recovery | 05 + 04 + 10 | Open; [QA-R12 §QA-0036](review-reports/QA-R12.md#qa-0036--p1--l01-blank-page-recovery-and-page-navigation-c1-c2-c7); actual account/novice check pending |
| QA-0037 | Confirmed | P1 | M01-U03 0.2 nesting diagram highlights the date layer in the list but the frame on canvas, conflicting with the selection concept and test | 05 + 10 | Open; [QA-R12 §QA-0037](review-reports/QA-R12.md#qa-0037--p1--nesting-figure-sends-incompatible-selection-signals-c5-c7-c8); actual affected render and novice prediction pending |
| QA-0038 | Confirmed | P1 | M01-U03 0.2 L02 centering method calculates offset but omits adding rectangle Y to get label field value for varied text heights | 05 + 04 + 06 | Open; [QA-R12 §QA-0038](review-reports/QA-R12.md#qa-0038--p1--l02-label-centering-procedure-does-not-specify-absolute-y-for-changed-text-height-c7-c8); verify in editor and novice check |
| QA-0039 | Confirmed | P2 | M01-U03 0.2 allows equivalent editable screen but L03 assumes reference names/measurements and links to instructions as if it were the file | 05 + 04 + 06 | Open; [QA-R12 §QA-0039](review-reports/QA-R12.md#qa-0039--p2--equivalent-editable-screen-route-is-advertised-but-not-operationally-bounded-c2-c3-c7); clarify entry condition and test alternate path |

See [QA-R02](review-reports/QA-R02.md) and [QA-R03](review-reports/QA-R03.md). See also [QA-R04](review-reports/QA-R04.md). See also [QA-R05](review-reports/QA-R05.md). See also [QA-R06](review-reports/QA-R06.md). See also [QA-R07](review-reports/QA-R07.md). See also [QA-R08](review-reports/QA-R08.md), [QA-R09](review-reports/QA-R09.md) (2026-12-14) and [QA-R10](review-reports/QA-R10.md) (2026-12-17). 30 total; 10 scoped closures, 20 open/partial. No new confirmed defect in exact 0.4 independent automated scope; P04 remains partial. No release approval. Findings recorded for owners, not automatically delivered.

2026-12-17 — QA-R10 delta: exact nonpublic TECH-20 static RC manifest 22/22, independent affected browser checks 37 distinct pass after focused harness correction. QA-0027 remains partial (compiled-artifact scope passed; actual device/network, human reading/AT and private runtime not checked); QA-0026 existing scope/disposition unchanged. No new confirmed critical defect, no new finding closure, P03 open/P04 partial, no GO. See [QA-R10 static RC delta](review-reports/QA-R10.md#2026-12-17--exact-nonpublic-static-rc-independent-delta-tech-20).

2026-12-21 — QA-R11 exact 0.4 independent instructional clarity/visual audit: 34 total registered, 10 scoped closures and 24 open/partial. Four grouped new findings with 12 locations and proposed remediation; 8 live figures inspected. Prior technical scope and historical results remain valid; no new P gate decision or course/site revision. Actual representative-reader testing not_checked. See [QA-R11](review-reports/QA-R11.md).


2026-12-21 — QA-R11 §11 scoped benchmark/source addendum: 35 total, 10 scoped closures, 25 open/partial. QA-0035 source observation confirmed, causal impact unmeasured; QA-0033 residual term consistency open. Campus IL catalog observed, enrolled lesson structure not_checked. No new P gate, approval or release. No personal records.


2026-12-22 — QA-R12 independent exact M01-U03 0.2 source/figure review PR #4 5d6bc136: 39 registered, 10 scoped closures, 29 open/partial. Four new confirmed bounded residuals QA-0036–0039; actual impact, independent browser/editor/media/AT/novice outcomes not_checked. QA-R11 and other candidate dispositions unchanged. No changes to learner content, site, gate, or release. [QA-R12](review-reports/QA-R12.md).
