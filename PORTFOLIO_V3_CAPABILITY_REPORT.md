# Intelligence Atlas · capability report

## Implemented

- Three persistent presentations share four case studies and the same personal records. Recruiter mode gives a compact summary, contributions and contact. Developer mode exposes interactive steps, limitations, implementation links and measured results.
- Five selectable point formations, pointer depth, adaptive worker rendering, offscreen pause, static imagery, scroll-linked movement and progressive title transitions. The [browser recording](review/atlas.mp4) uses 365 Chrome screencast frames with timestamp-based encoding. It is silent.
- [Two local experiments](review/lab.png) demonstrate rule-based redaction and threshold-dependent precision and recall on eight synthetic samples. The examples do not invoke live models.
- Search ranks local records by title, body, exact technology and aliases. Project links use shareable fragments. The knowledge view draws edges and presents related projects in a native list.
- TypeScript checks core content contracts incrementally. Existing React JSX remains JavaScript. No animation framework, WebGL dependency, third-party model or paid service was added.

## Partial coverage and decisions

The graph models technology membership and selected academic, hackathon and research relationships. It does not infer a complete biography. Project screenshots are available for TRUSTDB-AI only. Team descriptions avoid assigning unverified individual responsibilities. The current certificate action requests a copy. See [owner inputs](CONTENT_REQUIRED.md).

The worker uses CPU rasterization rather than custom GLSL. The visual only needs to animate between selections. A static first frame removes that work from startup. Automatic adjustment measures worker frame computation, not display FPS. Browser support determines whether native shared-element and scroll transitions appear. No offline service worker or semantic assistant is configured.

## Unsuccessful attempts and iteration

- The old browser test matched technology buttons outside the case dialog. The test now scopes architecture controls to the dialog. A unit test also exposed a plural synonym mismatch, which was corrected.
- Eager rendering missed the performance target at 73. Deferring the worker and serving the full projection improved the score to 88 but raised LCP to 2.8 s. Responsive projections and preloading brought the measured mobile score to 99.
- Automated LinkedIn verification remained unavailable. No credential URL or other project galleries were fabricated.

## Evidence

[Local mobile audit](review/lighthouse.json) using Lighthouse 13.9.1 with simulated throttling against the production preview. Performance 99, accessibility 100, best practices 100 and SEO 100. FCP 0.8 s, LCP 1.5 s, total blocking time 120 ms, CLS 0.018. These scores apply to the immersive landing page in this environment. The developer view displays this snapshot. No production user metrics, guaranteed FPS or WCAG certification are implied.

Initial JavaScript is 254.52 kB minified, 81.41 kB gzip. V2 was about 79 kB gzip. The independent worker is 2.20 kB minified. The mobile asset is 62–69 kB depending on color scheme. The 49 kB local Inter font avoids a third-party font request. TypeScript is development-only.

[Validation details](review/VALIDATION.md) cover six Node tests, browser flows, six widths, live source checks and limitations. Further work could add owner-authorized case galleries, broader evidence-backed relationships and a server-mediated retrieval adapter after evaluating privacy and usefulness.
