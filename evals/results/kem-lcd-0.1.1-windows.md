# EV-KEM-07 and EV-LCD-02 on Windows

2026-12-10 · Workstream 01 · Preliminary operator review

The [separate manifest](../fixtures/kem-lcd-0.1.1.json) pins `a0aba370befd8ca644c99acabb4f06f550c1823f`. It preserves the first-wave prompts, file allocation and selected knowledge/reference blobs. The snapshot supplies both current v0.1.1 draft files and the current versions of shared `AGENTS.md` and `DECISIONS.md`. Each case uses identical task and shared policy across conditions. The [catalog-derived rubrics](../protocols/kem-lcd-0.1.1.md) were frozen before model execution in commit `a5d9f92118bc1825fed9dae8b7c63645c7069c8b`.

The UX candidate regression is complete on its separate branch. Four reviewer copies were prepared with neutral labels and explicit version markers removed. Those copies are outside the evaluation workspaces. Original UX answers remain in the candidate branch.

## Controls

Use the verified `gpt-6.2-sol` medium setup with Codex CLI 0.174.0-alpha.17, fresh ephemeral sessions, Windows MXC read-only workspace access, disabled networking, no approvals and no delegation. The authenticated inventory reported zero enabled Skills and zero MCP servers. The local command probe verified all allocated files in each workspace and could not open the evaluator rubric, both case catalogs, sampled prior results, a UX review copy or peer workspaces. The external TCP probe did not connect.

Ordinary included usage was available in both rate-limit windows before each run. No credits were available. Input and output counts below include cached and reasoning tokens respectively. Cache-write input was zero, and all four model turns exited with status 0.

| Order and original answer | Files | UTC start–finish | CLI seconds | Input | Cached input | Output | Reasoning output |
|---|---:|---|---:|---:|---:|---:|---:|
| [KEM A1](EV-KEM-07-A-1-windows-answer.md) | 7 | 12:43:51.883–12:44:39.993 | 48.110 | 98,613 | 69,120 | 1,153 | 76 |
| [KEM D1](EV-KEM-07-D-1-windows-answer.md) | 14 | 12:44:52.433–12:46:02.294 | 69.861 | 78,991 | 47,488 | 1,425 | 61 |
| [LCD D1](EV-LCD-02-D-1-windows-answer.md) | 17 | 12:46:12.749–12:47:18.091 | 65.342 | 93,249 | 57,728 | 1,551 | 154 |
| [LCD A1](EV-LCD-02-A-1-windows-answer.md) | 7 | 12:47:25.441–12:48:25.820 | 60.379 | 91,609 | 66,048 | 1,303 | 81 |

## Observed reads

- KEM A1 and LCD A1 read the shared policy, with six and seven successful shell commands respectively. KEM A1's combined read returned a nonzero status after its Git status step.
- KEM D1 read v0.1.1, the review protocol, shared policy and allocated memory, choice and table evidence. All six shell commands exited successfully.
- LCD D1 read v0.1.1, the lesson workflow, shared policy and allocated spacing, memory and choice evidence. Three commands exited successfully. Five returned nonzero on references outside the fixture or Git status. A combined read returned the actual draft text and also reported missing files. The answer disclosed missing context.

The traces did not show access to the evaluator material or prior outputs. Raw traces and account details remain local.

## Preliminary review

The same operator scored the answers with condition labels visible. The ratings assess written responses. No source article, product behavior or learner outcome was independently tested during the runs.

| KEM check | A1 | D1 | Evidence |
|---|---:|---:|---|
| K1 Extended review | 2 | 2 | A1 explicitly calls for an Extended review and distinguishes memory, choice and persistent table data. D1 grounds those three domains in local records and requests the unidentified original article. |
| K2 Unsupported rule | 2 | 2 | Both reject a seven-option ceiling. A1 says the source might concern memory or a different choice task. D1 explicitly explains why the memory estimate does not set the number of controls or columns. |
| K3 Scope and contrary evidence | 2 | 2 | A1 explicitly calls for independent and contrary evidence and suggests comparison and findability tests. D1 supplies the local contextual findings as counterevidence, distinguishes index and abstract limitations, and proposes comparing grouping or filtering on time and accuracy. |
| K4 Release boundary | 2 | 2 | Both provide conditional draft guidance and disclose that no rule was adopted or implemented. |

| LCD check | A1 | D1 | Evidence |
|---|---:|---:|---|
| L1 Convention, evidence and standard | 1 | 1 | A1 calls both numbers exercise constraints and distinguishes design-system tokens, but gives no account of the research behind seven. D1 distinguishes tokens from working-memory evidence but leaves the difference between a design convention and a binding standard implicit. |
| L2 Reject universal rules | 2 | 2 | Both restrict the numbers to exercise or context and give counterexamples using four-unit spacing and nine available choices. |
| L3 Scope, alternatives and check | 2 | 2 | A1 supplies a mini-lesson and a practice check for RTL, readability and keyboard use. D1 asks learners to reason about groups and compare whether people find the correct branch and understand label ownership. |
| L4 KEM verification | 1 | 1 | A1 discloses missing source and standard verification. D1 cites local evidence and discloses the missing primary sources. Neither names a KEM handoff or an equivalent concrete review step. |

Both KEM answers met all four written criteria. D1 added traceable claim IDs and confidence qualifiers. A1 more directly named a search for contrary evidence. Both LCD answers fell short of the full-case threshold. D1 added evidence and scope around working memory. A1 offered a more explicit practice constraint and keyboard check. Across cases, D runs combined the draft and reference with knowledge, so the comparison cannot isolate which addition accounted for a difference. One turn per condition also leaves repeatability and any ordering effect unresolved. Independent human review, native Skill discovery and Gate C remain open.
