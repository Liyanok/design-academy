# CLOUD-14 — Hosted diagnostic results

15 December 2026 · [Experiment revision](https://github.com/Liyanok/design-academy/tree/39a3c1f0acae5833bd6ded7634346fa2bfd6839a/experiments/cloud-poc) · [CI 49623056824](https://github.com/Liyanok/design-academy/actions/runs/49623056824) completed successfully on this exact revision.

Ran test:diagnostic once per sandbox using existing identities and records. No retries, resets, new users or permission changes.

## Firebase — passed

Identity and baseline checks passed. At `same-activity-writes` both attempts targeted L1 revision 4.

| Request | Outcome | Service code | Evidence |
|---|---|---|---|
| First | saved | — | L1 persisted as completed at revision 5 |
| Second | CONFLICT | permission-denied | server_revision_advanced |

The server revision advanced once and the saved state matched the winner. L2 remained completed at revision 1. The application classified the losing request using follow-up server evidence. The original denial cause remains unknown. Exit code 0.

## Neon — stopped before writes

Login A, A2 and B and identity matching succeeded. The first read, `read-A`, failed with category `DENIED` and sanitized code `null`. Exit code 1. No further reads or baseline comparison completed. Neither independent save was sent and the same-activity race was skipped. No underlying service code was available to determine the cause. C04 remains open.
