import vertex from './particles.vert?raw'
import fragment from './particles.frag?raw'

// A demand-driven renderer. The first entrance and each selection settle to a still frame.
export function createEngine(canvas, fail) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  })
  if (!gl) throw Error('WebGL2 unavailable')
  const program = gl.createProgram()
  try {
    for (const [kind, src] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const shader = gl.createShader(kind)
      try {
        gl.shaderSource(shader, src)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
          throw Error(gl.getShaderInfoLog(shader))
        gl.attachShader(program, shader)
      } finally {
        gl.deleteShader(shader)
      }
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program))
  } catch (error) {
    gl.deleteProgram(program)
    throw error
  }
  gl.useProgram(program)
  const loc = (name) => gl.getUniformLocation(program, name)
  const state = loc('state'),
    camera = loc('camera'),
    light = loc('light'),
    pixel = loc('pixel'),
    stride = loc('stride')
  gl.enable(gl.BLEND)
  let prev = 0,
    next = 0,
    requested = 0,
    progress = 1,
    fast = 0,
    balanced = false,
    disposed = false,
    frame = 0,
    playing = true,
    step = 1,
    slow = 0,
    last = 0
  let x = 0,
    y = 0,
    z = 0,
    tx = 0,
    ty = 0,
    tz = 0,
    elapsed = 0,
    day = false
  function wake() {
    if (!disposed && playing && !frame) frame = requestAnimationFrame(draw)
  }
  function draw(now) {
    frame = 0
    const dt = last ? now - last : 16
    fast = dt < 23 ? fast + 1 : 0
    if (fast >= 45 && !balanced) {
      step = 1
      slow = 0
      fast = 0
    }
    if (dt > 34 && dt < 200 && ++slow >= 5) {
      step = 3
      slow = 0
    }
    last = now
    elapsed += Math.min(40, dt) / 1000
    // Finish the current path quickly, dropping intermediate requests.
    if (progress === 1 && requested !== next) {
      prev = next
      next = requested
      progress = 0
    }
    progress = Math.min(
      1,
      progress + Math.min(dt, 40) / (requested === next ? 950 : 180),
    )
    const t = progress
    x += (tx - x) * 0.16
    y += (ty - y) * 0.16
    z += (tz - z) * 0.18
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.blendFunc(gl.ONE, day ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE)
    gl.uniform1f(light, day ? 1 : 0)
    gl.uniform1f(pixel, canvas.width / 990)
    gl.uniform1f(stride, step)
    gl.uniform4f(state, prev, next, t, elapsed)
    gl.uniform3f(camera, x, y, z)
    gl.drawArrays(gl.POINTS, 0, 115200 / step)
    canvas.dataset.ready = 'true'
    if (
      t < 1 ||
      requested !== next ||
      elapsed < 3.2 ||
      Math.abs(x - tx) + Math.abs(y - ty) + Math.abs(z - tz) > 0.002
    )
      wake()
  }
  canvas.addEventListener('webglcontextlost', fail)
  return {
    update(index, light, quality, visible) {
      if (disposed) return
      requested = index
      if (!visible) last = 0
      balanced = quality === 'Balanced'
      if (balanced) step = 3
      day = light
      playing = visible
      if (!visible) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      wake()
    },
    move(a, b) {
      tx = a
      ty = b
      wake()
    },
    scroll(progress) {
      tz = progress
      wake()
    },
    dispose() {
      disposed = true
      playing = false
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', fail)
      gl.useProgram(null)
      gl.deleteProgram(program)
    },
  }
}
