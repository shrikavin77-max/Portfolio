# Intelligence Atlas V3.2 · Platinum release candidate

Baseline 92018c3 on feature/portfolio-v2. The design, chapter sequence, knowledge graph, local search, lab and three modes remain intact.

## Completed

- Rapid selections retain the active shader path, accelerate its remaining progress and coalesce queued choices to the latest target. Sustained fast frames restore high density after a slowdown. Balanced remains capped. Frame intervals are scheduling signals, not physical GPU benchmarks.
- Compilation and link failures release resources. Context loss switches to the existing fallback. Offscreen or hidden pages pause drawing. Resize recalculates camera position. Worker startup errors retain the image and navigation. The worker is terminated when leaving a formation or switching rendering paths.
- Refined mobile spacing, text wrapping, dial targets and chapter measures. Recruiter mode adds print, contact links and optional period labels. A Chromium A4 proof fit one page. Résumé text extraction preserved headings and content. No universal ATS guarantee.
- Restricted GitHub activity URLs to the configured account. Updated the lockfile to Vite 8.4.6. See [security review](SECURITY_REVIEW.md).
- Production output is dist with relative URLs. The canonical URL, social preview and sitemap target /Portfolio/. Local subpath tests cover files and fragment navigation. Live hosting and social crawlers were not tested.

## Measurements

Lighthouse 13.9.1, fresh headless Chrome per run, local Vite production preview, simulated mobile throttling. The first series returned performance 89, 92, 92. Offscreen illustrations and their layout reads were then deferred. The second series returned **96, 97, 90**, median 96. Blocking time was 210, 210 and 400 ms. Accessibility, best practices and SEO each scored 100 across all six. LCP was 1.4 s and CLS zero. Performance was not consistently above 95. The developer snapshot uses the median-performance run. See review/mobile-audit-1.json through review/mobile-audit-6.json. The entry bundle is about 82 kB gzip.

## Validation and pending work

Local lint, type checks, seven unit tests and production build. Browser suites cover Chromium, Firefox and WebKit, six responsive Chrome widths, theme and mode persistence, keyboard use, focus return, direct links, history, fallback rendering, API errors, all three experiments, PDF and email links. The release suite uses simulated failures, including an HTTP 429 and unavailable WebGL and worker constructors. No real driver fault, long-duration device performance, real orientation sensors or physical phones were tested.

[Desktop](review/1440.png) · [Mobile](review/390.png) · [Desktop motion](review/atlas.mp4) · [Mobile motion](review/mobile.mp4) · [Release and rollback](RELEASE_CHECKLIST.md)

GitHub profile, three repositories, three pinned source files and two gallery links returned HTTP 200. LinkedIn returned 405 to HEAD and requires manual review. Personal evidence remains pending as listed in CONTENT_REQUIRED.md. Review current hosted checks on draft PR #1. No deployment, merge, tag or published release.
