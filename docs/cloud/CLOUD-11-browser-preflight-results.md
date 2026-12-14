# Browser preflight results — workstream 12

14 December 2026 · [Isolated experiment revision](https://github.com/Liyanok/design-academy/tree/5e1ace1caec607dbb066cfc8ce5b2da53f2a48e7/experiments/cloud-poc)

Both Chromium clients passed the empty-configuration check before contacting their respective test projects. The local Vite servers listened on localhost only. The run used generated credentials and synthetic accounts. No access grants, security rule changes, billing changes or site deployment were performed.

## Firebase — 12 of 12 hosted checks passed

The console showed Spark with no cost and the recursive Firestore rule denying all client reads and writes. Email/Password was enabled and verified. Passwordless email remained off.

- Both synthetic accounts signed up in distinct browser contexts. Account A signed out and signed back in from a fresh context.
- Guest, A, B and the new A session each received permission-denied for a server read and a write. All eight probes passed.
- The optional public configuration lookup returned HTTP 404. The registered web app configuration from the console was used locally. The hosted runner ran once.

## Neon — 2 of 2 preflight checks passed

The local build completed with neon-js 0.9.0-beta and Vite 7.3.8. Both synthetic signups reached the signed-in view in separate contexts. An aggregate check confirmed two matching synthetic accounts. Both saw progress access denied and disabled write controls.

The preflight checks the denial displayed by the client and the disabled controls. It does not submit a write or assert the raw server error. The authorized stage was skipped. The beta SDK and locally generated dependency locks remain reproducibility considerations.

## Next checkpoint

Keep both pairs unassigned until a separate authorization decision. The temporary passwords were scoped to the test processes. Plan credential recovery for the existing identities before further sign-in tests. Positive access, cross-account isolation after assignment, synchronization and production readiness remain unverified.
