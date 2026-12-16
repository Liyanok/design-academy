# Design Academy — Product requirements
2026-12-09 | v0.3 | Workstream 07 | D21/D24 approved planning scope; detailed acceptance criteria subject to validation.
Replaces the brief v0.1 draft as current working specification; previous version preserved in Git history. Inputs: [product definition](product-definition.md), [IA/flows](product-ia-flows.md), [curriculum](curriculum.md) v1.0, [methodology](learning-methodology.md) v0.5, [CUR-01](handoffs/CUR-01-pilot.md), [decisions](../DECISIONS.md) D01–D18. Methodology stages 1–4 approved; stage 5 assessment proposed. All FR acceptance criteria below are proposed testable behavior, not proof of implementation or priority. PG/UF identifiers trace to preceding docs. Existing project constraints remain approved. No new hosting, auth, data store, analytics or paid dependency.

## Functional requirements
| ID | Requirement | Trace | Acceptance criterion (candidate) |
|---|---|---|---|
| FR-01 | Orientation | PG01 UF01 | New visitor can find purpose, workload estimate, audience, tools and how training works without account; reference access independent of onboarding. |
| FR-02 | Diagnostic | PG02 UF01 | Diagnostic G0 produces guidance or support recommendation according to approved assessment rules; no pass/fail or mandatory Figma for pilot. |
| FR-03 | Resume | PG01 UF02 | After reopening on supported saved context, last valid activity can be resumed; missing/invalid state offers manual selection without claiming no prior learning. |
| FR-04 | Recommended next action | PG01 UF02/07 | Show one actionable eligible recommendation and reason; pending mentor review doesn't block unrelated work; user may choose alternative. |
| FR-05 | Browse | PG01/06 UF03/08 | Published previous/optional materials accessible regardless of progress; critical dependencies apply to assessed practice only as defined by 04/06. |
| FR-06 | Orientation in path | PG01 UF03 | From a direct lesson link user can identify module/unit and return to their parent or prior task. |
| FR-07 | Curriculum map | PG01 UF03 | Published program/modules/units follow canonical IDs/order; planned unpublished items clearly labeled unavailable, not broken links. |
| FR-08 | Objectives | PG02/03 UF03 | Unit and activity show learner-facing objective and expected outcome before work. |
| FR-09 | Time estimates | PG01 UF03 | Distinguish estimated instruction, practice and assessment when relevant; no double count; duration not a grading condition. |
| FR-10 | Prerequisites | PG02/03 UF03/05 | Relevant prerequisite is named and linked to support; no blanket reading lock. |
| FR-11 | Lesson types | PG02 UF03 | Render Concept, How-to, Analysis and Case Study content using shared reusable blocks; omit irrelevant optional blocks. |
| FR-12 | Rich content | PG02 UF03 | Support text, accessible image/diagram, examples and demonstrations as needed; failed asset has meaningful alternative where possible. |
| FR-13 | Content classification | PG01/02 UF03 | Distinguish Core, Support, Enrichment; optional content does not reduce core completion. |
| FR-14 | Summary and sources | PG02/06 UF03/08 | Key points and traceable source links available at lesson/unit level as defined; unavailable external source does not erase core explanation. |
| FR-15 | Retrieval | PG03 UF03/07 | Can revisit prior content and linked retrieval tasks; scheduling policy remains with 04/06, no required automatic scheduler. |
| FR-16 | Activity completion | PG01/03 UF04/07 | Completion criterion explicit; opening page alone not evidence of competence. Repeated completion does not double-count. |
| FR-17 | Task brief | PG02 UF04 | Context, objective, instructions and constraints visible before attempt. |
| FR-18 | Expected artifact | PG02 UF04 | State evidence expected (answer, analysis, external artifact, oral review, etc.); no file mandatory by default. |
| FR-19 | Criteria | PG02/03 UF04 | Learner can inspect applicable success criteria before attempt. |
| FR-20 | Tools and inputs | PG02 UF04 | Required tools, inputs and resources named, accessible/free or equivalent fallback approved; no forced paid access. |
| FR-21 | External work | PG02 UF04 | Learner can leave for external tool and return to task; site does not claim to observe work automatically. |
| FR-22 | Hints and support | PG02/03 UF05 | Only permitted hint level offered; no solution-revealing hints in independent assessment. |
| FR-23 | AI conditions | PG03 UF04/05 | Task states allowed AI use and support; recorded assistance if assessment rules require; no embedded AI required. |
| FR-24 | Self-check | PG02/04 UF04 | Provide applicable checklist/criteria and next steps; self-check not misrepresented as mentor validation. |
| FR-25 | Worked solutions | PG02/03 UF04 | Where pedagogy requires attempt first, answer shown only after attempt in learning UI; independent assessment answer keys absent from public assets, including source/bundles. |
| FR-26 | Retry | PG03/04 UF04/06 | Learner may retry; retains relevant prior evidence where recorded; repetition doesn't inflate completion. |
| FR-27 | Objective questions | PG03 UF04 | Supported deterministic question type evaluates against reviewed key, including correct/wrong/blank states; ambiguous/open design not auto-scored. |
| FR-28 | Immediate feedback | PG02/03 UF04 | For verified objective exercises, show result and explanatory feedback after attempt; don't reveal during independent assessment. |
| FR-29 | Open-ended evaluation | PG03/04 UF06 | Present criteria and identify human review requirement; never assign invented numeric or CF result. |
| FR-30 | External mentor feedback | PG04/05 UF06 | Learner can privately record feedback receipt/status if supported; distinguish self-reported mentor outcome from verified mentor-authored record. No mandatory upload/account. |
| FR-31 | Revision actions | PG04 UF06 | Show actionable next step when revision required; no raw private comments public; link to original task. |
| FR-32 | Reassessment | PG03/04 UF06 | Revision can be reviewed against applicable criteria; prior outcome not silently erased; no automatic pass after revision. |
| FR-33 | Competency evidence | PG03 UF07 | Show target, assessed outcome if available, provenance and assistance where relevant; unknown distinct from failure. No CF from completion checkbox. |
| FR-34 | Critical dependency | PG03 UF03/06 | If defined critical prerequisite unmet or awaiting required review, show reason and reinforcement/alternative eligible task; access to reference unaffected. |
| FR-35 | Milestones/gates | PG03 UF07 | Represent only G0–G6 per curriculum; G0 diagnostic not pass/fail; assessment rules and thresholds remain pending 04/06. |
| FR-36 | Activity progress | PG01 UF07 | Core completion count uses unique published/assigned required activity IDs; support/enrichment tracked separately; denominator/version visible if percentage offered. |
| FR-37 | Feedback progress | PG04/05 UF07 | Distinguish not required, awaiting, received, revision required; pending items actionable without false overdue labels. |
| FR-38 | Competency overview | PG03 UF07 | Show not assessed, reinforcement needed, target met per relevant objective/C/CF; no average CF or automatic employment readiness. |
| FR-39 | Personal review summary | PG05 UF07 | Learner can present current progress and next actions privately to mentor; no remote monitoring requirement. |
| FR-40 | Save/recover progress | PG01/07 UF02/07 | Explain storage limits; confirm durable save only on success; failed save preserves current session where possible and offers recovery. Exact persistence technology open. |
| FR-41 | Reset and portability | PG07 UF02/07 | If reset offered, confirm scope and consequences; private export/import candidate, validate versions and records before overwrite, reject invalid file without mutation. |
| FR-42 | Knowledge topics | PG06 UF08 | Browse knowledge by subject independent of course progress; canonical content links prevent duplication. |
| FR-43 | Glossary | PG06 UF08 | Hebrew/English term, original explanation, related lesson(s); available without completing unit. |
| FR-44 | Search | PG06 UF08 | If implemented, Hebrew/English queries and known synonyms find relevant published entries; empty/no results clear; query remains editable. MVP priority open. |
| FR-45 | Reference and return | PG06 UF08 | From contextual reference link, user can return to original task without losing saved position; external link behavior predictable. |
| FR-46 | Help and limitations | PG01/07 UF01/05 | Explain learning process, AI boundaries, available support, privacy, storage and external tools; no false account or sync claim. |
| FR-47 | Content publication | PG07 UF09 | Maintainer can update approved content independently of app logic; drafts excluded from public rendering and public repo must itself contain no confidential content. |
| FR-48 | Stable identities/version | PG07 UF09/02 | Renaming/reordering stable ID preserves compatible progress; material change flags affected evidence for review rather than automatically passes/fails; removed item handled explicitly. |
| FR-49 | Broken content recovery | PG01/07 UF02/08 | Invalid link, removed item or unavailable external source shows clear fallback path; no dead end or data reset. |
| FR-50 | Meaningful achievement recognition | PG03/04 UF04/06/07 | Recognize explicitly defined completed artifacts or assessed accomplishments using stable rule IDs and provenance; distinguish self-report from actual professional assessment; no duplicate on retry/import, no award based on reading/time alone, no automatic CF, no reward lock; preserve historical recognition without misrepresenting current skill. See GM02 and GBR01–10. |
| FR-51 | Flexible learning goals | PG01/02/05 UF02/07 | Provide next daily/weekly learning objective and ability to adjust or skip planning via authored guidance/manual review; missing a goal does not reduce progress or recognition. Reuse FR04/39; optional private saved goal field only after feasibility. No scheduler, notification or double reporting. |

FR-41 portability, FR-44 search and richer automation candidates explicitly unprioritized; no implied MVP inclusion. Manual workflow can satisfy some needs without account-based features.

## Business rules (draft translations of approved methodology, unless marked open)
BR-01 canonical program/module/unit/lesson/activity hierarchy; activities may belong directly to module/unit/lesson; stable IDs; no duplicate evidence counting.
BR-02 activity completion, feedback, and competency independent. Completion is not assessment. Core denominator excludes optional enrichment; conditional support separately indicated. Exact completion criteria defined per activity by 04/06.
BR-03 approved D17 status vocabularies below. Learner self-report cannot constitute system-verified mentor assessment. Mentor may assess externally; if learner enters it label source as reported by learner. Unknown not zero/fail. CF is categorical and goal-specific, not numeric percentage.
BR-04 approved D16/D18 support levels and AI limits govern hints and assessment; do not reveal answer to independent assessment in public artifacts. Practice UI gating is not security.
BR-05 G0–G6 existing gates only; no global content locks. Exact critical criteria and scores pending 04/06. No mentor available: allow eligible work, show assessment pending or not assessed; no forced waiting.
BR-06 recommended next action considers eligibility, active work, relevant reinforcement/revision and retrieval; exact order and cadence open to 04 and pilot.
BR-07 no mandatory submission, remote dashboard, login, paid tool, analytics, public learner data or automatic grading of open-ended work. Any new external storage/auth/telemetry needs approval.
BR-08 content versions independent of private progress; preserve compatible history; material changes require explicit reassessment policy, not silent reset.
BR-09 scope of personal data minimized; private progress and evidence not stored in public repo; public practice and references usable without providing personal data.

## State transitions (logical; proposed implementation)
Activity: not started -> in progress (begin defined task) -> completed (criterion met or learner self-reports per activity). Resume in progress. Retry/reopen -> in progress if actively redoing, prior attempts remain historical if recorded. Completion cannot mutate competency or feedback automatically except setting initial awaiting status if review explicitly requested.
Feedback: not required (configured no review); awaiting (review requested/marked, not necessarily transmitted) -> received (actual feedback reported) -> revision required (action identified) -> awaiting (re-review requested) -> received. If feedback explicitly needs no revision, received remains. Do not imply site sent anything for external workflow. No mentor: awaiting or not assessed; user can continue unrelated work.
Competency: not assessed -> reinforcement needed OR target met only from sufficient evidence under agreed rules, with source and support. Reassessment may change outcome when justified; absent evidence remains not assessed; material change flagged separately for review, no silent demotion. CF4 requires actual independent evidence per methodology. Proposed 0–3 rubric/critical criteria from stage 5 NOT final.
Availability separate from learner state: published available / planned unavailable / withdrawn or missing; retired content fallback; if progress missing, no assumed starting status. Loading, empty, error are presentation/data conditions, not pedagogical statuses.

## Non-functional requirements (proposed acceptance targets)
| ID | Area | Candidate test / acceptance |
|---|---|---|
| NFR-01 | Accessibility | Target WCAG 2.2 AA (W3C https://www.w3.org/TR/WCAG22/). Audit all applicable A/AA criteria across representative pages and full flows; manual keyboard, screen reader, contrast, focus visibility, alternatives, error/status announcements, reflow, target size and non-color-only cues. Examples: normal text 4.5:1, large text 3:1 (exceptions per spec); keyboard focus not entirely obscured; reflow at 320 CSS px width except allowed 2D content. Automated checks alone not compliance. No legal determination. |
| NFR-02 | Hebrew/RTL/bidi | Test page language/direction, logical navigation, mixed English/Hebrew and numbers/URLs, code direction, punctuation, meaningful directional icons and focus order. |
| NFR-03 | Responsive | Candidate desktop-first practical tasks; reading, navigation, instructions and knowledge usable on mobile; 320/768/1440 CSS px sampling plus zoom 200%; only inherently 2D content may use contained scroll. External tool limitations clear. |
| NFR-04 | Performance | Proposed budget for later validation: LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile if real metrics ever approved; for pilot use lab loading/interaction/layout checks with documented device/network and no analytics. Not guaranteed or measured. |
| NFR-05 | Reliability | Reload, browser close/reopen, network loss and storage failure tested; no silent loss or false save confirmation. Explain what is and isn't persisted. |
| NFR-06 | Privacy/security | No public individual data, credentials, private artifacts or hidden assessment keys; no unapproved external tracking or data transfer; validate untrusted content/import, prevent script execution and unsafe URLs. |
| NFR-07 | Maintainability | Content-only update possible without modifying application logic; stable ID/version and source metadata; validate references and duplicates. |
| NFR-08 | Cost/access | Free-first core path; if external tool unavailable or paid, disclose and provide approved alternative where feasible; no unapproved subscription. |
| NFR-09 | Compatibility | Proposed support latest stable Chrome, Edge, Firefox, Safari desktop and mobile reading; actual matrix selected with pilot devices; test essential flows on supported versions. |
| NFR-10 | Content quality | Only approved content published; original/authorized examples, traceable sources, correct Hebrew/English terminology, alt text and captions as appropriate; outdated content review. |
| NFR-11 | Recoverability | Clear error, retry or manual fallback; reset/import destructive action explicit; preserve existing data on invalid import; optional backup mechanism subject to MVP. |
| NFR-12 | Extensibility | Add module/unit/activity without rewriting app logic; shared content patterns support D17/D18 types without unique feature per exercise; no premature multi-tenant architecture. |

## Edge cases and test scenarios (not executed)
| ID | Condition | Expected response | Trace |
|---|---|---|---|
| EC-01 | New visitor with no record | Start/browse; no invented status | FR01/03 |
| EC-02 | Browser data cleared or new device | Explain no saved state available, manual resume; no sync promise | FR03/40 |
| EC-03 | Storage denied/quota exceeded | Warn immediately, retain in-session state if possible, recovery guidance | FR40 |
| EC-04 | Interrupted task/reload | Recover supported persisted position; no auto-completion | FR03/16 |
| EC-05 | Optional material skipped | No reduction of core completion | FR13/36 |
| EC-06 | No mentor available / waiting | Show pending/not assessed; unrelated activities remain available | FR30/34/37 |
| EC-07 | Completed task needs revision | Activity can remain completed; feedback revision; competency independent | FR31/33/37 |
| EC-08 | Objective answer wrong/blank | Explain after valid attempt; blank not equivalent to wrong unless assessment specifies | FR27/28 |
| EC-09 | Open-ended response with valid alternative | Human/criteria review, no single forced solution | FR29 |
| EC-10 | AI supplied solution in independent task | Do not treat as CF4 evidence; follow 06 reassessment rule | FR23/33 |
| EC-11 | External Figma/access failure | State dependency, feasible alternative or wait/other eligible task | FR20/21 |
| EC-12 | Missing critical prerequisite | Link support, explain affected practice only | FR10/34 |
| EC-13 | Search miss/mixed-language term | Offer synonyms/browse, no fake results | FR43/44 |
| EC-14 | Broken link or removed unit | Related content/manual navigation; keep historical record if supported | FR48/49 |
| EC-15 | Rename/reorder content | Stable ID resolves, compatible state remains | FR48 |
| EC-16 | Substantial change to criteria | Flag evidence review; no silent reset or pass | FR48 |
| EC-17 | Duplicate click/attempt | Idempotent completion; no double count | FR16/36 |
| EC-18 | Invalid/incompatible import (if offered) | Validate before changing; reject and preserve existing record | FR41 |
| EC-19 | Reset cancelled | No change; confirmation explains consequences | FR41 |
| EC-20 | Slow connection/failed image | Clear loading/error, accessible textual alternative where possible | FR12/49 |
| EC-21 | Draft content deep link | Clearly unavailable, safe fallback; public repo no private keys | FR07/47 |
| EC-22 | Keyboard/zoom/RTL | No blocked core flow; logical reading and controls | NFR01–03 |
| EC-23 | No completed required items or no published core activities | Show 0 only with known nonzero denominator; no 0/0 or fabricated % | FR36 |
| EC-24 | Self-reported mentor result | Label provenance; not verified by system | FR30/33 |
| EC-25 | Multiple tabs conflicting changes | Detect/resolve without silent overwrite where persistence supports concurrency; specify storage contract at technical stage | FR40 NFR05 |
| EC-26 | User with no saved history visits library | Reference works independently; no compulsory diagnostic | FR01/42 |
| EC-27 | Assessment answer key in public bundle | Release blocked; remove key from public source, use mentor-held variant; not UI hide only | FR25 NFR06 |
| EC-28 | Duplicate achievement trigger/retry/import | One recognition per stable rule ID; no duplicate reward | FR50 |
| EC-29 | Self-reported artifact or revised assessment | Show source and historical vs current status; no automatic competence or silent deletion | FR33/50 |
| EC-30 | Missed daily/weekly goal | Allow adjustment or continuation; no penalty, loss or lock | FR51 |
| EC-31 | Reduced motion or no sound | Meaningful feedback remains readable and operable; no mandatory animation | FR28/50 NFR01 |
| EC-32 | Missing recognition history or save failure | Explain unavailable/unsaved record; no fabricated recognition; use persistence fallback | FR40/41/50 |

## QA and open dependencies
Trace all FR to PG/UF; 49 FR, 12 NFR, 9 business rules and 27 edge cases. Each criterion is draft, no tests performed. No final priority or estimate. W3C WCAG 2.2 checked against official standard, target AA proposed not legal claim. Performance target numbers proposed (source Google Web Vitals https://web.dev/articles/vitals, verify in technical planning); no telemetry. Pending: 04 stage 5/6, 06 exact assessment/rubric, content template/readiness, learner research/pilot and tree testing, scope/priority, persistence/portability and device matrix. Standalone pilot may proceed before site. No changes to curriculum, design, code, hosting or subscriptions. Next: MVP selection and traceability check, then handoff to design/development only after approval.


## D24 addendum — 2026-12-09
FR50 and FR51 extend original D21 allocation, with GM01/03/04/06 refinements to existing FR (see [gamification](product-gamification.md)). FR38 detailed skill map and FR44 full search remain deferred. Totals now 51 FR, 12 NFR, 9 original BR plus 10 engagement safeguards GBR01–10, 32 EC. Earlier QA totals refer to v0.2; no tests performed. Stage 1–8 methodology approved D23; numerical assessment calibration and pilot remain pending. D24 does not authorize technical stack, final visual design, code or release.

## D25 clarification — 2026-12-16
Approved [PEX01–08](product-progress-experience-proposal.md) refines FR01–05,28,31,33–39,50–51, GM01–06 and NFR/GBR without adding, renumbering or reallocating FR, NFR, EC or BR. FR36 denominator remains unique assigned/published currently available core activity IDs, never all planned/unpublished or unknown; no combined competency percentage. FR50 requires evidence/provenance; exact criteria from 04/06. FR51 flexible manual/authored target; optional storage after feasibility. See [PROD-02](handoffs/PROD-02-progress-experience.md) for candidate QA scenarios, not evidence of passing. No new gates, implementation or release approval.
