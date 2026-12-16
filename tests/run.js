import { checkPlayback } from './playback.js'
import { checkNavigation } from './navigation.js'
import { chromium } from 'playwright'
import { check } from './check.js'
import { pathToFileURL } from 'node:url'
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  for (let f of ['Montpellier.html', 'Montpellier-leger.html'])
    console.log(await check(page, pathToFileURL(f).href, { compact: f.includes('leger') }))
  console.log(await checkNavigation(page, pathToFileURL('Montpellier.html').href))
  console.log(await checkPlayback(page, pathToFileURL('Montpellier-leger.html').href))
  if (process.env.SITE) console.log(await check(page, process.env.SITE))
} finally {
  await browser.close()
}
