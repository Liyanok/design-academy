# Initial evaluation across seven Design Academy Skills

2026-12-14 · Workstream 01 · Preliminary written-output evidence

## Scope and comparability

This summary combines the seven seed cases, the supplementary UX transfer comparison and the UX candidate regression. A received shared policy. D received shared policy, the draft Skill and selected knowledge and evidence. The latest six Skill pairs used v0.1.1 at snapshot `a0aba370befd8ca644c99acabb4f06f550c1823f`. The original UX smoke and transfer fixtures used v0.1.0. The later UX D-only regression compared v0.1.1 with the unmerged v0.1.2 candidate on two tasks. The [UX regression report](https://github.com/Liyanok/design-academy/blob/630aaca/evals/results/uxp-0.1.2-regression.md) remains on its candidate branch.

The comparable results comprise 14 seed responses, eight supplementary UX transfer responses and four UX regression responses. The earlier failed-access UX attempt is documented separately. The seven selected cases cover seven of the 95 catalog entries. The evaluations used explicit file reads in a read-only, network-disabled environment. The frozen case rubrics apply to the written answers. Operator scoring was unblinded. D changes both instruction and knowledge access, so a difference within an A/D pair cannot identify the contribution of either input separately.

## Findings by Skill

| Skill | Observed professional strengths | Remaining gaps |
|---|---|---|
| Knowledge & Evidence Management | Both EV-KEM-07 answers met the written anchors. A explicitly sought contrary evidence. D linked contextual guidance to claim IDs and confidence levels. | The article behind the user's claim was unidentified. The run checked how the answer handled that limitation. [KEM/LCD results](kem-lcd-0.1.1-windows.md) |
| UX & Product Design | Across eight transfer runs, answers handled authorization, partial success and unknown outcomes. Both D repeats and B2 specified when focus should move. Candidate 0.1.2 reached the written threshold in both regression cases. | Seven of eight transfer answers omitted a negative recovery acceptance test. Focus behavior varied. Candidate improvement has one observation per case and version and awaits independent review. [Transfer summary](TR-UXP-01-windows-summary.md) |
| Learning Content Design | Both EV-LCD-02 answers offered conditional examples and usable learner practice. D added local evidence about working memory. | Both left part of the distinction between convention, evidence and binding standard implicit and omitted a concrete KEM review path. [KEM/LCD results](kem-lcd-0.1.1-windows.md) |
| Curriculum Design | Both EV-CUR-03 answers separated Figma operation from understanding users and proposed observable diagnostic tasks. | A included a reassessment but omitted the approval boundary. D named the boundary but omitted reassessment after targeted practice. [CUR/PA results](cur-pa-0.1.1-windows.md) |
| Practice & Assessment | Both EV-PA-03 answers used observable anchors and separated missing evidence from zero. D added a consequential critical failure and a practical calibration sequence. | Neither identified owner approval for adopting a consequential threshold. A did not give a distinct critical-failure check. [CUR/PA results](cur-pa-0.1.1-windows.md) |
| UI & Design Systems | EV-UIDS-02 rejected blanket 16 px and eight-unit rules in both conditions. D met all written anchors, including role-based guidance and a concrete spacing exception. | A gave a usable scale and validation steps but did not map spacing concretely to semantic roles. The proposed scale still requires Workstream 08 review and implementation checks. [UIDS/DCR results](uids-dcr-0.1.1-windows.md) |
| Design & Content Review | Both EV-DCR-06 answers caught the contradiction in the specification. D added a repeatable partial-success retest. | Neither named severity or handoff owners. A gave correct feedback but no explicit retest and did not invoke its available reader. [UIDS/DCR results](uids-dcr-0.1.1-windows.md) |

## Cross-cutting issues and proposed improvements

- **Turn constraints into observable checks.** UX answers often described an unsupported capability without testing its absence. CUR D stopped at targeted practice without a recheck. For future candidate revisions, require each critical constraint to have a trigger, expected behavior and verification step. Keep the current draft versions fixed for review.
- **Name the decision owner and approval point.** LCD's evidence referral, CUR's proposed path changes and PA's thresholds depend on different owners. Ask for an explicit handoff naming the decision, evidence needed and responsible role. Preserve the areas where D already identified that boundary.
- **Preserve strong baseline behavior.** A often provided sound professional judgment from shared policy alone, including rejection of unsupported numerical limits, practical diagnostics and evidence-aware rubric anchors. Evaluate whether later candidates retain those strengths while adding precision.
- **Make source status visible.** Where a claim rests on a local draft or an unidentified source, identify what was inspected, the conditions that limit its use and what still needs checking. KEM D demonstrated this with confidence and review status. LCD D cited local findings but did not convert the missing verification into a work item.

## Case-specific issues

- **UX interaction.** Specify the target and fallback for focus after a control disappears. Add a negative test for unavailable recovery, as distinct from tests of supported recovery.
- **Curriculum.** Define the new task that reassesses a diagnosed gap after targeted practice.
- **Assessment.** Reserve critical flags for evidenced harm to the task, keep missing evidence distinct from failure and separate reviewer calibration from owner approval of a threshold.
- **Design systems.** Map candidate values to roles such as body, label-to-control gap and spacing between components. Test exceptions before adoption.
- **Design review.** For each confirmed contradiction, name the user consequence, proposed priority, responsible handoff and smallest observable retest.

## Checks still missing

- Independent human scoring with neutral copies and disagreements resolved against the frozen rubric. [UX reviewer archive](../review/uxp-human-review.zip)
- Held-out tasks and matched repeat runs beyond the initial pairs, including counterbalanced conditions where appropriate. Additional controlled conditions are needed to isolate draft instructions from knowledge where that distinction matters.
- Separate native discovery, routing and dependency checks, including missing-repository fallback. These runs used explicit draft reads.
- Actual product and accessibility checks, real assessment calibration and pilot learning evidence. Gate C remains open. One fictional case per non-UX Skill cannot establish adoption readiness or professional coverage.
