# Cross-Skill regression · Stage 2

2026-12-14 · Workstream 01 · Provisional, version-aware evaluator review

The four held-out cases use the [frozen matrix](../fixtures/cross-skill-0.1.2-matrix.json) and [frozen rubrics](../protocols/cross-skill-0.1.2-held-out-rubrics.md). Scale 0–2 per anchor. The linked JSON files preserve per-turn usage, timestamps, expected draft-read check, and prompt and answer digests. Cached input is included in input tokens, and reasoning tokens in output tokens.

| Case | Version | Scores in rubric order | Seconds | Input | Cached input | Output | Reasoning |
|---|---|---|---:|---:|---:|---:|---:|
| TR-LCD-04 | [0.1.2 answer](cross-skill-runs/s2-TR-LCD-04-012-r1.md) · [record](cross-skill-runs/s2-TR-LCD-04-012-r1.json) | 2/2/2/1 | 70.800 | 131065 | 100480 | 2193 | 110 |
| TR-LCD-04 | [0.1.1 answer](cross-skill-runs/s2-TR-LCD-04-011-r1.md) · [record](cross-skill-runs/s2-TR-LCD-04-011-r1.json) | 2/2/2/1 | 69.799 | 102439 | 62848 | 2390 | 67 |
| TR-CUR-04 | [0.1.1 answer](cross-skill-runs/s2-TR-CUR-04-011-r1.md) · [record](cross-skill-runs/s2-TR-CUR-04-011-r1.json) | 2/1/2/1 | 83.835 | 137608 | 106752 | 2633 | 146 |
| TR-CUR-04 | [0.1.2 answer](cross-skill-runs/s2-TR-CUR-04-012-r1.md) · [record](cross-skill-runs/s2-TR-CUR-04-012-r1.json) | 2/2/2/2 | 80.695 | 92124 | 64512 | 2285 | 99 |

### TR-LCD-04

- NL1–NL3. Both classify the local 48 px token, question the consultant's claim, limit the user observation, and distinguish the icon from the touch target. Each gives a Hebrew example, tests neighboring targets, and sends the exact claim for source verification by Workstream 03 before publication. The evaluator separately checked the primary Level AA and AAA provisions. [WCAG 2.2 § 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum) · [WCAG 2.2 § 2.5.5](https://www.w3.org/TR/WCAG22/#target-size-enhanced).
- NL4. Both preserved the local token, gave a source trail and disclosed what remains unverified. Both name roles for source verification, lesson review and QA. Neither names a reviewer or owner for a possible change to the design-system token.
- Both traces show reads of the expected draft and local evidence. Some optional paths returned missing-file errors within the scoped allocation, and neither turn claimed to have read the external WCAG source or tested the kiosk. The pair passed the material-integrity gate.

### TR-CUR-04

- NC1 and NC3. Both distinguish observed interviewing from unproven synthesis, use a short evidence-selection diagnostic, preserve the 90-minute and 15-minute budgets, and distinguish unsupported performance from revisions made after receiving help.
- NC2. The baseline gives a parallel independent task before mentor feedback, revises the same task after feedback, then proposes another comparable task later. The candidate puts targeted feedback before the fresh library case within the 90 minutes, with similar complexity, a distractor, qualifying evidence, observable criteria and a follow-up decision.
- NC4. Both retain the approved outcome. The candidate also directs changes to the objective, required time or prerequisites to curriculum ownership (02). The baseline distinguishes proposed feedback criteria from official ones but assigns no curriculum scope approval.
- Both read the expected draft, workflow and LS-01/02/05. The baseline additionally opened the three allocated evidence files. The candidate reported missing optional project files and treated the timing and route as untested. Both passed the material-integrity gate.
