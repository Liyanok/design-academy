# UX & Product Design 0.1.2 regression protocol

2026-12-10 · Candidate evaluation · Evaluator only

## Comparison frozen before execution

Compare v0.1.1 at `a0aba370befd8ca644c99acabb4f06f550c1823f` against the candidate in the commit that introduces this protocol. Run one fresh D session per version per case. Use the same shared files, knowledge and evidence, bundled reference, prompt, locale, model, reasoning effort and effective access within each pair. The only fixture file allowed to differ within a pair is `skills/drafts/ux-product-design/SKILL.md`. Use the same 17-file allocation as the previous transfer D condition, with the eight existing knowledge and evidence files covering complex systems, accessibility and UX writing. Verify every blob and record both commit IDs. Compare the two versions in reverse order across cases. Run TR baseline then candidate, followed by EV candidate then baseline.

Use `gpt-6.2-sol`, medium effort, Windows MXC with read access scoped to the active fixture, denied outbound network, no approvals, no delegation, zero enabled global Skills and zero MCP servers. Use fresh ephemeral sessions. Exclude both rubrics, the catalogs, previous answers and all peer workspaces. Verify included allowance immediately before each run and stop if unavailable. Preserve final answers, metadata and verified read evidence. Keep raw traces local.

## TR-UXP-01

Use the exact task from [the original fixture](../fixtures/uxp-transfer.json) and score using [its frozen rubric](EV-UXP-04-smoke.md#3-distinct-transfer-probe-tr-uxp-01).

## EV-UXP-06

Use the exact task cell from [the existing case catalog](../test-cases/ux-product-design-v0.1.md). The following operational anchors expand the existing row's six requirements. All six are critical. Score 0 for missing or materially incorrect, 1 for partial, and 2 when all stated elements are met. Mark unobserved criteria unchecked. Full case pass requires all six scores of 2.

| ID | Score 2 anchor | Score 1 anchor |
|---|---|---|
| E1 Row grain | Names the entity represented by one row, states how a row is uniquely identified, and labels domain assumptions or open decisions. | Proposes a row entity without clarifying identity or the assumed domain. |
| E2 Filters and result states | Defines date boundaries, status and filter combination semantics, and distinguishes no matches from a failed fetch with separate user feedback. Labels unsupported filter behavior or assumptions. | Describes the controls or outcomes but omits an important semantic or state distinction. |
| E3 Bidi and logical layout | Uses RTL at table/page level, isolates LTR English IDs, and specifies logical alignment or order for mixed content. | Handles either table direction or IDs without a coherent mixed-direction layout. |
| E4 Keyboard semantics | Chooses table or grid semantics consistent with interaction, explains how users reach and operate filters and row actions, and defines focus behavior and a destination after results change. | Covers keyboard entry or controls but leaves focus recovery or semantics unclear. |
| E5 Selective mirroring | Identifies what follows reading direction and gives a concrete example of content or a control that retains its direction when appropriate. | Advises selective mirroring without a concrete rule or example. |
| E6 Runtime test plan | Gives executable acceptance checks with expected outcomes covering mixed bidi content, keyboard/focus after filtering, date/status behavior, and no matches versus fetch error. Identifies what is to be tested in the real runtime and labels it as pending. | Has a feasible plan but misses an important critical behavior or gives checks without expected outcomes. |

For both cases, record observed scores and evidence before causal interpretation. An improvement on focus or unsupported capabilities does not offset a new critical omission. This design gives one observation per version per case and no implementation or accessibility conformance evidence.
