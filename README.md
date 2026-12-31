# Shri Kavin D K · AI & Data Science

A React 19 and Vite 8 portfolio for reviewing engineering projects, research questions, education, internships and recognition.

## Local review

Use Node 22.12+ and npm. Development and production preview both work without environment variables.

```sh
npm ci
npm run dev
```

For a production check, stop the development server and run the following commands.

```sh
npm run lint
npm test
npm run build
npm run browser
npm run preview
```

The browser suite uses installed Google Chrome through Playwright Core, reserves localhost port 4190 and writes PNGs in `review/`. It tests 360, 390, 768, 1024, 1440 and 1920 CSS pixels. The suite blocks the GitHub API to exercise offline behavior. Set SOCIAL_PREVIEW=1 to regenerate the Open Graph preview before rebuilding. To measure mobile Lighthouse, run the default mobile navigation audit against the local production preview in Chrome.

## Architecture

- `src/App.jsx` holds the semantic page, media preference handling and section navigation. The footer restores system mode. Inter is self-hosted. Color, spacing and reduced-motion rules live in `src/index.css`.
- `src/data/` contains personal records, case studies and the keyword index. Ask Kavin searches local records only. No conversation leaves the page. Any future model credentials must stay on a backend.
- `src/components/Projects.jsx` filters the work and renders inline diagrams. The lazy native dialog in `Overlay.jsx` handles case studies, architecture steps, recruiter view, local search and Ctrl/Cmd + K navigation.
- `Manifold.jsx` requests a projected point cloud from a short-lived canvas worker. Pointer tilt is optional. The HTML works without GPU acceleration or WebGL.
- `Activity.jsx` loads recent public non-fork repositories from GitHub near the viewport. Rate limits and network errors leave the profile link and retry available.
- Contact and certificate requests use the visitor’s email client. The site has no delivery backend. The PDF is a static snapshot assembled from portfolio information. Review and replace it alongside future content changes.

## GitHub Pages

Vite uses a relative base and fragment navigation. After approval, build and upload the contents of `dist/` as a Pages artifact using the repository’s configured publishing workflow, or publish those contents to the root of a dedicated Pages branch and select that branch in Settings → Pages. Do not publish the source tree. No deployment runs from this project’s npm scripts.

The canonical URL, structured data, Open Graph URLs and sitemap assume `https://shrikavin77-max.github.io/Portfolio/`. Adjust them together for a custom domain. Crawlers read robots.txt at the host root, so a project subdirectory cannot set host-wide rules.

See [the audit and milestones](PORTFOLIO_V2_PLAN.md), [desktop](review/1440.png), [mobile](review/390.png) and [project gallery](review/projects.png).
