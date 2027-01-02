import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
const server = await preview({
  preview: { host: '127.0.0.1', port: 4191, strictPort: true },
})
const b = await chromium.launch()
try {
  const p = await b.newPage({
    viewport: { width: 1440, height: 900 },
    colorScheme: 'dark',
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.setDefaultTimeout(10000)
  await p.route('https://api.github.com/**', (r) => r.abort())
  await p.goto('http://127.0.0.1:4191/')
  const tier = p.getByLabel('Animation quality')
  const hero = p.locator('.hero .gpu[data-ready]')
  await hero.waitFor()
  const initial = await p.evaluate(() => ({
    gpuReadyByMs: Math.round(performance.now()),
    loadMs: Math.round(
      performance.getEntriesByType('navigation')[0].loadEventEnd,
    ),
  }))
  const sizes = {}
  for (const value of ['Ultra', 'High', 'Low', 'Balanced', 'Static', 'Auto']) {
    await tier.selectOption(value)
    await p.evaluate(() => scrollTo(0, 0))
    await p.waitForTimeout(350)
    if (value === 'Static') {
      assert.equal(await hero.count(), 0)
      await p.locator('.hero img').waitFor()
      continue
    }
    await hero.waitFor()
    sizes[value] = await hero.evaluate((c) => c.width)
    assert.ok([480, 780, 1120, 1600].includes(sizes[value]))
  }
  await p.getByRole('button', { name: 'Ambient off' }).click()
  await p.getByRole('button', { name: 'Ambient on' }).click()
  if (process.env.PROFILE) {
    const profile = await p.evaluate(async () => {
      const canvas = document.querySelector('.hero .gpu'),
        times = [],
        resolutions = new Set()
      const gl = canvas.getContext('webgl2'),
        ext = gl.getExtension('WEBGL_debug_renderer_info')
      const renderer = ext
        ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
        : 'unavailable'
      let start = performance.now(),
        last = start
      while (last - start < 10000) {
        const now = await new Promise((resolve) =>
          requestAnimationFrame(resolve),
        )
        times.push(now - last)
        last = now
        canvas.dispatchEvent(
          new PointerEvent('pointermove', {
            bubbles: true,
            clientX: 720 + 300 * Math.sin(now * 0.004),
            clientY: 400 + 100 * Math.cos(now * 0.003),
          }),
        )
        resolutions.add(canvas.width)
      }
      times.sort((a, b) => a - b)
      const pct = (f) => +times[Math.floor(times.length * f)].toFixed(2)
      return {
        renderer,
        frames: times.length,
        ms: Math.round(last - start),
        p50: pct(0.5),
        p95: pct(0.95),
        p99: pct(0.99),
        resolutions: [...resolutions],
      }
    })
    const report = { initial, sizes, profile }
    console.log(report)
    writeFileSync(
      'review/frame-times.json',
      JSON.stringify(report, null, 2) + '\n',
    )
  }
  const nav = p.locator('.chapters button')
  await nav.first().click()
  await p.locator('.scene canvas[data-ready]').waitFor()
  for (const i of [3, 1, 0, 2, 3, 2, 1, 0]) {
    await nav.nth(i).click()
    const card = p.locator('.card').nth(i)
    await p.waitForFunction(
      (i) => document.querySelectorAll('.card')[i].hasAttribute('aria-current'),
      i,
    )
    const box = await card.boundingBox()
    assert.ok(box.x >= 0 && box.x + box.width < 1440)
  }
  await p.locator('.card').first().focus()
  await p.keyboard.press('Tab')
  await p.locator('.trust[aria-current]').waitFor()
  await p.keyboard.press('Enter')
  await p.locator('dialog .studyArt').waitFor()
  await p.keyboard.press('Escape')
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.waitForFunction(() => !document.querySelector('.gpu'))
  await p.getByLabel('Experience mode').selectOption('Recruiter')
  await p.locator('.brief').waitFor()
  assert.equal(await p.locator('.scope').count(), 0)
  assert.deepEqual(errors, [])
  console.log(
    'Film controls, reversal, keyboard, motion preference and teardown passed',
    sizes,
  )
} finally {
  await b.close()
  await server.close()
}
