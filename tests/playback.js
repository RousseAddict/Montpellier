// The image viewer uses the same timeline as WebGL. Drive its animation
// frames deterministically so the full loop can run on every test pass.
export async function checkPlayback(page, url) {
  const verify = (v, msg) => {
    if (!v) throw Error(msg)
  }
  const go = (id) => page.locator('#' + id).click()
  const errors = []
  const record = (e) => errors.push(e.message)
  page.on('pageerror', record)
  try {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(url + '?mode=photos#hotel-midi')
    await page.waitForSelector('body[data-ready]')
    await page.waitForFunction(() => document.getElementById('still').naturalWidth > 0)
    verify((await page.locator('#rail .card').count()) === 388, 'Missing archive')
    await go('play')
    verify(page.url().endsWith('#comedie-duo'), 'Detail did not rejoin its neighbourhood')
    await go('next')
    verify(page.url().endsWith('#balcon'), 'Next during playback')
    await go('prev')
    verify((await page.locator('#play').getAttribute('aria-pressed')) === 'true', 'Skip stopped playback')
    await page.keyboard.press('Escape')
    await page.keyboard.press('PageUp')
    verify(page.url().endsWith('#paris-montpellier'), 'Previous stop shortcut')
    await page.keyboard.press('PageDown')
    verify(page.url().endsWith('#comedie-duo'), 'Next stop shortcut')
    await go('browse')
    await page.locator('#filters button').getByText('Tour', { exact: true }).click()
    verify((await page.locator('#grid button:visible').count()) === 46, 'Tour filter')
    await page.locator('#grid [data-view="martyrs"]').click()
    const bounds = await page.locator('#rail').boundingBox()
    const start = await page.locator('#rail').evaluate((el) => el.scrollLeft)
    await page.mouse.move(bounds.x + 24, bounds.y + 27)
    for (let i = 0; i < 5; i++) await page.mouse.wheel(0, 16)
    await page.waitForFunction((s) => document.querySelector('#rail').scrollLeft >= s + 75, start, {
      timeout: 1800,
    })
    for (const stop of ['release', 'blur', 'Escape']) {
      const x = bounds.x + bounds.width * 0.65,
        y = bounds.y + 26
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x - 75, y, { steps: 4 })
      verify(
        await page.locator('#rail').evaluate((el) => el.classList.contains('scrolling')),
        'Drag did not start',
      )
      if (stop === 'blur') await page.evaluate(() => window.dispatchEvent(new Event('blur')))
      if (stop === 'Escape') await page.keyboard.press('Escape')
      await page.mouse.up()
      verify(
        page.url().endsWith('#martyrs') && (await page.locator('#rail.scrolling').count()) === 0,
        stop + ' selected a scene',
      )
    }
    await page.locator('#rail [data-view="peyrou"]').click()
    verify(page.url().endsWith('#peyrou'), 'Click after drag')
    await go('home')
    await go('prev')
    verify(page.url().endsWith('#ecusson'), 'Previous at first stop')
    await go('next')
    verify(page.url().endsWith('#region'), 'Next at last stop')
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
    const stops = await page.evaluate(async () => {
      const assert = (ok, msg) => {
        if (!ok) throw new Error(msg)
      }
      const el = (id) => document.getElementById(id)
      const native = window.requestAnimationFrame
      const callbacks = new Map()
      let time = performance.now(),
        serial = 0
      window.requestAnimationFrame = (cb) => {
        callbacks.set(++serial, cb)
        return serial
      }
      function tick(n) {
        for (let i = 0; i < n; i++) {
          const batch = Array.from(callbacks.values())
          callbacks.clear()
          time += 100
          for (const callback of batch) callback(time)
        }
      }
      function visibility(hidden) {
        Object.defineProperty(document, 'hidden', { configurable: true, value: hidden })
        document.dispatchEvent(new Event('visibilitychange'))
      }
      const play = () => el('play').click()
      try {
        const order = Array.from(el('rail').children, (c) => c.dataset.view)
        const active = () => el('rail').querySelector('[aria-current="step"]')
        const current = () => active()?.dataset.view
        const frame = () => el('still').decode()
        await frame()
        play()
        tick(16)
        play()
        tick(100)
        assert(current() === 'region', 'Pause skipped a stop')
        play()
        tick(3)
        visibility(true)
        tick(100)
        visibility(false)
        tick(2)
        assert(current() === 'region', 'Time elapsed while hidden')
        tick(6)
        assert(current() === 'arbre', 'Remaining dwell time was lost')
        for (let i = 1; i <= order.length; i++) {
          await frame()
          const k = i % order.length
          assert(current() === order[k] && location.hash === '#' + order[k], 'Out of sequence at ' + i)
          assert(
            el('count').textContent === String(k + 1).padStart(2, '0') + ' / ' + order.length,
            'Counter at ' + i,
          )
          assert(el('still').alt === active().textContent && el('still').naturalWidth > 0, 'Image at ' + i)
          const a = active().getBoundingClientRect(),
            b = el('rail').getBoundingClientRect()
          assert(a.left >= b.left - 1 && a.right <= b.right + 1, 'Active thumbnail off screen at ' + i)
          if (i < order.length) tick(45)
        }
        return order.length
      } finally {
        window.requestAnimationFrame = native
        delete document.hidden
        if (el('play').getAttribute('aria-pressed') === 'true') play()
        document.dispatchEvent(new Event('visibilitychange'))
      }
    })
    verify(!errors.length, errors.join(' / '))
    return stops
  } finally {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    page.off('pageerror', record)
  }
}
