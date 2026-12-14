# Cross-Skill regression execution record

2026-12-14 · Workstream 01 · Awaiting authentication for the isolated profile

The [expanded protocol](../protocols/cross-skill-0.1.2-regression-plan.md), [new-case rubrics](../protocols/cross-skill-0.1.2-held-out-rubrics.md) and [32-turn matrix](../fixtures/cross-skill-0.1.2-matrix.json) were frozen before any model turn in commit `366572e8b24f5070643acec305e55475a8e8604b`. The original four rubrics and original task prompts were preserved. Checked eight task records, all 39 pinned baseline blobs, four candidate blobs, stage counts of 8/8/16 and the exact reversal in stage 3. No Skill was edited.

The installed CLI now reports 0.177.4. The prior isolated profile was unavailable, so a new dedicated ChatGPT profile was created. The host launched the official browser login. The read-only account check still reported no authenticated account for that profile. Included usage and effective runtime isolation remain unchecked in the new profile. The current CLI and profile require preflight before any result is comparable.

The [pair runner](../tools/run-cross-skill-pair.mjs) passed Node syntax validation. Its preparation mode successfully constructed LCD's original and new D pairs, verified their exact file inventories and variant blobs, and compared identical prompt bytes within each pair. The account check stopped before model invocation. No scores, model answers, timing or reviewer copies exist for this matrix yet.

| Stage | Completed | State |
|---|---:|---|
| 1 Original cases | 0/8 | Awaiting isolated-profile login, included allowance and runtime preflight |
| 2 New cases | 0/8 | Pending stage 1 review |
| 3 Reverse-order repeat | 0/16 | Pending stage 2 review |

## Resume point

**Next run: stage 1, pair 1, EV-LCD-02 v0.1.1**, followed by v0.1.2. Continue only after the isolated profile reports ChatGPT authentication, ordinary included allowance and zero available credits, and the runtime probes pass. Keep version-labeled original answers and raw traces outside the neutral reviewer packet. Review each pair before the next. For the stage order and stop criteria see the frozen protocol.

Set `DA_EVAL_ROOT` to the same dedicated local scratch folder and `DA_EVAL_PROFILE` to the dedicated isolated profile. Run `node evals/tools/run-cross-skill-pair.mjs 1 1 check` for a no-model preflight. When it passes, the same command without `check` runs only that pair. The runner writes a local start marker before invocation and refuses to recreate an existing run. If an interrupted attempt has a start marker without a completed record, inspect its output and hold that slot before continuing.
