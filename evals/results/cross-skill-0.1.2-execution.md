# Cross-Skill regression execution record

2026-12-14 · Workstream 01 · Stage 1 checkpoint

The [expanded protocol](../protocols/cross-skill-0.1.2-regression-plan.md), [new-case rubrics](../protocols/cross-skill-0.1.2-held-out-rubrics.md) and [32-turn matrix](../fixtures/cross-skill-0.1.2-matrix.json) were frozen before any model turn in commit `366572e8b24f5070643acec305e55475a8e8604b`. The original four rubrics and original task prompts were preserved. Checked eight task records, all 39 pinned baseline blobs, four candidate blobs, stage counts of 8/8/16 and the exact reversal in stage 3. No Skill was edited.

The installed CLI reports 0.177.4. The prior isolated profile was unavailable, so a new dedicated ChatGPT profile was created. The initial account check stopped before model invocation. A restarted official browser login succeeded. The runner verified ChatGPT authentication, ordinary included usage with no available credits, the requested model and effort, and the effective isolation probes.

The [pair runner](../tools/run-cross-skill-pair.mjs) passed Node syntax validation. Its preparation mode constructed LCD's original and new D pairs, verified their exact file inventories and variant blobs, and compared identical prompt bytes within each pair. Four matched pairs completed in [stage 1](cross-skill-0.1.2-stage-1.md). The original answers and measured usage records are linked there. The preliminary stage gate found no material integrity failure. The [neutral reviewer packet](../review/cross-skill-stage-1-neutral.zip) contains eight response copies. The version key is kept separately. Since the originals are public, a reviewer could match by content.

| Stage | Completed | State |
|---|---:|---|
| 1 Original cases | 8/8 | Complete, original rubrics reviewed |
| 2 New cases | 0/8 at checkpoint | Stage gate passed. First pair is next for review. |
| 3 Reverse-order repeat | 0/16 | Pending stage 2 review |

## Resume point

**Next pending review: stage 2, pair 1, TR-LCD-04 v0.1.2 followed by v0.1.1.** Check local start markers first. Continue only with ordinary included allowance and passing runtime probes. Review each pair before the next. Follow the frozen stage order and stop criteria.

Set `DA_EVAL_ROOT` to the same dedicated local scratch folder and `DA_EVAL_PROFILE` to the dedicated isolated profile. Use `node evals/tools/run-cross-skill-pair.mjs 2 1 check` for a no-model preflight. The same command without `check` runs only that pair. The runner writes a local start marker before invocation and skips an intact completed record. If an interrupted attempt has a start marker without a completed record, inspect its output and hold that slot before continuing.
