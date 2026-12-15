# CLOUD-21 — Firebase hosted results

2026-12-15 · [Protocol](https://github.com/Liyanok/design-academy/blob/52360e894ed8f028dde130b09b725ecf93fd23fb/experiments/cloud-poc/CLOUD-21.md) · [CI 49648019109](https://github.com/Liyanok/design-academy/actions/runs/49648019109) succeeded for experiment/cloud-poc-local at 52360e894ed8f028dde130b09b725ecf93fd23fb.

Spark confirmed and deployed rules matched before execution. One local `npm run test:final-hosted` against the Firebase sandbox with existing synthetic accounts. Exit 0, six stages passed. No fixes or blockers.

| Stage | Evidence |
| --- | --- |
| Baseline | A L1 completed r5, L2 in_progress r2. B empty. |
| Authentication | Forced refresh preserved identity. REST read returned 200 with a valid token and 403 with an altered signature. |
| Warm reads | Five sequential server reads took 253, 248, 250, 253 and 250 ms. Median 250 ms including browser bridge. |
| Private export | Two A rows in memory only. Foreign ownership and real-data scope rejected. |
| Restore | Confirmed preview for an independent fictional B fixture. L1 in_progress source r3 became new r1 in 1504 ms. No overwrite or transfer from A. |
| Replay | B verified from server after fresh login. Duplicate replay left B at r1 and A unchanged. |

## Usage and limits

Approximately 14 progress queries plus two REST probes, transaction reads and rule lookups. One logical mutation with two atomic document writes. Replay added none. Console before run showed 118 reads, 19 writes and 6 deletes across the project. No deletes by this test. No isolated metered delta available. No changes to accounts, grants, rules, billing or live site.

Small warm sample only. Natural expiry and token revocation remain untested. Fixture replay covers application recovery only. Full backup and restore, physical devices, data policy, log retention, production region and independent QA remain open.
