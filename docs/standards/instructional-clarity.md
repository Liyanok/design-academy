# Instructional clarity standard — candidate v0.1

Owner authorized trial on 2026-12-21; not yet validated or generally activated. Applies to novice-facing Design Academy materials; supplements DA-006, D27 and existing source/assessment gates. Origin: [QA-R11](../qa/review-reports/QA-R11.md), sections 3–8, including research and limitations. No learner data.

## Author and reviewer
05 authors, 06 checks practice semantics, 01/03 check changed claim/source and Skills, 04 owns method and 10 independently reviews exact rendered candidate. 11 runs consented human verification. Record pass/fail/not_checked/N/A with locator and evidence. Author self-review is not independent; critical not_checked is not pass. No release or broad rollout without owner/00 disposition.

## Acceptance criteria
| Criterion | Observable acceptance / evidence |
|---|---|
| C1 accuracy & O alignment (existing critical) | 100% affected O/criterion traceability; all essential claims/limits preserved; no unsupported/normative claim or changed R/CF/S; source review only on delta. |
| C2 prerequisites & first-use meaning | Every essential new term defined with immediately relevant example before assumed, or explicitly prerequisite with optional linked refresher; 0 unresolved essential unknown dependencies on novice walkthrough. Glossary terms consistent, no glossary-only critical definition. |
| C3 plain language and instructional voice | For each paragraph/block reviewer names single learning point, action or necessary qualification; replace unexplained jargon/internal codes and ambiguous referents. Any sentence >~25 whitespace tokens or multiple nested clauses is review flag only, no automatic failure. Hebrew token counts rough; human reviewer must judge. No meaningless filler or repeated qualifiers outside necessary scope. |
| C4 example-to-concept reasoning | Every core distinction includes concrete scenario, stated facts, explained why the answer/feature fits, explicit boundary/nonexample where useful, no invented behavior. Review can reconstruct reasoning from actual example without author help. |
| C5 visual fidelity & signaling (critical when essential) | Test every teaching figure: 100% key claims can be located in visual or explicitly separated as contextual hypothesis/text only; label and value parity with scenario; zero unjustified changing values in controlled comparisons; correct sequence/branch, taught point visible with adjacent cue. Captions explain rather than just label. Review actual rendering, not only source. |
| C6 load/redundancy/sequence | Reviewer identifies what must be held in mind; new jargon or dense variations not introduced prematurely; duplicate alternative representation clearly selectable and accessible, core before edge-case; reason for necessary complexity preserved. No enforced word count or media quota. |
| C7 action and feedback readability | Each practice gives actual goal, input, concrete outputs, order/allowed help and self-check without guessing; learner can restate next action. Instruction completeness verified by 06; no unintended answers or increased assistance. |
| C8 understanding and transfer | Each essential distinction has at least one open explanation/identification and a fresh small task if relevant; correct answer not revealed before approved attempt; question checks concept not vocabulary recall alone, alternatives allowed. No mandatory new quiz for every block. |
| C9 accessibility and modality | Reuse exact applicable technical results; affected visuals/reading order/RTL/bidi/reflow/keyboard and equivalence checked anew; text alternative available; no critical solution information lost or revealed. AT/physical device separately documented. |
| C10 human verification | Actual unassisted first-reading evidence as protocol below; essential comprehension failure or critical not_checked cannot be counted as pass. No grades or progression conditions for learner. |
Use deterministic checks where possible: first-use glossary dictionary, flag long/duplicate phrases, spelling/address consistency, exact fictional data diff, figure IDs/anchors, unchanged objective and rubric references, semantic text and preview parity. Metrics aid reviewer, cannot evaluate understanding/quality alone. No AI detector.


## Workflow
1. Freeze exact inputs and approved learning objectives. Identify prerequisite and expected evidence.
2. Draft in familiar Hebrew, define technical English at first relevant use. Use a concrete scenario before abstract qualification; keep scope and limitations. Specify visual facts, invariants, parts that change, signal and equivalent text. Do not teach by decorative imagery.
3. Author checks C1–C9 with source/render parity, affected claim and exercise delta; document not_checked. Avoid arbitrary readability scores; flag long sentences for review.
4. Independent 10 cold-read without author coaching; reconstruct each taught concept, locate visual detail, check actual render and learning task. Record severity, evidence, fix and retest.
5. 11 first-read and fresh transfer with consenting novice readers (private, no learner grades). Initial target: all sampled readers explain core point without substantive hint; at least 2/3 fresh readers transfer if three available; investigate and retest remaining issues. Small samples descriptive only, prior exposure separate. Exact protocol in QA-R11 §8.
6. 00 decides after affected gates and human evidence; before rollout test held-out lesson. Skill activation remains Gate C.
