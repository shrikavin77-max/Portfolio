# Business extension review

| Area | Evidence | Boundary |
|---|---|---|
| Services and process | Business.jsx, business.css and review/services-desktop.png | Proposed handoffs, pending approval |
| Four contact paths | Enquiry.jsx and review/hub-desktop.png | Email fallback by default |
| Delivery and verification | delivery.js, Verify.jsx and tests/business.test.js | Mocked responses only |
| Brief and estimator | tests/business.mjs covers preselection, back, validation, review and attachment | No rates configured |
| Availability and scheduling | business.js and .env.example | No status or event assumed |
| Search | search.js routes to prefilled enquiries | Local keywords only |
| Future platform | FREELANCE_PLATFORM_ARCHITECTURE.md and assistant.ts | Design only |

Browser coverage includes desktop and phone viewports, reduced motion, keyboard dismissal, accessibility-tree labels, duplicate prevention and retry. Manual screen reader, real hardware, live CAPTCHA, provider delivery and booking remain unverified.
