# Design Academy — High fidelity V2: states and recovery
2026-12-09 | Workstream 08 / stages 7–8 preparation | review candidate
Owner authorized continuation from [V1](high-fidelity-pilot-v01.md). No new scope, final component approval or release. Read current requirements v0.3 + D24 addendum, MVP v0.3, V1 and QA workflow. 32 edge cases; 51 FR (38 product / 11 content-manual / 2 deferred). Approved stack in DECISIONS.md is unchanged. Workstream 09 owns actual app, 10 independent QA. No private content or data used.

## New design decisions (proposals)
Reuse existing Photocollage V1 art/embedded logo data verbatim and verify original master SHA-256 11664d031da65734483c54d6722d9eaaab8dd4653248f77af2afa5ef963153d0. New states lab under help is a team-review-only surface, not a new learner feature. 13 specimen states share title, concise cause/consequence, primary recovery, secondary navigation, technical note outside the specimen. Use inline feedback near relevant control for local issues; persistent contextual alert for data loss or unresolved error; full unavailable-content surface for absent route; native modal (map to approved shadcn/Base UI AlertDialog or appropriate dialog in production) for destructive reset only. Do not dismiss important data-loss messages via transient toast. No reward loss for missed goals, no fabricated history, no automatic competency/recognition. 
Context sidebar now grouped native disclosures (diagnostic, learning, practice, assessment/feedback, summary), current group open by default, unit overview opens all. Mobile global navigation and contextual unit disclosure separated; Escape closes and returns focus. Basic glossary filter by Hebrew or English term, no result/clear action, return within session with recorded scroll coordinate. Full-site search remains deferred. Reset of session-only synthetic state requires explicit confirmation, cancel/Escape preserve marks. Keep clear labels, keyboard interaction, no mandatory motion. Mobile header still needs review (utility wraps at 320px; demo-only style controls contribute to density). Prior demo content/logic limitations persist; exact eligibility and prerequisite enforcement not implemented. Reference return scroll coordinate may not preserve opened details or all reading state; not independently asserted in test. State lab examples are separate simulations; navigation from them uses existing pilot screens rather than injected real data states.

## EC coverage matrix
Legend: D = design specimen in V2, I = interaction exercised in disposable demo, P = prior V1 or catalog behavior, T = technical/pedagogical or actual-app test pending; none denotes release pass. 
| EC | Coverage | Design / outstanding requirement |
|---|---|---|
| 01 | D | No record specimen + manual selection; real first-run vs missing data state pending |
| 02 | D/T | Missing history, no sync promise; actual cleared storage/new device pending |
| 03 | D/I/T | Simulated save failure/retry message, no deletion; quota/denied storage actual handling pending |
| 04 | T | Resume interrupted persisted activity, no auto-completion; real persistence absent |
| 05 | T | Optional vs required denominator; data contract and optional content examples pending |
| 06 | D/P | Waiting specimen, V1 feedback status; actual eligible alternatives/recommendation order pending |
| 07 | D/P | Revision specimen, independent competency status; preservation of previous assessment pending |
| 08 | P/T | Catalog closed practice example; blank/invalid/key/version and real component tests pending |
| 09 | P/T | Open tasks criteria and no automatic score; human review process pending |
| 10 | P/T | AI restriction shown on external assessment; actual support/evidence handling with 06 |
| 11 | D | Tool unavailable specimen; no assumed paid/approved alternative |
| 12 | D/T | Prerequisite specimen, no blanket lock; exact assessed-task eligibility pending |
| 13 | I/T | Basic term filter Hebrew/English and no result/clear; synonyms and full search not promised |
| 14 | D/T | Missing/withdrawn content recovery specimen; actual route/data handling pending |
| 15 | D/T | Version-change specimen; stable-ID rename/reorder migration pending |
| 16 | D/T | Review changed criteria without automatic reset/pass; real history/version policy pending |
| 17 | P/T | Demo Set prevents duplicate completion by design; actual idempotent operation/persistence pending |
| 18 | D/T | Invalid backup specimen; no actual import, validation, overwrite or file picker |
| 19 | I/T | Actual demo reset cancel, Escape, confirm; production storage/reset contract pending |
| 20 | D/I/T | Failed illustration specimen with equivalent text, simulated retry; actual image failure/network test pending |
| 21 | D/T | Unavailable specimen; real draft publication/build exclusion pending |
| 22 | I/T | 320px and 1440px sampled reflow, menus/Escape focus, RTL shell; 768/zoom/assistive tech/full bidi and keyboard pending |
| 23 | D/T | Missing history specimen avoids invented %, fixed known 12-item demo denominator; real zero denominator pending |
| 24 | D/P/T | Revision specimen + V1 labels; actual assessment provenance and record history pending |
| 25 | D/T | Save specimen notes conflict separately, actual cross-tab conflict handling not designed in detail or tested |
| 26 | I/T | Glossary available independently; basic navigation without diagnostic, actual published reference flow pending |
| 27 | T | No independent assessment items/keys intentionally included in demo; actual production source/bundle scan mandatory |
| 28 | D/T | Duplicate recognition specimen; real stable rule idempotency/retry/import tests pending |
| 29 | D/P/T | Self-report versus mentor assessment distinct, no automatic award; historical recognition handling pending |
| 30 | D | Missed goal specimen, choose/adjust without penalty; manual plan policy remains with 04/07 |
| 31 | D/T | Text-based feedback, no mandatory motion/sound; actual prefers-reduced-motion and assistive checks pending |
| 32 | D/I/T | Missing recognition history/save failure specimens; real persistence/recovery pending |

## Evidence (08 self-check, not 10 QA)
Local exact file design-academy-hifi-pilot-v02.html, 578368 bytes, created from V1. Chromium via Playwright set_content. Tested 17 regular views plus 13 separate state lab selections, 2 themes and 2 widths (1440/320): 120 layout combinations, document scrollWidth matched viewport, each state heading rendered, zero JS page errors. Exercised reset cancel and Escape with one completed mark retained; Escape focus returned to reset trigger; confirm clears mark. Filter Goal and מטרה each match one term, unknown query no result, clear restores ten prototype terms, return to L01. Mobile global and local menus open/close with Escape, contextual focus return confirmed. Simulated save retry output confirmed. Visual inspection desktop light state lab and mobile navigation screenshot. Captured both desktop theme state screenshots, mobile light/dark state, reset and mobile navigation. No real local storage/import/restore/asset retry/recognition engine, no full accessibility or browser compatibility audit, no actual React component integration, no learner validation. Not all state actions or all screens visually inspected. Demo files delivered in chat, not production assets. Original logo and art reused without alteration. 
## Next
Coordinate DESIGN-02 with 09; use actual approved library and build on existing foundation branch. Retest actual behavior against all relevant EC and NFR in workstream 10; validate full content and assessment readiness separately. No deployment authorization. Exact copy/visual specimen, navigation grouping and filter are proposals pending review.
