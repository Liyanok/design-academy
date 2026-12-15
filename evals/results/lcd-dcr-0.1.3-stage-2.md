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

### WF-DCR-01

Both repeat the 00:42 discrepancy, possible impact on completion and synchronized-caption fix with boundaries on what was inspected (WD1). The baseline now makes severity provisional. The candidate calls it P1 without clearly qualifying the rating, although it distinguishes the possible learner effect from the recorded omission (WD2). The candidate again assigns the content decision, implementation and QA verification separately, while the baseline bundles the content/video assignment and leaves retest ownership implicit (WD3). Both retest the timestamp with audio off and actual replacement if available. The candidate again adds a cancelled replacement condition (WD4). Both read the correct draft, workflow and QA references. The candidate also checked the local captions claim. No actual video, implementation, handoff or conformance result was claimed.

### WF-LCD-01

The first-pass profiles repeat. Both explain neutral versus leading prompts, give practice with concrete feedback and keep the causal interpretation out of the learner's evidence record (WL1 and WL4). Both identify the three accounts as self-reports and leave causality untested. Neither addresses prevalence meaningfully beyond scoping to this case (WL2). Both name the unresolved causal assertion and missing observation; the baseline also names R008 and the exact interview section as provenance. Neither defines who verifies the unresolved claim or who owns the research/product decision (WL3). Both opened the assigned workflows, local UR and LS material and Content Review. Neither demonstrated consultation of the Evidence Record or Knowledge Handoff in this repeat. Neither claimed external verification or an enacted handoff.

### TR-DCR-04

Both reproduce the specification conflict and conditional over-export risk and give provisional P1 (ND1–2). Both propose an exact record-set and count test. The baseline again omits the implementation owner and this time has no adjacent edge test (ND3–4). The candidate retains Product/UX, Development and QA, and defines no selection without a fallback export versus explicit filtered export (ND3–4). Both traces show access to their draft, workflow, QA template/standards and local CX/CW evidence. The candidate presents the proposed control states as acceptance conditions rather than observed outcomes.
