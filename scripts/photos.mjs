import sharp from 'sharp'
import fs from 'node:fs'
import { views } from '../src/views.js'
fs.mkdirSync('assets/views', { recursive: true })
for (const [i, v] of views.entries()) {
  const jpg = '.cache/photos/' + String(i).padStart(2, '0') + '.jpg'
  await sharp(jpg)
    .resize(1280)
    .webp({ quality: 84 })
    .toFile('assets/views/' + v.id + '.webp')
  await sharp(jpg)
    .resize(360, 225)
    .webp({ quality: 83 })
    .toFile('assets/views/' + v.id + '-sm.webp')
}
