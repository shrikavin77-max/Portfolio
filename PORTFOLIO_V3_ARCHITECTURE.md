> Historical V3 architecture. See [V4 renderer](PORTFOLIO_V4_GRAPHICS_ARCHITECTURE.md) and [motion](PORTFOLIO_V4_MOTION_SYSTEM.md) for current behavior.

# Architecture

## Content to presentation

React and Vite serve a single static entry. Relative asset paths and #case-<id> links avoid server rewrite requirements. App owns themes, presentation mode, keyboard commands and history. The document stores only view, theme and graphics preferences in localStorage.

The profile, position, credential and project contracts live in src/data/schema.ts. npm run typecheck checks the annotated JavaScript content against those contracts. Add records in portfolioData.js or projects.js. Keep IDs unique and stable. Include an outcome with limitations and separate personal credit from team outcomes. The stack feeds the technology index. Add optional source and screenshot references from authorized public material. Additional art needs a shape in cloud.worker.js, an icon in Manifold and SVG artwork in Projects. Unknown shapes retain the overview geometry.

## Runtime boundaries

- Modes, Lab and Overlay use separate module chunks. The worker starts only after formation selection. Recruiter mode omits the lab, graph and worker.
- Search is a pure lookup(query) adapter returning ranked title, body, target and score records. Headings outrank incidental matches, exact stack entries get a bonus and synonyms carry a discount. Results link to case studies or the relevant section. A future remote provider would need a server endpoint, deliberate visitor consent for query transmission, and source attribution. No client key is needed.
- The lab uses fixed local examples and in-memory text. No evaluation input is logged, persisted or sent by the app. Activity requests public GitHub data near the viewport. The gallery references pinned GitHub screenshots. Email actions open the user's email client.
- Developer metrics are a snapshot imported from review/lighthouse.json. Update that file from a fresh mobile production audit and rebuild before sharing new values. No live visitor telemetry is collected.

## Extension points

The publications collection is empty pending evidence. Add certification verification URLs to the corresponding records. For a new position, supply company, role, contributions and a confirmed period, then review how it appears in the overview and PDF. Search, editorial labels, the PDF and custom project illustrations need review when expanding the portfolio.
