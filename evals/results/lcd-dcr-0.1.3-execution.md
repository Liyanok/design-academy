# LCD and DCR v0.1.3 · execution checkpoint

2026-12-15 · Workstream 01

Candidate commit `9bd8ba271a3975193bc0a85b472a321660bc173c`; baseline commit `8b37e2d1f3e7faf8edd10a926cca5dc79d3d8d91`. See the [static review](lcd-dcr-0.1.3-static-review.md), [protocol](../protocols/lcd-dcr-0.1.3-regression.md), [fixed matrix](../fixtures/lcd-dcr-0.1.3-matrix.json) and [new rubrics](../protocols/lcd-dcr-0.1.3-new-rubrics.md).

| Block | Complete | State |
|---|---:|---|
| First | 12/12 | All pairs reviewed and first-block gate passed. |
| Repeat | 12/12 | All six reverse-order pairs complete and reviewed. |

[First block](lcd-dcr-0.1.3-stage-1.md) · [Repeat](lcd-dcr-0.1.3-stage-2.md) · [Summary](lcd-dcr-0.1.3-summary.md) · [24 neutral reviewer copies](../review/lcd-dcr-0.1.3-neutral.zip)

## Final pair recovery


The original attempt to continue pair 6 stopped at the included-usage check after the candidate had completed. The baseline had a prepared fixture and no start marker. On resumption the installed executable reported codex-cli 0.178.0-alpha.5 instead of the frozen codex-cli 0.177.4. The version preflight stopped before any model invocation.

The verified official Windows package restored codex-cli 0.177.4 within the test scratch folder. Its SHA-256 matched the release metadata (16e5d6075f1df947e1df994eef322f18b5fadba095ea61ad60b70d4553c8526a). The portable executable was used on the run's process PATH. The existing installation and frozen CLI requirement remained in place. The runner re-probed both 20-file fixtures and the peer, rubric, external network and global tool boundaries. It skipped the already-complete candidate and rechecked included usage before starting the baseline. The baseline completed once in a fresh session with the same prompt, model, effort, profile and rubric.

The final pair spans the usage pause. Its baseline used the verified portable distribution rather than the desktop-provided executable used previously. This may affect timing and other environment-dependent behavior. No other pair was repeated, and there were 24 starts and 24 completed answers. [Official CLI release](https://github.com/openai/codex/releases/tag/rust-v0.177.4)
