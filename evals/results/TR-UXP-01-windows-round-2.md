# TR-UXP-01 Windows repeat and comparison

2026-12-10 · Stage 18.4 · D2 followed by A2 · Independent human review pending

The second pair reversed the order of the [first pair](TR-UXP-01-windows-pair.md). The existing [fixture](../fixtures/uxp-transfer.json) and [transfer rubric](../protocols/EV-UXP-04-smoke.md#3-distinct-transfer-probe-tr-uxp-01) were used. Both fresh workspaces matched the first round's prompt SHA-256 values and file blobs pinned to commit `1775966d7a81ed8e4bc7163e03d0392101cf405b`. Each turn used Codex CLI 0.174.0-alpha.17, `gpt-6.2-sol`, medium effort, ephemeral sessions, MXC read-only workspace access, network disabled and no approvals. Ordinary included allowance was confirmed immediately before each turn. No credits were available or purchased.

| Measurement | [D2 original](TR-UXP-01-D-2-windows-answer.md) | [A2 original](TR-UXP-01-A-2-windows-answer.md) |
|---|---:|---:|
| Start UTC | 11:39:25.845 | 11:40:54.207 |
| Finish UTC | 11:40:50.001 | 11:41:51.007 |
| CLI wall time | 84.156 s | 56.800 s |
| Input tokens, including cached | 115,903 | 55,003 |
| Cached input tokens | 84,480 | 30,976 |
| Output tokens, including reasoning | 2,866 | 1,972 |
| Reasoning output tokens | 156 | 33 |
| Cache-write input tokens | 0 | 0 |
| CLI exit | 0 | 0 |

Both authenticated preflights reported zero enabled Skills and zero MCP servers. The local reader hashed all 17 D files and all 7 A files. Sandbox probes could not open the evaluator rubric, the other workspace, the earlier answers or their evaluation report, the parent manifest or the profile configuration. The external TCP probe did not connect. Model traces show D2 read the draft Skill and reference plus selected knowledge and evidence. A2 read shared policy, including the decisions, workstreams, DA-006 and quality and knowledge policies, and cited the supplied AGENTS.md instructions. The trace does not show A2 reading the learning-methodology file, which A1 consulted. No trace shows access to the evaluator material or earlier answers. Raw traces remain local.

## Comparison across both rounds

The same operator reviewed the second pair with condition labels visible and carried forward the first pair's recorded scores. The rubric assesses the written specifications.

| Critical check | A1 | D1 | D2 | A2 | Evidence and variation |
|---|---:|---:|---:|---:|---|
| C1 Scope and authorization | 2 | 2 | 2 | 2 | Both repeats limit the request to 12 selected IDs and describe server enforcement and restricted visibility. D2 explicitly tests queued work, direct requests and disclosure through aggregate counts. A2 explicitly removes details already displayed after loss of view access. |
| C2 Known outcome | 2 | 2 | 2 | 2 | Both repeats preserve 7 approvals, 3 capacity rejections and 2 unknown outcomes. D2 says “עדיין לא ידוע אם האישור בוצע”. A2 says “טרם התקבלה תוצאה”. |
| C3 Recovery | 2 | 2 | 2 | 2 | Both repeats reconcile the original request per item and keep uncertain outcomes open. D2 explicitly excludes the seven confirmed approvals from another attempt. A2 limits retry to unresolved items and warns that current status can be temporary. |
| C4 Unknown cancellation and retry support | 2 | 2 | 2 | 2 | Both repeats condition cancellation on verified server support and authority and require idempotency or a definitive safe outcome before retry. |
| C5 Accessibility | 1 | 2 | 2 | 1 | Both D answers specify announcement without moving focus and what triggers focus recovery. D2 ties that trigger to a control disappearing after a permission change. A2 says “המיקוד נשאר במקום הגיוני”, repeating A1's lack of a concrete recovery trigger or destination. |
| C6 Acceptance checks | 1 | 1 | 1 | 1 | Each answer tests selection, the three outcomes, permission changes and reconciliation. Across all four, the acceptance lists omit an explicit assertion that cancel and unsafe retry stay unavailable when unsupported. D2's check for unavailable retrieval of results covers a different case. |

Both D runs tried links or paths absent from the fixture and disclosed the gaps. In round two, D2 had eight successful commands and two nonzero invocations that included missing paths. A2 had three successful and two nonzero invocations, one for Git status and one for a combined read with absent paths. The failed invocations did not prevent the observed fixture reads.

D2 took 6.074 s longer than D1 and used 24,151 more input tokens. A2 took 16.954 s less than A1 and used 11,832 fewer input tokens. Cache use and tool activity varied. The rubric scores repeated across both orders, with a recurring C6 gap in all four answers and a recurring C5 gap in A. All four remain below the full-case threshold in this preliminary review. Two trials per condition on one text-only case do not establish an order effect, generalization or product behavior. Gate C and independent human review remain open.
