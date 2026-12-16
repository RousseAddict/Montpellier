import fs from 'node:fs'
import { pipeline } from 'node:stream/promises'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
const sources = JSON.parse(fs.readFileSync('scripts/sources.json'))
const digests = JSON.parse(fs.readFileSync('scripts/digests.json'))
fs.mkdirSync('.cache/reference', { recursive: true })
let errors = []
for (let [name, url] of Object.entries(sources)) {
  const path = '.cache/' + name
  try {
    if (!fs.existsSync(path)) {
      if (process.argv.includes('--verify')) throw Error('missing')
      const response = await fetch(url, { signal: AbortSignal.timeout(300000) })
      if (!response.ok) throw Error('HTTP ' + response.status)
      await pipeline(response.body, fs.createWriteStream(path + '.part'))
      fs.renameSync(path + '.part', path)
    }
    const hash = createHash('sha256')
    for await (let chunk of fs.createReadStream(path)) hash.update(chunk)
    if (hash.digest('hex') !== digests[name]) {
      if (process.argv.includes('--verify')) throw Error('snapshot changed')
      console.warn(name, 'differs from the December 2026 snapshot')
    }
  } catch (err) {
    errors.push(name + ' ' + err.message)
  }
}
if (errors.length) throw Error(errors.join('\n'))
for (let [name, num] of Object.entries({ center: 5, east: 1, south: 2, pilot: 0 })) {
  const path = '.cache/' + name + '.zip'
  const bytes = execFileSync('unzip', ['-p', '.cache/bat.zip', 'Batch' + num + '_bati_2020.zip'], {
    maxBuffer: 96 * 1024 * 1024,
  })
  if (!fs.existsSync(path)) fs.writeFileSync(path, bytes)
  else if (!bytes.equals(fs.readFileSync(path))) throw Error(name + ' differs from its parent archive')
}
console.log(Object.keys(sources).length, 'source files checked')
