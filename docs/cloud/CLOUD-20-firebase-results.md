# CLOUD-20 — Firebase hosted recovery and mentor revocation

15 December 2026 · Workstream 12 · [Experiment protocol](https://github.com/Liyanok/design-academy/blob/97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877/experiments/cloud-poc/CLOUD-20.md)

[CI 49643735130](https://github.com/Liyanok/design-academy/actions/runs/49643735130) succeeded on experiment/cloud-poc-local at 97c0f8b2f8830cb66f2474c3fc0c2b9c2517e877. The Firebase sandbox console showed Spark. Active Firestore rules matched the pinned file. Both hosted scripts ran once locally against the sandbox and exited successfully.

## Recovery — 5 of 5 checkpoints passed

| Checkpoint | Observed result |
|---|---|
| exact-baseline | A had L1 completed revision 5 and L2 completed revision 1. B was empty. |
| offline-queue | Chromium went offline. A queued one L2 change and logout was blocked. |
| browser-restart | The pending action survived closing and reopening the isolated profile. B remained isolated. |
| reconnect-replay | A recovered one logical save. The pending action cleared. |
| fresh-browser-read | A had L1 completed revision 5 and L2 in_progress revision 2. B was empty. |

## Mentor — 3 of 3 checkpoints passed

Created one synthetic mentor and verified its identity in the console. The administrator assigned only A. The two learner memberships were unchanged.

- mentor-read-scope passed. The mentor read A's progress. Both list and direct document reads for B were denied.
- mentor-no-write-or-self-grant passed. Firestore denied writing A's progress, self-assignment, reading membership and reading A's operation.
- revoked-same-session passed. The administrator changed only the mentor's active flag to false and verified the saved value before signalling the waiting runner. The same signed-in session then received permission-denied for listing, reading and writing A's progress. Both learner snapshots were unchanged.

The mentor account and inactive membership remain in the sandbox. The assignment is retained. No successful mentor writes or cloud deletions occurred.

## Limits

No code fixes or execution blockers. Usage evidence covers one logical progress save, one synthetic account, one membership creation and one deactivation. Provider-metered request totals were unavailable for this run. The test exercised membership revocation while signed in. Token expiry, hosted loss of a write acknowledgement, physical devices, managed backup and restore, and production privacy and retention remain open. Trusted browser storage is unencrypted. No production release or provider decision follows from this checkpoint.
