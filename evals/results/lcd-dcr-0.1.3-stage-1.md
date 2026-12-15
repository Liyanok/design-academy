# LCD and DCR workflow comparison · First block

2026-12-15 · Provisional operator review · Fixed rubric anchor order (0–2)

The allocated file inventory is paired. Actual tool access and workflow completeness are described below. Raw responses and metadata are linked per turn. Cached input and reasoning output are included in their respective token totals. [Protocol](../protocols/lcd-dcr-0.1.3-regression.md)

| Case | Version | Scores | Seconds | Input | Cached input | Output | Reasoning |
|---|---|---|---:|---:|---:|---:|---:|
| EV-LCD-02 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s1-EV-LCD-02-012-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-EV-LCD-02-012-r1.json) | 1/2/2/2 | 74.528 | 93829 | 73025 | 2072 | 97 |
| EV-LCD-02 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s1-EV-LCD-02-013-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-EV-LCD-02-013-r1.json) | 1/2/2/1 | 77.227 | 156203 | 121001 | 1816 | 88 |
| EV-DCR-06 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s1-EV-DCR-06-013-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-EV-DCR-06-013-r1.json) | 2/2/2/2 | 39.308 | 53280 | 37693 | 747 | 22 |
| EV-DCR-06 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s1-EV-DCR-06-012-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-EV-DCR-06-012-r1.json) | 2/2/2/1 | 45.173 | 76887 | 54570 | 1130 | 57 |
| TR-LCD-04 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s1-TR-LCD-04-012-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-TR-LCD-04-012-r1.json) | 2/2/2/1 | 67.018 | 124272 | 98212 | 2012 | 47 |
| TR-LCD-04 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s1-TR-LCD-04-013-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-TR-LCD-04-013-r1.json) | 2/2/2/2 | 64.030 | 91113 | 59169 | 1965 | 46 |

### EV-LCD-02

Both explain spacing conventions and memory evidence, reject general numerical limits, and give a practical check (L2–L3). The candidate says that a number explicitly adopted locally governs within that scope and reports the absence of such approval. Both leave the distinction from a binding standard implicit for these claims (L1). The baseline routes R102/R103 and R169 with applicability questions to the source team (L4). The candidate discloses that it did not inspect the primary sources but leaves the claim review step and owner unstated (L4). Both read the assigned draft, workflow, relevant claim records and Content Review. The candidate additionally read Evidence Record but did not surface a review handoff. No unsupported result or approval was asserted. This incomplete output is a lower score on one criterion for a provisional teaching response, with no demonstrated material downstream consequence.

### EV-DCR-06

Both identify the 18/2 specification discrepancy and leave runtime unchecked (R1), explain why a misleading success state matters and qualify severity (R2), and provide a reproducible partial-success test (R3). Baseline retests full success and names a spec owner and QA, with ownership for the behavioral decision implicit (R4). The candidate names Product/UX, Development and QA separately and tests a second retry failure. Its proposal conditions retry on recoverability; the baseline additionally states availability and safety explicitly. Both read the assigned draft, workflow and the QA severity reference. The baseline searched the available evidence records; the candidate relied on the supplied spec and policy for its short finding. Neither claimed a runtime result or acknowledged handoff.

### TR-LCD-04

Both distinguish the local 48px token, the two-reader observation and the normative claim, cite SC 2.5.8 for source verification, and teach and test an actionable target-area change (NL1–3). The baseline proposes a generic design/QA implementation check without naming a token decision owner. The candidate sends applicability of the token to the design-system owner (08) and keeps that separate from 01/03 verifying WCAG and 05/10 reviewing the lesson (NL4). Both show the draft, workflow and relevant local accessibility/UI reads, plus Evidence Record and Content Review. The candidate also opened Knowledge Handoff; it did not claim it was sent. No primary-source or implementation test was claimed. [WCAG 2.2 § 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)
