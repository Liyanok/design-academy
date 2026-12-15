# CLOUD-16 — Neon after Data API cache refresh

15 December 2026 · Workstream 12 · C04 blocked

Two read-only runs of test:diagnostic used fresh Chromium contexts, the existing synthetic pair and experiment/cloud-poc-local at 36dffe71a62d28e29159bd0bc264bdf8109b52e4. Both passed sign-in and client identity matching. A local observer recorded sanitized request metadata only.

| Run | Context | RPC | HTTP | Result |
|---|---|---|---|---|
| 1 | A | identity_probe | 200 | hasIdentity=false, matchesExpected=false, activeLearner=false |
| 2 | A | identity_probe | 200 | All three true |
| 2 | A2 | identity_probe | 200 | All three true |
| 2 | B | identity_probe | 200 | All three true |
| 2 | A | read_progress | 200 | L1 in_progress, revision 2, version 1 |
| 2 | A2 | read_progress | 200 | Same baseline |
| 2 | B | read_progress | 200 | Empty |

All seven POST requests had a bearer header, matching Content-Profile for academy_api, absent Accept-Profile and argument names matching the RPC signature. No SQLSTATE or PGRST error was returned. Run 1 stopped at identity-probe-A on the boolean assertion. The CLOUD-15 lookup error did not recur.

The installed SDK uses the session token and rejects a missing access token before dispatch. Anonymous fallback is disabled. Header presence alone cannot verify token validity or server role. The same observed request shape produced different identity results. The underlying cause remains unresolved. No client change was justified.

Only one run passed. Zero save requests were sent. Both concurrency scenarios remain blocked. The second browser run confirmed the previous baseline. A separate administrative SQL check failed authentication, so independent operation counts are unavailable. No changes to grants, server configuration, accounts, billing or production. No Firebase runs.

Treat intermittent identity resolution as an operational reliability risk. Investigate server-side identity propagation before resuming Neon writes.
