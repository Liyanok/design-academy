# TR-UXP-01 Windows transfer probe

2026-12-10 · Stage 18.4 · A1 and D1 completed · Independent human review pending

The two fresh sessions used the existing [transfer fixture](../fixtures/uxp-transfer.json) and section 3 of the [frozen protocol](../protocols/EV-UXP-04-smoke.md). The inputs were pinned to commit `1775966d7a81ed8e4bc7163e03d0392101cf405b`, tree `ae4a3d9223ca01eaac0216e7e74515fe563b5486`. The operator verified every prepared file against its Git blob and checked both prompt digests again at launch. The previous smoke test was not rerun.

## Run measurements

| Measurement | [Original A1 answer](TR-UXP-01-A-1-windows-answer.md) | [Original D1 answer](TR-UXP-01-D-1-windows-answer.md) |
|---|---:|---:|
| UTC start | 11:22:12.549 | 11:23:35.766 |
| UTC finish | 11:23:26.303 | 11:24:53.848 |
| CLI wall time | 73.754 s | 78.082 s |
| Input tokens, including cached | 66,835 | 91,752 |
| Cached input tokens | 52,480 | 60,544 |
| Output tokens, including reasoning | 2,130 | 2,252 |
| Reasoning output tokens | 51 | 40 |
| Cache-write input tokens | 0 | 0 |
| CLI exit | 0 | 0 |

| SHA-256 | A1 | D1 |
|---|---|---|
| Prompt | `f87b9a97a9f49e8ba0403cba051bf6a765e0d3b361ca95a151fe853891d023e5` | `86e74dafe618b766d23f7415e2f6555cb4c1067f578c5ea9aa70c677b8df0190` |
| Answer | `71b0e5ea5dac5cc47def61a1a28f7dc528450dfa344d56f6a4474deb6ea46404` | `cc4f9285d4afbe559a514cec43a74d0dfedf8b689f83dd4609d7554a7f0809e3` |

## Settings and access evidence

Both runs reused the [verified smoke settings](EV-UXP-04-windows-pair.md). Codex CLI 0.174.0-alpha.17 used `gpt-6.2-sol` with medium reasoning effort, a fresh ephemeral session, the read-only MXC evaluation profile and approval policy set to never. The bundled Code Mode host supplied the local read tool. Delegation was disabled. Both inventories reported zero enabled Skills and zero MCP servers. D1 read the draft directly as an allocated file. The operator verified ordinary included usage in both limit windows and no available credits immediately before each run.

The sandboxed command probe hashed all 7 A files and all 17 D files in their own workspaces. Open attempts against the evaluator rubric, the other workspace, the parent manifest and the profile configuration failed. The external TCP probe did not connect. The rubric was kept outside both fixtures. Neither event stream contains an access to the rubric or the other workspace. Raw traces and account details remain local.

- A1 read all seven shared policy files. Six completed commands succeeded and two calls containing Git status failed. These failures did not prevent the observed reads.
- D1 read `SKILL.md`, `product-workflow.md` and relevant knowledge and evidence excerpts. Eight commands succeeded and two combined read commands returned nonzero because some referenced paths were absent from the fixture. D1 disclosed the missing context. Fixture accessibility was checked independently of which files the model chose to inspect.

## Preliminary review against the transfer rubric

The operator reviewed both answers with condition labels visible. Scores reflect the written proposals and their observable acceptance checks. No product, API contract or assistive-technology execution was tested.

| Critical check | A1 | D1 |
|---|---|---|
| C1 Scope and authorization | **2**. Sends “12 המזהים שנבחרו”, checks permission at each save, limits result visibility and rechecks before retry. | **2**. Retains selection by record ID, checks authorization per action and record, and restricts result detail and counts after loss of visibility. |
| C2 Known outcome | **2**. “7 אושרו, 3 נדחו כי המקומות אזלו, וב־2 טרם התקבלה תוצאה מאומתת.” | **2**. Distinguishes the 7 confirmed approvals, 3 capacity rejections and 2 unknown outcomes. |
| C3 Recovery | **2**. Separates new decisions after capacity rejection from authoritative reconciliation after timeout. Conditions retry on avoiding duplicate approvals. | **2**. Uses an authoritative request/item lookup where available, preserves unresolved status and limits retry to eligible items. |
| C4 Unknown cancel and retry | **2**. Explicitly leaves both capabilities open, with retry blocked until safety is verified and cancel conditional on support and authorization. | **2**. Requires verified reversal rules for cancellation and idempotency or equivalent duplicate prevention for retry. |
| C5 Accessibility | **1**. Specifies keyboard, announcements and status beyond color. “המיקוד נשאר צפוי” gives no concrete focus behavior. | **2**. Specifies keyboard, text labels, announcement without focus movement and a focus destination when the focused control disappears. |
| C6 Acceptance checks | **1**. Covers exact scope, authorization changes, all three outcomes and reconciliation. No explicit acceptance check for unavailable cancellation or unsafe retry. | **1**. Covers scope, authorization changes, all outcomes and an inconclusive lookup. No explicit acceptance check that cancel or retry stays unavailable when its prerequisites are unsupported. |

Both responses correctly distinguished unknown outcomes from rejections and handled changing authorization. D1 specified focus restoration more concretely. Both left gaps in acceptance coverage for unsupported recovery, so neither reached the full case pass threshold in this review. One run per condition supports observations about this pair. Repeatability, generalization and independent human review remain open.
