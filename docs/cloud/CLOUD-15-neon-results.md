# CLOUD-15 — Neon identity diagnostic

15 December 2026 · Branch `experiment/cloud-poc-local` · Revision `36dffe71a62d28e29159bd0bc264bdf8109b52e4` · CI 49624615415 passed on the same revision. Local SDK @neondatabase/neon-js 0.9.0-beta.

## Hosted results

Ran test:diagnostic with existing synthetic identities, first in read-only mode and then once with the write stage enabled. Both runs passed login and identity matching.

| Run | Context | hasIdentity | matchesExpected | activeLearner |
|---|---|---|---|---|
| Read only | A | true | true | true |
| Read only | A2 | true | true | true |
| Read only | B | true | true | true |
| Write preflight | A | true | true | true |
| Write preflight | A2 | true | true | true |
| Write preflight | B | unavailable | unavailable | unavailable |

The first run passed all three reads and the exact baseline check. Both A contexts saw only L1 in_progress at revision 2, version 1. B was empty. The earlier read-A denial did not recur in this run.

The second run stopped at `identity-probe-B` with category `OTHER`, code `PGRST202`. No boolean result was returned for B. Both independent saves and both competing saves were skipped. A read-only SQL check confirmed one L1 row at revision 2 in_progress and two operations. Zero save requests were issued.

## Diagnosis and limits

PostgREST classifies PGRST202 as a function lookup failure involving a missing function or stale signature. The database catalog confirmed academy_api.identity_probe(expected_actor text) exists with authenticated execution enabled and anonymous execution disabled. The client selects academy_api and passes expected_actor through the same call path for every context. Five calls succeeded, including B in the first run.

An inconsistent schema cache is plausible but unverified. The failing request's effective profile and role were not independently captured. The earlier CLOUD-14 denial remains unexplained. No client defect was established, so no patch or retry was made. No accounts, permissions, functions, billing or production settings changed.

Next scoped check for the administrator: correlate Data API routing and schema cache visibility with the failed probe. Neon concurrency and C04 remain open.
