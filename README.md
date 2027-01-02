# Intelligence Atlas · Shri Kavin D K

**V4 · Beyond Human Intelligence** · [Creative report](PORTFOLIO_V4_CREATIVE_REPORT.md) · [36 features](PORTFOLIO_V4_36_FEATURE_MATRIX.md) · [Graphics](PORTFOLIO_V4_GRAPHICS_ARCHITECTURE.md) · [Performance](PORTFOLIO_V4_PERFORMANCE_REPORT.md) · [Tests](PORTFOLIO_V4_VALIDATION.md)

**Archived V3.2 Platinum RC** · [Release report](PORTFOLIO_V3_2_RELEASE_REPORT.md) · [Checklist](RELEASE_CHECKLIST.md) · [Placement guide](PLACEMENT_CONTENT_GUIDE.md) · [Security](SECURITY_REVIEW.md) · [Implementation and before/after comparison](PORTFOLIO_V3_1.md) · [WebGL preview](review/webgl.png) · [Mobile recording](review/mobile.mp4)

A React 19 and Vite 8 portfolio for reviewing engineering projects, research questions, education, internships and recognition.

Choose Immersive to explore the liquid sculptures and project worlds, local lab and knowledge graph. Recruiter presents the essentials and résumé. Developer exposes architecture, source references and a Lighthouse snapshot. The mode selector persists between visits. Ctrl/Cmd + K opens navigation and Ask Kavin searches local records.

[Watch the explorer](review/atlas.mp4) · [Compare modes](review/Recruiter-light.png) · [Required content](CONTENT_REQUIRED.md)

## Local review

Use Node 22.12+ and npm. Development and production preview both work without environment variables.

```sh
npm ci
npm run dev
```

For a production check, stop the development server and run the following commands.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run browser
node node_modules/playwright-core/cli.js install chromium firefox webkit
npm run cross
npm run film
npm run release-check
npm run preview
```

The browser suite uses installed Google Chrome through Playwright Core, reserves localhost port 4190 and writes PNGs in `review/`. It tests 360, 390, 768, 1024, 1440 and 1920 CSS pixels. The suite blocks the GitHub API to exercise offline behavior. Set SOCIAL_PREVIEW=1 to regenerate the Open Graph preview before rebuilding. To measure mobile Lighthouse, run the default mobile navigation audit against the local production preview in Chrome.

## V4 review

[Before](review/before-webgl.png) · [After](review/1440-opening.jpg) · [Desktop walkthrough](review/atlas.mp4) · [Mobile walkthrough](review/mobile.mp4)

Use the opening motion switch or select Auto, Ultra, High, Balanced, Low or Static in the footer. System reduced motion takes priority. Ambient sound starts off. On touch screens tap the opening to wake the material. Scroll normally or select a project by name. The desktop rail also follows keyboard focus.

## Architecture

- V4 overrides in src/film.css coordinate the opening, paper spreads, project stage and finale. See [motion](PORTFOLIO_V4_MOTION_SYSTEM.md) and [capabilities](PORTFOLIO_V4_CAPABILITY_REPORT.md).

- `src/App.jsx` holds the semantic page, media preference handling and section navigation. The footer restores system mode. Inter is self-hosted. Color, spacing and reduced-motion rules live in `src/index.css`.
- `src/data/` contains personal records, case studies and the keyword index. Ask Kavin searches local records only. No conversation leaves the page. Any future model credentials must stay on a backend.
- `src/components/Projects.jsx` filters the work and renders inline diagrams. The native dialog in `Overlay.jsx` handles case studies, architecture steps, quick summaries, local search and Ctrl/Cmd + K navigation. Modes.jsx hosts the full recruiter and developer presentations.
- `Manifold.jsx` uses responsive stills, a lazy WebGL2 renderer and a canvas worker fallback. Scroll position selects the current chapter. The HTML works without GPU acceleration or WebGL.
- `Activity.jsx` loads recent public non-fork repositories from GitHub near the viewport. Rate limits and network errors leave the profile link and retry available.
- Contact and certificate requests use the visitor’s email client. The site has no delivery backend. The PDF is a static snapshot assembled from portfolio information. Review and replace it alongside future content changes.

## GitHub Pages

Vite uses a relative base and fragment navigation. After approval, build and upload the contents of `dist/` as a Pages artifact using the repository’s configured publishing workflow, or publish those contents to the root of a dedicated Pages branch and select that branch in Settings → Pages. Do not publish the source tree. No deployment runs from this project’s npm scripts.

The canonical URL, structured data, Open Graph URLs and sitemap assume `https://shrikavin77-max.github.io/Portfolio/`. Adjust them together for a custom domain. Crawlers read robots.txt at the host root, so a project subdirectory cannot set host-wide rules.

## V3 baseline notes

[Design system](PORTFOLIO_V3_DESIGN_SYSTEM.md) · [Architecture](PORTFOLIO_V3_ARCHITECTURE.md) · [Motion](PORTFOLIO_V3_ANIMATION_SYSTEM.md) · [Capability report](PORTFOLIO_V3_CAPABILITY_REPORT.md)

See [the audit and milestones](PORTFOLIO_V2_PLAN.md), [desktop](review/1440.png), [mobile](review/390.png) and [project gallery](review/projects.png).

## Services and Connection Hub

[Service catalogue](FREELANCE_SERVICES.md) · [Setup](CONTACT_INTEGRATION_SETUP.md) · [Estimator](PROJECT_ESTIMATOR_CONFIG.md) · [Privacy](CONTACT_PRIVACY_AND_SECURITY.md) · [Future architecture](FREELANCE_PLATFORM_ARCHITECTURE.md) · [Coverage](FREELANCE_FEATURE_MATRIX.md)

Run node tests/business.mjs after installing Playwright Chromium. No live account is required.
