# V4 · Validation record

Local production previews on loopback with Playwright Core. The prior V3.2 acceptance report remains a historical record.

| Check | Local outcome |
|---|---|
| Dependency installation and npm audit | Installed with temporary recording and Lighthouse tools, zero vulnerabilities reported. Lockfile unchanged. |
| npm run lint, npm run typecheck | Passed. TypeScript covers the configured data layer. |
| npm test | Nine passing cases including interpolation and mesh alignment. |
| npm run build | Production output generated. |
| npm run browser | Chrome 360, 390, 768, 1024, 1440 and 1920. Reduced motion, layouts, modes, themes, keyboard, PDF, local tools, filters, modal focus and fallback links. |
| npm run cross | Chromium 161, Firefox 162 and WebKit 27.2 at 390 reduced and 1280 normal. Cases, final chapter, SQL and recruiter flow passed. |
| npm run film | Chromium desktop. All quality choices, audio toggle, rapid forward and reverse jumps, Tab and Enter into a case, reduced preference and renderer teardown passed. |
| npm run release-check | Bundled Chromium under /Portfolio/. Forced missing WebGL, worker failure, simulated context loss, Back and Forward, 429 handling, rotation sizes and static asset requests passed. |
| Hosted CI | See the checks on [draft #1](https://github.com/shrikavin77-max/Portfolio/pull/1/checks) for the current SHA. The workflow runs all three engines and adds the film job step to Chromium. |

The six-width suite and three-engine suite have different scopes. No claim of a full Cartesian test matrix. The simulated context-loss event exercises application recovery, not a driver reset. For audit numbers see the [performance report](PORTFOLIO_V4_PERFORMANCE_REPORT.md).

## Open acceptance items

Before publication, obtain owner approval and verify the final résumé, personal links, qualifications and rights to any new assets. Confirm the publishing source serves the built dist tree. The local subpath check does not prove the live site has changed. Follow RELEASE_CHECKLIST.md for rollback. No deployment or tag is part of this change.

On a trusted private network run npm run preview -- --host 0.0.0.0 after building, open the printed network address on Android Chrome and iOS Safari and stop the server afterward. Tap the sculpture, rotate, scroll through each world in both directions, open a case, go back, try the lab, enable reduced motion, test the PDF and check the contact links. Note the device, OS, heat, responsiveness and any unexpected clipping.

Optional follow-up includes tuning blocking time, profiling real mobile GPUs and verifying with VoiceOver and TalkBack. See [owner assets](CONTENT_REQUIRED.md).
