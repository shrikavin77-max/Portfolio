import test from 'node:test'
import assert from 'node:assert/strict'
import { exposure, pigments, tiers, clamp } from '../src/components/score.js'

test('each project stop resolves to its lighting and reverses exactly', () => {
  const stops = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]
  const forward = stops.map(exposure)
  assert.deepEqual(stops.reverse().map(exposure).reverse(), forward)
  pigments.forEach((color, i) => assert.deepEqual(exposure(i), color))
  assert.deepEqual(exposure(1.5), [0.23, 0.56, 1])
  assert.equal(clamp(-0.3), 0)
  assert.equal(clamp(1.1), 1)
})

test('quality tiers keep database rows aligned and particle counts integral', () => {
  for (const [, rows, stride] of Object.values(tiers)) {
    assert.equal(rows % 3, 0)
    assert.equal(115200 % stride, 0)
  }
})
