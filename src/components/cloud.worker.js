// Project a torus knot using a moving normal and binormal along its spine.
const { sin, cos, hypot, PI } = Math
function spine(t) {
  const r = 1.56 + 0.66 * cos(3 * t)
  return [r * cos(2 * t), r * sin(2 * t), 1.04 * sin(3 * t)]
}
function cross([a, b, c], [x, y, z]) {
  const v = [b * z - c * y, c * x - a * z, a * y - b * x]
  const length = hypot(...v)
  return v.map((n) => n / length)
}

const count = 700 * 124
const cache = new Map()
function formation(id) {
  if (cache.has(id)) return cache.get(id)
  const data = new Float32Array(count * 3)
  for (let i = 0; i < 700; i++) {
    const t = (i / 700) * 2 * PI,
      p = spine(t)
    const tangent = spine(t + 0.001).map((v, k) => v - p[k])
    const n = cross(tangent, [0, 0, 1]),
      b = cross(tangent, n)
    for (let j = 0; j < 124; j++) {
      const q = j / 124,
        a = q * 2 * PI + 2 * t,
        r = 0.56 + 0.1 * sin(4 * a + 3 * t)
      const [x, y, z] = p.map((v, k) => v + r * (n[k] * cos(a) + b[k] * sin(a)))
      const u = x * 0.92 + z * 0.392,
        v = y * 0.9 - (z * 0.92 - x * 0.392) * 0.436
      const d = (z * 0.92 - x * 0.392) * 0.9 + y * 0.436
      const s = 205 * (1 + d * 0.037)
      let point = [(u * 0.94 + v * 0.341) * s, (v * 0.94 - u * 0.341) * s, d]
      if (id === 'prompt') {
        const h = q * 2 - 1,
          w = 430 * (1 - Math.max(h, 0) ** 2)
        point = [
          w * cos(t),
          h * 485 - 90 * (1 - Math.abs(cos(t))) * (1 - q),
          sin(t),
        ]
      } else if (id === 'trust') {
        point = [
          395 * cos(t),
          130 * sin(t) + Math.floor(q * 4) * 233 - 444 + ((q * 4) % 1) * 185,
          sin(t),
        ]
      } else if (id === 'thermal') {
        const radius = 315 + 138 * cos(5 * t + q * 2 * PI)
        point = [
          radius * cos(t) + 120 * sin(a),
          radius * sin(t) + 130 * cos(a),
          sin(5 * t + a),
        ]
      } else if (id === 'vision') {
        const radius = 110 + q * 315 + 12 * cos(t * 24 + q)
        point =
          j % 4
            ? [radius * cos(t), radius * sin(t), sin(a)]
            : [560 * cos(t), 410 * sin(t) ** 3 * (0.7 + 0.3 * q), cos(t)]
      }
      data.set(point, 3 * (i * 124 + j))
    }
  }
  cache.set(id, data)
  return data
}
// Additive point splats into a transparent image. Avoid thousands of canvas state changes per frame.
let current, frame
const surface = new OffscreenCanvas(1400, 1400)
const ctx = surface.getContext('2d')
const pixels = ctx.createImageData(1400, 1400)
function render(points, light, stride) {
  const rgba = pixels.data
  rgba.fill(0)
  for (let i = 0; i < points.length; i += 3 * stride) {
    const x = 700 + Math.round(points[i]),
      y = 700 + Math.round(points[i + 1])
    const k = (y * 1400 + x) * 4
    const shade = points[i + 2] + 2
    const size =
      2 + (shade > 2 ? 1 : 0) + (i % 7 === 0 ? 1 : 0) + (stride > 1 ? 1 : 0)
    for (let row = 0; row < size; row++)
      for (let col = 0; col < size; col++) {
        const idx = k + row * 5600 + col * 4
        const density = rgba[idx + 3] + 44 + shade * 32
        rgba[idx] = light ? 72 : 86 + density * 0.23
        rgba[idx + 1] = light ? 54 : 54 + density * 0.31
        rgba[idx + 2] = light ? 205 : 255
        rgba[idx + 3] = density
      }
  }
  ctx.putImageData(pixels, 0, 0)
  const image = surface.transferToImageBitmap()
  self.postMessage(image, [image])
}
self.onmessage = ({ data: { id, light, quality, paused } }) => {
  clearTimeout(frame)
  if (paused) return
  if (!current && id && quality !== 'Static') current = formation(undefined)
  const target = formation(id)
  if (!current || quality === 'Static' || target === current) {
    current = target
    render(current, light, 1)
    return
  }
  const source = current,
    start = performance.now()
  current = new Float32Array(count * 3)
  let stride = quality === 'Balanced' ? 3 : 1
  function tick() {
    const now = performance.now()
    const t = Math.min(1, (now - start) / 880)
    if (t === 1) {
      current = target
      render(current, light, 1)
      return
    }
    const mix = t * t * (3 - 2 * t),
      twist = 75 * sin(PI * t)
    for (let i = 0; i < current.length; i += 3) {
      current[i] =
        source[i] * (1 - mix) + target[i] * mix + source[i + 2] * twist
      current[i + 1] =
        source[i + 1] * (1 - mix) +
        target[i + 1] * mix -
        (source[i] * twist) / 500
      current[i + 2] = source[i + 2] * (1 - mix) + target[i + 2] * mix
    }
    render(current, light, stride)
    const cost = performance.now() - now
    if (cost > 24) stride = 5
    frame = setTimeout(tick, Math.max(0, (stride === 1 ? 16 : 33) - cost))
  }
  tick()
}
