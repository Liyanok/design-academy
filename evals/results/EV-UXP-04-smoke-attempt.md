# EV-UXP-04 — smoke preparation and execution blocker

2026-12-09 | Stage 18.4 | blocked / not_run

This record follows the [initial preflight](EV-UXP-04-preflight.md) and uses the [frozen smoke protocol](../protocols/EV-UXP-04-smoke.md) and [evaluation setup](../README.md).

## Conditions

Only the first A/D pair was prepared. The protocol specifies the same Hebrew text-only task, model/version, reasoning effort and tool permissions in two fresh, ephemeral, read-only sessions. It requires restricting each session to its own workspace and prompt, with no access to the evaluator rubric, case catalog, other workspace, prior context, external tools or network. D explicitly loads the draft Skill from a file. Native discovery is outside scope.

| Run ID | Inputs verified | Preparation | Model execution | Final answer | Critical checks |
|---|---|---|---|---|---|
| EV-UXP-04-A-1 | 7 shared policy files | prepared_not_run | blocked / not_run | unavailable | UXP04-C1–C6 not_checked |
| EV-UXP-04-D-1 | 7 shared policy files, 2 draft Skill files, 8 knowledge/evidence files | prepared_not_run | blocked / not_run | unavailable | UXP04-C1–C6 not_checked |

## Observed preparation and blocker

- The Cloud environment could clone the repository. The preparation tool ran for A1 and D1 and created separate temporary Git workspaces. The file lists and copied blob IDs matched the manifest. The evaluator rubric and catalog were absent from both workspaces. Effective runtime isolation from parent paths, the other workspace and external access remains unverified.
- `codex-cli 0.172.0-alpha.2` reported a ChatGPT login. The `app-server` failed to open the SQLite state database. Redirecting SQLite state to a writable temporary directory still left startup failing with `Read-only file system (os error 30)`. The sandbox diagnostic failed while building the Bubblewrap command because the app-server socket directory had to be user-owned with mode `0700`.
- Included quota and effective access controls could not be verified. Zero model calls were made. Model/version/effort and effective settings were never observed in a run. Final answers, access traces, model wall time, tokens and review evidence are unavailable.
- No repetitions or transfer probe were executed. No Skills were installed, additional paid quota consumed, services purchased or site deployed. Section 4 of the D reference repeats the case's numerical example, which limits any future result from this pair to a smoke test.

## Versions and workspace inventory

- Setup checkout: `3199516d3a789cef895e5b8d1a33c145772b0faf`
- Pinned inputs commit: `1775966d7a81ed8e4bc7163e03d0392101cf405b`
- Pinned inputs tree: `ae4a3d9223ca01eaac0216e7e74515fe563b5486`
- Fixture manifest blob: `a18010209b2950b1ad9d3224065d9a85e4647e14`
- Preparation tool blob: `8834baece59d002237569c1ae7fa183914de4102`
- Evaluator-only protocol blob: `cc2694b04816a56f2541663bfd3d83f7384ff597`
- Prepared A prompt SHA-256: `885078461e28076ba1e19089ec32d5456dcf3b402c054314efff180581ebf05a`
- Prepared D prompt SHA-256: `799238c325faae7a7e5d97f1ed300c4cc37fa8d5cac18f0e4f290b87544bd872`

| Workspace | File | Verified Git blob |
|---|---|---|
| A and D | `AGENTS.md` | `72b864f637de7fb63eaf4b62bd80b578c015264c` |
| A and D | `docs/standards/quality-checklist.md` | `0d0b59dcd94aac110c6cdcb707aea556f1f696d8` |
| A and D | `docs/standards/knowledge-management-policy.md` | `10131e0b11e153f3358db8b380993f16ec7bba35` |
| A and D | `docs/workstreams.md` | `2c49fe0efb4a6126a766a5e49ab62296ebf4cc92` |
| A and D | `docs/decisions/DA-006-standards-and-research.md` | `529e08d7b9df666f77eb528fcf1493eefdd69938` |
| A and D | `DECISIONS.md` | `a06eceab218db72f1e65acb0f5f65cb75fabe79c` |
| A and D | `docs/learning-methodology.md` | `95a88744e5d910a72ac1352eb7d485d9c16a4822` |
| D | `skills/drafts/ux-product-design/SKILL.md` | `188da78ed3c0a135c004dccc1243e995d081b46f` |
| D | `skills/drafts/ux-product-design/references/product-workflow.md` | `fe497bedbefdc9b8bdba225c60c2f2e3323c8c12` |
| D | `knowledge/accessibility/RB-AX-KM-01-knowledge.md` | `efb7a3897cb7591f81befa0bfdf30f729ec53f79` |
| D | `knowledge/complex-systems/RB-CX-KM-01-knowledge.md` | `9310479dbaea71323dd5d7cab955cb615e1db71b` |
| D | `knowledge/complex-systems/RB-CX-KM-02-knowledge.md` | `1d80ee627c67a3b14bcf8b52998841b04980ba83` |
| D | `knowledge/evidence/RB-AX-KM-01.md` | `fe8ec0a09c2f6ca52dea05453c41518b716ec91e` |
| D | `knowledge/evidence/RB-CW-KM-01.md` | `57b022fef87b5339871416e18542bfce3d764ac5` |
| D | `knowledge/evidence/RB-CX-KM-01.md` | `8fc7230203ed9c7d620d9891fab7b451cfd99814` |
| D | `knowledge/evidence/RB-CX-KM-02.md` | `46c63c91679ff17caad22da8e208da39ffe19002` |
| D | `knowledge/ux-writing/RB-CW-KM-01-knowledge.md` | `948cbb0ae1844da5f8bb0d6971fe322383e37d3a` |
