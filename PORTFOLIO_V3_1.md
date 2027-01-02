# V3.1 · From project selector to scroll narrative

Baseline [516cf73](https://github.com/shrikavin77-max/Portfolio/tree/516cf73) is retained in Git. The V3 design and capability documents describe that historical version. This document describes the new work.

| Area | V3 | V3.1 |
| --- | --- | --- |
| Identity | Name and supporting tagline | Three-line kinetic headline, italic emphasis, personal byline, tighter mobile hierarchy |
| Rendering | 86,800 CPU points | New lazy WebGL2 pipeline, up to 115,200 vertices per draw and an adaptive 38,400-point path |
| Projects | Four independent tiles | A sticky instrument follows four project chapters. A compact version sits above the mobile narrative. The current project also has an accessible indicator. |
| Case studies | Browser View Transition API | Card-relative Web Animations entry, explicit previous and next project controls and preserved direct links |
| Lab | Masking and threshold selection | Third exercise compares a query with the intended operation and a synthetic schema |
| Validation | Chrome only | Cross-engine checks, GitHub Actions matrix, dark and light screenshots, two recordings |

## How the artwork works

[Vertex shader](src/components/particles.vert) derives a surface coordinate from gl_VertexID and evaluates a three-lobed, folded ribbon or a project silhouette. A delay along the ribbon staggers interpolation. Depth, rotation, pointer movement and a sweep of light influence position, point size and intensity. [Fragment shader](src/components/particles.frag) shapes the edge of each point and maps it to the active palette. Dark mode adds light, while the light palette uses premultiplied alpha blending.

[Engine](src/components/engine.js) requests frames for the entrance, a selection or camera movement. It pauses when offscreen and reduces sampling after five frame intervals longer than 34 ms and shorter than 200 ms. It renders to a bounded 1200 px square surface. This is a frame scheduling heuristic, not a GPU benchmark. A WebGL context can be software-backed in headless browsers.

[Manifold](src/components/Manifold.jsx) keeps an image in place until the renderer draws. The new responsive images were exported directly from the shader. On touch the hero waits for a selection. The earlier canvas worker handles WebGL loss or unavailable WebGL2. Reduced motion skips the animated shader path and requests still frames. Without canvas worker support the picture and native project links remain usable.

[Projects](src/components/Projects.jsx) compares chapter centers with the reading position on the next animation frame. No wheel, touch or page navigation events are intercepted. Keyboard users can filter and open cases without using the particle controls. The long-form narrative and illustrations remain useful with motion off.

## Engineering lab

[QueryLab](src/components/QueryLab.jsx) accepts a tiny explicit grammar for AVG, MIN or MAX over readings.load. The [evaluator](src/data/lab.js) uses only local numeric operations over four synthetic values. No database, arbitrary SQL execution, remote model or secret is involved. A schema error, unsupported syntax and a mathematically valid but wrong aggregate produce different feedback.

## Evidence and limits

[Desktop recording](review/atlas.mp4) · [Mobile layout](review/390.png) · [WebGL](review/webgl.png) · [Story](review/story.png) · [Query exercise](review/query.png) · [Checks](review/VALIDATION.md)

The screenshots and recordings use local production previews. Headless WebKit on Windows is not a substitute for iOS Safari testing. No physical-device power, GPU throughput or field Core Web Vitals claims are made. The [owner asset list](CONTENT_REQUIRED.md) remains applicable. No publication, employment, project outcome or credential was added.
