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
