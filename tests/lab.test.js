import test from 'node:test'
import assert from 'node:assert/strict'
import { mask, evaluate } from '../src/data/lab.js'
import { projects } from '../src/data/projects.js'
import { lookup } from '../src/data/search.js'
import { existsSync } from 'node:fs'
test('masking handles repeats and leaves unmatched input unchanged', () => {
  assert.deepEqual(mask('x@example.org x@example.org 202-555-0166'), {
    email: 2,
    phone: 1,
    output: '[EMAIL 1] [EMAIL 2] [PHONE 1]',
  })
  assert.equal(mask('12345').output, '12345')
})
test('threshold comparison includes equality and accounts for every sample', () => {
  assert.deepEqual(evaluate(0.5), { TP: 3, TN: 3, FP: 1, FN: 1 })
  assert.equal(evaluate(0.37).TP, 4)
  assert.equal(evaluate(1).TP, 0)
})
test('case IDs are stable, source links use the owner account and resume exists', () => {
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length)
  for (const p of projects.filter((p) => p.repo))
    assert.ok(p.source.startsWith(p.repo + '/blob/'))
  assert.ok(existsSync('public/Shri-Kavin-D-K.pdf'))
})
test('ranked discovery supports synonyms and navigation targets', () => {
  assert.equal(lookup('grades')[0].target, 'Experience')
  assert.equal(lookup('SQL')[0].target.id, 'trust')
})
import { inspectQuery } from '../src/data/lab.js'
test('synthetic query checks grammar, schema and intent separately', () => {
  assert.match(
    inspectQuery(' SELECT AVG(load) FROM readings; '),
    /56.25% · Intent matches/,
  )
  assert.match(
    inspectQuery('SELECT min(load) FROM readings'),
    /24% · Intent mismatch/,
  )
  assert.match(inspectQuery('SELECT MAX(x) FROM readings'), /Schema mismatch/)
  assert.match(
    inspectQuery('SELECT AVG(load) FROM readings; SELECT 1'),
    /Unsupported syntax/,
  )
})
