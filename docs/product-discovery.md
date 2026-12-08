# Product discovery — Design Academy
2026-12-08 | v0.1 | Draft / workstream 07
Related: [requirements](requirements.md), [workstreams](workstreams.md), [curriculum](curriculum.md), [learning methodology](learning-methodology.md), [knowledge map](../knowledge/knowledge-map.md).

## Problem and audience
Hypothesis: novice product designers need a structured path from theory to practical independent work, with actionable feedback and evidence of competence; mentors need consistent assessment without constant supervision. Primary role: novice learner, including career transition from graphic design and no prior Figma experience. Secondary roles: mentor, content maintainer. Future audience: additional independent learners. These are role descriptions, not research-validated personas.
Confirmed project constraints: Hebrew/RTL with English terminology; civilian/public/fictional content; accessible, maintainable, free-first; separate content from code; no new paid services, authentication, external databases or telemetry without approval. Duration target 2–3 months communicated in curriculum workstream; schedule and hours remain unresolved and curriculum owner must synchronize the old six-week proposal. Do not publish participant data or submissions.
Open hypotheses: English barriers, value of progress indicators, need for mentor remote monitoring, multi-device usage, mobile reading vs practical desktop work, need for AI feedback. No primary research yet.

## Jobs and value proposition (proposed)
Learner: know next step, understand concepts and examples, practice, compare work against criteria, receive feedback, revise, resume, retrieve knowledge and transfer it to unfamiliar problems.
Mentor: organize reusable training, evaluate work consistently, identify gaps, decide next steps without repeated manual explanations.
Maintainer: correct/version content without changing application code.
Proposed product combines structured training, practice/assessment, and a reusable professional reference library. Not a full LMS by default.

## Desk benchmark (initial screening, 2026-12-08)
Public official documentation only; no logged-in walkthrough, scoring, usability tests or license audit. Features described by vendors are not evidence of effectiveness. No dependency or purchases proposed.
| Product | Observed feature | Design Academy inference | Source |
|---|---|---|---|
| Figma Learn Design | Concept lessons and design exercises | Connect explanations to applied design tasks | https://www.figma.com/resource-library/getting-started-in-design/ |
| Google UX Design / Coursera | End-to-end portfolio projects | Tie milestones to meaningful artifacts | https://www.coursera.org/professional-certificates/google-ux-design |
| Khan Academy | Skill mastery changes based on practice | Separate completion from demonstrated skill | https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery |
| freeCodeCamp | Self-paced projects with required checks | Use clear criteria and practice; design judgment needs human review | https://github.com/freeCodeCamp/freeCodeCamp |
| Moodle | Assignment submission, grading and feedback | Model assignment lifecycle, without assuming full LMS scope | https://docs.moodle.org/25/en/mod/assignment/submissions |
Next benchmark: task-based walkthrough (start, resume, complete, exercise, feedback, find previous concept); record entry point, steps, obstacles, recovery, progress semantics, RTL/keyboard and access barriers where testable. Compare direct UX courses and Hebrew learning platforms in addition to generic products; no copying copyrighted assets. Mark inaccessible features unknown.

## Research plan
1. Short mentor interview: desired independence, cadence, evaluation workflow, time budget, need for remote tracking and constraints.
2. Short learner interview + observation: previous learning experience, English comfort, tools/access, typical time available, barriers, independent help-seeking. Use neutral questions about past behavior and a small task. Obtain consent; do not publish individual records.
3. Pilot with one complete unit (can run before site): observe finding next step, understanding task, attempting work, using rubric, revising and resuming. One learner provides formative evidence only; no population generalizations.
4. Record anonymized/sanitized insights, distinguish verified/inferred/hypothesis; cross-check with curriculum, methodology and assessment streams before freezing requirements.

## Outcomes and candidate measurements (no targets approved)
Learning: performance on baseline and comparable new task; rubric evidence of reasoning, visual quality, Figma and independent transfer. Product: ability to identify next step, locate a concept and resume without help, task success/error rates, time and questions; mentor: time spent per review and repeated assistance, compared with baseline. Completion/visits alone are insufficient. Collect manually during pilot; no telemetry by default. Set thresholds with mentor and methodology owner after baseline.

## Candidate journey (not screen design)
Orient -> select/resume recommended activity -> learn -> attempt exercise -> self-check -> receive mentor feedback where needed -> revise -> confirm evidence / identify gaps -> next activity or targeted review. Reference lookup can happen independently. Open: sequencing/gates, feedback cadence, rubric, assessment rules.
Progress semantics should distinguish learning activity completed, exercise attempted, submitted/reviewed where relevant, and skill evidence; exact state model depends on assessment. Consider local-only progress, manual private handoff, or approved authenticated sync. Local-only cannot provide remote tracking or reliable cross-device persistence.

## Boundaries and dependencies
No finalized IA, screen design, stack, accounts, data collection, deployment or MVP scope. Existing requirements.md remains candidate list. Curriculum (02) owns learning goals and sequence; methodology (04) owns lesson structure; assessment (06) owns rubric and feedback rules; sources (03) and knowledge (01) own claim-level review. Pilot early. Product requirements will use stable IDs, acceptance criteria, edge cases, traceability and explicit MVP priority when those dependencies are resolved.
QA: checked consistency with D01–D12, public safety and free-first; benchmark is documentation-based and unvalidated with learners. No implementation or tests performed.
