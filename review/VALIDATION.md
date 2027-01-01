# V3 production validation

- npm run lint, npm run typecheck, npm test and npm run build. Six unit tests cover content links and IDs, local search ranking and unknowns, project data, threshold boundaries and masking.
- npm run browser starts Vite preview and installed Chrome using Playwright Core. It passed at 360, 390, 768, 1024, 1440 and 1920 CSS pixels. It checks overflow, reduced motion, persisted theme and system changes, PDF response and download, mode switching, worker selection, prompt masking, menu navigation, project filtering, architecture controls, Escape, focus return, keyboard commands, Ask Kavin, mailto and GitHub failure behavior. The desktop pass also exercises the threshold slider and graph. A motion-enabled pass opens a direct case link, a card and a persisted developer view.
- The public source files for masking, answer verification and thermal modeling, plus both pinned gallery images, returned HTTP 200. No email was sent.
- [Measured Lighthouse values](lighthouse.json) use mobile simulation on the production preview. The browser suite deliberately blocks the GitHub activity API to test retry. The measurements and screenshots are local evidence only. No real-device, Safari, Firefox or assistive-technology audit was performed.

| Mode | Dark | Light |
| --- | --- | --- |
| Immersive | [Dark](Immersive-dark.png) | [Light](Immersive-light.png) |
| Recruiter | [Dark](Recruiter-dark.png) | [Light](Recruiter-light.png) |
| Developer | [Dark](Developer-dark.png) | [Light](Developer-light.png) |

[Mobile](390.png) · [Gallery](projects.png) · [Lab](lab.png) · [Recording](atlas.mp4)
