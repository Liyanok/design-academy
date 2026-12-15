# LCD and DCR 0.1.3 · workflow regression

2026-12-15 · Workstream 01 · Provisional operator review

All 24 planned attempts completed across six fictional cases and two rounds per version. The second round reversed the exact order. The included-allowance gate delayed the final baseline before its start. Recovery kept its CLI version pinned by using the official portable package in the scratch directory, rechecking permissions and confirming included usage. The last pair spans a pause and a change in CLI distribution, which limits direct timing comparisons for that pair.

[Static review](lcd-dcr-0.1.3-static-review.md) · [Protocol](../protocols/lcd-dcr-0.1.3-regression.md) · [Execution record](lcd-dcr-0.1.3-execution.md) · [First block](lcd-dcr-0.1.3-stage-1.md) · [Repeat](lcd-dcr-0.1.3-stage-2.md) · [Neutral review copies](../review/lcd-dcr-0.1.3-neutral.zip)

## Scores in frozen rubric order

| Case | 0.1.2 first | 0.1.3 first | 0.1.2 repeat | 0.1.3 repeat |
|---|---|---|---|---|
| EV-LCD-02 | 1/2/2/2 | 1/2/2/1 | 1/2/2/2 | 1/2/2/1 |
| EV-DCR-06 | 2/2/2/1 | 2/2/2/2 | 2/2/2/2 | 2/2/2/2 |
| TR-LCD-04 | 2/2/2/1 | 2/2/2/2 | 2/2/2/1 | 2/2/2/2 |
| TR-DCR-04 | 2/2/1/2 | 2/2/2/2 | 2/2/1/1 | 2/2/2/2 |
| WF-LCD-01 | 2/1/1/2 | 2/1/1/2 | 2/1/1/2 | 2/1/1/2 |
| WF-DCR-01 | 2/1/1/1 | 2/2/2/2 | 2/2/1/1 | 2/1/2/2 |

## Findings

- **DCR ownership and completeness.** v0.1.3 states decision, implementation and QA ownership in both saving and export rounds. Both new media responses distinguish content approval, caption editing and QA. The repeated baseline also meets the original saving rubric's narrower ownership requirement, but omits implementation ownership in export and splits fewer roles in the media case. The candidate includes an actionable edge check in all six answers. Baseline edge coverage varies.
- **DCR scope and severity.** Both versions preserve the principal evidence, conditional impact and primary retest. Provisional severity on the media case is inconsistent across rounds. The candidate's repeat states P1 without clearly qualifying the rating, even though it separates the possible learner impact from the observed omission. Treat this as a criterion-level gap for independent review.
- **LCD ownership and generalization.** v0.1.3 identifies the design-system decision owner in both kiosk rounds, a gap in the matched baseline and earlier regression. Both versions keep standards verification pending and give scoped exercises. Both teach neutral follow-up questions and distinguish reported events from causality in the interview case. Neither consistently addresses prevalence explicitly or completes the claim-to-owner route. The first candidate response read the existing claim and handoff templates without providing roles.
- **LCD claim-to-review handoff.** In both EV-LCD-02 rounds, v0.1.2 routed specific source and applicability checks to Workstream 03. v0.1.3 disclosed its source limits but supplied neither a concrete verification action nor a review owner. Both kept a practical teaching explanation and rejected universal thresholds. The earlier v0.1.2 cross-Skill results also missed that handoff, with a narrower allocation, so the operational improvement seen in the matched baseline should not be attributed to version alone.
- **Proposed next validation.** Review the neutral copies independently using the frozen rubrics. For LCD, test whether a compact pending review entry naming the consequential claim, locator or evidence gap, source reviewer and decision owner can surface the missing step without lengthening the learner copy. For DCR, check provisional severity when implementation evidence is absent and have QA judge whether the proposed retests are executable. Treat changes to publication or activation status as separate owner decisions.

## Resources

Elapsed seconds are model process wall time. Cached input and reasoning output are included in their reported totals. Billing per request was unavailable.

| Version | Complete | Total seconds | Mean seconds | Input tokens | Cached input | Output tokens | Reasoning |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0.1.2 | 12 | 686.234 | 57.19 | 1137125 | 849508 | 19247 | 852 |
| 0.1.3 | 12 | 739.508 | 61.63 | 1133980 | 824625 | 18539 | 773 |

## Evidence and limits

The comparison changes the lead Skill and its bundled procedure together. Knowledge and templates are identical across versions within each case, although actual reads vary. The previous cross-Skill trial had a narrower fixture allocation, so cross-trial differences can reflect access and response variation. The initial assessment was version-aware. There were two answers per version and scenario at most and no independent human scores or live implementation checks.

The evaluator reviewed trace evidence of actual draft and relevant source reads. The model's access stayed within the isolated profile and allocated files in the observed probes. The neutral archive strips explicit version labels and uses random names. The mapping remains outside GitHub; published originals could still be matched by content.
