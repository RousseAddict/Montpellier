import fs from 'node:fs'
import { build } from 'esbuild'
const root = process.cwd()
const js = (
  await build({
    entryPoints: ['scripts/plates.js'],
    bundle: true,
    write: false,
    format: 'iife',
    minify: true,
    target: 'es2020',
  })
).outputFiles[0].text
const payload = {}
for (let f of fs.readdirSync('assets'))
  if (/\.(bin|webp)$/.test(f))
    payload[f] =
      'data:' +
      (f.endsWith('bin') ? 'application/octet-stream' : 'image/webp') +
      ';base64,' +
      fs.readFileSync('assets/' + f).toString('base64')
const survey = fs.readFileSync('.cache/rendered.json', 'utf8')
fs.mkdirSync('.cache/plates', { recursive: true })
fs.writeFileSync(
  '.cache/plates.html',
  '<!doctype html><style>body{margin:0;overflow:hidden}</style><canvas></canvas><script>window.embedded=' +
    JSON.stringify(payload) +
    ';window.survey=' +
    survey +
    ';' +
    js +
    '</script>',
)
if (!process.argv.includes('--prepare')) {
  const { chromium } = await import('playwright')
  const { collect } = await import('./collect.mjs')
  const browser = await chromium.launch()
  try {
    await collect(await browser.newPage(), root, 0, 1000)
  } finally {
    await browser.close()
  }
}
