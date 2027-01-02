# V4 · Rendering pipeline

The V3 WebGL2 path already provided a low-level point shader and worker fallback. A parametric surface shares its project uniforms, so Three.js, a second WebGPU implementation and an additional scroll runtime would duplicate work. React owns content, browser layout owns scroll, and score.js batches GPU requests. The base renderer stays lazy.

1. Manifold.jsx observes visibility and preferences. Transparent WebP stills cover startup. A coarse pointer wakes the opening shader on contact. Other scenes wake on intersection.
2. engine.js links three programs. chrome.vert synthesizes triangle strips using instance and vertex IDs. A twisted asymmetric cross-section travels around a corrugated three-lobed loop. Two finite differences supply the normal. Other branches define a boundary, three rings, petals and a lens.
3. chrome.frag reflects the view about that normal into analytic strip lights. Cubic grazing falloff, phase-shifted color bands, pointer offset and optional grain suggest chrome. This is an artistic environment approximation without ray tracing.
4. particles.vert and particles.frag depth-test points against the mesh without writing point depth. Assembly, scattering and local focus respond to time and input. Ultra permits 115,200 points.
5. During transitions the renderer copies the canvas into a reusable texture. refract.frag displaces its coordinates with a radial wave and offsets red slightly. Low skips the copy. This distorts generated project artwork, never an owner screenshot. No fluid solver or multi-pass bloom is claimed.
6. Compile or context failure falls back to cloud.worker.js for selected formations. Worker failure leaves a poster and accessible diagrams. The instance stays in fallback until remounted. Unmount releases programs, texture, listeners and worker. The three locations use separate, demand-driven WebGL contexts and one scheduling queue.

To extend a world, update src/data/projects.js, the ordinal palette in score.js, the formation functions in both vertex shaders, the fallback worker and Blueprint. Verify the index and accessible labels as well as step reversal. For ordinary content changes see PLACEMENT_CONTENT_GUIDE.md.
