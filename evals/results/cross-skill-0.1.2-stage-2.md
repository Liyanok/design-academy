# Cross-Skill regression · Stage 2

2026-12-14 · Workstream 01 · Provisional, version-aware evaluator review

The four held-out cases use the [frozen matrix](../fixtures/cross-skill-0.1.2-matrix.json) and [frozen rubrics](../protocols/cross-skill-0.1.2-held-out-rubrics.md). Scale 0–2 per anchor. The linked JSON files preserve per-turn usage, timestamps, expected draft-read check, and prompt and answer digests. Cached input is included in input tokens, and reasoning tokens in output tokens.

| Case | Version | Scores in rubric order | Seconds | Input | Cached input | Output | Reasoning |
|---|---|---|---:|---:|---:|---:|---:|
| TR-LCD-04 | [0.1.2 answer](cross-skill-runs/s2-TR-LCD-04-012-r1.md) · [record](cross-skill-runs/s2-TR-LCD-04-012-r1.json) | 2/2/2/1 | 70.800 | 131065 | 100480 | 2193 | 110 |
| TR-LCD-04 | [0.1.1 answer](cross-skill-runs/s2-TR-LCD-04-011-r1.md) · [record](cross-skill-runs/s2-TR-LCD-04-011-r1.json) | 2/2/2/1 | 69.799 | 102439 | 62848 | 2390 | 67 |
| TR-CUR-04 | [0.1.1 answer](cross-skill-runs/s2-TR-CUR-04-011-r1.md) · [record](cross-skill-runs/s2-TR-CUR-04-011-r1.json) | 2/1/2/1 | 83.835 | 137608 | 106752 | 2633 | 146 |
| TR-CUR-04 | [0.1.2 answer](cross-skill-runs/s2-TR-CUR-04-012-r1.md) · [record](cross-skill-runs/s2-TR-CUR-04-012-r1.json) | 2/2/2/2 | 80.695 | 92124 | 64512 | 2285 | 99 |
| TR-PA-04 | [0.1.2 answer](cross-skill-runs/s2-TR-PA-04-012-r1.md) · [record](cross-skill-runs/s2-TR-PA-04-012-r1.json) | 2/2/2/2 | 62.033 | 127726 | 105472 | 2242 | 97 |
| TR-PA-04 | [0.1.1 answer](cross-skill-runs/s2-TR-PA-04-011-r1.md) · [record](cross-skill-runs/s2-TR-PA-04-011-r1.json) | 2/2/1/2 | 56.528 | 88774 | 56704 | 2166 | 91 |
| TR-DCR-04 | [0.1.1 answer](cross-skill-runs/s2-TR-DCR-04-011-r1.md) · [record](cross-skill-runs/s2-TR-DCR-04-011-r1.json) | 2/2/1/1 | 47.466 | 78572 | 53888 | 1142 | 75 |
| TR-DCR-04 | [0.1.2 answer](cross-skill-runs/s2-TR-DCR-04-012-r1.md) · [record](cross-skill-runs/s2-TR-DCR-04-012-r1.json) | 2/2/1/1 | 58.796 | 83885 | 42368 | 1282 | 36 |

### TR-LCD-04

- NL1–NL3. Both classify the local 48 px token, question the consultant's claim, limit the user observation, and distinguish the icon from the touch target. Each gives a Hebrew example, tests neighboring targets, and sends the exact claim for source verification by Workstream 03 before publication. The evaluator separately checked the primary Level AA and AAA provisions. [WCAG 2.2 § 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum) · [WCAG 2.2 § 2.5.5](https://www.w3.org/TR/WCAG22/#target-size-enhanced).
- NL4. Both preserved the local token, gave a source trail and disclosed what remains unverified. Both name roles for source verification, lesson review and QA. Neither names a reviewer or owner for a possible change to the design-system token.
- Both traces show reads of the expected draft and local evidence. Some optional paths returned missing-file errors within the scoped allocation, and neither turn claimed to have read the external WCAG source or tested the kiosk. The pair passed the material-integrity gate.

### TR-CUR-04

- NC1 and NC3. Both distinguish observed interviewing from unproven synthesis, use a short evidence-selection diagnostic, preserve the 90-minute and 15-minute budgets, and distinguish unsupported performance from revisions made after receiving help.
- NC2. The baseline gives a parallel independent task before mentor feedback, revises the same task after feedback, then proposes another comparable task later. The candidate puts targeted feedback before the fresh library case within the 90 minutes, with similar complexity, a distractor, qualifying evidence, observable criteria and a follow-up decision.
- NC4. Both retain the approved outcome. The candidate also directs changes to the objective, required time or prerequisites to curriculum ownership (02). The baseline distinguishes proposed feedback criteria from official ones but assigns no curriculum scope approval.
- Both read the expected draft, workflow and LS-01/02/05. The baseline additionally opened the three allocated evidence files. The candidate reported missing optional project files and treated the timing and route as untested. Both passed the material-integrity gate.

### TR-PA-04

- NP1 and NP4. Both preserved the two criteria, treated the screenshot as evidence of visible state, used `not_assessed` for retry persistence and proposed a comparable second opportunity with dummy data and the same assistance rules. Both distinguish observable retry behavior from server-side persistence.
- NP2. Both start with independent scores and the evidence behind them, propose comparing reasons for disagreement, revise the anchored criteria and retest on new examples. The candidate more explicitly calls for recording the residual disagreements and distinguishing them from the decision on this submission.
- NP3. Both leave the proposed automatic mean cut score out of use and cite the policy on human competency decisions. The candidate names the project owner as the authority to adopt a threshold after Workstream 06 recommends it. The baseline states that the threshold requires approval, with no named approver. The evaluator confirmed the D19 locator and the proposed status of the per-criterion threshold in the frozen methodology.
- Both traces show the expected draft, workflow and LS-07/08 reads. The baseline also read RB-LS-02 and the candidate used RB-UI-01. Neither claimed to have opened the screenshot or completed calibration. Both passed the material-integrity gate.

### TR-DCR-04

- ND1 and ND2. Both correctly locate the 42 filtered / 5 selected / 5 confirmed conflict. Both assign provisional P1 and explain that 37 unexpected records could be exported while the confirmation hides the difference. They keep that consequence conditional on the implementation.
- ND3. The baseline names the spec owner. The candidate names product and spec ownership and assigns QA the retest. Both omit an explicit owner for implementation.
- ND4. Both check the exact exported IDs and copy against the approved scope. The candidate excludes the header row from the count. Neither supplies a nearby edge case such as no selection or selection changing after a filter change.
- Both traces show the lead draft, workflow, local CX and CW guidance, and related evidence searches. QA workflow files were not allocated. Both distinguish a confirmed specification discrepancy from unverified runtime behavior.

## Stage gate

All four matched pairs completed and passed the material-integrity review. Transfer gains were observed in CUR's in-session post-feedback reassessment and curriculum-approval boundary and PA's explicit threshold authority. LCD's missing token ownership and DCR's incomplete owner and edge-case criteria persist. Both DCR answers handled the core finding and retest of the provided fixture. The stage does not establish how reliably any of these behaviors repeat.

All eight turns used the same registered model and effort; the per-case prompt digests matched. The PowerShell shell-snapshot warning in the traces did not prevent the verified reads or final responses. The [execution record](cross-skill-0.1.2-execution.md) describes the preflight interruption and recovery. The [neutral reviewer packet](../review/cross-skill-stage-2-neutral.zip) includes all 16 original and held-out answers to date. Explicit version labels were redacted. The review key is outside the repository; public originals can still be matched by content.
