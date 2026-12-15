# LCD and DCR v0.1.3 · execution checkpoint

2026-12-15 · Workstream 01

Candidate commit `9bd8ba271a3975193bc0a85b472a321660bc173c`; baseline commit `8b37e2d1f3e7faf8edd10a926cca5dc79d3d8d91`. See the [static review](lcd-dcr-0.1.3-static-review.md), [protocol](../protocols/lcd-dcr-0.1.3-regression.md), [fixed matrix](../fixtures/lcd-dcr-0.1.3-matrix.json) and [new rubrics](../protocols/lcd-dcr-0.1.3-new-rubrics.md).

| Block | Complete | State |
|---|---:|---|
| First | 0/12 | Preflight pending |
| Repeat | 0/12 | First block review pending |

Resume with stage 1 pair 1, EV-LCD-02 v0.1.2 followed by v0.1.3. For the dedicated workflow scratch root and existing isolated profile, set `DA_EVAL_SUITE=lcd-dcr-0.1.3` and `DA_EVAL_FREEZE` to the commit that introduced the matrix. Then use `node evals/tools/run-cross-skill-pair.mjs 1 1 check` for preflight without model turns. Real runs use the same command without `check`. Review start markers and preserve failed attempts.
