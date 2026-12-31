# TECH-06 — Stack decision proposal
2026-12-09 | Workstream 09 | awaiting owner approval

## Verified evidence
- TECH-04: all three library smoke builds passed (three controls, unequal starter setups).
- Browser run 48372507554: build passed, 2/3 tests passed; theme assertion expected empty class but starter used light. No reflow result from failed test.
- Corrected commit 261a7e5804eee133a7cd4b5034a922cd0fa2171d; run https://github.com/Liyanok/design-academy/actions/runs/48374715646: all 3 Playwright tests passed, Chromium. Explicit light/dark/light class and 320px document width, html dir/lang; dialog Enter/Escape/focus return, checkbox Space, radio click; axe default light page scan with specified WCAG tags returned zero violations. No claim of full bidi, keyboard radio navigation, focus trap, dark contrast, screen reader, visual or WCAG conformance. Progress numeric value not independently asserted.
- Observed React 19.3.1, TypeScript 6.0.3, Vite 8.4.2, Tailwind 4.3.5, shadcn CLI 4.24.1, Base UI 1.9.0, Playwright 1.65.2, axe-core/playwright 4.14.1. Build JS 347.50 kB raw / 113.67 kB gzip; CSS 35.25 / 7.23 kB; excludes fonts/HTML. Exact lockfile not retained. setup-node@v4 warning requires CI update. No production application or deploy.

## Proposed approval
Adopt React + TypeScript + Vite + Tailwind + shadcn/ui Base UI, Tabler icons, code-first component catalog with semantic CSS variables and RTL. No mandatory Figma stage per owner clarification (TECH-05), no change to learner Figma curriculum. Mantine fallback if material issue. Choose GitHub Pages as initial static hosting target, subject to base path/deep-link checks and separate publication authorization. No paid services or server, accounts, analytics, external database. Local progress and validated JSON backup remain design candidate to test, not final storage contract. Markdown + validated metadata; draft exclusion and private assessment safety. Maintain D21/D24 and learning release gates.

## Next after approval
Create isolated foundation branch based on current main, retain exact package lock and selected component source/style; use synthetic content only until content approval. Establish token contract, component gallery (no Storybook dependency initially), typed schemas, routing and CI with appropriate pinned actions. Validate asset/base path, deep links, import/export, both themes, keyboard, contrast and responsive layouts; coordinate 08/10. Do not deploy or merge experimental workflows as production CI automatically. Canonical main records not changed pending owner review; this branch is the workstream process record. No final visual design or full implementation approved.
