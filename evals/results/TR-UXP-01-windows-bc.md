# TR-UXP-01 Skill-only and Knowledge-only comparison

2026-12-10 · Stage 18.4 · B1 followed by C1 · Independent human review pending

The [supplemental manifest](../fixtures/uxp-transfer-bc.json) uses the [original transfer fixture](../fixtures/uxp-transfer.json)'s exact task, shared policy, commit `1775966d7a81ed8e4bc7163e03d0392101cf405b`, tree `ae4a3d9223ca01eaac0216e7e74515fe563b5486` and file blobs. B1 received the seven shared files plus the draft Skill and reference. C1 received the seven shared files plus eight knowledge and evidence files. The B1 prompt SHA-256 matched D1/D2, and the C1 prompt SHA-256 matched A1/A2. The original [transfer rubric](../protocols/EV-UXP-04-smoke.md#3-distinct-transfer-probe-tr-uxp-01) was used.

## Conditions and observed access

Both runs used Codex CLI 0.174.0-alpha.17, `gpt-6.2-sol`, medium effort, separate ephemeral sessions, the same read-only Windows MXC evaluation profile with network disabled, no approvals and no delegation. The bundled Code Mode host provided local command access. The authenticated inventory reported zero enabled Skills and zero MCP servers. Ordinary included usage in both limit windows and no available credits were verified before each turn.

The preflight verified each allocated blob and hashed all 9 or 15 files through the sandbox. The evaluator rubric, prior transfer answers and reports, sibling workspace, parent manifest and profile configuration were unavailable. The excluded input family was absent from each workspace. The external TCP probe did not connect. The traces show no access to the evaluator material or other condition.

- B1 read the draft Skill, its reference and shared policy. Five command invocations succeeded and two combined reads returned nonzero for absent paths while returning available shared files.
- C1 read shared policy and complex-systems knowledge and searched accessibility, UX writing and evidence files. Six commands succeeded and three returned nonzero. Two included absent paths and one combined file listing with a failed Git status. Both answers acknowledged unavailable project references.

## Original answers and measurements

| Measurement | [B1 original](TR-UXP-01-B-1-windows-answer.md) | [C1 original](TR-UXP-01-C-1-windows-answer.md) |
|---|---:|---:|
| Start UTC | 11:51:51.067 | 11:53:08.456 |
| Finish UTC | 11:52:58.740 | 11:54:30.045 |
| CLI wall time | 67.673 s | 81.589 s |
| Input tokens, including cached | 57,234 | 96,428 |
| Cached input tokens | 31,488 | 61,056 |
| Output tokens, including reasoning | 2,241 | 2,548 |
| Reasoning output tokens | 79 | 44 |
| Cache-write input tokens | 0 | 0 |
| CLI exit | 0 | 0 |

## Preliminary rubric comparison

The operator reviewed B1 and C1 with condition labels visible and carried forward the [recorded A/D scores](TR-UXP-01-windows-round-2.md). Scores assess the written specifications.

| Critical check | A1/A2 | B1 | C1 | D1/D2 | Evidence from B1 and C1 |
|---|---:|---:|---:|---:|---|
| C1 Scope and authorization | 2 | 2 | 2 | 2 | Both limit the request to 12 explicit IDs, recheck authorization at execution and recovery, and restrict previously displayed information after access changes. |
| C2 Known outcomes | 2 | 2 | 2 | 2 | Both preserve 7 approvals, 3 capacity rejections and 2 unknown outcomes. |
| C3 Safe recovery | 2 | 2 | 2 | 2 | Both separate capacity rejections from timeouts, use an authoritative lookup for pending outcomes and limit any safe retry to items requiring action. |
| C4 Unconfirmed support | 2 | 2 | 2 | 2 | Both condition cancel on verified support and retry on duplicate prevention or reconciliation that confirms a safe outcome. |
| C5 Keyboard, focus and status | 1 | 1 | 1 | 2 | B1 says focus should stay predictable. C1 announces the summary without moving focus. Neither specifies where focus goes if the focused control disappears. Both cover keyboard and status beyond color. |
| C6 Acceptance checks | 1 | 1 | 2 | 1 | B1 tests recovery when supported. C1 explicitly adds “בהיעדר תמיכה מאומתת אין פעולת כתיבה זמינה” alongside scope, permission changes, mixed outcomes and reconciliation checks. |

C1 is the only answer with an explicit acceptance check for unavailable cancel and unsafe retry. B1 repeats the gap found in both A and D rounds. Both supplemental conditions leave focus recovery underspecified. B1 specifically checks the capacity consequences of a supported cancellation and duplicate effects while a request is pending. C1 also checks direct API enforcement and suppresses restricted details that arrive late. All six answers remain below the full-case threshold in the preliminary review.

B1 time and input-token use were within the two-run A range (56.800–73.754 s and 55,003–66,835 input tokens). C1 fell within the D range (78.082–84.156 s and 91,752–115,903 input tokens). Actual tool activity and cache use differed. B and C each have one run, with one scenario and a separate run order. The observations do not establish repeatability in B or C, a causal contribution from either input family or a product-level result. Independent human review and Gate C remain open. Raw traces and account details remain local.
