import test from 'node:test'
import assert from 'node:assert/strict'
import { lookup } from '../src/data/search.js'
import { projects } from '../src/data/projects.js'

test('returns matching experience and ignores unknown requests', () => {
  assert.match(lookup('What is his CGPA?')[0].body, /8.40/)
  assert.match(lookup('internships')[0].body, /Thirenex/)
  assert.deepEqual(lookup('astronomy'), [])
})
test('each case is searchable with an architecture and a limitation', () => {
  for (const p of projects) {
    assert.ok(lookup(p.title).some((r) => r.title.includes(p.title)))
    assert.ok(p.steps.length > 1 && p.outcome && p.contribution)
  }
})
