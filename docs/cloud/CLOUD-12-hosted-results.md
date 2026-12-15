# CLOUD-12 — Hosted browser results

15 December 2026 · Workstream 12 · [Protocol](CLOUD-12-authorized-checkpoint.md) · [Pinned code](https://github.com/Liyanok/design-academy/tree/ac5c0e181a182395b6f7ad626010b6a950cef6f6/experiments/cloud-poc) · [Successful CI including Firestore emulator](https://github.com/Liyanok/design-academy/actions/runs/49569780473)

Both local builds passed. Dependencies were Firebase 12.19.0, neon-js 0.9.0-beta, Playwright 1.65.2 and Vite 7.3.8. Each sandbox gained a fresh synthetic pair with locally protected credentials. Only the new accounts received active learner membership. Prior accounts remained unassigned. Each authorized runner ran once on empty progress. Follow-up Chromium sessions inspected state and tested logout without replaying writes.

| Assertion group | Firebase | Neon |
|---|---|---|
| Fresh learner sessions | Pass | Pass |
| Confirmed save read from independent session | Pass | Pass |
| Cross-account isolation | Pass for get, list and write, including guest | Pass for direct RPC read |
| Additional denials | Pass for self-grant, nonatomic write and injected score | Pass for guest HTTP read and save |
| Duplicate, changed payload and stale revision | Pass | Pass |
| Parallel writes to separate lessons | Pass | Failed, only L1 persisted |
| Parallel writes to same lesson | Failed to verify explicit conflict | Skipped after failure |
| Read after logout | Passed separately for both accounts | Passed separately for both accounts |

## Firebase

Preflight passed 12/12 before grants. Published rules matched the pinned file on readback. Two membership documents were created. Six groups passed in the original authorized run. The race group stopped before reporting success. Subsequent server reads showed A at L1 revision 3 in progress and L2 revision 1 completed. B was empty. The final revision is consistent with one successful update. The losing request's error remains unknown.

Spark displayed No cost. The quota panel showed zero reads and writes despite confirmed persistence, so its counters cannot quantify this run. There were two progress documents observed after starting with none.

## Neon

Free plan. Preflight passed 2/2 for denied progress and disabled controls. The authorized runner passed five groups. SQL and independent browser reads confirmed A at L1 revision 2 in progress, no L2, and empty B. The runner suppresses underlying errors. The cause of the missing L2 write remains undetermined.

Counts before and after were 2 to 4 auth users, 0 to 2 learners, 0 to 1 progress rows and 0 to 2 operations. No prior account has membership. Compute and transfer deltas were unavailable.

## Follow-up

Preserve the partial state. Capture sanitized per-request outcomes and error categories for both concurrent calls before another controlled run. The runners require empty progress. No resets, deletions, mentor grants, production changes or billing upgrades occurred. Expiry, revocation, durable offline recovery and production selection remain open.
