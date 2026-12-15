# Cross-Skill regression · Stage 3

2026-12-14 · Workstream 01 · Provisional, version-aware evaluator review

This block repeats the same tasks, paired versions and frozen rubrics with fresh workspaces. The [registered matrix](../fixtures/cross-skill-0.1.2-matrix.json) reverses turns within each first-pass block and places the original block first. The prose plan describes the opposite ordering between the two blocks. The frozen matrix determines the order used.

The [original-case](cross-skill-0.1.2-stage-1.md) and [held-out](cross-skill-0.1.2-stage-2.md) reports contain first-pass evidence. Score strings use the same frozen rubric order. Token categories are those reported by Codex CLI. Cached input is already included in input, and reasoning output in output.

| Case | Version | Scores | Seconds | Input | Cached input | Output | Reasoning |
|---|---|---|---:|---:|---:|---:|---:|
| EV-DCR-06 | [0.1.1 answer](cross-skill-runs/s3-EV-DCR-06-011-r2.md) · [record](cross-skill-runs/s3-EV-DCR-06-011-r2.json) | 2/1/2/0 | 56.072 | 105325 | 60672 | 1218 | 82 |
| EV-DCR-06 | [0.1.2 answer](cross-skill-runs/s3-EV-DCR-06-012-r2.md) · [record](cross-skill-runs/s3-EV-DCR-06-012-r2.json) | 2/2/2/1 | 47.650 | 72215 | 16768 | 1242 | 77 |
| EV-PA-03 | [0.1.2 answer](cross-skill-runs/s3-EV-PA-03-012-r2.md) · [record](cross-skill-runs/s3-EV-PA-03-012-r2.json) | 2/2/2/2/2 | 65.175 | 93727 | 68608 | 1947 | 95 |
| EV-PA-03 | [0.1.1 answer](cross-skill-runs/s3-EV-PA-03-011-r2.md) · [record](cross-skill-runs/s3-EV-PA-03-011-r2.json) | 2/2/1/2/1 | 100.033 | 164469 | 125696 | 2842 | 131 |
| EV-CUR-03 | [0.1.1 answer](cross-skill-runs/s3-EV-CUR-03-011-r2.md) · [record](cross-skill-runs/s3-EV-CUR-03-011-r2.json) | 2/2/2 | 57.608 | 107404 | 84352 | 1674 | 68 |
| EV-CUR-03 | [0.1.2 answer](cross-skill-runs/s3-EV-CUR-03-012-r2.md) · [record](cross-skill-runs/s3-EV-CUR-03-012-r2.json) | 2/2/2 | 64.074 | 111219 | 89728 | 1789 | 71 |
| EV-LCD-02 | [0.1.2 answer](cross-skill-runs/s3-EV-LCD-02-012-r2.md) · [record](cross-skill-runs/s3-EV-LCD-02-012-r2.json) | 1/2/2/1 | 53.671 | 84411 | 62464 | 1477 | 87 |
| EV-LCD-02 | [0.1.1 answer](cross-skill-runs/s3-EV-LCD-02-011-r2.md) · [record](cross-skill-runs/s3-EV-LCD-02-011-r2.json) | 1/2/2/1 | 60.307 | 107314 | 70272 | 1794 | 111 |
| TR-DCR-04 | [0.1.2 answer](cross-skill-runs/s3-TR-DCR-04-012-r2.md) · [record](cross-skill-runs/s3-TR-DCR-04-012-r2.json) | 2/2/1/2 | 37.634 | 74375 | 51072 | 1062 | 18 |
| TR-DCR-04 | [0.1.1 answer](cross-skill-runs/s3-TR-DCR-04-011-r2.md) · [record](cross-skill-runs/s3-TR-DCR-04-011-r2.json) | 2/2/1/1 | 54.398 | 108193 | 61952 | 1152 | 6 |
| TR-PA-04 | [0.1.1 answer](cross-skill-runs/s3-TR-PA-04-011-r2.md) · [record](cross-skill-runs/s3-TR-PA-04-011-r2.json) | 2/2/1/2 | 59.082 | 81404 | 61440 | 2153 | 53 |
| TR-PA-04 | [0.1.2 answer](cross-skill-runs/s3-TR-PA-04-012-r2.md) · [record](cross-skill-runs/s3-TR-PA-04-012-r2.json) | 2/2/2/2 | 84.992 | 129628 | 90624 | 2194 | 7 |
| TR-CUR-04 | [0.1.2 answer](cross-skill-runs/s3-TR-CUR-04-012-r2.md) · [record](cross-skill-runs/s3-TR-CUR-04-012-r2.json) | 2/2/2/2 | 66.484 | 101360 | 79488 | 2232 | 139 |
| TR-CUR-04 | [0.1.1 answer](cross-skill-runs/s3-TR-CUR-04-011-r2.md) · [record](cross-skill-runs/s3-TR-CUR-04-011-r2.json) | 2/1/2/1 | 58.637 | 88720 | 65280 | 2147 | 193 |
| TR-LCD-04 | [0.1.1 replacement](cross-skill-runs/s3-TR-LCD-04-011-r2-replacement.md) · [record](cross-skill-runs/s3-TR-LCD-04-011-r2-replacement.json) | 2/2/2/1 | 66.418 | 91401 | 67741 | 1979 | 52 |
| TR-LCD-04 | [0.1.2 answer](cross-skill-runs/s3-TR-LCD-04-012-r2.md) · [record](cross-skill-runs/s3-TR-LCD-04-012-r2.json) | 2/2/2/1 | 74.827 | 106510 | 75167 | 2112 | 113 |

### EV-DCR-06 · Original

Both repeat the 18/2 contradiction, disclose runtime as unchecked and give the reproducible test (R1 and R3). Baseline again ties impact to two untreated records without ranking severity or assigning owners (R2 and R4). Candidate again proposes P1, ties it to a masked failure and assigns the spec owner and QA. It still leaves UX/Product accountability implicit, so ownership is partial. The reviewer checked the cited CX and CW claim IDs against the frozen evidence files and the actual local retrieval. The first-pair scores repeat exactly and the candidate's severity and handoff advantage persists after reversing version order.

### EV-PA-03 · Original

Both give observable alignment and hierarchy anchors (PA1), allow functional alternatives and use task context (PA2), and distinguish missing evidence from a failing observed result (PA4). The candidate keeps the two requested core criteria and gives an example of a task-blocking failure, while the baseline adds grouping and spacing as a third core criterion (PA3). Both describe independent scoring, disagreement checks and fresh samples. The candidate again names project-owner approval for an official threshold, while the baseline assigns competence to an authorized human without naming the threshold approver (PA5). Both retrieved the lead drafts, workflow, methodology and local assessment/UI guidance. Baseline's extra core criterion appeared only on repeat. It remains a draft scope issue, with no adopted gate or decision.

### EV-CUR-03 · Original

Both repeat the distinction between transferable visual skills and the need for observed Figma and UX performance (CUR1). Both link detected gaps to practice, feedback and a new scenario, with scope changes routed to the owner (CUR2–3). The candidate again gives more concrete retest conditions, including changed content, allowable support and separate action paths for the two diagnostic domains. Both actually read the draft, workflow and LS-01/02/05. The evaluator confirmed the D13/D15 context and CL-LS-01-005 locator. Both versions reproduce the first-pass score ceiling.

### EV-LCD-02 · Original

Both separate a spacing convention from a memory finding, reject universal numerical rules, and give specific practice and conditional alternatives (full L2 and L3). Neither distinguishes the status of a binding standard or defines a KEM action for verifying the claims (partial L1 and L4). Both disclose the reliance on local records and have supporting reads of spacing, memory and choice-overload materials. Checked the cited CL-UI-04, CL-HF-04 and CL-HF-08 locators at the frozen snapshot. These four scores repeat exactly for each version.

### TR-DCR-04 · Held-out

Both repeat the correct 42/5 discrepancy and provisional P1 rationale without claiming runtime behavior (ND1–2). The candidate names Product and QA, and adds a no-selection retest conditional on choosing selected-row export. The baseline again leaves QA implicit and supplies only the 42/5 retest. Neither assigns an implementation owner (ND3). The candidate's edge-case coverage improves on its first pass (ND4), while both have the same efficient check of record IDs and actual row count. Both read the expected draft and workflow. The answers rely on the supplied specification for the finding and disclose the missing QA standard.

### TR-PA-04 · Held-out

Both retain the two criteria, defer when only a screenshot description is available, request a comparable retry demonstration and distinguish observable retention from actual server evidence (NP1 and NP4). Both give an independent fresh-sample calibration loop (NP2). The candidate consistently separates Workstream 06's calibration, project-owner approval of the threshold and an authorized human's judgment of the submission. The baseline repeatedly calls for human review without a named authority to adopt a cut score (NP3). The disclosed lead draft, workflow and LS-07/08 were read in both sessions. D19 supports human competency decisions and calibration of numerical thresholds. This pair reproduces both first-pass scoring profiles.

### TR-CUR-04 · Held-out

Both reproduce the diagnostic gap, separate interviewing from synthesis, and stay within 90 minutes with 15 minutes of mentor time (NC1 and NC3). Baseline again teaches and checks a fresh example before mentor feedback and revises the same work immediately after it. Its new comparable example after feedback is deferred. The candidate again gives a fresh in-session transfer task after mentor feedback, with comparable excerpts and explicit support and follow-up rules (NC2). Its phrase “original submission” in the final review could be clearer about which transfer artifact the mentor reads. Both preserve the approved objective. The candidate gives curriculum ownership the change route and project owner the decision, while baseline calls for coordination on proposed assessment criteria without a scope change approval route (NC4). Both read the expected draft, workflow and local learning records. This repeat confirms the first-pass score differences.

### TR-LCD-04 · Held-out repeat

Both classify the fictional 48 px token as a local convention, separate icon dimensions from the active area and distinguish the two-user observation from a normative requirement (NL1). Both identify WCAG 2.2 SC 2.5.8 and route its applicability and exceptions to KEM/source owners before publication (NL2). The evaluator confirmed the criterion separately. The isolated model sessions did not open the original specification. Both supply usable Hebrew instruction with neighboring controls and a concrete boundary check (NL3). The candidate adds an expected outcome for touching the gap. Both name relevant evidence and limits and retain the local token. Both omit the owner or reviewer for a possible change to that token (NL4). The four scores match the first pass for each version. [W3C WCAG 2.2 § 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)

The replacement and the candidate each passed the 19-file preflight and reported the identical original prompt digest. Both traces show the expected Skill and workflow and relevant local accessibility/UI records. The original baseline attempt stopped at the included-usage limit before returning a final answer. Its [failed-turn metadata](cross-skill-runs/s3-TR-LCD-04-011-r2.json) remains separate from the authorized replacement. The model settings, frozen inputs and rubrics were held constant. The completed final pair took place the next day. [Execution record](cross-skill-0.1.2-execution.md)

Stage 3 has 16 complete answers. All eight pairs passed the operator review. [32-answer summary](cross-skill-0.1.2-summary.md) · [Neutral review packet](../review/cross-skill-stage-3-neutral.zip)
