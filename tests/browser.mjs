import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
const server = await preview({
  preview: { host: '127.0.0.1', port: 4190, strictPort: true },
})
const browser = await chromium.launch(
  process.env.BUNDLED_CHROME ? {} : { channel: 'chrome' },
)
const errors = []
mkdirSync('review', { recursive: true })
try {
  for (const width of [390, 1440, 360, 768, 1024, 1920]) {
    const page = await browser.newPage({
      viewport: { width, height: width < 500 ? 844 : 1000 },
      colorScheme: 'dark',
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(4000)
    page.on('pageerror', (error) => errors.push(error.stack))
    await page.route('https://api.github.com/**', (route) => route.abort())
    await page.goto('http://127.0.0.1:4190/')
    await page.waitForSelector('canvas')
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.hero .scope img').evaluate((el) => el.decode())
    const check = async () =>
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        'overflow at ' + width,
      )
    await check()
    await page.screenshot({ path: 'review/' + width + '.png' })
    if (width === 1440 && process.env.SOCIAL_PREVIEW) {
      await page.setViewportSize({ width: 1200, height: 630 })
      await page.screenshot({ path: 'public/preview.png' })
      await page.setViewportSize({ width, height: 1000 })
    }
    const button = (name) => page.getByRole('button', { name, exact: true })
    assert.equal(
      await page
        .locator('h1')
        .evaluate((el) => getComputedStyle(el).animationName),
      'none',
    )
    await button('Switch to light theme').click()
    await page.reload()
    await button('Switch to dark theme').waitFor()
    await page.locator('footer select').last().selectOption('system')
    await page.emulateMedia({ colorScheme: 'light' })
    await button('Switch to dark theme').click()
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('.intro [download]').click(),
    ])
    assert.equal(download.suggestedFilename(), 'Shri-Kavin-D-K.pdf')
    assert.equal(
      (await page.request.get(download.url())).headers()['content-type'],
      'application/pdf',
    )
    const mode = page.getByLabel('Experience mode')
    for (const v of ['Recruiter', 'Developer', 'Immersive']) {
      await mode.selectOption(v)
      await page
        .locator(v === 'Immersive' ? '.hero .scope img' : '.mode')
        .first()
        .waitFor()
      await check()
      if (width === 1440)
        for (const theme of ['light', 'dark']) {
          await page.locator('footer select').last().selectOption(theme)
          await page.waitForTimeout(350)
          await page.screenshot({ path: 'review/' + v + '-' + theme + '.png' })
        }
    }
    await page.locator('.dial').getByRole('button',{name:'TRUSTDB-AI'}).click()
    await page.waitForSelector('.hero canvas[data-ready]')
    await page.locator('.caption button').click()
    await page.locator('dialog').waitFor()
    assert.ok(page.url().endsWith('#case-trust'))
    await page.keyboard.press('Escape')
    await page.locator('textarea').fill('hello@example.org')
    assert.equal(
      await page.locator('output').first().textContent(),
      '[EMAIL 1]',
    )
    if (width === 1440) {
      await page.locator('#lab').scrollIntoViewIfNeeded()
      await page.screenshot({ path: 'review/lab.png' })
      await page.locator('#run').click()
      await page.locator('.queryLab').screenshot({ path: 'review/query.png' })
      await page.getByRole('slider').fill('1')
      assert.match(
        await page.locator('output').nth(1).textContent(),
        /Undefined/,
      )
      await page
        .locator('#atlas')
        .getByText('Hack With AmyPo', { exact: true })
        .click()
      assert.equal(await page.locator('.network li').count(), 1)
      await page.locator('.network button').click()
      await page.waitForSelector('dialog')
      await page.keyboard.press('Escape')
    }
    await page.locator('.logo').click()
    if (width <= 1020) await button('Menu').click()
    await page.locator('nav a[href="#projects"]').click()
    await page.waitForURL('**/#projects')
    if ([390,1440].includes(width)) {
      await page.waitForSelector('.story canvas[data-ready]')
      await page.screenshot({
        path:
          width === 1440 ? 'review/projects.png' : 'review/projects-mobile.png',
      })
    }
    await button('Filters').click()
    await page.getByLabel('Search projects').fill('sql')
    await button('Data systems').click()
    assert.equal(await page.locator('.card').count(), 1)
    await page.locator('.card').click()
    await page.locator('dialog .steps button').nth(1).click()
    assert.equal(
      await page
        .locator('dialog .steps button')
        .nth(1)
        .getAttribute('aria-pressed'),
      'true',
    )
    await page.keyboard.press('Escape')
    assert.ok(
      await page
        .locator('.card')
        .evaluate((el) => el === document.activeElement),
      'focus restoration',
    )
    await button('Filters').click()
    await page.keyboard.press('Control+k')
    await page.getByLabel('Search commands').fill('hemo')
    await page.keyboard.press('Enter')
    await page
      .getByRole('heading', { name: 'HemoVision', exact: true })
      .waitFor()
    await page.keyboard.press('Escape')
    await button('Ask Kavin').click()
    await page.getByLabel('Search portfolio').fill('cgpa')
    await page.locator('dialog article').first().waitFor()
    await page.keyboard.press('Escape')
    await page.locator('#github').scrollIntoViewIfNeeded()
    await button('Retry').waitFor()
    assert.equal(
      await page.locator('#contact a.textlink').getAttribute('href'),
      'mailto:shri.dk.kavin@gmail.com',
    )
    await check()
    await page.close()
    console.log(width, 'passed')
  }
  const live = await browser.newPage({ reducedMotion: 'no-preference' })
  live.setDefaultTimeout(6000)
  live.on('pageerror', (e) => errors.push(e.stack))
  await live.goto('http://127.0.0.1:4190/#case-thermal')
  await live.waitForSelector('dialog')
  await live.keyboard.press('Escape')
  await live.locator('.card').first().click()
  await live.waitForSelector('dialog')
  await live.keyboard.press('Escape')
  await live.getByLabel('Experience mode').selectOption('Developer')
  await live.reload()
  await live.getByText('Engineering index', { exact: false }).first().waitFor()
  await live.close()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
