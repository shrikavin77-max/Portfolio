# Motion and rendering

The five choices map the same 86,800 point indices to different surfaces. A moving coordinate frame follows the torus knot. The alternate targets use a tapered shield, layered cylinders, lobed thermal curves and radial iris samples. The animation interpolates positions with cubic smoothstep plus a transient depth-dependent twist. After 880 ms the worker draws a full-detail target and stops. Changing selection midway uses the current positions as the next source.

The initial image is a WebP projection of the same generated shape. Small screens preload a 560 px variant. Interaction starts an OffscreenCanvas worker. The page accepts transferable bitmaps through bitmaprenderer with a 2D fallback. Without worker support the overview image and all navigation remain usable. An intersection observer pauses pending frames outside the viewport. Unmounting terminates the worker.

## Quality controls

Auto follows reduced motion first, then data saving and reported processor concurrency. High starts at full sampling. Balanced initially samples every third point. If computing a frame exceeds 24 ms, subsequent intermediate frames sample every fifth point. This measures worker costs, not end-to-end frame rate. Static skips interpolation and disables tilt and CSS animation. System reduced motion overrides manual settings. Use the footer controls to compare.

The role enters through a clipped reveal, project artwork responds to hover, and supported browsers use scroll timelines and the View Transition API. The project title is the shared element. Native anchor scrolling, keyboard navigation, Escape and case study content remain functional without those APIs.

[Recorded browser interaction](review/atlas.mp4) · [Shield formation](review/formation.png)
