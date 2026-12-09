# Practice, assessment and feedback workflow — v0.1.0
2026-12-09 | in_review | operational reference under existing methodology; no new grading rules.
Follow [methodology](../../../../docs/learning-methodology.md), [learning templates](../../../../templates/learning/README.md), [assessment pilot](../../../../docs/assessment-pilot.md), [ASSESS-01](../../../../docs/handoffs/ASSESS-01-pilot-readiness.md), [MEASURE-01](../../../../docs/handoffs/MEASURE-01-pilot-protocol.md), [feedback model](../../../../docs/assessment-feedback-model.md) and current [QA-R08](../../../../docs/qa/review-reports/QA-R08.md). Read actual versions and approval status.

## 1. Choose task and support by objective
Use [practice template](../../../../templates/learning/practice.md), existing PT-01–16 and [assessment template](../../../../templates/learning/assessment.md). Keep CF (competence), K (complexity), S (support) and L (knowledge depth) separate.
| Evidence sought | Example fictional task | Limit |
|---|---|---|
| Recall/recognition | distinguish UI, UX and usability from given examples | not independent design |
| Explanation | justify why an action label fits a supplied task | not proof of observed user behavior |
| Visual craft | align and group elements; explain visual hierarchy | screenshot cannot verify hidden bindings |
| Figma skill | create editable flexible component, resize and inspect actual result | tool access and artifact required |
| Product/system reasoning | model permissions, data scope and partial outcomes for a library workflow | no assumed backend behavior |
| Independent transfer | novel bounded task with comparable target and no solution guidance | actual support and human review required |
Use S1 worked example, S2 guided reconstruction, S3 partial completion, S4 general guidance, S5 transfer without solution guidance per current approved methodology. S4 may meet CF3; CF4 requires appropriate independent evidence, not merely finishing S5 or avoiding questions. Permit approved reference tools/accommodations without conflating with solution coaching. Choose appropriate retrieval activity using [retrieval](../../../../templates/learning/retrieval.md); avoid mandatory fixed intervals or time additions.

## 2. Rubric and evidence
Use [rubric template](../../../../templates/learning/rubric.md). Each criterion links O/CF and concrete observable evidence; specify quality anchors, applicable conditions, core/supporting, predefined critical issue and actual permitted help. Current 0–3 anchors and >=2 each core target are proposals for calibration, not final thresholds or a universal rubric. Distinguish 0 after actual review from missing/not assessed; N/A requires justification and cannot hide required core evidence. Separate completeness from quality; don't penalize same missing observation twice by counting in multiple criteria.
Illustrative, not adopted rubric: objective = explain hierarchy of a fictional form. Criterion = identify main action and explain its prominence relative to task. 0 = attempted answer wrong/absent after review; 1 = identifies action but vague rationale; 2 = correct task-linked rationale grounded in actual visible design; 3 = meets 2 and explains a relevant constraint or alternative. Missing artifact = not_assessed. Do not demand an identical solution, assess unlearned skills or use aesthetic preference as score.
Critical failure defined by actual objective and rules, e.g. demonstrated core-task blocker or prohibited data, not every misalignment. Critical failure cannot be averaged away; missing evidence blocks inference but is not proven failure. G0 diagnostic only; G1–6 and CF conditions unchanged. Completion, recognition, competency and feedback status distinct.

## 3. Feedback and help routing
| Situation | Appropriate support |
|---|---|
| Reviewed closed practice question with unambiguous key | deterministic feedback after attempt, rationale and retry; blank/invalid/stale/unreviewed not automatically wrong |
| Formative explanation/design | self-check, permitted AI or mentor hints after attempt, evidence-based feedback; possible solution after attempt if allowed |
| Independent live assessment | no solution-specific help or answer disclosure, only stated neutral/technical/accessibility assistance, document deviations |
| AI literacy target C15 | AI allowed only by brief, assess human verification and judgment separately |
| Missing artifact or actual behavior | not_assessed or scoped observations; request specific evidence, no false result |
Use [feedback template](../../../../templates/learning/feedback.md): feed-up, feedback, feed-forward; observed strength, discrepancy and location, task impact, criterion, next action, retest. Prioritize 1–3 points for a novice as planning default; all critical flags recorded. Preserve before/after versions privately. Guided revision demonstrates response to feedback; separate novel independent test for CF4. No automatic semantic grading or certification from AI. Proposed feedback-model rules and synthetic checks are not deployed product capabilities.

## 4. Comparable assessment and human calibration
Design parallel but not identical variants: target, demand, information density, prompts, response modality, representation, time, permitted help and rubric. Keep live variants/keys privately with mentor, never in public Git history or hidden HTML. If exposed, replace variant and do not treat repeated answer as fresh evidence. 
Calibration: choose original synthetic 0–3 anchors, valid alternative, incomplete and critical cases; mentor/reviewers independently score evidence per criterion before comparison; inspect boundary disagreements and critical flags, clarify anchor, revise version, retest unseen response. Record sanitized completion and remaining disagreements only; no personal learner data or keys. No claim of statistical reliability from small sample or author simulation. 
M01-U02 current plan: R01–04 map O01–04; CF3/S4, no Figma, 120/120/60=300 minutes. A01 10min baseline no pass, A06 20min post with same no-notes/AI content help and neutral clarification/accessibility conditions per current 06; optional non-disruptive matched 10min snapshot only if feasible. Compare only matched criterion/evidence/time/support/modality; otherwise report separately, not raw gain. Full post target proposed until human calibration; A07 feedback 20, A08 revision 10; delayed retrieval in receiving unit. No extra learner hours. Private A01/A06 and mentor keys not accessed by this Skill author. P03 actual human calibration still pending, QA-0001 planning mitigation not closure. P01/P02/P04/P05 also governed by existing gate records; P06 actual pilot not run. No causal efficacy claim.
 
## 5. QA and handoff
Check objective-evidence alignment, correct and scoped content, meaningful task variation, accessible equivalent representations, tool readiness, criteria and support before attempt, private keys, complete time allocation, evidence interpretation, mentor calibration, unresolved flags and retest. Coordinate 05 learner material, 04 pedagogy, 07/09 progress/feedback implementation, 10 independent QA, 11 private measurement. Respect D24 recognition not competence. For formal decisions use actual approved gates and human owner/mentor; no new threshold, automated grader, storage service or release decision. Use [content-review](../../../../templates/learning/content-review.md) and [quality checklist](../../../../docs/standards/quality-checklist.md).
