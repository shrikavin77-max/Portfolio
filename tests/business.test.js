import test from 'node:test'
import assert from 'node:assert/strict'
import { deliver } from '../src/components/delivery.js'
import { calendar, scope } from '../src/data/business.js'
import { lookup } from '../src/data/search.js'
const form = {
  name: 'Test',
  email: 'test@example.org',
  message: 'Hi',
  subject: 'General enquiry',
  key: 'mock',
}
test('provider confirmation and failures', async () => {
  await deliver(form, async (url, req) => {
    assert.equal(url, 'https://api.web3forms.com/submit')
    assert.equal(JSON.parse(req.body).email, form.email)
    return Response.json({ success: true })
  })
  for (const status of [200, 429, 500])
    await assert.rejects(
      deliver(form, async () => Response.json({ success: false }, { status })),
      status === 429 ? /limit/ : /unconfirmed/,
    )
  for (const edit of [
    { key: '' },
    { email: 'bad' },
    { botcheck: true },
    { message: ' ' },
  ])
    await assert.rejects(
      deliver({ ...form, ...edit }, () => assert.fail()),
      /Check/,
    )
  await assert.rejects(
    deliver(form, async () => {
      throw new TypeError()
    }),
    /Network/,
  )
  await assert.rejects(
    deliver(
      form,
      (_, r) => new Promise((_, reject) => (r.signal.onabort = reject)),
      2,
    ),
    /Timed/,
  )
})
test('scope and scheduling require explicit configuration', () => {
  const d = {
    Type: 'Website',
    Pages: 3,
    Animation: 'Complex',
    Database: true,
    Currency: 'USD',
  }
  assert.match(scope(d), /6 scope units · Request/)
  assert.match(scope(d, { USD: [1, 2] }), /USD 6 – 12/)
  assert.equal(calendar('https://calendly.com.example.org/test'), undefined)
  assert.ok(calendar('https://calendly.com/test'))
  assert.equal(
    lookup('workflow automation')[0].target.service,
    'Workflow automation',
  )
})
