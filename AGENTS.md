# Project instructions — Design Academy

- Before substantial work, check current repository state, PROJECT_STATUS.md, applicable DECISIONS.md sections, relevant workstream and canonical artifacts. Consult README.md, docs/workstreams.md, knowledge architecture, source registry, standards and templates only as relevant. Follow DA-006; never invent missing context.
- Confirmed decisions are requirements. Label proposals, open questions, drafts, verified outcomes and superseded decisions distinctly. Do not silently change approved decisions.
- Work iteratively in parallel streams; respect dependencies and ownership. Build one complete pilot learning unit before scaling content. Do not delay learning until the site is complete.
- Teach in Hebrew with English professional terms; support RTL. Teach reasoning and problem solving, not only tools; combine explanation, examples, practice, assessment and feedback.
- Verify professional sources and current technical documentation; distinguish evidence, inference and hypothesis. Link originals, respect licenses and copyright, write original explanations.
- Public repository: only general professional, publicly permitted or fictional examples. Never publish nonpublic organizational information, personal data, private screenshots, credentials, private design assets or individual learner submissions. Review content before every commit.
- Prefer simple, accessible, maintainable free solutions. No new paid services, telemetry, external databases or authentication without approval. Existing tools may be used subject to availability and licensing; public learning must not require an unapproved subscription.
- Use consistent component-based UI; evaluate publicly available Ant Design patterns and use tokens when suitable. Do not import private libraries or assets.
- Test relevant outcomes: content accuracy, learning objectives, RTL, keyboard, contrast, responsiveness, persistence and edge cases. Never claim tests passed unless run.
- Keep content separate from application code. Keep approved knowledge and skill versions traceable.
- After significant changes, update relevant PROJECT_STATUS.md and PROJECT_JOURNAL.md; update DECISIONS.md for actual decisions (chronological reasoning, alternatives, failures, evidence and lessons). Cross-reference relevant workstreams and artifacts. Do not erase historical decisions.
- Preserve existing work; use focused commits, review diffs and verify results. Do not change repository visibility, deploy, or make irreversible changes without appropriate approval.
- Report limitations and unverified assumptions. A documented skill plan is not an installed or validated skill.

- For relevant draft authoring and review, consult the proposed [SKILL-01 draft-use handoff](docs/handoffs/SKILL-01-draft-use.md), choose the relevant draft via [skills/README.md](skills/README.md), and use [knowledge retrieval](knowledge/index/README.md) proportionately. Treat draft instructions and in_review knowledge as provisional; verify consequential claims and respect existing owners, decisions and gates. Reading a draft is not native invocation, activation or validation. State actual access and limits; no automatic installation or new dependency.

- Keep PROJECT_STATUS.md a current, concise snapshot, not a second chronological journal. Before superseding status or decision-summary wording, preserve the prior state, rationale, evidence, limitations and pinned revision in PROJECT_JOURNAL.md; retain full archival text when performing a major cleanup. Historical snapshots are not active instructions. Do not erase prior decisions or journal entries.

- Follow [AI-EFF-01](docs/ai-resource-efficiency.md): targeted context, one lead, deterministic batching, concise tool output with full private logs, valid evidence reuse and checkpoints. Change approach when attempts stop progressing. Match effort to risk; never reduce required QA, research, independent review or existing autonomy. Record lightweight comparable usage and quality at substantial checkpoints when available; no quota savings assumed.

- All workstreams and continuation sessions follow the [AI-EFF-01 cross-session synchronization protocol](docs/ai-resource-efficiency.md#cross-session-synchronization-and-recovery): refresh GitHub status on start/resume, update only the owning row with evidence and next action at meaningful checkpoints, preserve concurrent changes, and verify remote writes. Use existing handoffs for asynchronous transfers; never infer live activity, automatic receipt or gate closure.
