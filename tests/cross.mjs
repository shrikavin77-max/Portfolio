import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({
  preview: { host: '127.0.0.1', port: 4186, strictPort: true },
})
const url = 'http://127.0.0.1:4186/'
try {
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    if (process.env.ENGINE && process.env.ENGINE !== name) continue
    const browser = await engine.launch()
    try {
      for (const width of [390, 1280]) {
        const page = await browser.newPage({
          viewport: { width, height: 860 },
          reducedMotion: width === 390 ? 'reduce' : 'no-preference',
        })
        const errors = []
        page.on('crash', () => console.error(name, 'crash'))
        console.log(name, width, 'loading')
        page.on('pageerror', (e) => errors.push(e.message))
        page.setDefaultTimeout(9000)
        await page.route('https://api.github.com/**', (r) => r.abort())
        await page.goto(url)
        await page.locator('.hero h1').waitFor()
        await page.locator('.dial button').nth(2).click()
        await page.locator('.caption button').click()
        await page.waitForSelector('dialog')
        await page.keyboard.press('Escape')
        await page.waitForSelector('dialog', { state: 'detached' })
        await page.locator('.card').last().scrollIntoViewIfNeeded()
        await page.locator('.vision[aria-current=step]').waitFor()
        await page.locator('.card').last().click()
        await page.locator('dialog #title').waitFor()
        assert.match(page.url(), /#case-vision$/)
        await page.keyboard.press('Escape')
        await page.locator('#query').fill('SELECT AVG(load) FROM readings')
        await page.locator('#run').click()
        assert.match(await page.locator('#answer').innerText(), /56.25/)
        await page.getByLabel('Experience mode').selectOption('Recruiter')
        await page.locator('.brief').waitFor()
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        )
        assert.deepEqual(errors, [])
        console.log(name, browser.version(), width, 'passed')
        await page.close()
      }
    } finally {
      await browser.close()
    }
  }
} finally {
  await server.close()
}
