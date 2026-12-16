// Bake the inverse projection once. Eight pixels of edge extension isolate trilinear mipmaps.
import sharp from 'sharp'
import { photos, gutter, atlasHeight } from './plates-photo.mjs'
import fs from 'node:fs'
import { createHash } from 'node:crypto'
const out = Buffer.alloc(4096 * atlasHeight * 3, 107),
  clamp = (x) => Math.min(1, Math.max(0, x))
const info = {}
for (const id of new Set(Object.values(photos).map((r) => r[4]))) {
  const path = '.cache/reference/' + id + '.jpg'
  const {
    data,
    info: { width, height },
  } = await sharp(path).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  info[id] = { width, height, sha256: createHash('sha256').update(fs.readFileSync(path)).digest('hex') }
  for (const [x, y, w, d, img, size, controls] of Object.values(photos)) {
    if (img !== id) continue
    for (let j = 0; j < d; j++) {
      const h =
        controls.at(-1)[0] -
        clamp((j + 0.5 - gutter) / (d - gutter * 2)) * (controls.at(-1)[0] - controls[0][0])
      let n = 1
      while (n < controls.length - 1 && controls[n][0] < h) n++
      const a = controls[n - 1],
        b = controls[n],
        t = (h - a[0]) / (b[0] - a[0])
      const [, l, v, r, s] = a.map((p, k) => ((p + (b[k] - p) * t) * width) / size)
      for (let i = 0; i < w; i++) {
        const u = clamp((i + 0.5 - gutter) / (w - gutter * 2)),
          px = l + (r - l) * u,
          py = v + (s - v) * u
        const ix = px | 0,
          iy = py | 0,
          dx = px - ix,
          dy = py - iy
        let k = (ix + iy * width) * 3,
          m = (x + i + (y + j) * 4096) * 3
        for (let c = 0; c < 3; c++, m++, k++) {
          const row = k + width * 3
          out[m] = Math.round(
            (data[k] * (1 - dx) + data[k + 3] * dx) * (1 - dy) +
              (data[row] * (1 - dx) + data[row + 3] * dx) * dy,
          )
        }
      }
    }
  }
}
await sharp(out, { raw: { width: 4096, height: atlasHeight, channels: 3 } })
  .webp({ quality: 94, effort: 5 })
  .toFile('assets/opera.webp')
console.log(info)
