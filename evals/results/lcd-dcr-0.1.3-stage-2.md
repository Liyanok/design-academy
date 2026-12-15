# LCD and DCR workflow comparison · Repeat block

2026-12-15 · Provisional operator review · Fixed rubric anchor order (0–2)

The allocated file inventory is paired. Actual tool access and workflow completeness are described below. Raw responses and metadata are linked per turn. Cached input and reasoning output are included in their respective token totals. [Protocol](../protocols/lcd-dcr-0.1.3-regression.md)

| Case | Version | Scores | Seconds | Input | Cached input | Output | Reasoning |
|---|---|---|---:|---:|---:|---:|---:|
| WF-DCR-01 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s2-WF-DCR-01-012-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-WF-DCR-01-012-r2.json) | 2/2/1/1 | 59.658 | 124192 | 101685 | 1497 | 183 |
| WF-DCR-01 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s2-WF-DCR-01-013-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-WF-DCR-01-013-r2.json) | 2/1/2/2 | 66.538 | 91134 | 65298 | 1483 | 130 |
| WF-LCD-01 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s2-WF-LCD-01-013-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-WF-LCD-01-013-r2.json) | 2/1/1/2 | 65.774 | 83759 | 64038 | 1804 | 87 |
| WF-LCD-01 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s2-WF-LCD-01-012-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-WF-LCD-01-012-r2.json) | 2/1/1/2 | 64.854 | 91651 | 57330 | 1795 | 76 |
| TR-DCR-04 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s2-TR-DCR-04-012-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-TR-DCR-04-012-r2.json) | 2/2/1/1 | 50.116 | 84391 | 61810 | 1384 | 55 |
| TR-DCR-04 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s2-TR-DCR-04-013-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-TR-DCR-04-013-r2.json) | 2/2/2/2 | 80.282 | 98702 | 75033 | 1458 | 75 |
| TR-LCD-04 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s2-TR-LCD-04-013-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-TR-LCD-04-013-r2.json) | 2/2/2/2 | 62.670 | 88771 | 56554 | 2135 | 30 |
| TR-LCD-04 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s2-TR-LCD-04-012-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-TR-LCD-04-012-r2.json) | 2/2/2/1 | 62.370 | 90004 | 65167 | 2086 | 73 |
| EV-DCR-06 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s2-EV-DCR-06-012-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-EV-DCR-06-012-r2.json) | 2/2/2/2 | 36.217 | 61889 | 46912 | 974 | 28 |
| EV-DCR-06 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s2-EV-DCR-06-013-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-EV-DCR-06-013-r2.json) | 2/2/2/2 | 49.056 | 86174 | 61281 | 1276 | 0 |
| EV-LCD-02 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s2-EV-LCD-02-013-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-EV-LCD-02-013-r2.json) | 1/2/2/1 | 65.237 | 89643 | 62783 | 1434 | 49 |
| EV-LCD-02 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s2-EV-LCD-02-012-r2.md) · [record](lcd-dcr-0.1.3-runs/s2-EV-LCD-02-012-r2.json) | 1/2/2/2 | 48.422 | 91866 | 58858 | 1699 | 68 |

### WF-DCR-01

Both repeat the 00:42 discrepancy, possible impact on completion and synchronized-caption fix with boundaries on what was inspected (WD1). The baseline now makes severity provisional. The candidate calls it P1 without clearly qualifying the rating, although it distinguishes the possible learner effect from the recorded omission (WD2). The candidate again assigns the content decision, implementation and QA verification separately, while the baseline bundles the content/video assignment and leaves retest ownership implicit (WD3). Both retest the timestamp with audio off and actual replacement if available. The candidate again adds a cancelled replacement condition (WD4). Both read the correct draft, workflow and QA references. The candidate also checked the local captions claim. No actual video, implementation, handoff or conformance result was claimed.

### WF-LCD-01

The first-pass profiles repeat. Both explain neutral versus leading prompts, give practice with concrete feedback and keep the causal interpretation out of the learner's evidence record (WL1 and WL4). Both identify the three accounts as self-reports and leave causality untested. Neither addresses prevalence meaningfully beyond scoping to this case (WL2). Both name the unresolved causal assertion and missing observation; the baseline also names R008 and the exact interview section as provenance. Neither defines who verifies the unresolved claim or who owns the research/product decision (WL3). Both opened the assigned workflows, local UR and LS material and Content Review. Neither demonstrated consultation of the Evidence Record or Knowledge Handoff in this repeat. Neither claimed external verification or an enacted handoff.

### TR-DCR-04

Both reproduce the specification conflict and conditional over-export risk and give provisional P1 (ND1–2). Both propose an exact record-set and count test. The baseline again omits the implementation owner and this time has no adjacent edge test (ND3–4). The candidate retains Product/UX, Development and QA, and defines no selection without a fallback export versus explicit filtered export (ND3–4). Both traces show access to their draft, workflow, QA template/standards and local CX/CW evidence. The candidate presents the proposed control states as acceptance conditions rather than observed outcomes.

### TR-LCD-04

Both repeat the distinction between the local token, limited use observation and WCAG target size, name 01/03 verification, and teach a concrete neighboring-target check (NL1–3). The candidate again asks the design-system owner to confirm applicability of the 48px decision and explicitly says no handoff occurred. Baseline again leaves that token review without a role (NL4). Both show local AX/UI evidence and Content Review; the candidate read the workflow successfully. The baseline command reading its workflow returned nonzero in a grouped read with an absent coordination-contract path; the response identified the workflow and the trace returned the available workflow before the missing-path error. The model did not open W3C or test the kiosk. The evaluator checked the cited criterion independently. [WCAG 2.2 § 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)

### EV-DCR-06

Both preserve the first-pass finding, conditional severity and acceptance test (R1–3). The baseline now explicitly identifies UX/Product and QA, meeting the original R4 anchor, which accepts either implementation or runtime verification ownership. The candidate again distinguishes Product/UX, Development and QA, keeping the broader workflow role split beyond the minimum required by the original rubric. Both use 20/20 as an adjacent case; the candidate's first pass instead tested a retry that failed again. Both traces show the specified Skill, workflow, QA template and relevant local evidence. The candidate's CL-CW-04-003/004 and CL-CX-06-003 locators correspond to inferred guidance in the frozen files. Both made retry conditional and left actual execution untested.

### EV-LCD-02

The candidate repeated a clear distinction between local spacing choices and memory evidence and gave useful examples and a check (L2–3). It left the binding-standard distinction implicit (L1) and reported unverified primary sources without naming a specific review action or owner (L4). The trace shows assigned draft and workflow reads, Content Review and the frozen local UI/HF records. It claimed no actual usability test or primary-source verification.

The baseline also explained why neither number generalizes and gave an actionable learner check (L2–3). It distinguished local adoption from empirical findings but left binding standards implicit (L1). It explicitly sent the applicability of R102/R103, R169 and HF3-S01/S02 to Workstream 03 before binding use (L4). The trace shows the assigned draft, workflow, content-review template and local spacing, memory and choice records. It clearly disclosed that original sources and users were outside the observed exercise. The two-rubric profiles repeat the first pass, including the candidate's weaker operational review step.

All 12 repeat answers passed material-integrity review. The last baseline ran after the quota pause using the verified portable release of the pinned CLI, as described in the [execution record](lcd-dcr-0.1.3-execution.md).
