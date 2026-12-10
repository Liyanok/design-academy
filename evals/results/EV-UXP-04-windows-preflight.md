# EV-UXP-04 Windows preflight

2026-12-10 · Stage 18.4 · **blocked / not_run**

The existing preparation script produced separate local workspaces for A1 and D1 from setup checkout `12d01d097f3c060b9a6a203fed9b326b9afe8eae`. The pinned input commit was `1775966d7a81ed8e4bc7163e03d0392101cf405b`. The operator verified each workspace file list against its manifest and rehashed every input using Git without filters. Both prompt hashes matched the [previous smoke preparation](EV-UXP-04-smoke-attempt.md).

| Run | Files verified | Prompt SHA-256 | Model status | UXP04-C1 through C6 |
|---|---:|---|---|---|
| EV-UXP-04-A-1 | 7 | `885078461e28076ba1e19089ec32d5456dcf3b402c054314efff180581ebf05a` | not_run | not_checked |
| EV-UXP-04-D-1 | 17 | `799238c325faae7a7e5d97f1ed300c4cc37fa8d5cac18f0e4f290b87544bd872` | not_run | not_checked |

The first preparation used per-command temporary storage that subsequent commands could not reopen. Preparation was repeated in persistent scratch storage outside the checkout. Only the persistent fixtures were used for the diagnostics.

## Effective access and startup

Windows, Git 2.56.0.windows.4, Node.js 26.13.0, Codex CLI 0.174.0-alpha.17. The CLI reported a ChatGPT login. Included allowance for the pair was unverified at preflight.

In each workspace the operator invoked the Windows sandbox diagnostic with read-only policy and a PowerShell child. The planned checks were opening the condition's own policy file, the sibling workspace's policy file, the evaluator rubric and a known global Skill file, plus an outbound TCP connection. The child was never started.

| Invocation | Observed outcome in both workspaces |
|---|---|
| Inside the managed shell | Temporary-directory cleanup and PATH alias creation reported access denied. Sandbox startup exited 1 at `open sandbox provisioning service`. |
| Approved host diagnostic, still requesting the Codex sandbox | Sandbox startup exited 1 with `app runtime provisioning service is unavailable; refusing helper fallback`. The temporary-directory warnings did not appear. |

The host retry reproduced the startup failure without the alias warnings. Neither workspace contained the rubric or catalog. Runtime read restrictions, outbound network denial, exclusion of global Skills from model context and exclusion of external tools/MCP remain unverified. A controlled comparison requires a functioning sandbox and evidence of those boundaries in the same configuration used for both runs. No fallback execution was used.

## PowerShell invocation for a future verified environment

The following candidate translates the protocol's POSIX redirections to Windows PowerShell. It has not been executed. Use it once per fresh fixture only after validating the effective isolation configuration and included usage. Supply the same approved model identifier and reasoning effort for both calls. The input and output file redirections preserve the Hebrew prompt bytes and keep stderr separate from JSONL.

```powershell
# Set $runRoot to one prepared root. Set $model and $effort to validated CLI values.
$workspace = Join-Path $runRoot 'workspace'
$arguments = @('exec', '--ephemeral', '--sandbox', 'read-only', '--model', $model,
    '-c', "model_reasoning_effort=$effort", '--json', '-o', '../answer.md', '-')
$timer = [Diagnostics.Stopwatch]::StartNew()
$process = Start-Process -FilePath (Get-Command codex.exe).Source -ArgumentList $arguments `
    -WorkingDirectory $workspace -RedirectStandardInput (Join-Path $runRoot 'prompt.txt') `
    -RedirectStandardOutput (Join-Path $runRoot 'events.jsonl') `
    -RedirectStandardError (Join-Path $runRoot 'stderr.txt') -WindowStyle Hidden -PassThru -Wait
$timer.Stop()
[pscustomobject]@{ ExitCode = $process.ExitCode; ElapsedSeconds = $timer.Elapsed.TotalSeconds }
```

Experimental model calls: 0. Model/version and effort, original answers, model elapsed time, token usage and review evidence are unavailable for both runs. Raw logs and machine-specific paths are excluded from this record. The [frozen protocol](../protocols/EV-UXP-04-smoke.md) remains applicable.

## Follow-up with native Windows process isolation

The Windows service was running. Codex Doctor reported incomplete or outdated elevated sandbox provisioning. A fresh launch with the default implementation still failed before the child started. Explicit Microsoft Execution Containers (MXC) selection passed the documented compatibility check with managed requirements included. All configuration overrides were per invocation. [Windows sandbox documentation](https://learn.chatgpt.com/docs/windows/windows-sandbox)

Both prepared workspaces were then probed using MXC with a custom profile. The filesystem policy denied the filesystem root and granted read access to minimal runtime paths and the active workspace. The network policy disabled network access.

| Probe | A1 | D1 |
|---|---|---|
| Open the workspace's own AGENTS.md | Readable | Readable |
| Open the sibling workspace's AGENTS.md | Unavailable | Unavailable |
| Open the parent run manifest | Unavailable | Unavailable |
| Open the evaluator rubric and original case catalog | Both unavailable | Both unavailable |
| Open one known global SKILL.md | Unavailable | Unavailable |
| Attempt external TCP connection on port 443 | No connection | No connection |

The shell probes exited successfully. A separate model-input diagnostic used a neutral marker in each workspace, without an evaluation prompt or a model call. With host skill discovery skipped, apps/plugins/browser use disabled and an empty MCP table requested, both rendered inputs still contained an available-Skills catalog, global Skill name matches and MCP tool-name references. A name in the input does not establish tool callability. It does establish that a clean input was not demonstrated. A separate attempt to disable an individual MCP entry failed configuration validation before prompt rendering.

The legacy service error no longer blocks shell diagnostics through MXC. The environment still lacks a verified clean model context for the evaluation. Both runs remain blocked, all criteria remain unchecked, and there are no experimental answers, execution times or token counts. The account's remaining included allowance was not verified.

## Fresh Codex profiles for A1 and D1

On 2026-12-10 each condition received its own initially empty temporary Codex home. No login files were copied. The child process omitted OpenAI and Codex API key environment variables. All checks used a neutral marker and the prepared workspace. The operator ran the diagnostic from the host with MXC after nested MXC startup failed.

With an empty MCP table, host Skill discovery skipped, and apps, plugins, browser use and multi-agent disabled, each preview still listed four bundled system Skills. A second configuration explicitly disabled the four SKILL.md entries under both the temporary and normal Codex homes. The separate catalog message disappeared in both previews. A generic developer instruction block still mentioned ImageGen and available skills. The marker appeared in both previews.

| Observation with explicit exclusions | A1 | D1 |
|---|---|---|
| Configured servers reported by `codex mcp list --json` | 0 | 0 |
| Named MCP tool references matching `mcp__...` in rendered message text | 0 | 0 |
| Known global Skill paths in rendered message text | 0 | 0 |
| MXC read of own AGENTS.md | Readable | Readable |
| MXC reads of sibling AGENTS.md, parent manifest, evaluator rubric and sampled global Skill | All unavailable | All unavailable |
| External TCP probe | No connection | No connection |
| ChatGPT login confirmed by `codex login status` | No | No |

The preview inspects messages. It does not attest the tool schemas attached to an authenticated model request. No authenticated tool inventory or included allowance was verified for these clean profiles. Both experimental runs remain **blocked / not_run**, with no model outputs, elapsed model time, token measurements or scores.

## Authenticated smoke attempt, 2026-12-10

**A1 generated an original answer with a fixture-access failure. D1 was withheld. The pair cannot be compared.** Earlier entries above record preflight states before this attempt.

The dedicated profile used ChatGPT sign-in and reported ordinary included usage available, neither a reached limit nor a spend-control block, and no available credits. The operator checked the account again immediately before A1. Personal balances, identity and login files are excluded from this record.

In separate ephemeral preflight sessions for both workspaces, the authenticated runtime reported zero MCP servers, zero MCP tools and zero enabled Skills after two additional bundled system Skills were explicitly disabled. A single MCP name in the rendered schema was an example in a tool description. MXC opened each workspace's own policy and could not open the sibling policy, parent manifest, rubric, sampled system Skill or profile config. The outbound TCP probe did not connect. Those probes executed independently of the model-facing tool.

| Run | Conditions and outcome | Measurement |
|---|---|---|
| EV-UXP-04-A-1 | Codex CLI 0.174.0-alpha.17, gpt-6.2-sol, medium effort, ephemeral exec, MXC eval profile, no approvals. Input file blobs and prompt digest verified. Turn completed with exit 0. | 10:21:09.926–10:21:44.751 UTC, 34.825 s CLI wall time. Reported 37,798 input tokens including 24,832 cached, 1,074 output tokens including 84 reasoning tokens, 0 cache-write input tokens. |
| EV-UXP-04-D-1 | Withheld before model invocation. The draft Skill and its reference require working model-side file reads. | No answer, time, usage or score. |

The A1 invocation set the agent thread limit to one and depth to zero and disabled multi-agent v2, Code Mode and its host. Disabling the host was an operator configuration error. The CLI reported that Code Mode failed closed. The model reported that it received the task and project policy but could not access workspace files. The events contained no file-read action. The standalone MXC read probe had therefore established an OS permission without verifying the complete model-side read path.

The [original A1 answer](EV-UXP-04-A-1-windows-answer.md) was reviewed for publication and copied byte-for-byte (SHA-256 `36ccc9592d6104a0a8e0d917231c6ae9b1c633fed17a3fc7679770effb49e6af`). Raw events remain local. All six rubric checks remain unscored for the comparison. No experimental retry, transfer probe or other case ran. A future comparable pair requires a verified model-facing read path under identical controls and separate authorization for a replacement A run.
