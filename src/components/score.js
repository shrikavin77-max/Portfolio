// One scheduler for every visible plate. Requests coalesce within a frame.
const dirty = new Set()
let tick = 0
export function schedule(fn) {
  dirty.add(fn)
  if (!tick)
    tick = requestAnimationFrame((now) => {
      tick = 0
      const batch = [...dirty]
      dirty.clear()
      for (const render of batch) render(now)
    })
}
export function cancel(fn) {
  dirty.delete(fn)
}
export const tiers = {
  Ultra: [1600, 144, 1],
  High: [1120, 96, 2],
  Balanced: [780, 66, 4],
  Low: [480, 42, 8],
}
export const pigments = [
  [0.84, 1, 0],
  [0, 0.9, 1],
  [0.46, 0.22, 1],
  [1, 0.4, 0.12],
  [1, 0.14, 0.49],
]
export const clamp = (x) => Math.max(0, Math.min(1, x))
export function exposure(value) {
  const a = Math.floor(value),
    b = Math.ceil(value)
  return pigments[a].map((v, i) => v + (pigments[b][i] - v) * (value - a))
}
export function travel(parent) {
  return clamp(
    (78 - parent.getBoundingClientRect().top) /
      Math.max(1, parent.offsetHeight - (innerHeight - 78)),
  )
}
