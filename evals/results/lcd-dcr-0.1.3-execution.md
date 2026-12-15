# LCD and DCR v0.1.3 · execution checkpoint

2026-12-15 · Workstream 01

Candidate commit `9bd8ba271a3975193bc0a85b472a321660bc173c`; baseline commit `8b37e2d1f3e7faf8edd10a926cca5dc79d3d8d91`. See the [static review](lcd-dcr-0.1.3-static-review.md), [protocol](../protocols/lcd-dcr-0.1.3-regression.md), [fixed matrix](../fixtures/lcd-dcr-0.1.3-matrix.json) and [new rubrics](../protocols/lcd-dcr-0.1.3-new-rubrics.md).

| Block | Complete | State |
|---|---:|---|
| First | 12/12 | All pairs reviewed and first-block gate passed. |
| Repeat | 6/12 reviewed | Three reverse-order pairs complete. |

Resume review with stage 2 pair 4, TR-LCD-04 v0.1.3 then v0.1.2. Check local markers first. [First-block evidence](lcd-dcr-0.1.3-stage-1.md) · [Repeat evidence](lcd-dcr-0.1.3-stage-2.md) For the dedicated workflow scratch root and existing isolated profile, set `DA_EVAL_SUITE=lcd-dcr-0.1.3` and `DA_EVAL_FREEZE` to the freeze commit `f2981e63ea5856845b3423609a24a0d6f4294184`. Then use `node evals/tools/run-cross-skill-pair.mjs 2 4 check` for preflight without model turns. Real runs use the same command without `check`. Review start markers and preserve failed attempts.
