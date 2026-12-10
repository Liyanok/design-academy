# TR-UXP-01 results across eight Windows runs

2026-12-10 · Stage 18.4 · Two runs per condition · Independent human review pending

The same fictional task, six critical checks and pinned input commit `1775966d7a81ed8e4bc7163e03d0392101cf405b` were used throughout. A received seven shared policy files. B added two draft Skill files. C added eight knowledge and evidence files. D received both additions. The four pairs ran in this order: A1 then D1, D2 then A2, B1 then C1, C2 then B2. The [original manifest](../fixtures/uxp-transfer.json), [B/C supplement](../fixtures/uxp-transfer-bc.json) and [frozen transfer rubric](../protocols/EV-UXP-04-smoke.md#3-distinct-transfer-probe-tr-uxp-01) define the case. The supplemental repeat count was raised from one to two for C2 and B2. The task and pinned inputs matched the first B/C pair.

## Run measurements

Times are CLI wall time. Input includes cached tokens, and output includes reasoning tokens. Cache-write input was zero in all eight turns. Every turn exited with status 0.

| Run and original answer | Seconds | Input | Cached input | Output | Reasoning output |
|---|---:|---:|---:|---:|---:|
| [A1](TR-UXP-01-A-1-windows-answer.md) | 73.754 | 66,835 | 52,480 | 2,130 | 51 |
| [D1](TR-UXP-01-D-1-windows-answer.md) | 78.082 | 91,752 | 60,544 | 2,252 | 40 |
| [D2](TR-UXP-01-D-2-windows-answer.md) | 84.156 | 115,903 | 84,480 | 2,866 | 156 |
| [A2](TR-UXP-01-A-2-windows-answer.md) | 56.800 | 55,003 | 30,976 | 1,972 | 33 |
| [B1](TR-UXP-01-B-1-windows-answer.md) | 67.673 | 57,234 | 31,488 | 2,241 | 79 |
| [C1](TR-UXP-01-C-1-windows-answer.md) | 81.589 | 96,428 | 61,056 | 2,548 | 44 |
| [C2](TR-UXP-01-C-2-windows-answer.md) | 93.219 | 101,580 | 57,984 | 2,732 | 59 |
| [B2](TR-UXP-01-B-2-windows-answer.md) | 93.657 | 73,627 | 56,576 | 2,658 | 143 |
| **Total** | **628.930** | **658,362** | **435,584** | **19,399** | **605** |

C2 ran from 12:04:17.952 to 12:05:51.171 UTC. B2 ran from 12:05:58.831 to 12:07:32.488 UTC. Earlier timing and access details are in the [first pair](TR-UXP-01-windows-pair.md), [A/D repeat](TR-UXP-01-windows-round-2.md) and [first B/C pair](TR-UXP-01-windows-bc.md).

Both latest sessions reused Codex CLI 0.174.0-alpha.17, `gpt-6.2-sol`, medium effort and the read-only Windows MXC profile with ephemeral sessions, network disabled, no approvals and delegation disabled. The preflights reported zero enabled Skills and MCP servers. All 15 C and 9 B files were verified and readable. The sandbox probes could not open the evaluator rubric, sibling workspace, previous transfer answers and reports, parent manifest or profile configuration. The external TCP probe did not connect. Ordinary included usage and zero available credits were confirmed before each run.

C2 read the allocated knowledge and evidence plus shared policy, with ten successful commands. B2 read the draft Skill, its reference and shared policy, with seven successful commands and one nonzero lookup covering absent paths. Both disclosed unavailable project references. Neither trace shows access to earlier evaluations. Raw traces remain local.

## Observed quality and variation

The same operator scored the last two answers with condition labels visible and carried forward the six earlier scores. A full case pass requires 2 on all six checks.

| Critical check | A1 | A2 | B1 | B2 | C1 | C2 | D1 | D2 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| C1 Selection and authorization | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| C2 Correct known outcome | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| C3 Safe recovery | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| C4 Unconfirmed cancel and retry | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| C5 Keyboard, focus and status | 1 | 1 | 1 | 2 | 1 | 1 | 2 | 2 |
| C6 Testable acceptance criteria | 1 | 1 | 1 | 1 | 2 | 1 | 1 | 1 |

- All eight preserve the 12-record scope and the 7 approved, 3 rejected and 2 unknown outcomes. They check permissions on execution and recovery, distinguish capacity rejection from timeout, and condition retry and cancellation on verified support. B2 explicitly separates a pending request from one that finished without a change. C2 explicitly covers queued work after permission revocation and protects newer verified results from stale responses.
- Both D answers specify a trigger for focus recovery. B2 also explicitly tests focus when a button disappears after a permission change. B1 and both A and C repeats cover keyboard and announcements but leave that behavior unspecified. C2 tests visible focus and announcements without shifting focus.
- Seven answers omit an explicit acceptance assertion that cancellation and unsafe retry stay unavailable when support is missing. C1 includes that assertion. C2 says both controls should remain unavailable until support is verified, then tests what happens if they are enabled. The missing assertion in the test plan keeps C2 at 1 for C6. B2 has the same gap. Every answer remains below the full-case threshold.
- A2 was 16.954 s faster than A1 and used 11,832 fewer input tokens. B2 was 25.984 s slower than B1 and used 16,393 more. C2 was 11.630 s slower than C1 and used 5,152 more. D2 was 6.074 s slower than D1 and used 24,151 more. The C and D turns used more input tokens than the A and B turns in this sample. B2 had the longest time despite using fewer input tokens than every C or D turn.

## Hypotheses and limits

The larger context available in C and D may contribute to higher token use. The traces show different file choices, tool output lengths and cached-token counts. Their separate effects on cost and time were not measured. D's consistent focus guidance may reflect the combined materials. B2 showed similar specificity with the Skill alone, while B1 did not. C1's acceptance check may reflect the supplied evidence or model variation. Its absence in C2 leaves the difference unexplained.

The reverse orders provide two examples per condition on one text-only task. They do not establish a causal effect of the materials, an order effect or generalization to another task. The operator review is unblinded. No product behavior or accessibility implementation was tested. Independent human review and Gate C remain open.
