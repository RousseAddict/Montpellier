// Reusable with a fresh Playwright page and either standalone build.
export async function checkNavigation(page, url) {
  const verify = (condition, message) => {
    if (!condition) throw Error(message)
  }
  const errors = []
  const onError = (err) => errors.push(String(err))
  const mouse = page.mouse
  const yaw = () => page.locator('#north svg').evaluate((el) => el.style.transform)
  const settle = () =>
    page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
    )
  const state = (id, pointerId) =>
    page.evaluate(
      ([id, pointerId]) => {
        const el = document.getElementById(id)
        return { captured: el.hasPointerCapture(pointerId), cursor: getComputedStyle(el).cursor }
      },
      [id, pointerId],
    )
  page.on('pageerror', onError)
  try {
    await page.setViewportSize({ width: 1080, height: 720 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(url + '#mistral')
    await page.waitForSelector('body[data-ready]', { timeout: 25000 })
    await page.waitForSelector('#city', { timeout: 5000 })
    await settle()
    const compass = await page.locator('#north').boundingBox()
    const cases = [
      'pointerup',
      'blur',
      'buttons',
      'pointercancel',
      'lostpointercapture',
      'Escape',
      'compass',
    ]
    for (const test of cases) {
      const dial = test === 'compass'
      const id = dial ? 'north' : 'city'
      const x = dial ? Math.round(compass.x + compass.width / 2) : 400
      const y = dial ? Math.round(compass.y + compass.height / 2) : 250
      await mouse.move(x, y)
      await page.evaluate(() => {
        window.addEventListener(
          'pointerdown',
          (e) => {
            window.navPointer = e.pointerId
          },
          { capture: true, once: true },
        )
      })
      const button = dial || test === 'pointerup' ? 'left' : 'right'
      await mouse.down({ button })
      const pointerId = await page.evaluate(() => window.navPointer)
      const pressed = await state(id, pointerId)
      verify(pressed.captured && pressed.cursor === 'grabbing', test + ' did not start a drag')
      const old = await yaw()
      await mouse.move(x + (dial ? -32 : 32), y)
      await settle()
      const moved = await yaw()
      if (button === 'right' || dial) verify(moved !== old, test + ' did not rotate')
      if (test === 'pointerup') {
        // Capture survives crossing the controls and ends on release.
        await mouse.move(compass.x + 12, compass.y + 12)
        await mouse.up({ button })
      } else if (test === 'Escape') await page.keyboard.press('Escape')
      else {
        await page.evaluate(
          ([test, id, pointerId]) => {
            const el = document.getElementById(id)
            if (test === 'blur' || test === 'compass') window.dispatchEvent(new Event('blur'))
            else if (test === 'lostpointercapture') el.releasePointerCapture(pointerId)
            else
              el.dispatchEvent(
                new PointerEvent(test === 'buttons' ? 'pointermove' : 'pointercancel', {
                  bubbles: true,
                  pointerId,
                  pointerType: 'mouse',
                  buttons: 0,
                  clientX: 600,
                  clientY: 300,
                }),
              )
          },
          [test, id, pointerId],
        )
      }
      await mouse.move(551, 311)
      if (test !== 'pointerup') await mouse.up({ button })
      await mouse.move(693, 248)
      await settle()
      const idle = await state(id, pointerId)
      verify(
        !idle.captured && idle.cursor === (dial ? 'move' : 'default'),
        test + ' left the cursor grabbed',
      )
      verify((await yaw()) === moved, test + ' let the camera turn after interruption')
    }
    await page.keyboard.press('n')
    await settle()
    verify((await yaw()) === 'rotate(0deg)', 'North shortcut failed after interrupted drag')
    verify(!errors.length, errors.join(' | '))
    return cases
  } finally {
    page.off('pageerror', onError)
    await page.evaluate(() => {
      delete window.navPointer
    })
  }
}
