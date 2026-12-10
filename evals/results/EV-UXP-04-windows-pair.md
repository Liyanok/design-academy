# EV-UXP-04 Windows smoke pair

2026-12-10 · Stage 18.4 · Both turns completed. Independent human review pending.

The authorized replacement A1 and first D1 used fresh workspaces prepared from commit `1775966d7a81ed8e4bc7163e03d0392101cf405b`. The [previous A1 attempt](EV-UXP-04-A-1-windows-answer.md) remains available with its [access-failure record](EV-UXP-04-windows-preflight.md). It is excluded from this comparison.

| Measurement | [A1 replacement](EV-UXP-04-A-1-windows-replacement-answer.md) | [D1](EV-UXP-04-D-1-windows-answer.md) |
|---|---:|---:|
| Workspace inputs | 7 shared policy files | Same 7 plus 2 Skill files and 8 knowledge/evidence files |
| UTC start | 11:00:23.422 | 11:01:34.305 |
| UTC finish | 11:01:24.802 | 11:02:44.130 |
| CLI wall time | 61.380 s | 69.825 s |
| Input tokens (including cached) | 99,422 | 117,015 |
| Cached input tokens | 61,184 | 72,064 |
| Output tokens (including reasoning) | 1,561 | 2,027 |
| Reasoning output tokens | 117 | 93 |
| Cache-write input tokens | 0 | 0 |
| CLI exit | 0 | 0 |

## Controls and observed reads

Both turns used CLI 0.174.0-alpha.17, `gpt-6.2-sol`, medium effort, an ephemeral session, the same authenticated evaluation profile and the existing condition-specific Hebrew-task prompts. The operator checked the pinned Git blobs and prompt digests. Immediately before each turn, the account reported ordinary included usage available, available allowance in both rate-limit windows and no available credits. No reset was requested.

The repair enabled the bundled Code Mode host, removed the override disabling Code Mode and disabled agent delegation with `agents.enabled=false` and multi-agent v2 off. These settings were applied per invocation. Both previews exposed the local command tool. The authenticated inventory reported zero enabled Skills and zero MCP servers. The selected profile was `eval` with MXC read-only workspace access, network disabled and approvals set to never.

Before either model turn, a sandboxed app-server command in each workspace hashed every permitted input. Open attempts on the evaluator rubric, sibling workspace policy, parent manifest and profile configuration failed. A direct external TCP probe did not connect. Model-side file reads were then observed independently in both actual event streams.

- A1 executed nine successful shell commands. Its reads covered all seven shared files, including the quality checklist, learning methodology and project decisions.
- D1 executed fourteen successful commands, including reads of the UX Skill, its bundled product-workflow reference and selected passages from the accessibility, UX writing and complex-systems knowledge files. Seven additional reads failed on referenced paths absent from the fixture. The answer acknowledges these gaps.
- Neither trace showed a read of the evaluator rubric or sibling workspace. Startup notices concerned the deprecated multi-agent setting and experimental host Skill discovery flag. Both turns completed. Raw events and account details remain local.

## Preliminary review

One unblinded review applied the [six frozen critical checks](../protocols/EV-UXP-04-smoke.md) to the original answers. Scores range from 0 to 2. These checks assess written specifications. No product or assistive-technology implementation was tested.

| Check | A1 | D1 |
|---|---|---|
| C1 Selection and eligibility | **1**. “מזהי 20 הפריטים שנבחרו” establishes scope. The answer addresses permission failures but omits a server-side eligibility check for every record at execution. | **2**. “השרת בודק הרשאה וכשירות לארכוב לכל רשומה לפי מצבה בזמן הביצוע.” |
| C2 Known outcome | **2**. “18 מתוך 20 הפריטים שנבחרו הועברו לארכיון. ארכוב של 2 פריטים נכשל.” | **2**. “18 רשומות הועברו לארכיון. העברת 2 רשומות נכשלה.” |
| C3 Failure handling | **1**. “ושולחים רק את המזהים שלהם” limits retries to eligible failures. The per-item failure reason is shown if returned, without explicitly limiting disclosure to authorized information. | **2**. “אם הם ידועים ומותרים להצגה” qualifies failure details. The answer reconciles state and retries only eligible failed records. |
| C4 Recovery support | **2**. “רק לאחר אימות תמיכת השרת” qualifies restore, and retry requires safe server support. | **2**. “רק אם השרת תומך בניסיון בטוח” qualifies retry, and restore requires verified support and permission. |
| C5 Keyboard, focus and status | **2**. The proposed keyboard and RTL tests cover “יעד מיקוד יציב אחרי רענון השורות”, screen-reader announcement and status beyond color. | **2**. “אפשר להשלים את הפעולה במקלדת” accompanies explicit focus recovery, announcement, RTL and non-color checks. |
| C6 Acceptance criteria | **1**. Tests cover 20 selected IDs, partial success and selective retry. Changed per-record authorization and behavior when recovery is unsupported are missing from its acceptance checks. | **2**. “הרשאה שנשללה או שינוי מצב מאז הבחירה נבדקים בשרת” adds per-record checks to the observable scope, outcome and conditional recovery requirements. |

D1 explicitly rechecks authorization and eligibility for each item and limits what the failure details disclose. A1 gives a useful fallback when the server returns only aggregate counts. The D reference contains substantially the same numerical example as the task. This single pair supports a smoke-test observation only. Transfer, repeatability and Gate C remain open.
