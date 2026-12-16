import sharp from 'sharp'
import fs from 'node:fs'
import { contains } from './bounds.mjs'
const tiles = []
for (let x = -900; x < 1500; x += 600)
  for (let z = -900; z < 900; z += 450) tiles.push([x, z, 600, 450, '.cache/tile' + x + '_' + z + '.jpg'])
for (let x = 750; x < 5250; x += 750)
  for (let z = -450; z < 1950; z += 600) tiles.push([x, z, 750, 600, '.cache/port' + x + '_' + z + '.jpg'])
const size = 760,
  regions = []
fs.mkdirSync('assets/details', { recursive: true })
for (let x = -780; x < 5250; x += 600)
  for (let z = -660; z < 2000; z += 600) {
    let selected = false
    for (let i = -300; i <= 300; i += 30)
      for (let j = -300; j <= 300; j += 30) if (contains(x + i, z + j)) selected = true
    if (!selected) continue
    const a = x - size / 2,
      b = z - size / 2,
      items = []
    for (let [u, v, w, h, file] of tiles) {
      const l = Math.max(a, u),
        t = Math.max(b, v),
        r = Math.min(a + size, u + w),
        d = Math.min(b + size, v + h)
      if (l >= r || t >= d) continue
      const input = await sharp(file)
        .extract({ left: (l - u) * 5, top: (t - v) * 5, width: (r - l) * 5, height: (d - t) * 5 })
        .png()
        .toBuffer()
      items.push({ input, left: (l - a) * 5, top: (t - b) * 5 })
    }
    const filename = 'details/' + x + '_' + z + '.webp'
    const tile = sharp({
      create: { width: size * 5, height: size * 5, channels: 4, background: '#00000000' },
    }).composite(items)
    await tile.webp({ quality: 88, effort: 3 }).toFile('assets/' + filename)
    regions.push([x, z, filename])
  }
fs.writeFileSync('src/regions.js', 'export const regions=' + JSON.stringify(regions) + '\n')
console.log(regions.length, 'high-resolution tiles')
