# Design Academy — Product Definition
2026-12-08 | v0.1 | Workstream 07 | Proposed for owner review, not final MVP
Canonical inputs: [decisions](../DECISIONS.md) D01–D17, [discovery](product-discovery.md), [research](product-research.md), [curriculum v1.0](curriculum.md), [methodology v0.4](learning-methodology.md), [CUR-01](handoffs/CUR-01-pilot.md). Methodology stages 1–3 approved; stage 4 proposal. Benchmark documentation is directional, not user validation. No claims of demonstrated learning effectiveness.

## Vision and scope
A Hebrew-first professional learning environment that helps beginner product designers acquire and apply professional reasoning, visual craft, Figma skills and complex-system design, using a guided curriculum, practice, evidence, feedback and reference material. Supports continued reference use after training. First audience: novice learners, including graphic design background without interface/Figma experience. Mentor is a supporting actor; maintainer is a role, not necessarily a site account. Future self-directed learners may lack a mentor; do not imply equivalent assessed competency without one.
Principles: learning by doing; clarity; guided independence; mastery over completion; progressive complexity; feedback/iteration; professional relevance; accessible by design; sustainable and free-first. Approved constraints remain in force.

## Capability model (logical, not pages or navigation)
Learning: recommended path, objectives, explanations, demonstrations, prerequisites, estimated time and Core/Support/Enrichment.
Practice: activity instructions, tools, criteria, support rules, examples, evidence and external Figma work where appropriate.
Progress and assessment: resume, activity status, feedback status, competency evidence, review/revision, retrieval.
Reference: glossary, reusable explanations, checklists and linked original sources. Reuse canonical content rather than duplicate it.
A task may span multiple lessons; an activity may belong directly to module or unit. No requirement for 108 pages. Existing IDs and CF/C mapping remain canonical; no new pedagogical taxonomy.

## Goals and measures (proposed)
| ID | Goal | Measure / collection | Success interpretation |
|---|---|---|---|
| PG01 | Learner can orient and resume | observe first/return visits; independently finds next activity and prior position; record task outcome and help | candidate pilot usability criterion: no blocking navigation issue; exact quantitative threshold after baseline |
| PG02 | Learner can practice without unnecessary mentor dependence | observe comprehension of task, criteria, tools and permitted help; count avoidable clarification requests separately from planned coaching | fewer repeated procedural clarifications; never discourage necessary help |
| PG03 | Learner develops skills and applies to new scenarios | compare baseline and comparable post-task using 06 rubric; record CF, support, delayed retrieval | progress toward curriculum target, not content completion; no automated CF award |
| PG04 | Feedback results in useful revision | record whether learner can identify next action and revise; review against same criterion | evidence of correction/understanding, not number of comments |
| PG05 | Mentoring sustainable | actual mentor minutes and types, waiting/blockers, learner progress summary usability | compare flexible planning allowance; adapt cadence/scope if inadequate; not fixed cap |
| PG06 | Knowledge findable after and during training | concept lookup task with Hebrew/English synonym; return to task | observe success without assistance and recovery; no invented usage rate |
| PG07 | Maintainable, accessible and public-safe | review one content-only update, inspect keyboard/RTL and accessibility, test persistence/recovery and check rights/privacy | no critical accessibility/privacy/data-loss issue before release; test gates, not claims of passing |

Main outcome: learner's demonstrated ability on defined junior-level tasks at intended CF and support levels. Do not collapse into single percentage or claim employment readiness from course completion. Pilot M01-U02 targets CF3, not CF4. Product usability and training efficacy are separate. Manual private observation only; no telemetry approved. One pilot participant provides formative evidence, not causal/population claims.

## Role and service boundaries (proposal)
| Capability | In portal | External/manual initially |
|---|---|---|
| Instruction and practice brief | canonical learning content, examples, objectives, criteria and assistance rules | professional tool execution, e.g. Figma |
| Objective self-check | reliable answer/explanation where suitable; no exposure before required attempt | ambiguous or open design decisions reviewed professionally |
| Mentor feedback | indicate what requires review and whether revision is needed; private learner summary candidate | Figma comments or in-person/written critique; no upload requirement |
| Competency | display recorded outcome with provenance/support if available; otherwise not assessed | mentor evaluates using 06 rubric; never infer from a learner checkbox |
| Content maintenance | read current published content with version traceability | source-controlled authoring; no CMS UI assumed |
| AI | present permitted use and safe guidance | external optional tool under approved methodology; no integration assumed |
No paid dependencies, authentication, remote monitoring, database, telemetry, public submission or deployment approved. No promise of cross-device persistence. If public self-directed reader lacks mentor, explain mentor-required tasks; permit reading and practice where dependencies allow, without certified/verified status.

## Key scenarios (journey-level, not final user flows)
| ID | Trigger / actor | Steps | Outcome / exception |
|---|---|---|---|
| J01 | New learner begins | understand goal and expected workload -> orientation -> diagnostic M01-U01 -> recommended path | diagnostic is not pass/fail; identify support needs; no Figma prerequisite for M01-U02 |
| J02 | Learner returns | identify previous position -> review task and next recommended action -> continue | if no saved state, provide route to manually resume; if content revised, preserve stable IDs and explain changes |
| J03 | Learner studies a topic | see purpose/prerequisites -> read or observe example -> check understanding -> find linked practice | missing prerequisite leads to relevant support, not blanket lock; optional material distinguished |
| J04 | Learner performs exercise | understand brief, tools, time, support, criteria -> attempt -> self-check -> record completion or next step | open answer may require human review; no compulsory upload; if external tool unavailable give instructions or feasible alternative |
| J05 | Learner encounters difficulty | identify concept/tool/brief gap -> access supporting knowledge, hint or example appropriate to rules -> retry -> seek mentor if unresolved | in independent assessment avoid solution-revealing hints; record assistance per rubric |
| J06 | Learner/mentor reviews work | locate evidence and criteria -> professional feedback -> revision action -> recheck | pending feedback allows unrelated work; critical prerequisite handled by 04/06 rules; no auto-pass |
| J07 | Learner reviews progress | see activity, feedback and competency separately -> identify next action and gaps -> optionally discuss private summary | not assessed differs from needs reinforcement; no mentor verification claimed without actual review |
| J08 | Learner looks up knowledge | enter via reference or contextual link -> find concept/checklist/source -> return to original task | bilingual terms and stable links; if external link unavailable provide canonical explanation |
| J09 | Maintainer corrects content | identify source, version, affected objectives and activities -> revise -> review/publish through approved workflow | no accidental reset of learner state; preserve IDs; no authoring UI requirement |

## State semantics and limits (approved learning distinction, implementation proposed)
Activity: not started / in progress / completed. Feedback: not required / awaiting / received / revision required. Competency: not assessed / reinforcement needed / target met. These are independent dimensions from D17, not a single state machine; mapping transitions, provenance and ownership to be detailed in requirements. Example: activity completed + feedback awaiting + competency not assessed. After revision use same evidence criteria and keep prior outcome traceable if recording is supported. Manual learner records explicitly identified as self-reported, not mentor-verified. No durable personal data in public repo.
Scope recommendation: light learner-centered portal plus existing external tools and human mentorship, not a full LMS. Compare local-only vs optional private portable summary vs synced accounts in MVP stage; local-only cannot guarantee backup or cross-device. Initial recommendation is avoid mandatory accounts/mentor dashboard and uploads, until need is established. Do not exclude support for later expansion.

## Risks / validation
R01 mentor bottleneck: sample actual review time and waiting; use objective self-check where valid.
R02 passive completion masquerading as mastery: separate states and require evidence.
R03 high workload: use approved 300-hour plan and measure effective time, not attendance.
R04 lost progress: evaluate local storage recovery and optional portable state, before committing.
R05 public disclosure: use fictional examples, private feedback and sanitized reporting.
R06 premature scope: use standalone pilot; no visual design or implementation yet.
R07 learner without mentor: honest labels and alternate reference access; no false assessment.
R08 external tools/language/access: test free access, Hebrew terms and accessibility; provide fallback when suitable.
Open dependencies: assessment rubric, practice-stage approval, exact retrieval schedule, task-based product walkthroughs, learner interview and pilot evidence. Next: proposed IA and user flows, candidate requirements/acceptance criteria, MVP comparison. Do not wait for all research to draft, but do not finalize unresolved dependent choices. QA: aligned D01–D17, curriculum IDs and CF; no conflicting taxonomy, paid services, implementation, publication of individual data or new approved decision. No primary research or usability tests performed.
