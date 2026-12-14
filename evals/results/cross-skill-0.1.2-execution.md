# Cross-Skill regression execution record

2026-12-14 · Workstream 01 · Stage 3 checkpoint

The [expanded protocol](../protocols/cross-skill-0.1.2-regression-plan.md), [new-case rubrics](../protocols/cross-skill-0.1.2-held-out-rubrics.md) and [32-turn matrix](../fixtures/cross-skill-0.1.2-matrix.json) were frozen before any model turn in commit `366572e8b24f5070643acec305e55475a8e8604b`. The original four rubrics and original task prompts were preserved. Checked eight task records, all 39 pinned baseline blobs, four candidate blobs, stage counts of 8/8/16 and the reversal within each case block in stage 3. No Skill was edited.

The installed CLI reports 0.177.4. The prior isolated profile was unavailable, so a new dedicated ChatGPT profile was created. The initial account check stopped before model invocation. A restarted official browser login succeeded. The runner verified ChatGPT authentication, ordinary included usage with no available credits, the requested model and effort, and the effective isolation probes.

The [pair runner](../tools/run-cross-skill-pair.mjs) passed Node syntax validation. Its preparation mode constructed LCD's original and new D pairs, verified their exact file inventories and variant blobs, and compared identical prompt bytes within each pair. Four matched pairs completed in [stage 1](cross-skill-0.1.2-stage-1.md). The original answers and measured usage records are linked there. The preliminary stage gate found no material integrity failure. The [neutral reviewer packet](../review/cross-skill-stage-1-neutral.zip) contains eight response copies. The version key is kept separately. Since the originals are public, a reviewer could match by content.

| Stage | Completed | State |
|---|---:|---|
| 1 Original cases | 8/8 | Complete, original rubrics reviewed |
| 2 New cases | 8/8 | Complete, held-out rubrics reviewed |
| 3 Reverse-order repeat | 8/16 reviewed | Original block complete. New-case repeat block next. |

The [held-out review](cross-skill-0.1.2-stage-2.md) contains all four new-case pairs with scores, raw answer links and measurement records. The [cumulative neutral packet](../review/cross-skill-stage-2-neutral.zip) has 16 response copies.

The [repeat review](cross-skill-0.1.2-stage-3.md) records the first eight repeats. All original-case repeats passed their integrity review.

## Preflight incident

The initial TR-PA-04 attempt stopped in the baseline isolation probe with exit 1, before either turn started. Both local slots had fixture metadata and no start marker. With all 32 slots prepared, the former PowerShell encoded argument measured 35,336 characters for that probe. This supports a command-length explanation. The runner now splits the same checks across shorter commands, with the same working directory and permission profile. A no-model preflight with shorter commands passed for both slots. Every execution still checks each probe and rechecks included allowance before invocation. No extra model turn was consumed.


## Resume point

**Next pending review: stage 3, pair 5, TR-DCR-04 v0.1.2 then v0.1.1.** Review local start markers and completed records before invoking a turn. Continue after each paired review only if its quality gate passes.

Set `DA_EVAL_ROOT` to the same dedicated local scratch folder and `DA_EVAL_PROFILE` to the dedicated isolated profile. Use `node evals/tools/run-cross-skill-pair.mjs 3 5 check` for preflight without a model turn. The same command without `check` runs only pending turns in that pair. The runner writes a local start marker before invocation and skips an intact completed record. Inspect and hold any started turn without a valid completed record.

The frozen JSON matrix orders the original repeat block before the new repeat block. The prose plan describes the opposite block order. Use the exact frozen matrix sequence. Both blocks reverse the first-pass order within their own block, including the version order within each pair.
