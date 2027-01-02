import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
const b = await chromium.launch()
try {
  for (const live of [false, true]) {
    const s = await createServer({
      server: { host: '127.0.0.1', port: 4211, strictPort: true },
      define: {
        'import.meta.env.VITE_WEB3FORMS_ACCESS_KEY': JSON.stringify(
          live ? 'mock' : '',
        ),
        'import.meta.env.VITE_CALENDLY_URL': JSON.stringify(
          live ? 'https://calendly.com/test' : '',
        ),
      },
    })
    await s.listen()
    try {
      const page = await b.newPage({
        viewport: live
          ? { width: 390, height: 844 }
          : { width: 1440, height: 900 },
        reducedMotion: 'reduce',
        colorScheme: 'dark',
      })
      page.setDefaultTimeout(8000)
      let count = 0
      await page.route('https://js.hcaptcha.com/**', (r) =>
        r.fulfill({
          contentType: 'application/javascript',
          body: "window.hcaptcha={render(el,opts){opts.callback('test-token');return '1'},remove(){}};window.atlasCaptchaReady()",
        }),
      )
      await page.route('https://api.web3forms.com/**', async (r) => {
        count++
        await new Promise((resolve) => setTimeout(resolve, 300))
        await r.fulfill({ json: { success: count > 1 } })
      })
      await page.route('https://api.github.com/**', (r) => r.abort())
      await page.goto('http://127.0.0.1:4211/#services')
      const q = (sel) => page.locator(sel),
        btn = (name) => page.getByRole('button', { name, exact: true })
      await q('.catalog button').nth(1).click()
      await q('#services').evaluate((el) => el.scrollIntoView())
      await page.screenshot({
        path: 'review/services-' + (live ? 'phone' : 'desktop') + '.png',
      })
      await q('.plate .primary').click()
      assert.equal(
        await q('[name=Service]').inputValue(),
        'Frontend development',
      )
      await q('dialog .textlink').first().click()
      const advance = () => q('dialog button[type=submit]').click()
      await advance()
      await advance()
      await q('[name=Pages]').fill('4')
      await page.getByLabel('Attach scope').check()
      await advance()
      assert.match(await q('dialog').ariaSnapshot(), /Project name/)
      await q('[name=Project]').fill('Demo')
      await q('[name=Message]').fill('Test project')
      await btn('Back').click()
      assert.equal(await q('[name=Pages]').inputValue(), '4')
      await advance()
      await advance()
      await advance()
      await q('[name=Name]').fill('Test')
      await q('[name=Email]').fill('bad')
      await advance()
      assert.equal(await q('[name=Brief]').count(), 0)
      await q('[name=Email]').fill('test@example.org')
      await advance()
      assert.match(await q('[name=Brief]').inputValue(), /4 scope units/)
      if (live) {
        await page.getByLabel(/agree to send/).check()
        await advance()
        assert.equal(count, 0)
        await btn('Load hCaptcha').click()
        await page.getByText('Verified', { exact: true }).waitFor()
        await advance()
        await q('dialog form').evaluate((f) => f.requestSubmit())
        await page.getByText(/Submission unconfirmed/).waitFor()
        assert.equal(count, 1)
        await btn('Load hCaptcha').click()
        await page.getByText('Verified', { exact: true }).waitFor()
        await advance()
        await page.getByText(/accepted your enquiry/).waitFor()
        assert.equal(count, 2)
      } else await page.getByText(/Open email app/).waitFor()
      await page.keyboard.press('Escape')
      await q('#contact').evaluate((el) => el.scrollIntoView())
      if (!live) await page.screenshot({ path: 'review/hub-desktop.png' })
      assert.equal(
        await q('a[href^="https://calendly.com"]').count(),
        Number(live),
      )
      for (const [i, name] of ['Role', 'Proposal', 'Message'].entries()) {
        await q('.routes button')
          .nth(i + 1)
          .click()
        await q('[name=' + name + ']').waitFor()
        await page.keyboard.press('Escape')
      }
      console.log('Business tests passed', live)
      await page.close()
    } finally {
      await s.close()
    }
  }
} finally {
  await b.close()
}
