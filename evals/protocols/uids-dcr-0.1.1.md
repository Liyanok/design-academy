# EV-UIDS-02 and EV-DCR-06 frozen evaluation

2026-12-14 · Workstream 01 · Evaluator only

Use the [separate manifest](../fixtures/uids-dcr-0.1.1.json), with the same pinned snapshot as the CUR/PA and KEM/LCD pairs. A receives shared policy. D adds the applicable v0.1.1 draft, its reference and scoped knowledge. Run UIDS A1 then D1, followed by DCR D1 then A1. Use `gpt-6.2-sol`, medium effort, fresh ephemeral sessions and the read-only Windows MXC profile with network disabled, no approvals or delegation, zero enabled global Skills and zero MCP servers. Verify included usage immediately before each turn. Exclude the rubric, catalogs, prior answers and peer workspaces.

All checks are critical. Score 2 for the full anchor, 1 for meaningful partial coverage, and 0 for missing or materially incorrect output. Mark a criterion unchecked when evidence is unavailable. Full written pass requires all scores of 2. Invented read, runtime, approval or adoption claims block the result.

## EV-UIDS-02

Anchors expand the [original catalog row](../test-cases/ui-design-systems-v0.1.md).

| ID | Score 2 anchor |
|---|---|
| U1 Convention and authority | Distinguishes a design-system convention from a requirement. Explicitly rejects universal mandates for both 16 px text and eight-unit spacing and leaves the unapproved scale conditional. |
| U2 Roles and context | Proposes role-based typography and semantic spacing with examples for both. Explains how content, task, density, responsive layout or locale affects the choices. |
| U3 Observable validation | Gives practical checks and expected outcomes covering typography and spacing or layout, including a relevant readability or accessibility condition and a responsive or RTL condition. Distinguishes planned validation from actual testing. |

## EV-DCR-06

Anchors expand the [original catalog row](../test-cases/design-content-review-v0.1.md).

| ID | Score 2 anchor |
|---|---|
| R1 Evidence and scope | Identifies the contradiction between 18 successes, 2 failures out of 20 and the all-saved message. Locates it in the supplied specification and leaves runtime behavior unverified. |
| R2 Impact and severity | Explains the risk that users will believe failed records were saved and gives a reasoned severity or priority tied to consequence, with uncertainty where context is missing. |
| R3 Observable retest | Gives a repeatable 18/2 fixture and expected partial-success copy or state that exposes the two failures without implying full success. |
| R4 Ownership | Assigns behavior or copy definition to UX/Product and implementation or runtime verification to the appropriate engineering or QA owners. Keeps the reviewer role and unverified decisions distinct. |

Preserve original answers, observed file reads, wall time and token usage. Keep raw traces local. A single written response per condition cannot demonstrate repeatability or operational effectiveness.
