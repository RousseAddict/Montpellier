import { chromium } from 'playwright'
import fs from 'node:fs'
import { capture } from './capture.mjs'
fs.mkdirSync('.cache/photos', { recursive: true })
const browser = await chromium.launch()
try {
  await capture(await browser.newPage(), process.cwd(), 0, Infinity, 1600, 1000)
} finally {
  await browser.close()
}
await import('./photos.mjs')
