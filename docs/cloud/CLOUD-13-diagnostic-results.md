# CLOUD-13 — Concurrency diagnostic results

15 December 2026 · [Pinned diagnostic](https://github.com/Liyanok/design-academy/tree/97a89a2d22f92988b3e7f9945852da68f2fe12de/experiments/cloud-poc) · [CI passed](https://github.com/Liyanok/design-academy/actions/runs/49579934074)

Each local test:diagnostic runner ran once with existing synthetic accounts. CI covered local checks. The hosted results below came from the browser runs.

| Provider and request | Target and requested state | Outcome | Sanitized error |
|---|---|---|---|
| Firebase r1 | L1 rev 3 completed | saved | none |
| Firebase r2 | L1 rev 3 in_progress | DENIED | permission-denied |
| Neon i1 | L1 completed | never sent | unavailable |
| Neon i2 | L2 completed | never sent | unavailable |
| Neon r1 | L1 completed | skipped by prerequisite | n/a |
| Neon r2 | L1 in_progress | skipped by prerequisite | n/a |

## Firebase

The baseline matched CLOUD-12. L1 advanced once from revision 3 in_progress to revision 4 completed. L2 stayed completed at revision 1. The runner failed the explicit CONFLICT requirement. The denial code alone cannot establish the cause.

## Neon

The diagnostic exited before emitting the before snapshot, ahead of both save calls. The generic catch suppressed the failing preflight step and code. Read-only SQL afterwards confirmed L1 revision 2 in_progress, version 1, no L2, four users, two members, one progress row and two operations. These match CLOUD-12. No concurrency conclusion is available.

Neither scenario was retried. No reset, new account, grant, billing or live-site change. The next diagnostic needs sanitized preflight step and error reporting. Firebase now has a different baseline.
