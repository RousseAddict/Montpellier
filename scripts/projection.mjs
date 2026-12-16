// Sample the geometry read back from the packed, centimetre-quantised mesh.
// Only the upper envelope of each individual building is considered.
import { top } from './elevation.mjs'
import sharp from 'sharp'
import fs from 'node:fs'

function rasterize(ranges, geo, x0, z0, x1, z1) {
  // Integer multiples of the LiDAR spacing, with a margin for the erosion test.
  const xMin = Math.floor(x0 * 2) - 2,
    zMin = Math.floor(z0 * 2) - 2
  const width = Math.ceil(x1 * 2) - xMin + 3,
    height = Math.ceil(z1 * 2) - zMin + 3
  const data = new Float32Array(width * height)
  for (const [b, start, count] of ranges) {
    const { x, z, pos, indices } = geo[b]
    for (let i = start; i < start + count; i += 3) {
      const a = indices[i] * 7,
        c = indices[i + 1] * 7,
        d = indices[i + 2] * 7
      const ax = pos[a] + x * 100 - xMin * 50,
        az = pos[a + 2] + z * 100 - zMin * 50
      const bx = pos[c] + x * 100 - xMin * 50,
        bz = pos[c + 2] + z * 100 - zMin * 50
      const cx = pos[d] + x * 100 - xMin * 50,
        cz = pos[d + 2] + z * 100 - zMin * 50
      const den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz)
      if (!den) continue
      const right = Math.max(ax, bx, cx),
        bottom = Math.max(az, bz, cz)
      const left = Math.ceil(Math.min(ax, bx, cx) / 50) * 50
      for (let v = Math.ceil(Math.min(az, bz, cz) / 50) * 50; v <= bottom; v += 50)
        for (let u = left; u <= right; u += 50) {
          const s = ((bz - cz) * (u - cx) + (cx - bx) * (v - cz)) / den
          const t = ((cz - az) * (u - cx) + (ax - cx) * (v - cz)) / den
          if (s < 0 || t < 0 || s + t > 1.000000001) continue
          const h = (s * pos[a + 1] + t * pos[c + 1] + (1 - s - t) * pos[d + 1]) / 100
          const k = (v * width + u) / 50
          if (h > data[k]) data[k] = h
        }
    }
  }
  return { data, xMin, zMin, width, height }
}
const file = (x, z) =>
  (x >= 750 && z >= -450
    ? '.cache/port' + (750 + Math.floor((x - 750) / 750) * 750) + '_' + (-450 + Math.floor((z + 450) / 600) * 600)
    : '.cache/tile' + (-900 + Math.floor((x + 900) / 600) * 600) + '_' + (-900 + Math.floor((z + 900) / 450) * 450)) +
  '.jpg'
const tiles = new Map()
async function source(name) {
  if (tiles.has(name)) return tiles.get(name)
  if (!fs.existsSync(name)) return null
  const [, u, v] = name.match(/(-?\d+)_(-?\d+)\.jpg$/)
  const { data, info } = await sharp(name).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const entry = { x: +u, z: +v, data, w: info.width, h: info.height }
  if (tiles.size > 6) tiles.delete(tiles.keys().next().value)
  tiles.set(name, entry)
  return entry
}
const W = 160,
  H = 132
let sheet
fs.mkdirSync('.cache/comparisons', { recursive: true })
export async function project(r, ranges, geo, x0, z0, x1, z1, last) {
  const { data, xMin, zMin, width, height } = rasterize(ranges, geo, x0, z0, x1, z1)
  const interior = [],
    edge = [],
    diff = new Float32Array(data.length)
  diff.fill(NaN)
  for (let j = 1; j < height - 1; j++)
    for (let i = 1; i < width - 1; i++) {
      const k = j * width + i
      if (!data[k]) continue
      const h = top((xMin + i) / 2, (zMin + j) / 2)
      if (!h) continue
      const list = data[k - 2] && data[k + 2] && data[k - 2 * width] && data[k + 2 * width] ? interior : edge
      list.push((diff[k] = h - data[k]))
    }
  const deltas = interior.length ? interior : edge
  const percentile = (v, p) => +v[Math.floor((v.length - 1) * p)].toFixed(2)
  if (!deltas.length) throw Error('No valid final sample ' + r.id)
  r.finalEdge = !interior.length
  r.finalCount = deltas.length
  r.finalMedian = percentile(
    deltas.sort((a, b) => a - b),
    0.5,
  )
  r.finalQ90 = percentile(
    deltas.map(Math.abs).sort((a, b) => a - b),
    0.9,
  )
  const j = r.i % 40,
    w = 4 * W * 2,
    midX = (x0 + x1) / 2,
    midZ = (z0 + z1) / 2
  if (!j) sheet = Buffer.alloc(w * 10 * H * 3)
  const step = r.span / H
  let tile = await source(file(midX, midZ))
  let visible = 0
  for (let v = 0; v < H; v++) {
    const z = midZ + (v + 0.5 - H / 2) * step,
      iz = Math.round(2 * z) - zMin
    for (let u = 0; u < W; u++) {
      const x = midX + (u + 0.5 - W / 2) * step,
        ix = Math.round(2 * x) - xMin
      const k = iz * width + ix
      const hit = ix >= 0 && ix < width && iz >= 0 && iz < height && data[k] > 0
      const target = ((Math.floor(j / 4) * H + v) * w + (j % 4) * 2 * W + u) * 3
      if (!tile || x < tile.x || z < tile.z || 5 * (x - tile.x) >= tile.w || 5 * (z - tile.z) >= tile.h)
        tile = await source(file(x, z))
      const l = tile ? (Math.floor((z - tile.z) * 5) * tile.w + Math.floor((x - tile.x) * 5)) * 3 : 0
      const color = !hit
        ? [21, 36, 49]
        : !Number.isFinite(diff[k])
          ? [103, 107, 111]
          : diff[k] > 1.5
            ? [245, 146, 67]
            : diff[k] < -1.5
              ? [73, 162, 233]
              : [213, 226, 218]
      if (hit && tile) visible++
      for (let c = 0; c < 3; c++) {
        sheet[target + c] = tile ? Math.round(tile.data[l + c] * (hit ? 1 : 0.5)) : 21
        sheet[target + W * 3 + c] = color[c]
      }
    }
  }
  if (!visible) throw Error('No reference photo for ' + r.id)
  if (j === 39 || last)
    await sharp(sheet, { raw: { width: w, height: H * 10, channels: 3 } })
      .webp({ quality: 79, effort: 2 })
      .toFile('.cache/comparisons/' + Math.floor(r.i / 40) + '.webp')
}
