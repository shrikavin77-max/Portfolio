# V4 · 36-feature implementation matrix

Paths are relative to src/ or src/components/. Captures live in review/. Code references describe implementation checks, not independent measurements. The two walkthroughs show representative interactions. They do not exercise every device or setting.

| # | Feature | Classification | Implementation | Evidence or boundary |
|---|---|---|---|---|
| 1 | Camera travel | Fully implemented | Manifold.jsx, chrome.vert | atlas.mp4 · perspective and local scroll pitch |
| 2 | Pinned chapter | Fully implemented | film.css, Projects.jsx | 1440-world2.jpg · sticky interval |
| 3 | Horizontal exhibition | Fully implemented | Projects.jsx, film.css | atlas.mp4 · four stops, direct buttons and Tab |
| 4 | Depth layers | Fully implemented | film.css, chrome.vert | atlas.mp4 · orbit, text and depth buffer |
| 5 | Object morphs | Fully implemented | chrome.vert, particles.vert | atlas.mp4 · boundary to lens |
| 6 | Color transitions | Fully implemented | score.js, Projects.jsx | 1440-world0.jpg through 1440-world3.jpg · neighboring pigments |
| 7 | Reverse scroll | Fully implemented | score.js | atlas.mp4 · return from vision through trust |
| 8 | Velocity response | Implemented through an alternative | engine.js | refract.frag · decaying change per input event, not time-normalized |
| 9 | Liquid sculpture | Fully implemented | chrome.vert | 1440-opening.jpg · closed deformed band |
| 10 | Iridescence | Fully implemented | chrome.frag | webgl.png · reflection phase bands |
| 11 | Fresnel | Fully implemented | chrome.frag | formation.png · cubic grazing term |
| 12 | Deformation | Fully implemented | chrome.vert | atlas.mp4 · procedural harmonics |
| 13 | Fluid displacement | Implemented through an alternative | refract.frag | atlas.mp4 · radial bending approximation |
| 14 | Image displacement | Implemented through an alternative | engine.js, refract.frag | atlas.mp4 · transition capture of artwork, not application screenshots |
| 15 | ASCII simulation | Implemented through an alternative | Lab.jsx | 1440-lab.jpg · threshold-linked block glyphs |
| 16 | Interactive particles | Fully implemented | particles.vert, Manifold.jsx | webgl.png · cursor and visibility |
| 17 | Atmosphere | Fully implemented | chrome.frag, film.css | 1440-world1.jpg · analytic studio strips |
| 18 | Adaptive post-processing | Fully implemented | engine.js, chrome.frag | frame-times.json · grain, channel shift and optional refraction |
| 19 | Masked reveals | Fully implemented | film.css | opening spans use curtain clips |
| 20 | Variable font | Fully implemented | index.css, film.css | Inter wght 310–750 on fine pointers |
| 21 | Kinetic type | Fully implemented | App.jsx, film.css | 1440-opening.jpg · independent name lines |
| 22 | Scrambling | Fully implemented | Signal.jsx | Decode on decorative captions |
| 23 | Magnetic actions | Fully implemented | utils/magnetic.js, App.jsx | fine-pointer project and PDF links |
| 24 | Following previews | Implemented through an alternative | Projects.jsx, film.css | SVG project artwork follows mouse inside card |
| 25 | Animated menu | Fully implemented | App.jsx, film.css | tests/browser.mjs · mobile reveal, Escape and blur |
| 26 | Shared elements | Implemented through an alternative | Projects.jsx, Overlay.jsx | case.png and atlas.mp4 · measured bounds and repeated diagram |
| 27 | Spring response | Implemented through an alternative | film.css | dial and node overshoot via cubic easing |
| 28 | Interactive footer | Fully implemented | App.jsx, Manifold.jsx | 1440-contact.jpg · returning particle field and contact actions |
| 29 | Full-screen opening | Fully implemented | App.jsx, film.css | 1440-opening.jpg |
| 30 | Four worlds | Fully implemented | Projects.jsx, chrome.vert | 1440-world0.jpg through 1440-world3.jpg |
| 31 | Light edition | Fully implemented | film.css | Immersive-light.png · ivory, violet and dark theater |
| 32 | Mobile choreography | Fully implemented | film.css, Manifold.jsx | mobile.mp4 · touch wake and vertical cards |
| 33 | Optional ambience | Fully implemented | Signal.jsx | tests/film.mjs · silent on load, explicit on/off |
| 34 | Quality controls | Fully implemented | score.js, App.jsx | 1440-quality.jpg and frame-times.json |
| 35 | Reduced motion | Fully implemented | App.jsx, film.css | tests/browser.mjs · all six widths |
| 36 | Recruiter | Fully implemented | Modes.jsx | Recruiter-light.png · print styles and direct links |
