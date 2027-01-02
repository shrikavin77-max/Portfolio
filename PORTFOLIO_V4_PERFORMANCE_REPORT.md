# V4 · Performance evidence

Chrome, local Vite production preview, Lighthouse 13.9.1 simulated mobile. Iterations used the same audit categories. Host load varies and the figures are individual observations.

| Capture | Performance | FCP | LCP | TBT | CLS | Speed index |
|---|---:|---:|---:|---:|---:|---:|
| [First](review/mobile-audit-7.json) | 68 | 0.8 s | 1.6 s | 5210 ms | .001 | 3.6 s |
| [Touch poster](review/mobile-audit-8.json) | 72 | 0.8 s | 1.6 s | 1870 ms | .004 | 2.7 s |
| [Simpler coarse-pointer entrance](review/mobile-audit-9.json) | 83 | 0.8 s | 1.6 s | 660 ms | .004 | 2.2 s |

All three recorded 100 accessibility, best practices and SEO. V3.2 achieved 90–97 performance. Blocking time remains the main regression. These startup results exclude the additional cost of activating the mobile shader. There is no audit-specific code. Do not infer field Core Web Vitals from local simulation.

## Active graphics

[Raw observations](review/frame-times.json) came from PROFILE=1 npm run film in Playwright Chromium at 1440 × 900 using ANGLE SwiftShader software rendering. Navigation load ended at 65 ms and the first ready canvas was observed by 2378 ms. A scripted pointer sweep observed 394 requestAnimationFrame callbacks over 10025 ms. P50, P95 and P99 intervals were 33.2, 33.4 and 33.5 ms. These are callback intervals, not GPU timings or guaranteed presented frames. The active canvas settled at 780 square. Ultra and High also stepped down to 780 during sampling. Low used 480. The quality selector sets a ceiling.

| Ceiling | Side in pixels | Rows | Points |
|---|---:|---:|---:|
| Ultra | 1600 | 144 | 115200 |
| High | 1120 | 96 | 57600 |
| Balanced | 780 | 66 | 28800 |
| Low | 480 | 42 | 14400 |

Mobile caps resolution at 720. Five slow frames trigger a downgrade, sustained fast frames allow recovery. Hidden and offscreen renderers sleep. Mode switching removes the scopes. No long-duration GPU memory or battery measurement was possible.

## Build cost

Production build near the final audit, decimal kB raw / gzip. Entry JavaScript 260.00 / 83.70, CSS 35.89 / 9.65 and font 49.30 raw. Lazy engine 9.21 / 4.07, Lab 6.05 / 2.73, Modes 3.92 / 1.63, Overlay 6.64 / 2.78 and worker 2.23 raw. Lab is requested on immersive mount. No new runtime dependency.
