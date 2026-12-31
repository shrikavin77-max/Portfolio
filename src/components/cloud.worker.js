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
function draw(canvas, light) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, 1400, 1400)
  ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
  let seed = 27
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 3900; i++) {
    ctx.fillStyle = 'rgba(132,127,255,' + random() * 0.72 + ')'
    const size = random() ** 4 * 3 + 0.7
    ctx.fillRect(random() * 1400, random() * 1400, size, size)
  }
  const count = 700
  for (let i = 0; i < count; i++) {
    const t = (i / count) * 2 * PI
    const p = spine(t)
    const tangent = spine(t + 0.001).map((v, k) => v - p[k])
    const normal = cross(tangent, [0, 0, 1])
    const binormal = cross(tangent, normal)
    for (let j = 0; j < 124; j++) {
      const a = (j / 124) * PI * 2 + 2 * t
      const fuzz = j > 105 ? random() ** 3 * 0.65 : 0
      const radius = 0.56 + 0.1 * sin(4 * a + 3 * t) + fuzz
      const [x, y, z] = p.map(
        (v, k) => v + radius * (normal[k] * cos(a) + binormal[k] * sin(a)),
      )
      const u = x * 0.92 + z * 0.392
      const depth = (z * 0.92 - x * 0.392) * 0.9 + y * 0.436
      const v = y * 0.9 - (z * 0.92 - x * 0.392) * 0.436
      const scale = 218 * (1 + depth * 0.037)
      const shade = (depth + 2) / 4
      const size = (1.55 + shade * 1.65) * (j % 7 === 0 ? 1.45 : 1)
      const alpha = (0.23 + 0.55 * shade) * (1 - fuzz)
      ctx.fillStyle = light
        ? 'rgba(68,48,210,' + alpha + ')'
        : 'rgba(' +
          Math.floor(85 + shade * 99) +
          ',' +
          Math.floor(62 + shade * 108) +
          ',255,' +
          alpha +
          ')'
      ctx.fillRect(
        700 + (u * 0.94 + v * 0.341) * scale,
        705 + (v * 0.94 - u * 0.341) * scale,
        size,
        size,
      )
    }
  }
}

self.onmessage = ({ data: light }) => {
  const surface = new OffscreenCanvas(1400, 1400)
  draw(surface, light)
  const image = surface.transferToImageBitmap()
  self.postMessage(image, [image])
}
