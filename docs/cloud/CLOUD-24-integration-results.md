# CLOUD-24 — Site integration results

2026-12-15 · Workstream 12 · experiment/firebase-site-integration · [implementation](https://github.com/Liyanok/design-academy/commit/9e0314b09e17e481611196b250197b48973eb1ad)

[Original CI](https://github.com/Liyanok/design-academy/actions/runs/49650873481) failed only CLAB02 at fb76127. The exact accessible name matched both the activity card h3 and lesson h2. The revised test requires both headings to be visible at their respective levels and preserves the guest and RTL checks.

Local Windows build also exposed an encoded space and invalid drive prefix in URL pathnames. Vite now uses fileURLToPath for the lab input and source alias. Installed the Chromium shell required by locked Playwright after a missing executable prevented five browser cases from starting.

## Dependency and build checks

Locked Firebase 12.19.0. All 86 added package entries have npm registry URLs and integrity hashes. No existing package versions changed. Direct dependencies verified with npm ls. Switched isolated CI to npm ci. Local normal and lab builds passed, normal output excluded the lab entry and sandbox identifier. Local CLAB01–10 passed (5 browser including keyboard and axe, 5 controller). [Replacement CI](https://github.com/Liyanok/design-academy/actions/runs/49653666064) completed successfully at 9e0314b, including clean install, release guard and local suite.

## Firebase hosted smoke

One localhost dev run of `npm run test:cloud-lab-hosted` after CI success. Exit 0, 5/5 passed.

| Step | Evidence |
| --- | --- |
| Guest | Completion disabled, private summary absent. |
| Baseline | A 1/2 with lesson r5 and practice r2. B 0/2 with lesson r1 only. |
| Save | A completed practice through the site UI. Server confirmation, 2/2 and practice r3. |
| Independent read | A fresh Chromium context saw 2/2 and r3. B refreshed to 0/2 with no practice record. |
| Logout | Sign-in returned, private summary and practice revision disappeared. |

One logical save. Future tests must account for A practice now completed at r3. Do not replay the old baseline or reset data. No new accounts, real data, grants, rules, billing, deployment or live-site changes. Existing Spark and rules verification carried forward from CLOUD-21. No provider-metered usage measurement. Lab state remains memory-only. Independent QA and production approval remain open.
