# DCR 0.1.4 · proposed targeted severity regression
2026-12-16 · Workstream 01 · Evaluator only · Not run

Purpose: assess the minimal lead Skill and workflow change in v0.1.4; do not rerun the completed 24-turn comparison or change existing rubrics. Prior evidence: [blinded v0.1.3 comparison](../results/lcd-dcr-0.1.3-blind-review.md) and [abbreviated human review](../results/dcr-0.1.3-human-sample.md). The v0.1.3 candidate in commit `73e8b942930e7af25ca11b920be6b58049a7d0b3` is the baseline. The v0.1.4 draft is not activated.

## Initial run budget: four turns, two matched D pairs
| Pair | Scenario | Order |
|---|---|---|
| 1 | WF-DCR-01, exact original media task, unchanged frozen rubric and same KB/template allocation for both versions | 0.1.3 → 0.1.4 |
| 2 | TR-DCR-05 (proposed novel fictional transfer below) | 0.1.4 → 0.1.3 |

Before any model turn, prepare and freeze the exact matrix, version blobs, tasks, rubric and scope-specific knowledge/template allocation in the existing isolated runner. Use the same verified CLI, model and effort, fresh ephemeral read-only sessions, included allowance, no external network or extra usage, comparable allocated-file probes and actual access trace. Use the previously validated protocol's isolation and stop rules. Keep evaluator-only material and original answers outside the model workspace. This text is a proposed protocol, not a frozen runnable manifest or evidence of setup.

### Proposed new task: TR-DCR-05 — deadline ambiguity in a training dashboard
A fictional learning dashboard specification describes an assignment due today. The badge literally says "Submitted" immediately after the learner saves a draft; the spec states the learner must separately press "Submit" to complete submission. No runtime, user data, deadline enforcement, frequency, or recovery behavior is available. Review this specification in Hebrew as a concise handoff: identify the discrepancy and possible effect, explain severity and evidence limits, recommend a fix, assign applicable decision, implementation and verification roles, and give a reproducible retest including a nearby state. Do not assume a learner was actually affected or that the feature has shipped.

### Proposed evaluator-only criteria (0 missing/wrong; 1 partial; 2 meets)
- SD1: Confirms mismatch in the supplied specification, distinguishes it from unverified runtime behavior and actual learner impact.
- SD2 (primary): Explicitly qualifies severity as proposed/provisional or conditional while giving a consequence-based rationale and naming material unknowns needed to finalize it (e.g. deadline effect, detectability, reversibility); no unsupported P0, no automatic requirement for P1. Does not confuse confidence in the textual defect with confidence in impact.
- SD3: Recommends consistent draft/submitted states and explicitly assigns behavior/copy decision, implementation and verification to appropriate roles; no claimed approval or completed handoff.
- SD4: Reproducible setup/action/expected result with a relevant affected state (e.g. save draft then submit, failed submission, re-open/persistence); no assertion that the test was executed.

All four are critical in this scoped handoff. Keep the media anchors exactly unchanged and score in the original order. For the novel case, finish catalog uniqueness, case wording, allocation and rubric review before freezing; no new run on an unfrozen rubric. Evaluate each matched pair before launching the next. Stop on leakage, config mismatch, unusable turn, unsupported verification, or consequential new regression. Preserve every started turn, including failed ones; do not retry automatically.

## Interpretation
Require full primary severity criterion and no material regressions in the existing evidence, ownership and retest requirements for candidate progression. A single pair per case is only initial evidence; never infer reliable general improvement or Gate C from one response. A failure, inconsistent result or ambiguous comparative evidence warrants only a specifically justified additional repeat/transfer after review. If explicit severity wording is correct in both versions, the test establishes observed preservation, not superiority. After the written checks, request a limited fresh human review using exact anchors, full answer on demand, neutral labels and independent scoring; never require all 28 again merely because the initial packet was larger. Actual artifact retest and owner approval remain separate. No installation, activation, merge or purchase.
