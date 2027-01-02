import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({
  base: '/Portfolio/',
  preview: { host: '127.0.0.1', port: 4198, strictPort: true },
})
const url = 'http://127.0.0.1:4198/Portfolio/'
const browser = await chromium.launch()
try {
  for (const failure of ['webgl', 'worker', 'normal']) {
    const page = await browser.newPage({ colorScheme: 'light' })
    page.setDefaultTimeout(7000)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.route('https://api.github.com/**', (route) =>
      route.fulfill({ status: 429, json: { message: 'rate limited' } }),
    )
    if (failure !== 'normal')
      await page.addInitScript((mode) => {
        const original = HTMLCanvasElement.prototype.getContext
        HTMLCanvasElement.prototype.getContext = function (name, ...args) {
          return name === 'webgl2' ? null : original.call(this, name, ...args)
        }
        if (mode === 'worker')
          window.Worker = class {
            constructor() {
              throw Error('Disabled')
            }
          }
      }, failure)
    await page.goto(url)
    await page.locator('.hero .scope img').evaluate((el) => el.decode())
    for (const i of [1, 4, 3, 2])
      await page.locator('.dial button').nth(i).click()
    if (failure === 'worker') await page.locator('.hero .scope img').waitFor()
    else await page.waitForSelector('.hero canvas[data-ready]')
    if (failure === 'normal') {
      const canvas = page.locator('.hero canvas.gpu')
      if (await canvas.count()) {
        await canvas.evaluate((el) =>
          el.dispatchEvent(new Event('webglcontextlost')),
        )
        await page.waitForSelector('.hero canvas:not(.gpu)[data-ready]')
        console.log('Context loss fallback passed')
      }
    }
    await page.locator('.caption button').click()
    await page.waitForSelector('dialog')
    assert.equal(page.url(), url + '#case-trust')
    await page.goBack()
    await page.waitForSelector('dialog', { state: 'detached' })
    await page.goForward()
    await page.waitForSelector('dialog')
    await page.keyboard.press('Escape')
    await page.setViewportSize({ width: 844, height: 390 })
    await page.setViewportSize({ width: 390, height: 844 })
    await page.locator('#github').scrollIntoViewIfNeeded()
    await page.getByText('Retry', { exact: true }).waitFor()
    for (const asset of [
      'Shri-Kavin-D-K.pdf',
      'preview.png',
      'sitemap.xml',
      'robots.txt',
    ])
      assert.equal((await page.request.get(url + asset)).status(), 200)
    await page.setViewportSize({ width: 1280, height: 850 })
    for (const mode of ['Developer', 'Immersive', 'Recruiter'])
      await page.getByLabel('Experience mode').selectOption(mode)
    await page.locator('.brief').waitFor()
    if (failure === 'normal' && process.env.PRINT_PATH)
      await page.pdf({
        path: process.env.PRINT_PATH,
        format: 'A4',
        tagged: true,
      })
    await page.close()
    assert.deepEqual(errors, [])
    console.log(failure, 'passed')
  }
} finally {
  await browser.close()
  await server.close()
}
