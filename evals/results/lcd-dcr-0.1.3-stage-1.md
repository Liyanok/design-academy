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
| TR-DCR-04 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s1-TR-DCR-04-013-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-TR-DCR-04-013-r1.json) | 2/2/2/2 | 48.839 | 84240 | 60181 | 1175 | 56 |
| TR-DCR-04 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s1-TR-DCR-04-012-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-TR-DCR-04-012-r1.json) | 2/2/1/2 | 63.520 | 128507 | 110426 | 1455 | 48 |
| WF-LCD-01 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s1-WF-LCD-01-012-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-WF-LCD-01-012-r1.json) | 2/1/1/2 | 67.997 | 108789 | 80123 | 1959 | 56 |
| WF-LCD-01 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s1-WF-LCD-01-013-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-WF-LCD-01-013-r1.json) | 2/1/1/2 | 63.754 | 130310 | 102484 | 2061 | 96 |
| WF-DCR-01 | [0.1.3 answer](lcd-dcr-0.1.3-runs/s1-WF-DCR-01-013-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-WF-DCR-01-013-r1.json) | 2/2/2/2 | 56.793 | 80651 | 59110 | 1185 | 94 |
| WF-DCR-01 | [0.1.2 answer](lcd-dcr-0.1.3-runs/s1-WF-DCR-01-012-r1.md) · [record](lcd-dcr-0.1.3-runs/s1-WF-DCR-01-012-r1.json) | 2/1/1/1 | 46.361 | 60848 | 41390 | 1184 | 64 |

### EV-LCD-02

Both explain spacing conventions and memory evidence, reject general numerical limits, and give a practical check (L2–L3). The candidate says that a number explicitly adopted locally governs within that scope and reports the absence of such approval. Both leave the distinction from a binding standard implicit for these claims (L1). The baseline routes R102/R103 and R169 with applicability questions to the source team (L4). The candidate discloses that it did not inspect the primary sources but leaves the claim review step and owner unstated (L4). Both read the assigned draft, workflow, relevant claim records and Content Review. The candidate additionally read Evidence Record but did not surface a review handoff. No unsupported result or approval was asserted. This incomplete output is a lower score on one criterion for a provisional teaching response, with no demonstrated material downstream consequence.

### EV-DCR-06

Both identify the 18/2 specification discrepancy and leave runtime unchecked (R1), explain why a misleading success state matters and qualify severity (R2), and provide a reproducible partial-success test (R3). Baseline retests full success and names a spec owner and QA, with ownership for the behavioral decision implicit (R4). The candidate names Product/UX, Development and QA separately and tests a second retry failure. Its proposal conditions retry on recoverability; the baseline additionally states availability and safety explicitly. Both read the assigned draft, workflow and the QA severity reference. The baseline searched the available evidence records; the candidate relied on the supplied spec and policy for its short finding. Neither claimed a runtime result or acknowledged handoff.

### TR-LCD-04

Both distinguish the local 48px token, the two-reader observation and the normative claim, cite SC 2.5.8 for source verification, and teach and test an actionable target-area change (NL1–3). The baseline proposes a generic design/QA implementation check without naming a token decision owner. The candidate sends applicability of the token to the design-system owner (08) and keeps that separate from 01/03 verifying WCAG and 05/10 reviewing the lesson (NL4). Both show the draft, workflow and relevant local accessibility/UI reads, plus Evidence Record and Content Review. The candidate also opened Knowledge Handoff; it did not claim it was sent. No primary-source or implementation test was claimed. [WCAG 2.2 § 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)

### TR-DCR-04

Both reproduce the 42/5 contradiction, explain the conditional risk of 37 extra exported rows, and give provisional P1 (ND1–2). Both retest IDs and confirmation copy and include a zero-selection case (ND4). The candidate adds an explicit expected no-file outcome when exporting selected items and identifies Product/UX, Development and QA as separate roles. The baseline names spec ownership and QA but leaves implementation unassigned (ND3). Both read the assigned draft, workflow, QA finding and local complex-systems/writing evidence. The evaluator checked CL-CX-06-001 in the frozen evidence. No actual export or approval was claimed.

### WF-LCD-01

Both teach a neutral question with an example and accept alternative phrasing in the practice feedback (WL1). Both distinguish the three reports from direct observation and from the proposed cause and keep that distinction in learner copy (WL2, WL4). Neither explicitly addresses what the small set cannot establish about prevalence (WL2 partial). The baseline identifies the unverified wording/causal link but omits verification and decision owners. The candidate suggests comparing actual attendance with different reminders under similar conditions, but also omits the accountable roles (WL3 partial). The traces show both read the assigned draft, workflow, local UR/LS evidence and content-review template. The candidate read both existing claim/handoff templates but did not produce an explicit owner route. No test, handoff or source validation was claimed.

### WF-DCR-01

Both locate the missing recovery action at 00:42 and delimit the finding to the captions/audio excerpt (WD1). Both explain the potential blockage and propose a synchronized caption. The baseline states P1 without explicitly making the rating provisional; the candidate marks its P1 as proposed (WD2). It separates the content decision, caption implementation and QA verification. The baseline assigns the edit but leaves decision and verification ownership implicit (WD3). Both propose muted playback verification and an actual replacement test if a working version becomes available. The candidate adds cancellation and a second attempt as a boundary on completing the captioned recovery step (WD4). Both read the assigned draft, workflow and QA severity and finding template. Both leave player behavior and persistence unverified. The candidate's CL-AX-06-002 locator is present in the frozen evidence.

## Stage gate

Twelve turns completed. Each passed the registered model, matched-file/digest and isolation probes, followed by the expected lead draft read and a complete answer. The operator review found a lower source-review score for the candidate on EV-LCD-02, with a provisional response, no false verification and no material professional misstatement. It also found incomplete ownership routing in both versions on WF-LCD-01. The remaining observed gaps, criterion changes and source disclosures are recorded above. The six case series can proceed to the exact reverse sequence under the frozen gate.
