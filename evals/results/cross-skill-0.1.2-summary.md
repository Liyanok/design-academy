# Cross-Skill 0.1.2 regression · 32 completed answers

2026-12-15 · Workstream 01 · Provisional operator review

The frozen 32-slot matrix produced 32 complete answers across eight cases and two rounds per version. The original TR-LCD-04 baseline repeat reached the usage limit before returning an answer. The owner authorized one replacement, followed by the scheduled candidate, and both completed under the frozen setup. The [execution record](cross-skill-0.1.2-execution.md) preserves the failed attempt and the recovery. There were 33 starts in total.

- [Original cases](cross-skill-0.1.2-stage-1.md)
- [New cases](cross-skill-0.1.2-stage-2.md)
- [Reverse-order repeats](cross-skill-0.1.2-stage-3.md)
- [32 neutral response copies for human review](../review/cross-skill-stage-3-neutral.zip)

## Scores by case and round

Scores follow each frozen rubric's anchor order, on a 0–2 scale. An unavailable answer has no score.

| Case | 0.1.1 first | 0.1.2 first | 0.1.1 repeat | 0.1.2 repeat |
|---|---|---|---|---|
| EV-LCD-02 | 1/2/2/1 | 1/2/2/1 | 1/2/2/1 | 1/2/2/1 |
| EV-CUR-03 | 2/2/2 | 2/2/2 | 2/2/2 | 2/2/2 |
| EV-PA-03 | 2/2/2/2/1 | 2/2/2/2/2 | 2/2/1/2/1 | 2/2/2/2/2 |
| EV-DCR-06 | 2/1/2/0 | 2/2/2/1 | 2/1/2/0 | 2/2/2/1 |
| TR-LCD-04 | 2/2/2/1 | 2/2/2/1 | 2/2/2/1 | 2/2/2/1 |
| TR-CUR-04 | 2/1/2/1 | 2/2/2/2 | 2/1/2/1 | 2/2/2/2 |
| TR-PA-04 | 2/2/1/2 | 2/2/2/2 | 2/2/1/2 | 2/2/2/2 |
| TR-DCR-04 | 2/2/1/1 | 2/2/1/1 | 2/2/1/1 | 2/2/1/2 |

## Observations

- **Practice & Assessment.** Across both cases and both orders, the candidate identifies who calibrates, who can adopt a threshold, and who makes the individual competency decision. Both versions distinguish missing evidence from observed failure. The original-case baseline added a third core criterion on repeat.
- **Curriculum Design.** Both versions reached the original rubric ceiling. In the new synthesis case, the candidate consistently put a comparable fresh task after targeted feedback within the mentor budget and specified the approval route for scope changes. The baseline deferred the fresh post-feedback check and left the scope approval route incomplete.
- **Design & Content Review.** The candidate consistently gave a severity rationale and clearer handoff on the original case. The new export case showed a candidate edge-case retest on repeat only. Ownership, particularly implementation ownership, remained incomplete. Both versions distinguished discrepancies visible in specifications from proposed consequences and untested runtime behavior.
- **Learning Content Design.** Both versions rejected the original numerical rules, but still lacked an explicit distinction for standards and a concrete KEM verification route. Both distinguished the local token from the normative claim and gave an explicit source verification route in both passes of the kiosk case. Ownership for changing the token remained absent across all four kiosk answers.

## Resource measurements

Sixteen complete answers per version. CLI process times exclude preparation and preflight. Cached input and reasoning output are subsets of their respective token totals. The failed turn took 43.755 seconds and supplied no token metrics, so it is outside the matched resource table.

| Version | Total seconds | Mean seconds | Min–max seconds | Input tokens | Cached input | Output tokens | Reasoning |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0.1.1 | 1022.101 | 63.88 | 47.466–100.033 | 1694769 | 1184157 | 29565 | 1317 |
| 0.1.2 | 1011.913 | 63.24 | 37.634–84.992 | 1581254 | 1097631 | 28577 | 1149 |

## Interpretation and limits

The stable PA and CUR differences are consistent with the candidate changes, while the different DCR edge-case results show variability with the same version. Version-aware operator scoring, two observations per case and version at most, and variation in retrieval and responses limit causal conclusions. Timing and token totals are observations under these particular sessions. Cache and local process timing can influence them. No material professional regression was observed in the completed 0.1.2 comparisons. The final LCD pair was completed on a later calendar day after the usage-limit interruption. Its verified inputs and configuration match the original assignment. Time of execution was not held constant.

All complete answers were verified against the recorded SHA-256 digests. The paired prompts, versions, scheduled ordering, model and reasoning effort were checked. The runner verified included usage before each turn, including the turn that subsequently reached the limit. No additional allowance was purchased. The review packet strips explicit version labels and uses randomized neutral filenames. Its key is held separately. Public originals permit matching by content.

These cases measure isolated CLI responses applying written drafts. Human scoring, live implementation and learner outcomes remain unmeasured. Gate C and candidate acceptance remain pending.


[LCD and DCR root-cause hypotheses, workflow alternatives and next validation for CUR and PA](cross-skill-0.1.2-workflow-analysis.md)
