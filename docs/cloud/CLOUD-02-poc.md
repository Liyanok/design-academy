# CLOUD-02 — Firebase vs Neon proof of concept
2026-12-10 | Workstream 12 | v0.1 | planned, not run. See [CLOUD-01](CLOUD-01-requirements.md).

## Research evidence (official vendor documentation, reviewed 2026-12-10)
- Firebase Spark: 50k reads / 20k writes per day on Standard Firestore, 1 GiB free storage; Blaze usage-based, no commitment to upgrade. [Pricing](https://firebase.google.com/pricing/) · [Firestore quota](https://firebase.google.com/docs/firestore/quotas) · [Billing](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans).
- [Offline](https://firebase.google.com/docs/firestore/manage-data/enable-offline): web persistence requires configuration; same-document updates can be last-write-wins, so cannot rely on SDK alone for conflict safety. [Google login](https://firebase.google.com/docs/auth/web/google-signin), [rules](https://firebase.google.com/docs/firestore/security/get-started), [emulator tests](https://firebase.google.com/docs/firestore/security/test-rules-emulator), [custom claims](https://firebase.google.com/docs/auth/admin/custom-claims). Membership allowlist may deny data access even if auth signup occurs; do not assume sign-up blocking on free tier.
- Neon Free: 100 CU-hours/project/month, 1 GB/project, limited 6h restore window; aggregate limits apply. Launch no monthly minimum, $0.106/CU-hour plus storage/other usage; not a free allowance on paid plan. [Current free plan update](https://neon.com/blog/neon-free-plan-1-gb-per-project), [pricing](https://neon.com/pricing), [backend GA](https://neon.com/blog/neon-backend-is-ga), [FAQ](https://neon.com/faqs). Managed Auth plus Data API with JWT and RLS is documented for static frontends. Specific Google sign-in configuration, supported origin/cookie/session behavior, free availability and RLS policy enforcement are live preflight checks, not verified operationally. Use public endpoint/client SDK with scoped tokens only; never SQL connection credentials in front end. Verify wake-up, quotas and restore in console; build offline queue separately.
- Supabase reserve alternative: [free pause](https://supabase.com/docs/guides/platform/free-project-pausing), [pricing](https://supabase.com/pricing). Low activity over seven days can pause free project; Pro starts $25/month. Reconsider if leading candidates fail; no account needed now.
- Documentation is vendor evidence, not performance or security test results. Recheck prices/terms at signup and selection; estimate per observed usage, do not guarantee zero future cost. No vendor contract or user data transfer in this phase.

## Same test harness
Separate branches from pinned dev/site-foundation baseline; no merge or live deployment. Local dev harness with same fixtures, UI and domain adapter contract, two learner identities A/B, mentor M (assigned only A), unassigned identity U, guest; synthetic activity L1/L2 and versions. Provider console-only ownership, synthetic accounts; avoid personal account details in evidence. First Firebase emulator with deny-by-default rules and mocked identities; Neon local SQL/policy tests if available (not equivalent to managed Auth/Data API). Then separate free hosted sandbox for each, local test frontend, no live app domain authorization needed until explicit integration plan. No broad client grants, no test-mode open rules or exposed secret. No vendor SDK in live site.

## Test matrix (all not_run)
| ID | Scenario | Pass condition |
|---|---|---|
| C01 | login/logout, token expiry, account switch, guest | correct identity; no private data after switch; guest public only |
| C02 | A saves L1, reload, BROWSER 2 signed as A | server-confirmed identical progress and resume; no file transfer |
| C03 | A changes while offline, reconnect; refresh while pending | pending visibly distinct; recovery preserved as designed, no silent loss |
| C04 | two devices edit separate activities, then same activity | independent writes retained; incompatible changes rejected/reconciled explicitly; no silent last-write loss |
| C05 | repeat identical request, retry after timeout | one logical update, no inflated completion |
| C06 | guest/U/B tries direct read/list/write A; A tries role change or mentor record | every prohibited operation denied on backend; no metadata leakage in returned rows |
| C07 | M reads A, attempts B and role assignment; revoke M | authorized A only, denied B/role change; revoked session cannot fetch further |
| C08 | import v2 fixture, duplicate/invalid/future schema and content change | validation before mutation; no reset or duplicate; original retained and rollback tested |
| C09 | export to common JSON, delete synthetic record, restore in sandbox | roundtrip equality of permitted fields; recovery limits documented; no live deletion |
| C10 | force network/API/quota failure (simulate quota, do not exhaust free tier) | clear error, safe retry/fallback, no false saved state |
| C11 | idle compute wake/reload; record cold/warm latency | successful first save/read without manual intervention where applicable; report samples, not SLA |
| C12 | inspect public source/build/logs, browser and direct API | no privileged secrets/private learner data; rules and grants actually applied |
| C13 | compare quota counters, setup steps, SDK/adapter changes and export complexity | measured counts or explicit unavailable; no hidden billing; reproducible setup |
| C14 | RTL status and keyboard flows, signout pending | perceivable save/error; keyboard reachability; clear pending-data choice; no surprise loss |

Security, correctness and no-spend gates are pass/fail; any failure or untested critical condition blocks provider selection until resolved or explicitly scoped out without compromising safety. No actual assessment keys. Report each result as passed/failed/blocked/not_run with date, branch/commit, environment, expected/actual, redacted evidence. At least two isolated browser contexts for cross-device tests; physical second device later. Measure five cold/warm samples where feasible, record scope and no production SLA claim. Compare setup/maintenance, observed quota, portability, restore, OAuth usability and failures; avoid invented scores. Trial budget per provider: <= 1000 reads/500 writes per test day for Firebase; <= 10 CU-hours for Neon; no deliberately exhausted quota. Stop on unexpected activity.

## Steps and owner action
1. Approved workplan; requirements and trial protocol candidates documented. 07/09 review contract in parallel; no need to wait for P0.
2. Implement local harness and tests on isolated branches; Firebase emulator first (may require local Node/Java); Neon policy preflight and fixture adapter. No hosted account or cost needed for local work.
3. Owner creates separate free test projects only when local harness ready. Confirm no billing method or trial credits with automatic billing, region/terms, own MFA; provide public web config/endpoints via safe channel if needed, never passwords, database URI or admin tokens. Owner may perform console steps if connector unavailable. Document exact current steps after rechecking official docs; no provider account creation in this stage.
4. Hosted trials and evidence; 12 recommends provider, owner chooses; 07/08/09/10/11 handoff. Before real-data migration, independent QA and owner authorization, data lifecycle/region/legal review, validated recovery, no new paid services.
