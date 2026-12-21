# Review workflow and evidence boundaries — v0.1.0
2026-12-09 | in_review | supporting operational draft
Follow approved [workstream 10 QA standards](../../../../docs/qa/quality-standards.md), [gates](../../../../docs/qa/quality-gates.md), [finding template](../../../../docs/qa/templates/finding.md), [DA-006 checklist](../../../../../docs/standards/quality-checklist.md) and [retrieval contract](../../../../knowledge/index/README.md). This reference operationalizes existing standards, not new approval or scoring rules.

## 1. Choose review by artifact and evidence
| Artifact | Inspect | Do not infer without further evidence |
|---|---|---|
| Static screenshot | visible hierarchy, alignment, grouping, labels, icon consistency, visible states; actual colors only when supplied/measurable | hidden states, interaction, contrast from guessed values, accessibility compliance, user success |
| Figma file | actual frames, instances/properties, variable bindings, layout, component states and prototype links when accessible | DOM semantics, browser/AT behavior, backend save, developer implementation |
| Interactive prototype | tested navigation, state simulations, task flow | actual persistence, authorization, concurrency or production accessibility |
| Implemented UI | actual supported functional/keyboard/AT/resize tests, exact version/state/environment | complete conformance from automated scan or a small sample |
| Product specification | requirements, roles, entities, flow, rules, acceptance tests, states, dependencies | implemented behavior, measured feasibility or user findings |
| Lesson / resource | exact claims, sources and rights, objectives, clarity, sequence, examples, accessibility, language | learner comprehension, timing or effectiveness without evaluation |
| Exercise / assessment / feedback | objective-to-evidence mapping, support conditions, criteria, anchor examples, equivalent task demands, feedback and revision | independent competency from supported performance, valid score from one AI or missing evidence |
| Skills / knowledge / integration | provenance, canonical IDs/versions, boundaries, instructions, dependencies, actual tests, cross-stream alignment | activation, approval, actual Evals, complete knowledge validation from structural checks |

Use relevant domains (professional, research, pedagogy, content, assessment, UX/UI, technical, integration). For UI look at UI-01–13, HF-07, UR-10, AX-03–11, CW, PD/CX. For pedagogy use LS-03–08/11/12, approved curriculum and methodology, actual lesson, 06 rubric and support conditions. For technical checks include data integrity, permissions, recovery, privacy and maintainability where accessible. No invented findings for irrelevant domains.

## 2. Finding construction
Use an explicit scope and version. Record:
- location or reproduction steps, expected criterion/decision/behavior, observed actual result and evidence.
- type: confirmed, suspected, improvement. Separate visible observation from inferred consequence. If unable to verify, use not_checked or suspected only when there is a grounded risk.
- severity P0–P3 from current QA standards. Explain affected task, consequence, exposure, recovery, uncertainty; no automatic priority from effort or aesthetics. If frequency unknown say so.
- recommendation with tradeoffs, owner, retest condition and limitations. A single root issue may affect multiple surfaces; preserve those locations.
Example fictional: two icon-only controls share the same visible glyph but represent archive and delete in a screenshot. Confirmed visual ambiguity if labels/meaning actually visible and ambiguous; potential mistaken action is inferred, not measured. Accessible names and actual consequences not_checked without runtime/requirements. Provisional severity depends on reversibility, exposure and recoverability. Recommend distinct labels/icons and inspect real names/actions; retest representative task and keyboard/AT. Do not assert P0 without supported critical consequence.
Example fictional: lesson states "all menus must have at most seven items." Review exact wording and original evidence HF-04/08 via KEM; flag unsupported generalization if verified against source; replace with scoped explanation and task-based example, retest lesson alignment. Not proof that a learner misunderstood.

## 3. Review layers and retest
Design/visual review, actual design-structure inspection, functional/runtime checks, automated accessibility scanning, manual keyboard/AT/zoom/reflow and task evaluation each have different evidence. Applicable exact WCAG criterion, version, level, exceptions and scope matter; do not treat all advice as normative or certify legal compliance. Record pass/fail/not_checked/N/A (reason) for checks; not_checked is not pass. 
For human evaluation use representative task and stated assistance; don't fabricate users, rates, time or causal effect. For learner review, actual approved CF/S conditions and calibrated rubric prevail; do not invent thresholds or aggregate unrelated outcomes. Missing evidence = not assessed; feedback should identify evidence, discrepancy, next step and retest, not personal judgment or full solution if independent work is assessed. Keep scoring, private keys and learner records out of public repo.
Retest actual fixed version with original expected/actual check plus affected states, sizes, locale, permissions and regressions. If inaccessible mark ready for retest/not_checked, not closed. Accepted risk only through appropriate owner and existing gates, never waive privacy/safety. Preserve history. Use existing QA register only if authorized; do not assign fake QA IDs.

## 4. Response and collaboration
Quick critique can be a concise prioritized list/table; formal QA follows template and current gate. Recommend changes without silently executing; UXP owns behavioral redesign, UIDS visual/component changes, KEM evidence/source checks, 05/06 learning/assessment authoring. 10 owns formal findings and retest; 00 owns approvals. Report important untested surfaces and limits. For public examples use original fictional civil cases; redact private material from formal records. Do not claim independent human review from a second AI. 
Stage 18 should include cross-skill routing/ownership, retrieval fallback and matched baseline comparisons; see [QA-R03](../../../../docs/qa/review-reports/QA-R03.md), QA-0010–0012. These findings remain open until actual retest; authoring this workflow is not closure.

## Candidate v0.1.2 — clarity check
For learner-facing content, use C1–C10 in the [instructional clarity standard](../../../docs/standards/instructional-clarity.md). Cold-read the actual artifact as a novice without author explanations, reconstruct reasoning and locate evidence on the rendered visual. Record exact failure, severity, repair and retest; distinguish independent AI from human evidence.
Use the shared standard as the single checklist; record evidence and unresolved checks rather than repeating general QA. Preserve D27, approved objectives and assessment restrictions. Before activation compare frozen baseline/candidate using version-specific Evals and human sample review.
