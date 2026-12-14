# CLOUD-09 — Firebase sandbox setup report

14 December 2026 · Workstream 12 · [Approved setup scope](CLOUD-09-firebase-setup.md)

| Check | Firebase Console observation |
|---|---|
| Project and plan | Design Academy POC Firebase showed Spark and No cost immediately before setup. Separate Cloud Billing account linkage remains unverified. |
| Web app | Registered Design Academy POC Web with the Hosting checkbox clear. Project settings subsequently listed it under Web apps. |
| Database | Created the default database in Production mode. The database details showed `(default)`, Standard edition, Firestore native, `europe-west2` (London), and scheduled backups disabled. |
| Client access | After provisioning, the Rules tab showed version 2 with a single recursive match `/{document=**}` under `/databases/{database}/documents` and `allow read, write: if false;`. This denies client reads and writes to every document, including for signed-in clients. Verification consisted of inspecting the active rules. Client requests and privileged server access were outside this check. |
| Authentication | The Authentication page still showed Get started. No provider was enabled or test account created. |

The changes were confined to web app registration and Firestore provisioning in the sandbox. No billing upgrade, optional product activation, Hosting deployment, learner data or live-site change was part of this run.

## Next authentication experiment

Select a provider and synthetic test identities with the owner. CLOUD-09 proposes Email/Password for comparison with Neon. After approval, enable the selected provider under Authentication → Sign-in method and connect the local test client with the Firebase Auth SDK. Review authorized domains if the chosen flow needs localhost. Keep the current Firestore rules during initial sign-in tests. Before granting document access, validate membership-based rules in the emulator and check that an authenticated identity without membership is denied. Hosted sign-in and client access tests remain pending. [Email/Password](https://firebase.google.com/docs/auth/web/password-auth) · [Google sign-in](https://firebase.google.com/docs/auth/web/google-signin)
