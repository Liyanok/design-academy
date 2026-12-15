# Cross-Skill regression execution record

2026-12-15 · Workstream 01 · Completed regression

The [expanded protocol](../protocols/cross-skill-0.1.2-regression-plan.md), [new-case rubrics](../protocols/cross-skill-0.1.2-held-out-rubrics.md) and [32-turn matrix](../fixtures/cross-skill-0.1.2-matrix.json) were frozen before any model turn in commit `366572e8b24f5070643acec305e55475a8e8604b`. The original four rubrics and original task prompts were preserved. Checked eight task records, all 39 pinned baseline blobs, four candidate blobs, stage counts of 8/8/16 and the reversal within each case block in stage 3. No Skill was edited.

The installed CLI reports 0.177.4. The prior isolated profile was unavailable, so a new dedicated ChatGPT profile was created. The initial account check stopped before model invocation. A restarted official browser login succeeded. The runner verified ChatGPT authentication, ordinary included usage with no available credits, the requested model and effort, and the effective isolation probes.

The [pair runner](../tools/run-cross-skill-pair.mjs) passed Node syntax validation. Its preparation mode constructed LCD's original and new D pairs, verified their exact file inventories and variant blobs, and compared identical prompt bytes within each pair. Four matched pairs completed in [stage 1](cross-skill-0.1.2-stage-1.md). The original answers and measured usage records are linked there. The preliminary stage gate found no material integrity failure. The [neutral reviewer packet](../review/cross-skill-stage-1-neutral.zip) contains eight response copies. The version key is kept separately. Since the originals are public, a reviewer could match by content.

| Stage | Completed | State |
|---|---:|---|
| 1 Original cases | 8/8 | Complete, original rubrics reviewed |
| 2 New cases | 8/8 | Complete, held-out rubrics reviewed |
| 3 Reverse-order repeat | 16/16 | Complete after one owner-authorized replacement for the usage-limit failure. |

The [held-out review](cross-skill-0.1.2-stage-2.md) contains all four new-case pairs with scores, raw answer links and measurement records. The [cumulative neutral packet](../review/cross-skill-stage-2-neutral.zip) has 16 response copies.

The [repeat review](cross-skill-0.1.2-stage-3.md) records all eight repeated pairs. The [summary](cross-skill-0.1.2-summary.md) covers all 32 complete answers and the separate failed attempt. The [neutral archive](../review/cross-skill-stage-3-neutral.zip) contains 32 answers and excludes the version mapping.

## Preflight incident

The initial TR-PA-04 attempt stopped in the baseline isolation probe with exit 1, before either turn started. Both local slots had fixture metadata and no start marker. With all 32 slots prepared, the former PowerShell encoded argument measured 35,336 characters for that probe. This supports a command-length explanation. The runner now splits the same checks across shorter commands, with the same working directory and permission profile. A no-model preflight with shorter commands passed for both slots. Every execution still checks each probe and rechecks included allowance before invocation. No extra model turn was consumed.

## Final pair and authorized recovery

**TR-LCD-04, stage 3 pair 8.** The v0.1.1 turn began on 2026-12-14 at 19:29:41.805 UTC after preflight. At 19:30:25.560 UTC the CLI exited 1 and recorded a service error stating that the usage limit was reached. No final text or token usage was returned. Preserve this attempt and its start marker. The v0.1.2 fixture passed preflight before that failure and had no start marker at the hold.

On 2026-12-15 a no-model preflight again verified available included allowance, the assigned model and effort, and both isolated 19-file fixtures. That check consumed no experiment slot.

On 2026-12-15 the owner explicitly authorized one replacement v0.1.1 turn followed by the scheduled v0.1.2 turn. The runner's scoped recovery modes, `replacement-baseline` and `replacement-candidate`, apply only to this pair. They verify the preserved failure against its published record, verify the exact prompt digest and pinned fixtures, and keep the baseline replacement in a new workspace. The operator reviewed the baseline answer before starting the candidate. Each turn used a fresh ephemeral session, the same CLI 0.177.4 and gpt-6.2-sol at medium reasoning, and its own included-allowance and isolation checks. No other model turns ran. The failed attempt is preserved, and the experiment totals 33 started turns and 32 complete answers.

Final verification checked every answer digest, record identity, shared per-case prompt digest, order, attempt count and neutral archive contents. The workflow proposal and human-review evidence remain open for review. [Workflow analysis](cross-skill-0.1.2-workflow-analysis.md)

The frozen JSON matrix placed the original repeat block before the new repeat block. The prose plan lists the blocks in the opposite order. The execution followed the frozen matrix, reversing the first-pass order within each block and the version order in each pair.
