# TECH-09 — Data-driven learning engine and additional learning states
2026-12-10 | Workstream 09 | development candidate, no release approval

## Verified baseline and scope
CI 48423662015 passed 49/49, including integrated local licensed Noto Sans Hebrew. Branch dev/site-foundation, draft PR #3. No new dependency or public deployment. Real pilot content and original assets remain blocked per TECH-08, QA-R08 and LEARN-01.

## Step 1 — Learning engine
- learning-index.ts derives unit/module ancestry, stable entry routes, ordered activity groups and next activity from a validated catalog. Existing three demo paths are preserved; new unit/lesson/practice paths use stable IDs. Nested practice under lesson supported. Route order follows catalog order. Module-level practice without unit is explicitly unsupported, not silently routed.
- Shell and JourneyPanel use index rather than hardcoded demo screen selection, including unit scope and linked glossary lessons. Related terms and formative content are tied to lesson ID/version where applicable; legacy fixture route names remain. Pure regression creates a second synthetic module and verifies independent grouping, next route and path uniqueness. Actual app still has one synthetic unit, not a full curriculum or multi-unit browser test.
- learning-plan.json and learning-plan.ts add exact per-activity ID/version, classification, availability, feedback-required and explicit recommended preparation. Validate all eligible entries, require no body/objectives on unavailable entries, reject missing IDs/version mismatch, cycles and invalid metadata. Journey denominator uses available core only; unavailable direct route has explanatory state and cannot be completed. Navigation excludes links to unavailable activities. Planned/unavailable and optional metadata tested on synthetic data; no additional real course content or prerequisite enforcement.
- Remaining: approved full schema/export, approved ordering/prerequisites and assessment delivery, real modules and resources, production entry, render all actual approved content, validate related-content and release assets. This is fixture-bound, not a production release system.

## Step 2 — Learning and recovery states
- Optional open self-check: prompt, temporary text, example and comparison criteria, explicit reveal or skip/retry, no grading/competency/recognition or persistence. One synthetic version-bound check. No independent assessment answer keys.
- Advisory preparation note comes from explicit candidate metadata. No new access gate; actual prerequisite policy belongs to 04/06/07.
- Optional personal goal with three fixed choices, local separate key, explicit save/remove, readback confirmation, no streak, scheduling or penalty. Not included in progress backup/reset; stated in UI. No cross-device or cross-tab goal sync guarantee.
- Confirmed scoped reset via existing Base UI dialog: cancel preserves bytes, confirm replaces verified current V2 snapshot with empty V2, stale snapshot rejected, no change to goal or legacy V1 bytes; recommend backup. Corrupt/unsupported/missing reset disabled; future integer format in parseable bounded record detected and writes blocked; original export available. No atomic multi-tab guarantee, oversized/unparseable records still treated as corrupt.
- Native file picker Enter event failed intermittently in CI 48429476017 (48/49). Retained real accessible native file input, regression now uses native Space keyboard activation, no relaxed verification.

## Evidence
- CI 48429795222 (87dedca) passed 54/54 (including multiple-module index, open check, preparation, goal, reset/cancel/focus, unsupported format).
- CI 48429879847 (415c008) passed 54/54 with Space keyboard activation.
- Final learning plan and consistency changes through ce8030a: CI 48430110663 pending; 55 tests expected. Build/release verification and screenshot review are not claimed for that exact head until run completes.
- Further independent QA 08/10 and P01–P05 are open. Do not close findings or publish. No full site search, actual learner data, real exam prompts/keys or content drafts in runtime.
