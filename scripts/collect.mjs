export async function collect(page, root, from, to) {
  const errors = []
  page.on('pageerror', (err) => errors.push(String(err)))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  if (!page.url().includes('/.cache/plates.html') || from === 0) {
    await page.setViewportSize({ width: 1920, height: 1320 })
    await page.goto('file://' + root + '/.cache/plates.html')
    await page.reload()
    await page.waitForSelector('body[data-ready]', { state: 'attached', timeout: 20000 })
  }
  const total = await page.evaluate(() => Object.keys(window.survey).length)
  let count = 0
  for (let i = from; i < Math.min(to, Math.ceil(total / 40)); i++) {
    count += await page.evaluate((i) => window.sheet(i).length, i)
    await page.screenshot({ path: root + '/.cache/plates/' + i + '.png' })
  }
  return { count, total, errors: errors.slice(0, 2) }
}
