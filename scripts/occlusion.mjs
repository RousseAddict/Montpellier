import sharp from 'sharp'
import { top, ground } from './elevation.mjs'
const width = 4000,
  height = 1900
const field = Buffer.alloc(width * height)
for (let j = 0; j < height; j++)
  for (let i = 0; i < width; i++) {
    const x = i * 1.5 - 900,
      z = j * 1.5 - 900
    const h = top(x, z)
    field[j * width + i] = Math.min(255, Math.round((h || ground(x, z)) * 2))
  }
await sharp(field, { raw: { width, height, channels: 1 } })
  .webp({ lossless: true })
  .toFile('assets/heightfield.webp')
