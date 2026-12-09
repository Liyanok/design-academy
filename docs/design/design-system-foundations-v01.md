# Design Academy — Design system foundations & component catalog v0.1
2026-12-09 | Workstream 08 / stages 6C–6D | design proposal, not production implementation
## Authority and status
Owner approved continuing Creative Photocollage AI+code (not every asset or final layout), previously approved purple brand, type direction, Tabler, 4px spacing and no mandatory Figma. Owner authorized continuation to foundations. DECISIONS.md workstream 09 explicit approval supersedes older open-library text: React + TypeScript + Vite + Tailwind + shadcn/ui Base UI, Tabler, Markdown/structured content, Playwright/axe and initial GitHub Pages target. TECH-06 at docs/tech-feasibility-2026-12-09/docs/technology/TECH-06-stack-decision-proposal.md. Workstream 09 owns implementation on separate foundation branch. No production changes here. Exact approved logo master SHA256 11664d031da65734483c54d6722d9eaaab8dd4653248f77af2afa5ef963153d0 reverified; no alteration, reproduction or logo replacement. Catalog has plain text label, not a logo. D21/D24, content and assessment release gates unchanged.
## Candidate semantic CSS values
Use the same role names across light/dark; standard shadcn names where possible. Theme adapters must map CSS variables into actual Tailwind theme; not a separate competing library. Preserve primary and existing backgrounds. New exact values below are design proposals, not individually approved.
| Role | Light | Dark |
|---|---|---|
| background | #F7F6FA | #15131D |
| foreground | #242137 | #F0EBF8 |
| card | #FFFFFF | #201D2C |
| card-foreground | #242137 | #F0EBF8 |
| primary | #6241A4 | #C5AFF5 |
| primary-foreground | #FFFFFF | #24163D |
| primary-hover | #503486 | #D8C8FF |
| secondary | #EEE8FA | #322746 |
| secondary-foreground | #45306F | #E2D4FF |
| muted | #F0EDF4 | #2B2738 |
| muted-foreground | #5E586E | #C1B8CF |
| accent | #EEE8FA | #322746 |
| accent-foreground | #45306F | #E2D4FF |
| border | #D8D2E1 | #494258 |
| input | #81788E | #8C80A4 |
| ring | #6241A4 | #C5AFF5 |
| destructive | #A82D3F | #FFB3BF |
| destructive-foreground | #FFFFFF | #511522 |
| success | #235E49 | #9DD9B9 |
| success-background | #E4F2E9 | #203A30 |
| warning | #704608 | #F7CF88 |
| warning-background | #FFF1D4 | #3D301D |
| info | #3D507F | #BDD0FF |
| info-background | #E9EFFB | #28344F |
| error | #A82D3F | #FFB3BF |
| error-background | #FBE9ED | #452530 |
Popover aliases card/card-foreground. border is for decorative separation; input for essential control boundaries. No low contrast functional borders. Use visible text/icon with color for states, no color-only information. Verify actual component focus/active/disabled/hover/selected/loading/invalid; dark native controls and progress rail need refinement in production.
## Geometry & typography
Candidate: Noto Sans Hebrew / Arial fallback, body UI 16px, reading 18px/1.8, secondary 14px, headings 24/36px (responsive hero display); 4px unit, sample 4/8/12/16/24/32/48/64; radius 8px controls, 12px cards, control default min-height 44px, reading max-width 720px (45rem); logical padding/margins, wrap mixed Hebrew/English, keyboard-visible focus 3px offset 3px. Font not bundled or verified as installed in catalog; no font license verification yet. Production icon direction Tabler, no invented substitute set. Theme switch for demo; release default/system/storage decisions still coordinate with 07/09.
## Component mapping and order
| Family | Proposed implementation | Status in HTML visual catalog |
|---|---|---|
| Button | shadcn Button primary/default, outline, ghost, destructive; size + disabled/loading | demo clickable, disabled, focus/hover; loading not shown |
| Input / Select / Checkbox / Radio Group | shadcn controls + labels/descriptions/error; radio group keyboard | native input, select, checkbox, radio; example feedback, no custom React library |
| Alert / status | shadcn Alert plus meaningful semantic tone | info/warning/error/success feedback in demo |
| Dialog | shadcn Base UI Dialog, focus handling | native dialog, sample reset only |
| Progress | shadcn Progress + numeric label, distinguishes completion vs competence | native progress connected to self-report |
| Badge / Card / Separator | shadcn base; badges informational only | visual equivalents |
| Tabs / navigation / Sidebar / Sheet | approved global + contextual RTL shell, no new top-level sections | planned; prior full prototype only |
| Course path / lesson header / unit card / reading | reusable compositions on primitives, stable content IDs | sample unit, current step, reading block |
| Task brief / criteria / recall / feedback / achievement | domain-specific composites; evidence and provenance explicit, no score inference | sample recall + feedback and progress; task, actual achievement card, rubric, remaining states not shown |
| Empty, unavailable, error, recovery, skeleton | exact copy/behavior coordinated with 05/07/09 | alert example only; remaining variants pending |
Do not install second library. No added XP, gates, curriculum, paid services or telemetry. Demo uses invented illustrative answers/progress only, not independent assessment keys or learner data. 
## Photocollage grammar
Retain earlier integrated compositions rather than new AI whole-page mockups. Original photo-like monochrome assets from prior generated sheet, separate cutout, simple colored shape, controlled scale; no new image generation in this iteration. Avoid literal connectors, stock laptop props, shiny grain, repeated decorative hero on reading screens. Purple #6241A4, lilac #DBB6D9, mint #C2D9D0, yellow #F4C878 are nonfunctional art colors. Use CSS positioning/logical properties, keep type native, decorative alt empty, no art overlap essential text, reflow under 680px. Density home high, path/module medium, lessons/reference low, task/check minimal, recognition focused. Actual artwork selection and dark art edge handling require review. Do not recolor logo with UI tokens. 
## Evidence
Created local design-academy-component-catalog-v01.html (native HTML/CSS/JS, not shadcn implementation), candidate CSS design-academy-foundations-v01.css, contrast report design-academy-contrast-v01.json, screenshots light/dark and mobile. 40/40 computed adjacent color-role checks (20 per mode) met specified threshold: 4.5:1 normal text and 3:1 essential control/ring edges; minimum text pair 5.78, minimum boundary 3.90. Not a conformance claim; not all actual states/adjacencies checked. Based on WCAG 2.2 https://www.w3.org/TR/WCAG22/ and semantic naming https://ui.shadcn.com/docs/theming. Browser file navigation was blocked (ERR_BLOCKED_BY_ADMINISTRATOR); verified exact standalone HTML via Playwright set_content in Chromium instead. 1280 and 320 viewport both modes matched scrollWidth, art decoded, primary swatch values correct, radio incorrect→correct feedback, keyboard Space checkbox updates progress, recall reveal/hide, dialog Enter/Escape and return focus, reset updates progress/check state; zero page errors. Inspected full desktop light/dark screenshots. No screen reader, axe, actual browser opening via user app, full keyboard traversal, deployed build, user testing, real storage or font verification. Prior Photocollage V2 was previously not visually tested; now rendered exact existing HTML in fresh Chromium page; inspected light desktop homepage and measured widths 1280/320, no horizontal overflow. Not full V2 state audit. No prototype assets or production source committed here.
## Handoff
08 recommends 09 use this candidate table and component mapping in the existing approved foundation branch; compare actual existing tokens and reconcile rather than override blindly. Build actual shadcn catalog, confirm font license and loading, focus/contrast on all states, RTL dialogs and directional Tabler icons, native prose, 200% zoom, 320 reflow and both modes with Playwright/axe. Keep demo design separate from public learning routes. 08 to review actual components before high-fidelity vertical slice; 10 independent QA. Exact dimensions/colors beyond prior approvals await owner review. No release authorization, new gates, or library change.
