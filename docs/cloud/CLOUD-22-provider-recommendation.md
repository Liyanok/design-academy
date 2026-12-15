# CLOUD-22 — Provider recommendation and owner decision gate
2026-12-15 | Workstream 12 | proposed; no provider approved, no release or production processing.
## Recommendation
Select Firebase Authentication + Firestore Standard, on Spark, for the next **isolated synthetic integration** with the existing React/TypeScript/Vite architecture. Keep Neon as an alternative, with existing POC preserved; C04 blocked following intermittent identity propagation, not a universal finding about Neon. Supabase remains a research reserve, not an executed comparable POC. Do not choose production region, enable paid features or process real learners through this decision.
## Evidence
- [CLOUD-12 hosted initial saves](https://github.com/Liyanok/design-academy/blob/63acc165047f16e34bb0b2f6750f8cd79b3ec79d/docs/cloud/CLOUD-12-hosted-results.md): both providers basic save, reread and scoped isolation; Firebase independent writes passed, Neon failed.
- [CLOUD-14 Firebase conflict](https://github.com/Liyanok/design-academy/blob/6ee5be2da8dcf8439c5020eee989908f488904ab/docs/cloud/CLOUD-14-diagnostic-results.md): one winning update and explicit conflict classification based on server revision; original permission-denied cause unknown.
- [CLOUD-16 Neon](https://github.com/Liyanok/design-academy/blob/434cfb69c979bb7aa9f64652941b02b1d0321451/docs/cloud/CLOUD-16-neon-results.md): inconsistent identity resolution despite refresh; stop boundary reached.
- [CLOUD-20 Firebase recovery and mentor](https://github.com/Liyanok/design-academy/blob/9b1d235455514d98cb80fd69d67a93001e4b4e28/docs/cloud/CLOUD-20-firebase-results.md): hosted 5/5 recovery and 3/3 mentor groups; mentor deactivated.
- [CLOUD-21 final hosted report](https://github.com/Liyanok/design-academy/blob/0a2f9298e1ef1cdc6b38a53d578464678a05933a/docs/cloud/CLOUD-21-firebase-results.md), [CI 49648019109](https://github.com/Liyanok/design-academy/actions/runs/49648019109) success at 52360e8: all six scoped stages passed, forced token refresh valid, tampered signature HTTP 403, warm reads 253/248/250/253/250 ms median 250 ms, one restore 1504 ms, synthetic B fixture restored and replay unchanged, A unchanged. No isolated usage delta; cumulative pre-run counters 118 reads/19 writes/6 deletes, not attributable to this run. No deletes by final runner. One logical save, two document writes. No inference of latency SLA. Local tests verified: recovery 14/14, Chromium mock 8/8, portability 12/12, Firestore emulator 10/10.
## CLOUD-02 test matrix disposition
Statuses apply to original full scenarios, not summed assertions. Partial means demonstrated subcases, remaining scope explicitly open.
| ID | Firebase status | Evidence and gap |
|---|---|---|
| C01 | partial | hosted login/logout, guest denial, refresh, invalid signature, account isolation; natural expiry and auth revocation untested |
| C02 | partial | hosted cross-context progress read verified; resume pointer not implemented |
| C03 | partial | trusted-device offline/restart and replay hosted; untrusted/lock/lost-ACK local tests; actual hosted lost ACK and production device policy open |
| C04 | passed for two-activity POC | hosted independent writes and explicit same-activity conflict, no silent overwrite; production concurrency/UX still needed |
| C05 | partial | hosted same-op replay; lost acknowledgement simulation local, not actual hosted timeout |
| C06 | partial | hosted guest/B cross-read/list/write and escalation denial, preflight unassigned access denied, emulator negative tests; broader production schema/API review pending |
| C07 | passed for POC | hosted mentor scope/no-write and same-session membership revoke |
| C08 | partial | actual site v1/v2 parser and preview tests; emulator apply/duplicate/stale, no real-data migration or full rollback exercise |
| C09 | partial | hosted same-owner export, separate B-owned fixture restore, local emulator fresh restore; no hosted destructive restore, full disaster recovery unresolved |
| C10 | partial | simulated network/storage/API failures and real browser offline; quota exhaustion simulation and integrated UX remain |
| C11 | partial | five warm reads and one save; cold/idle samples and physical devices not measured |
| C12 | partial | scoped rules readback and direct denials, no privileged config committed in reviewed harness; independent full secret/build/log review still required |
| C13 | partial | Spark observed, logical requests and sample usage available; isolated metered delta and complete dependency lock not verified |
| C14 | partial | Hebrew RTL local UI and pending logout/discard verified; full keyboard, contrast, accessibility and integrated UX review pending |
## Cost and operations
One learner initially, Spark plausible based on quotas; workload model in CLOUD-21. No guarantee of future costs; verify quota/error behavior and usage alerts/counters. Managed backup/PITR/restore requires billing. App export is not a database/auth/membership backup. No automatic upgrade. Do not call all gates passed; unresolved gates remain mandatory before production. Approval requested only for candidate selection and isolated integration, no waiver of safety.
## Proposed owner decision and handoff
Owner may approve Firebase as the implementation candidate for synthetic integration only. Then workstream 12 prepares provider-neutral adapter and architecture contract; 07 confirms minimum data/role and user requirements; 08 designs Hebrew RTL account, save/pending/error/recovery and shared device flows; 09 integrates on separate branch with no automatic deploy and no real records; 10 independently verifies security, accessibility, token expiry, storage failure, recovery and build; 11 defines minimal measurement without telemetry. Keep local demo data separate and do not silently migrate; use stable IDs/version, no client verified assessment, deny-default and scoped permissions. Keep Spark; no paid services or real account data without explicit further approval. Before live use: decide login method, approved production region and terms/privacy, retention/deletion and trusted device policy, backup strategy with recovery target and tested restoration, quota monitoring and real-device QA; explicitly approve release and real learner onboarding. Preserve pedagogical P0 independence. No more Codex execution needed for this decision.

## Owner approval (2026-12-15)
Approved Firebase Spark for isolated synthetic integration only; see [CLOUD-23](CLOUD-23-integration-architecture.md). Production gates unchanged. Historical proposed wording above retained.
