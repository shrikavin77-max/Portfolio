# Portfolio v2 — AI and data science case studies and recruiter view

## Summary

Rebuild the portfolio around four case studies, a downloadable résumé, accessible navigation and local portfolio search. Replace simulated delivery with direct email, and replace a persistent WebGL scene with a worker-rendered point cloud. Keep React, Vite and relative asset paths for Pages.

## Review

- Run `npm ci`, `npm run build` and `npm run preview`.
- Inspect [desktop](1440.png), [mobile](390.png) and [project illustrations](projects.png). Try the project filters, case study steps, recruiter summary and Ctrl/Cmd + K.
- Confirm the assembled résumé, availability and team credit. The repository supplied no verifiable photo, HemoVision repository or certificate permalink. LinkedIn blocked automated verification. No live email service is configured.

## Validation

- Oxlint, two Node tests, production build and headless Chrome checks passed at all six specified widths.
- The final local mobile Lighthouse 13.9.1 run scored 98 performance, 100 accessibility, 100 best practices and 100 SEO. See [measured metrics](lighthouse.json). These lab measurements do not establish field performance or full WCAG conformance.
- The GitHub profile and three public repositories were checked against the owner’s public repository list. The browser suite also exercised an unavailable API.
- No deployment or changes to main.
