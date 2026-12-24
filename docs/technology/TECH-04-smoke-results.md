# TECH-04 — Smoke build results and conditional stack recommendation
2026-12-09 | Workstream 09 | proposal, not final approval

Evidence: https://github.com/Liyanok/design-academy/actions/runs/48360130258 ; commit 9d7ac681393f9a3caaee3b35394719e8d73bfa08. All three jobs completed successfully. Node 22.23.5, npm 10.9.9, React 19.3.1, Vite 8.4.2.

| Candidate | Version | JS bytes | Separate CSS bytes |
|---|---|---:|---:|
| shadcn CLI / Base UI | 4.24.1 / 1.9.0 | 261829 | 24596 |
| Mantine | 9.9.0 | 280600 | 267630 |
| Ant Design | 6.7.3 | 454058 | 0 |

Three controls only: Button, Progress, Alert. Raw sizes exclude HTML, fonts and SVG; shadcn generated starter includes fonts and additional setup. Not equivalent optimized builds or page-load measurements. shadcn gzip JS 85.27 kB, CSS 5.37 kB; no comparative gzip figures reported here. Mantine and Ant logs show module-level directive warnings; all builds pass. All jobs show setup-node deprecation warning; update CI action before production. No browser, keyboard, focus, screen reader, dark theme, bidi, reflow or visual comparison performed. No lockfiles archived; exact versions observed, not a reproducible dependency resolution yet.

## Recommendation
React + TypeScript + Vite, Tailwind CSS, shadcn/ui Base UI, Tabler icons, static GitHub Pages as conditional leading stack. Mantine fallback. No production adoption until owner approval and representative interaction checks. Astro remains content-centric alternative; content schema validation must be explicitly implemented with Vite.

Figma candidates: https://ui.shadcn.com/docs/figma ; https://shadcncraft.com/docs/free ; https://www.shadcnui.design/free-shadcn-figma-kit . Free offerings listed, actual file licenses, Base UI parity, variants, RTL and modes unverified. No purchase or Figma mutation. Prefer project-owned minimal mapped components if free kits are insufficient. GitHub standard hosted runners for public repos free per https://docs.github.com/en/actions/concepts/billing-and-usage ; no deployment or paid runner.

Next gate: representative browser slice with labeled dialog/radio/checkbox, keyboard focus and return, RTL/mixed text, reflow at 320px, both themes and contrast, then report to 08. Preserve D21/D24 and DESIGN-01. This document is a branch-only process record; main decision/status/journal unchanged pending review.
