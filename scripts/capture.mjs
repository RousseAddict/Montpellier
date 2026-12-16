export async function capture(page, root, from = 0, to = Infinity, width = 1440, height = 900) {
  await page.setViewportSize({ width, height })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('file://' + root + '/Montpellier.html?capture=' + Date.now())
  await page.waitForSelector('body[data-ready]')
  await page.addStyleTag({ content: 'main>:not(canvas){display:none!important}' })
  const count = await page.locator('#grid .card').count()
  const files = []
  for (let i = from; i < Math.min(to, count); i++) {
    await page.evaluate((i) => document.querySelector('#grid').children[i].click(), i)
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
    await page.waitForFunction(() => document.querySelector('#city').dataset.tile !== 'loading')
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(r)))
    const file = root + '/.cache/photos/' + String(i).padStart(2, '0') + '.jpg'
    await page.screenshot({ path: file, quality: 96, type: 'jpeg' })
    files.push(file)
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  return files.length
}
