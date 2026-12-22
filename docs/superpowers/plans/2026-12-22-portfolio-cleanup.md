# Portfolio Cleanup Implementation Plan

**Spec:** docs/superpowers/specs/2026-12-22-portfolio-cleanup-design.md
**Verify:** `npm run build`, then Playwright on desktop and mobile (no test framework in the repo).
**Global constraints:** keep the look; no invented results, skills or claims.
**Review focus:** phone width with extra card text; reduced motion leaving content hidden; missing résumé PDF leaving a dead button.

- [x] Task 1, copy: Timeline.jsx, Hello.jsx, About.jsx typos and headings; Hero.jsx intro and buttons.
- [x] Task 2, projects: Projects.jsx, ProjectCard.jsx add `stack` and `built`; drop MindWell code link.
- [x] Task 3, reduced motion: App.jsx, main.jsx.
- [x] Task 4, assets: download images and font into public/, point code at them.
