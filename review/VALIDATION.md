# V3.1 validation

## Local production checks

- npm run lint, npm run typecheck, npm test and npm run build. Seven unit tests include distinct grammar, schema and intent outcomes for the synthetic query exercise.
- npm run browser checks the preview at 360, 390, 768, 1024, 1440 and 1920 px. It covers layout overflow, motion preference, persisted theme, résumé download, presentation modes, local masking, classifier controls, links, graph navigation, GitHub failure, case steps, focus return, commands and search. A separate motion-enabled pass covers direct case loading, project entry and a persisted mode switch.
- npm run cross exercised Chromium 161, Firefox 162 and WebKit 27.2 at 390 and 1280 px. It tests case selection, scroll chapter activation, dialog keyboard dismissal, query evaluation and a mode change. The [CI workflow](../.github/workflows/portfolio.yml) repeats these checks on Linux. Local results and hosted Actions results are separate.
- An early WebKit desktop run closed as the case study was dismissed. The transition now uses element-level Web Animations. A subsequent Chrome test found a scroll event during mode unmount, fixed by checking the canvas ref. Both suites passed on rerun.

## Mobile Lighthouse

The [V3.1 snapshot](lighthouse.json) was measured on a local immersive production preview with mobile simulation. Performance, accessibility, best practices and SEO each scored 100. LCP 1.4 s, total blocking time 70 ms and CLS 0. The [V3 snapshot](https://github.com/shrikavin77-max/Portfolio/blob/516cf73/review/lighthouse.json) recorded 99, 100, 100 and 100, LCP 1.5 s, blocking time 120 ms and CLS 0.018. Small differences between individual runs are subject to variability. The audit covers initial loading, not sustained shader throughput or comprehensive WCAG conformance.

Entry JavaScript increased from 81.41 kB to 82.29 kB gzip. The separately loaded shader engine is 2.16 kB gzip. The original worker remains an alternative at 1.03 kB gzip. No new runtime dependency was added.

## Visual review

| Mode | Dark | Light |
| --- | --- | --- |
| Immersive | [Dark](Immersive-dark.png) | [Light](Immersive-light.png) |
| Recruiter | [Dark](Recruiter-dark.png) | [Light](Recruiter-light.png) |
| Developer | [Dark](Developer-dark.png) | [Light](Developer-light.png) |

The six-width screenshot run requests reduced motion. The [active shader](webgl.png), [shield](formation.png), [sticky story](story.png), [case](case.png) and [desktop recording](atlas.mp4) were captured with motion enabled. [Mobile](390.png) · [Mobile chapters](projects-mobile.png) · [Experiments](lab.png) · [Query](query.png)

[Mobile recording](mobile.mp4)
