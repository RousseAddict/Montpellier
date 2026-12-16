// Project architectural details from the frontal view by Chabe01, CC BY-SA 4.0.
// Positions are pixels in a 930-pixel working frame. Keep the stone surround
// only, avoiding people, cars, trees, the flag and specular glass.
import sharp from 'sharp'
import { sarrailReliefs } from '../src/sarrail.js'
const src = process.argv[2] || '.cache/sarrail/ref3-4.jpg'
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const atlas = Buffer.alloc(680 * 150 * 3)
const boxes = {
  crest: [405, 102, 571, 350],
  garland: [392, 359, 429, 466],
  console: [246, 496, 281, 585],
  stem: [211, 471, 233, 658],
  cornice: [115, 250, 360, 305],
  block: [118, 312, 208, 425],
  post: [737, 443, 764, 649],
  cartouche: [464, 294, 512, 368],
}
for (let [key, [x, y, w, h]] of Object.entries(sarrailReliefs)) {
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const u = (i + 0.5) / w,
        v = (j + 0.5) / h
      let a, b
      if (key === 'arch') {
        const angle = Math.PI * (0.04 + 0.39 * u)
        a = 488 - (277 - v * 22) * Math.cos(angle)
        b = 470 - (165 - v * 26) * Math.sin(angle)
      } else {
        const [l, t, r, d] = boxes[key]
        a = l + (r - l) * u
        b = t + (d - t) * v
      }
      const p = Math.round((a * info.width) / 930),
        q = Math.round((b * info.width) / 930)
      for (let c = 0; c < 3; c++) {
        let sum = 0
        for (let l = -1; l < 2; l++)
          for (let k = -1; k < 2; k++) sum += data[((q + l) * info.width + p + k) * 3 + c]
        atlas[((y + j) * 680 + x + i) * 3 + c] = Math.min(255, Math.round(sum / 9))
      }
    }
}
await sharp(atlas, { raw: { width: 680, height: 150, channels: 3 } })
  .webp({ quality: 96 })
  .toFile('assets/sarrail.webp')
