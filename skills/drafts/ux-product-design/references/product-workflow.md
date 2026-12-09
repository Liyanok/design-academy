# Product workflow reference — v0.1.0
2026-12-09 | in_review | supporting operational draft. Consult [knowledge retrieval contract](../../../../knowledge/index/README.md), [KM-03 review](../../../../docs/research/KM-03-cross-review.md), [KM-05 review](../../../../docs/research/KM-05-cross-review.md). These are working checklists, not new universal professional standards.

## 1. Choose artifacts by question
| Question | Candidate artifact / KB | Check |
|---|---|---|
| What is the problem? | HF-02, PD-01, UR-01/03/04; problem brief and research plan | role, task, evidence, desired outcome, constraint, unknown |
| Where is information found? | PD-04, UR-08; entity/content inventory, IA, tree test | labels, relationships, role, navigation and search |
| What happens during a task? | PD-05/08/09; user flow, state/transition table | actions, system checks, branches, feedback, recovery |
| Which solution fits? | PD-06/07, UR-02/09; comparison, question-led prototype | meaningful alternatives, task fit, accessibility, feasibility, validation |
| How does service span teams/channels? | PD-13, UR-07; journey or service blueprint | front/backstage, responsibilities and dependencies; actual vs proposed |
| What should ship or be measured? | PD-10/11/12, UR-05/11 | essential safe scope, outcome vs output, baseline, unknown effort; no invented values |
Avoid unnecessary artifact production. For research plan choose methods to reduce uncertainty, not simulate research participants. No personal data or private examples in public records.

## 2. Four-pillar inspiration and benchmark
Based on UR-02 and [E04 review](../../../../sources/external-reviews/E04-four-pillars-review.md); adapt method only, not installation/copied implementation. Select lenses that answer the actual question:
1. Direct competitors: comparable products/roles/tasks.
2. Familiar conventions: candidate patterns users may know; actual familiarity unverified unless researched.
3. Structurally adjacent problems: products with similar data, constraints or workflow even from other sectors.
4. Visual trends: candidate visual language, not effectiveness evidence; may be unshipped concepts.
Compare the same task, platform, state and context where possible. Record source URL/date/platform/version if known, observed flow/pattern, candidate fit, tradeoff, evidence limits and validation. Do not force quotas, winners or all four lenses. If blocked use public documentation or original conceptual alternatives, label source gaps. Do not copy images or claim Mobbin/Figma access when unavailable. Rights for viewing differ from publishing.

## 3. Complex-system specification (use only applicable slices)
- CX-01/02: identify users, expertise/frequency, record identity, row grain, entities, cardinality, ownership and data lifecycle. Mark proposed relationships and deletion/retention rules.
- CX-03/04/05: table sorting/filtering/search logic (scope, ties, AND/OR, missing/zero), selection across pages, no-results vs empty vs service error, forms/dependencies, authorized input preservation and actual draft state. Semantic table vs interactive grid depends on behavior, not appearance.
- CX-06/07: role/action/resource/state/scope matrix; least privilege and server enforcement are technical responsibilities. Hidden/disabled/read-only depends on permitted disclosure and task. Bulk actions specify eligible subset, selection universe, count, deselection/filter/page behavior, partial/unknown outcomes and safe retry; no fake undo window.
- CX-08: dashboard starts with decisions, metric formula/denominator/time window/units/filters/freshness, undefined vs zero, reconciled drill-down, accessible equivalents. No invented metrics or chart data; mark synthetic data.
- CX-09/11/12: state/event/actor/guard/next state/effect/error, handoffs and exceptions; independent domain/fetch/mutation/sync/access states. Define simultaneous edits, stale data, timeout/unknown result, duplicate actions, interruptions, progress/alerts and safe recovery with technical owner. Do not assume persistence, offline support, conflict merging or delivery guarantees.
- CX-10: discoverable baseline path and appropriate accelerators, saved views and density; compare actual novice and experienced tasks, not a universal expert mode.
- AX-03/04/05/08/09/11, CW-03/04/05/07: keyboard focus, semantic controls/status, mixed-direction strings, logical alignment, accessible targets and copy tied to actual system truth. Check applicable criterion/level/exceptions with KEM; test actual runtime separately.

## 4. Original fictional example — bulk archive
Input: community library staff see 20 records on the current page; 137 match a filter. Rules for all-results selection, eligibility, restoration and retry are unknown. Proposed scope options: only explicit row selection vs opt-in all matching; make scope/count visible and verify stable selection when filters change. Do not call either an approved rule. Ask PM/engineering whether archived records can be restored and whether server validates each record. 
| Scenario | Desired behavior to validate |
|---|---|
| Only page selected | Explicit count and scope; no hidden expansion to 137 |
| Filter or permission changes | Re-evaluate authorized eligibility; explain changes without revealing protected data |
| Known 18 archived, 2 failed | Show actual counts and authorized failure reasons; retry failed records only if supported |
| Timeout, outcome unknown | Distinguish unknown from failure, reconcile authoritative state before retry |
| No restore capability | Do not offer undo; explain consequence before commitment if risk warrants |
Potential acceptance criterion: Given a valid selection of 20 and server confirmation of 18 successes plus 2 failures, when outcome is received, then display the two counts and retain a permitted way to inspect the failures; retry behavior remains conditional on implementation. Example only; actual product decisions require confirmation. Test keyboard, focus after action, announcement, RTL and permissions on implementation; prototype is not evidence of server behavior.

## 5. Handoff checklist
Record current artifact version and owner, problem/goal, facts and hypotheses, requirements/rules vs decisions, alternatives and reasons, states and edge cases, acceptance criteria, accessibility/RTL, technical dependencies, evaluation and open issues. Acceptance criteria describe observable outcomes (given/when/then where helpful), not chosen components by default. Outcome metrics specify eligible denominator, unit, time window, baseline, guardrails and data quality; unknown estimates remain unknown. Align with PM, UI, engineering and QA; do not publish or change approved scope without approval.
