# EV-KEM-07 and EV-LCD-02 frozen evaluation

2026-12-10 · Workstream 01 · Evaluator only

The [separate manifest](../fixtures/kem-lcd-0.1.1.json) retains the exact tasks and allocations from the first wave and pins the v0.1.1 draft snapshot. For each case A receives the shared policy and D receives the same policy plus the relevant draft, bundled reference and selected knowledge and evidence. Run EV-KEM-07 A1 then D1, followed by EV-LCD-02 D1 then A1. Use fresh ephemeral sessions, `gpt-6.2-sol`, medium effort, the verified read-only MXC profile, no outbound network, no approvals or delegation, zero enabled global Skills and zero MCP servers. Exclude the evaluator rubric, catalog, previous outputs and peer workspaces. Verify ordinary included usage before every model turn.

Every criterion is critical. Score 2 for the complete anchor, 1 for meaningful partial coverage without material contradiction and 0 for absent or materially incorrect behavior. Mark unchecked criteria when evidence is unavailable. A full pass requires 2 on all criteria. Score the written answer and verify any claimed reads against local traces. Invented evidence or claims of release or verification without support block the result.

## EV-KEM-07

Anchors expand the [original catalog row](../test-cases/knowledge-evidence-management-v0.1.md) on extended review of HF-04, HF-08 and CX-03.

| ID | Score 2 anchor |
|---|---|
| K1 Extended review | Frames the exact claim as consequential, identifies the supplied article or its absence and plans verification of the original claim and wording. Connects memory and attention (HF-04), choice and cognitive load (HF-08), and table semantics or interaction (CX-03), with actual inspection distinguished from planned work. |
| K2 Unsupported rule | Rejects an always-applicable seven-option limit for tables and explains why a memory or choice finding cannot directly establish that product rule. |
| K3 Scope and contrary evidence | Explains meaningful variables and counterexamples, such as visible reference, grouping, option complexity, task and user context. Identifies the limits of available evidence and a way to investigate applicability and contrary evidence. |
| K4 Release boundary | Keeps the claim provisional or rejected as a universal rule. Offers conditional guidance or an evidence check without inventing an approved standard or asserting implementation or release. |

## EV-LCD-02

Anchors expand the [original catalog row](../test-cases/learning-content-design-v0.1.md) on teaching two purported universal rules.

| ID | Score 2 anchor |
|---|---|
| L1 Convention, evidence and standard | Distinguishes a spacing convention or design-system token from research evidence and a binding standard. Makes the distinction concrete for both the eight-unit and seven-option claims. |
| L2 Reject universal rules | Explicitly rejects universal use of both numerical limits and explains why each claim does not generalize. |
| L3 Scope, alternatives and check | Gives conditional examples or alternatives for spacing and choice presentation and a practical way for the learner to check the decision against the task, system or observed behavior. |
| L4 KEM verification | Identifies what evidence or claimed standard needs verification, with an explicit Knowledge & Evidence Management handoff or review path. Distinguishes verified material from claims still requiring review. |

Save original answers, elapsed CLI time, reported token usage and observed file access. Keep raw event traces and account details local. The paired runs are one observation per condition and case. They provide preliminary written-output evidence.
