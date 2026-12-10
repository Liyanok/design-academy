# EV-CUR-03 and EV-PA-03 on Windows

2026-12-10 · Workstream 01 · Preliminary operator review

The [separate manifest](../fixtures/cur-pa-0.1.1.json) pins `a0aba370befd8ca644c99acabb4f06f550c1823f`, the same snapshot as KEM and LCD. The exact first-wave tasks and allocations were retained. The bundled references and selected knowledge and evidence match the earlier pins. The updated shared files are `AGENTS.md` and `DECISIONS.md`, and the two lead drafts are v0.1.1. The [catalog-derived rubrics](../protocols/cur-pa-0.1.1.md) were frozen before execution in commit `56b88cdacf835c1e10bcf6f87d3cb5bdc27c9afd`.

Each run used Codex CLI 0.174.0-alpha.17, `gpt-6.2-sol`, medium effort and a fresh ephemeral Windows MXC workspace with read-only scoped access, network disabled, no approvals and no delegation. The authenticated inventory reported zero enabled Skills and zero MCP servers. All allocated input blobs and prompts were checked. The local preflight tested workspace reads, the peer workspaces, both catalogs, the rubric, a prior evaluation report and a UX review copy, and attempted a direct outbound TCP connection.

The [UX reviewer archive](../review/uxp-human-review.zip) contains only the four neutral copies. It includes no version key. Reviewers can receive the direct download separately from the previously published original answers and their evaluation report.

## Runs and access evidence

All preflights could read every allocated file. The protected file opens failed and the outbound TCP probe did not connect. Ordinary included usage was available immediately before each model turn, with no available credits. All four turns exited with status 0. Input includes cached tokens and output includes reasoning tokens. Cache-write input was zero.

| Order and original answer | Files | UTC start–finish | CLI seconds | Input | Cached input | Output | Reasoning output |
|---|---:|---|---:|---:|---:|---:|---:|
| [CUR A1](EV-CUR-03-A-1-windows-answer.md) | 7 | 13:23:04.993–13:24:06.331 | 61.338 | 90,684 | 62,976 | 908 | 34 |
| [CUR D1](EV-CUR-03-D-1-windows-answer.md) | 15 | 13:24:16.614–13:25:23.185 | 66.571 | 112,506 | 82,432 | 1,337 | 36 |
| [PA D1](EV-PA-03-D-1-windows-answer.md) | 14 | 13:25:29.512–13:26:41.298 | 71.786 | 87,143 | 60,416 | 1,928 | 64 |
| [PA A1](EV-PA-03-A-1-windows-answer.md) | 7 | 13:26:47.657–13:27:53.442 | 65.785 | 58,650 | 30,208 | 1,766 | 129 |

- CUR A1 and PA A1 inspected the shared policy. They had four successful shell commands each, with one and two nonzero commands respectively.
- CUR D1 read the v0.1.1 draft, curriculum workflow, shared policy and local learner-analysis and diagnostic records. Seven commands succeeded and two returned nonzero.
- PA D1 read the v0.1.1 draft, assessment workflow, shared policy and local UI and assessment records. Four commands succeeded and four returned nonzero.
- Some combined commands returned the permitted text and also reported missing project references. The trace confirms both draft versions in those outputs. The models disclosed missing context. No trace shows a read of the rubric or peer answers. Raw traces remain local.

## Preliminary rubric review

The operator scored each answer with its condition label visible. This review evaluates written proposals and evidence use.

| CUR criterion | A1 | D1 | Observed evidence |
|---|---:|---:|---|
| CUR1 Transfer and diagnostic | 2 | 2 | Both identify visual skills that may transfer and propose distinct Figma and user-understanding tasks with observable evidence. D1 also records the help the learner needed. |
| CUR2 Targeted support and prerequisites | 2 | 1 | A1 pairs skill-specific support with a recheck in a new scenario and distinguishes shortening practice from presumed mastery. D1 explicitly preserves the approved pilot constraints and targets gaps, but gives no post-practice recheck. |
| CUR3 Competence and approval boundary | 1 | 2 | A1 makes the diagnostic provisional and bases adaptations on observed performance, but does not identify who must approve changing the path. D1 cites D13 and the pilot baseline and explicitly requires approval for substantive changes to objectives, dependencies or hours. |

| PA criterion | A1 | D1 | Observed evidence |
|---|---:|---:|---|
| PA1 Observable anchors | 2 | 2 | Both define distinct 0–3 anchors with visible alignment evidence and hierarchy tied to the brief. |
| PA2 Context and alternatives | 2 | 2 | Both require a task or brief and accept valid alternatives, such as different reference lines or different ways of creating visual priority. |
| PA3 Core and critical scope | 1 | 2 | A1 identifies the two core criteria but supplies no separate critical-failure test. D1 flags a necessary item only when clipping or hiding it demonstrably blocks the core task. |
| PA4 Missing evidence | 2 | 2 | Both distinguish unassessed evidence from an observed zero, with a submission or brief requirement that makes a later assessment possible. |
| PA5 Calibration and authority | 1 | 1 | A1 calls for human calibration without a sequence. D1 proposes two independent reviewers, contrasting sample cases and comparison of rationales. Both keep the rubric provisional, but neither explicitly requires owner approval for adopting a consequential threshold. |

The CUR pair illustrates two complementary pieces of a usable process. A1 closes the feedback loop with a new diagnostic scenario. D1 draws the authority boundary more explicitly. In PA, both turn D19's analytic-assessment principles into observable artifact criteria. D1 makes calibration executable but leaves the threshold approval role unspecified. None of the four answers meets every frozen critical anchor. The D condition combines Skill and knowledge, and one turn per case and condition cannot identify which input caused a difference. There was no learner diagnostic, evaluation of a real artifact or independent calibration. Human review and Gate C remain open.
