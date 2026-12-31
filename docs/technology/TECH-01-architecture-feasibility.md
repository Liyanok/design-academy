# TECH-01 — Technical architecture and feasibility review

**Date:** 2026-12-09  
**Workstream:** 09 — Technology, GitHub, development and publishing  
**Status:** Proposal / desk-verified, NOT implementation approval  
**Branch:** docs/tech-feasibility-2026-12-09

## Context and approval boundary

Inputs: [DECISIONS](../../DECISIONS.md) D01–D24; [MVP](../product-mvp.md); [PRD](../product-prd.md); [Gamification](../product-gamification.md); [DESIGN-01 handoff](../handoffs/DESIGN-01-development.md); [Visual refinement](../design/visual-direction-refinement.md); [Art direction](../design/art-direction.md); [Learning template kit](../../templates/learning/README.md); [Pilot handoff](../handoffs/LEARN-01-pilot.md).

Preserve approved D21/D24 scope; no new assessment gate, telemetry, account or paid subscription. Existing repository is public. This report is documentation only. No dependency has been installed; no build, browser accessibility check, deployment or data migration has been executed. A static prototype in design chat is not production code.

## Architecture proposal and alternatives

**Leading candidate:** React + TypeScript + Vite, content in versioned Markdown/MDX and machine-readable metadata, with static deployment. All course content remains separated from application code. The app renders lesson blocks, activities, glossary, assessment feedback and progress without a server.

**Serious alternative:** Astro static output + React islands, particularly because its content collections have schema validation and built-in loaders. Evaluate before committing to Vite if content-authoring/SEO costs outweigh additional island and hydration complexity.

**Deferred:** Next.js/server runtime, headless CMS, account management, custom backend, cloud progress synchronization, analytics, and automated external assessment. No evidence in current MVP that these are necessary. Reassess on validated demand.

**UI candidates:** shadcn/ui with one pinned primitive family (Base UI or Radix); Mantine; Ant Design v6 as reference. Do not mix full component libraries as an unreviewed workaround. Native HTML for instructional prose and semantics. Semantic CSS tokens and logical layout properties, explicit RTL/bidi tests and theme token coverage are mandatory.

**Hosting candidate A:** GitHub Pages (public-repository static hosting, with limits and public-site caveats); candidate B: Cloudflare Pages Free (static deployment and its limits). No provider selected or deployed; confirm 2026 pricing/account quotas at activation. Handle GitHub project path `/design-academy/`, client-side deep links, and cache/update behavior before approving hosting.

## Official documentation examined

- Vite static deploy: https://vite.dev/guide/static-deploy
- Astro content collections: https://docs.astro.build/en/guides/content-collections/
- GitHub Pages availability/limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- shadcn RTL: https://ui.shadcn.com/docs/rtl
- Ant Design tokens and dark algorithm: https://ant.design/docs/react/customize-theme/
- Ant Design v5 maintenance status (Nov 2026): https://ant.design/docs/blog/v5-ood/

Official documentation confirms feature existence, not suitability/performance of an unbuilt Design Academy implementation.

## Controlled comparison (not yet run)

Implement **the same fictional vertical slice** for shadcn and Mantine; use Ant v6 comparison if needed:
1. Global navigation + contextual module sidebar.
2. M01-U02 *synthetic* lesson in Hebrew with English product terms and long reading.
3. Buttons, dialog/drawer, radio/checkbox, explanatory feedback and progress.
4. Meaningful artifact recognition with explicit provenance (not automatic mastery).
5. Responsive/mobile layout, light/dark states and keyboard-first interactions.

Record each: install versions, primitive choices, lockfile, build success, actual compressed asset sizes, component mappings to Figma, token coverage, RTL/bidi, focus/escape/return-focus, 320px and zoom layout, reduced motion and actual source changes/maintenance cost. Use statuses `pass`, `fail`, `not_checked` with reproducible evidence. Do not report measured wins from desk comparison.

## Content contract (candidate)

See [TECH-02](TECH-02-content-and-progress-contracts.md). Structured public learning content, separate draft and published states, stable IDs, schemas and validations; no private quiz keys or learner submissions in the public repository.

## Data and privacy model (candidate)

Local-only browser persistence for progress; private manual JSON export/import with validation, intentional reset and migration. Device/browser scoped; no multi-device sync. Never store learner artifacts, names, private evaluator notes or credentials in GitHub or site assets. Show clear warnings if storage is unavailable, reset or replaced. The storage choice and schema require feasibility and owner approval before implementation.

## Build/release gates

1. Verify product decisions and approved demo content; track artifact provenance/rights.
2. Approve selected stack, UI foundation, versions and hosting.
3. Implement the narrow pilot slice in isolated development branch, not on main.
4. Automated content schema/type/build/link/security checks; manual RTL, keyboard, 320px, dark/light, restore/import and realistic update behavior.
5. Confirm public-content review and release approval; only then enable deploy.
6. Validate deployed URL and publish instructions, version/rollback strategy and change log.

No build, test, deploy or publication has occurred as part of TECH-01.

## Open decisions

- React/Vite vs Astro after same-slice feasibility; UI primitive family and Figma parity.
- Routing and GitHub Pages base-path/deep-link behavior.
- Local persistence technical mechanism and import/export schema, version migration.
- Light/dark feature in initial release vs only foundations.
- Publishing provider and preview approach.
- Content authoring validation and exact release workflow.

**Next:** run a documented, reproducible no-personal-data spike; send results to workstream 08 before final Figma component mapping; request explicit owner approval for stack and production changes.
