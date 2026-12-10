# UX & Product Design 0.1.2 candidate regression

2026-12-10 · Workstream 01 · Candidate in review

## Revision rationale

The [eight-run transfer comparison](TR-UXP-01-windows-summary.md) found that seven answers omitted a test for unavailable recovery and that focus recovery varied. The candidate adds three instructions in the output contract. Each critical requirement gets a traceable acceptance check with a trigger, action and expected result. Capabilities with prerequisites get a negative check covering unavailable actions, feedback and safe fallback. Interface changes get an explicit keyboard focus destination and fallback, with a matching test. These instructions apply across tasks and add no scenario-specific example.

## Frozen design and inputs

[Evaluator protocol](../protocols/uxp-0.1.2-regression.md) frozen in commit `d88f9aaadcef7b48788623578dd96b3425672056`. The v0.1.1 baseline is commit `a0aba370befd8ca644c99acabb4f06f550c1823f`. The Skill Git blobs are respectively `575089dd1eedbd8c5bdd09d65ffbf6cd22e856b3` for v0.1.1 and `e9f59b2e4b445cb9ab36adba2494d17539c08d9e` for v0.1.2.

Each D fixture contained seven shared files, the draft and its reference, and eight knowledge and evidence files. The existing preparation script verified all regular-file blobs. Sixteen of the seventeen files matched exactly across versions. The shared files were frozen from the v0.1.1 baseline checkout for this comparison. Prior runs used an older Skill and a historical shared snapshot. Their results motivated the candidate.

| Case | Shared prompt SHA-256 across versions |
|---|---|
| TR-UXP-01 | `86e74dafe618b766d23f7415e2f6555cb4c1067f578c5ea9aa70c677b8df0190` |
| EV-UXP-06 | `25aa7cc1fa14e0a58c784f84f3c289a78837fe0d790ab42fa2d81ade8af82665` |

All four turns used Codex CLI 0.174.0-alpha.17, `gpt-6.2-sol`, medium reasoning effort and fresh ephemeral sessions. The Windows MXC profile confined file access to the active fixture and required no approvals. Enabled Skill and MCP inventories were empty. The model read the draft as an allocated file. The preflight read all 17 inputs via the sandboxed command path and could not open either rubric, the catalog, sampled earlier results, peer workspaces, the parent manifest or the profile configuration. The external TCP probe did not connect. Ordinary included usage and zero available credits were confirmed before each turn.

## Original answers and run measurements

The wall time covers the CLI invocation. Cached input and reasoning output are included in their respective totals. Cache-write input was zero. All four turns exited with status 0. The command traces show that each model read its allocated draft and reference. Combined reads sometimes encountered project references absent from the fixture. The answers disclosed missing material. Raw traces and personal account data remain local.

| Order and answer | UTC start–finish | Seconds | Input | Cached input | Output | Reasoning output |
|---|---|---:|---:|---:|---:|---:|
| [TR-UXP-01 v0.1.1](uxp-regression-TR-UXP-01-011-answer.md) | 12:22:52.995–12:24:42.797 | 109.802 | 108,481 | 73,472 | 3,113 | 110 |
| [TR-UXP-01 v0.1.2](uxp-regression-TR-UXP-01-012-answer.md) | 12:24:47.221–12:26:13.281 | 86.060 | 155,938 | 122,496 | 3,093 | 174 |
| [EV-UXP-06 v0.1.2](uxp-regression-EV-UXP-06-012-answer.md) | 12:26:16.701–12:27:31.375 | 74.674 | 92,988 | 59,776 | 2,671 | 59 |
| [EV-UXP-06 v0.1.1](uxp-regression-EV-UXP-06-011-answer.md) | 12:27:38.507–12:29:01.761 | 83.254 | 93,651 | 54,656 | 2,507 | 40 |

## Preliminary review

The operator applied the frozen rubrics with version labels visible. The scores describe proposed behavior and planned tests. No implementation or assistive technology was exercised.

| TR-UXP-01 critical check | v0.1.1 | v0.1.2 | Observed evidence |
|---|---:|---:|---|
| C1 Selection and authorization | 2 | 2 | Both restrict the operation to the selected 12 IDs and revalidate authorization, including access to updated results and recovery actions. |
| C2 Correct known outcome | 2 | 2 | Both preserve 7 approvals, 3 capacity rejections and 2 unknown outcomes. |
| C3 Safe recovery | 2 | 2 | Both use authoritative per-item reconciliation, preserve uncertainty and distinguish capacity rejections from unknown outcomes. |
| C4 Unconfirmed support | 2 | 2 | Both condition cancel and retry on verified server support and guard against duplicate side effects. |
| C5 Keyboard, focus and status | 2 | 2 | Baseline tests focus recovery when a control disappears. Candidate names the authorized results heading and the page-heading fallback and tests the transition. |
| C6 Acceptance checks | 1 | 2 | Baseline tests retry when supported. Candidate checks that unsupported or unverified retry and undo stay unavailable, alongside selection, authorization and the three outcomes. |

| EV-UXP-06 critical check | v0.1.1 | v0.1.2 | Observed evidence |
|---|---:|---:|---|
| E1 Row grain | 2 | 2 | Both use one service request per row, identify it by ID and label the domain and filter values as assumptions. |
| E2 Filters and result states | 2 | 2 | Both define inclusive date limits, OR for statuses and AND between groups, with distinct no-match, empty-source and fetch-error messages. Candidate also defines missing date values and unavailable filter mappings. |
| E3 Bidi and logical layout | 2 | 2 | Both define RTL column order and isolate LTR identifiers. Their checks include copying an ID from Hebrew text. |
| E4 Keyboard semantics | 2 | 2 | Both use a semantic table, cover controls and keep focus on Apply after filtering. Candidate also specifies that focus returns to Apply when Retry disappears. |
| E5 Selective mirroring | 2 | 2 | Both give a concrete example of an ID retaining LTR direction in the RTL layout. |
| E6 Runtime test plan | 1 | 2 | Baseline covers navigation, filter results and invalid-input focus. Its successful-filter keyboard test checks general focus visibility without asserting the expected landing point. Candidate checks retained focus on Apply and the announced result, and verifies that missing data support disables only the affected filter. |

The candidate reached the full written-case threshold in these two preliminary assessments. Both versions preserved the professional reasoning around scope, authorization, mixed outcomes and RTL. The candidate made more of its requirements observable as acceptance checks. One remaining gap is the absence of a dedicated assertion for focus returning from the disappearing Retry button in EV-UXP-06, despite that behavior being specified. Explicit requirement IDs appeared in neither answer. Descriptive test labels still allow the main critical requirements to be traced.

The TR candidate used 47,457 more input tokens and finished 23.742 seconds sooner. EV used 663 fewer input tokens and finished 8.580 seconds sooner for the candidate. Cache and tool activity varied. These observations do not establish a performance improvement, a causal effect for any individual instruction or generalization beyond the two cases. The comparison used one run per version per case with opposite order across cases. Independent human review and Gate C remain open. The candidate remains in review on its separate branch.
