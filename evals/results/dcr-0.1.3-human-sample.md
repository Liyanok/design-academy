# DCR v0.1.3 · abbreviated human review
2026-12-16 · Workstream 01 · Descriptive evidence, not Gate C approval

The project owner completed the agreed abbreviated chat sample of eight criterion judgments from the existing 28-item [neutral review package](../review/dcr-human-review.md). This closes the abbreviated exercise, not the original full packet. No new model answer was generated. The primary review record (the eight neutral IDs, original human notes and ratings) remains private with the review coordinator; no identity key or personal data is published. The original [blind scores](lcd-dcr-0.1.3-blind-scores.json) and [operator comparison](lcd-dcr-0.1.3-blind-review.md) are unchanged.

## Comparison
Counts below are criterion judgments, not distinct answers or learner grades. Human scale: 2 meets, 1 partial, 0 missing/incorrect; unchecked is not 0.

| Criterion | Judgments | Human ratings | Frozen blinded AI ratings | Interpretation |
|---|---:|---|---|---|
| WD2 · caption recovery, consequence and proposed severity | 3 | 2, 2, 2 | 1, 2, 2 | One disagreement: human found the answer complete, AI and operator withheld full credit because P1 was not explicitly provisional despite inferred impact. |
| R2 · partial save risk and severity | 2 | 2, 2 | 2, 2 | Agreement on both sampled responses. |
| ND3 · export behavior, implementation and verification roles | 1 | 2 | 2 | Agreement on explicit role separation. |
| ND4 · export retest | 1 | unchecked | 1 | Human found the excerpt difficult to follow. AI identified missing nearby edge condition. No human judgment of the criterion. |
| R4 · partial save ownership | 1 | 1 | 1 | Both identified lack of an implementation owner under the stricter interpretation; role anchor was paraphrased in chat (see below). Operator gave 2 under the original anchor. |

Human distribution: six 2, one 1, zero 0, one unchecked. Frozen-blind-AI numerical agreement is 6/7 scored (85.7%); operator agreement is 5/7 (71.4%). Excluding R4 because the chat paraphrase is stricter than the original anchor, and ND4 because it was unchecked, both comparisons are 5/6 (83.3%). These are descriptive proportions only, not reliability measures or a pass threshold. Human ratings and previous scores are not overwritten.

After the human scores were supplied, answer text was matched to the original published runs. Two of the eight judgments concern candidate v0.1.3 (WD2 and ND3), and six concern v0.1.2 (including unchecked ND4 and the extra R4 judgment on the same answer as a sampled R2). Both candidate judgments scored 2. The candidate repeat with the remaining WD2 partial in both frozen AI reviews was **not** in the human sample; the observed human disagreement was on a baseline answer with the same qualifier problem. Therefore the candidate issue remains unresolved. The R4 ownership gap and ND4 missing edge condition in the sampled answers belong to baseline outputs; the candidate already names the applicable decision, implementation and verification roles and includes an adjacent export state in both previous rounds.

## Limitations
The owner saw neutral IDs and no per-answer prior scores or version labels during the exercise, but the chat had prior overall findings and the facilitator had access to the original evaluations. This was not a fresh isolated human session. The sample was shortened interactively to reduce workload, was not random or balanced, used selected excerpts and paraphrased task/anchor wording, and includes only one human reviewer. In particular, original R4 permits implementation **or** runtime verification as applicable, while the chat wording required implementation ownership in addition to verification. Agreement on that stricter question is not equivalent to agreement on the frozen anchor. ND4 readability may reflect the excerpt's presentation, not the full answer. No live runtime or real-artifact verification was performed. The remaining 20 judgments are not reviewed; do not claim native activation, conformance, learner outcomes, or independent Gate C approval.

## Disposition and bounded next step
- Preserve DCR v0.1.3 and all frozen evidence; keep it in review. The previous candidate showed full written coverage on 5/6 answers, with one critical WD2 partial.
- Prepare a narrow v0.1.4 draft to make provisional severity explicit when material impact/reach/recovery is uncertain even if the discrepancy itself is confirmed. Do not mechanically force provisional labels where the scope supports final severity, change the QA taxonomy or weaken the previous roles and retest rules.
- Preserve existing role and retest instructions. The human sample does not justify a broader rewrite or a new rubric; favor a clear setup/action/expected-result excerpt in future review and use the exact frozen anchors.
- Test only the remaining severity concern with a matched existing media pair and one novel transfer pair, then judge preservation of role and retest criteria. See [proposed targeted regression](../protocols/dcr-0.1.4-targeted-regression.md). This plan is unexecuted. Independent human validation and actual QA retest remain separate; no Gate C or activation decision.
